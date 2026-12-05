import {beforeAll,afterEach,describe,it,expect} from 'vitest';
import initSqlJs from 'sql.js';
import type {Database,SqlJsStatic} from 'sql.js';
import {createRequire} from 'node:module';
import {createCaseDatabase,executeRead,LIMITS,validateReadQuery} from '../src/sql/engine';
import {evaluateMissionQuery} from '../src/game/missions';
import {assessVerdict} from '../src/game/evidence';

let SQL:SqlJsStatic;
let db:Database|undefined;

beforeAll(async()=>{
 const require=createRequire(import.meta.url);
 SQL=await initSqlJs({locateFile:()=>require.resolve('sql.js/dist/sql-wasm.wasm')});
});

afterEach(()=>{
 db?.close();
 db=undefined;
});

const query=(s:string)=>{
 db??=createCaseDatabase(SQL);
 return executeRead(db,s);
};

// Cada teste usa um banco novo, sem mocks da engine.
describe('SQLite real e política de leitura (banco ampliado UX-02)',()=>{
 it('carrega exatamente 12 funcionários, 10 documentos e 32 movimentações preservando fuso',()=>{
  db=createCaseDatabase(SQL);
  expect(query('SELECT * FROM funcionarios').rows).toHaveLength(12);
  expect(query('SELECT * FROM documentos').rows).toHaveLength(10);
  expect(query('SELECT * FROM movimentacoes').rows).toHaveLength(32);
  expect(query("SELECT data_hora FROM movimentacoes WHERE id_movimentacao='MOV-018'").rows[0][0]).toBe('2026-11-16T08:42:00-03:00');
  // Ordem padrão na tabela movimentacoes não é cronológica (exige ORDER BY data_hora).
  const rawDates=query('SELECT data_hora FROM movimentacoes').rows.map(r=>String(r[0]));
  const sortedDates=[...rawDates].sort();
  expect(rawDates).not.toEqual(sortedDates);
 });

 it.each([
  'DELETE FROM documentos',
  "UPDATE funcionarios SET nome='x'",
  'DROP TABLE documentos',
  'INSERT INTO documentos VALUES(1,2,3,4)',
  'PRAGMA query_only=OFF',
  'PRAGMA journal_mode',
  "ATTACH DATABASE ':memory:' AS x",
  'BEGIN TRANSACTION',
  'COMMIT',
  'VACUUM',
  'CREATE TABLE x(y)',
  'EXPLAIN SELECT * FROM documentos',
  'SELECT * FROM documentos; SELECT * FROM funcionarios',
  "SELECT load_extension('x')",
  'SELECT * FROM sqlite_master',
 ])('bloqueia antes de preparar: %s',s=>{
  expect(()=>validateReadQuery(s)).toThrow();
 });

 it('comentários e strings não são instruções; duas instruções reais são',()=>{
  db=createCaseDatabase(SQL);
  const r=query("/* DELETE; PRAGMA */ SELECT 'DROP; -- UPDATE' AS texto FROM funcionarios -- COMMIT\n LIMIT 1;");
  expect(r.error).toBeUndefined();
  expect(r.rows[0][0]).toBe('DROP; -- UPDATE');
  expect(()=>validateReadQuery('SELECT 1;/* comentário */DELETE FROM documentos')).toThrow();
 });

 it('engine também impede escrita se política estrutural for contornada',()=>{
  db=createCaseDatabase(SQL);
  expect(()=>db!.run('DELETE FROM documentos')).toThrow(/readonly/i);
  expect(query('SELECT * FROM documentos').rows).toHaveLength(10);
 });

 it('sintaxe e vazio geram retorno útil',()=>{
  db=createCaseDatabase(SQL);
  expect(query('SELECT FROM').error).toBeTruthy();
  expect(query("SELECT * FROM documentos WHERE id_documento='nada'").rows).toEqual([]);
  expect(query('SELECT coluna_inexistente FROM documentos').error).toBeTruthy();
 });

 it('limita texto, linhas, célula e payload',()=>{
  db=createCaseDatabase(SQL);
  expect(query('SELECT '+' '.repeat(10001)+'1').error).toMatch(/10.000/);
  const many=query('SELECT a.id_movimentacao FROM movimentacoes a CROSS JOIN movimentacoes b');
  expect(many.rows).toHaveLength(500);
  expect(many.truncated).toBe(true);
  const cell=query("SELECT '"+'a'.repeat(4500)+"' AS texto");
  expect(cell.truncated).toBe(true);
  const payload=query("SELECT '"+'b'.repeat(3000)+"' AS texto FROM movimentacoes a CROSS JOIN movimentacoes b");
  expect(payload.truncated).toBe(true);
  expect(JSON.stringify(payload.rows).length).toBeLessThan(LIMITS.payload);
 });
});

describe('validação flexível das missões e veredito com SQLite real',()=>{
 it('M4 aceita JOIN com aliases, ordem invertida e subconsulta correlacionada equivalente',()=>{
  db=createCaseDatabase(SQL);
  expect(evaluateMissionQuery('m4',query('SELECT m.id_movimentacao, f.nome FROM movimentacoes m JOIN funcionarios f ON f.id_funcionario=m.id_funcionario')).matched).toBe(true);
  expect(evaluateMissionQuery('m4',query("SELECT f.cargo, f.nome AS pessoa, m.id_movimentacao AS registro FROM funcionarios f JOIN movimentacoes m ON m.id_funcionario=f.id_funcionario WHERE m.id_documento='DOC-101' ORDER BY m.data_hora DESC")).matched).toBe(true);
  expect(evaluateMissionQuery('m4',query('SELECT m.id_movimentacao, (SELECT nome FROM funcionarios f WHERE f.id_funcionario=m.id_funcionario) AS pessoa FROM movimentacoes m')).matched).toBe(true);
 });

 it('M4 rejeita cartesiano, condição errada, nome isolado e colunas ambíguas',()=>{
  db=createCaseDatabase(SQL);
  for(const sql of [
   'SELECT m.id_movimentacao,f.nome FROM movimentacoes m CROSS JOIN funcionarios f',
   "SELECT m.id_movimentacao,f.nome FROM movimentacoes m JOIN funcionarios f ON f.id_funcionario='FUN-001'",
   'SELECT nome FROM funcionarios',
   'SELECT m.id_movimentacao AS a,m.id_movimentacao AS b,f.nome FROM movimentacoes m JOIN funcionarios f ON f.id_funcionario=m.id_funcionario',
  ]){
   expect(evaluateMissionQuery('m4',query(sql)).matched).toBe(false);
  }
 });

 it('M2 rejeita dados contraditórios e resultados parciais/vazios',()=>{
  db=createCaseDatabase(SQL);
  const good=query("SELECT * FROM movimentacoes WHERE id_documento='DOC-101' AND tipo_evento='retirada'");
  expect(evaluateMissionQuery('m2',good).matched).toBe(true);
  expect(evaluateMissionQuery('m2',{...good,truncated:true}).matched).toBe(false);
  expect(evaluateMissionQuery('m2',{...good,rows:[]}).matched).toBe(false);
 });

 it('veredito exige pistas reunidas e erro não entrega culpado',()=>{
  const valid={suspect:'FUN-002',withdrawalFact:'mov018_0842',timelineFact:'clara_pauta',motiveFact:'valor_divergente'};
  expect(assessVerdict(valid,[]).ok).toBe(false);
  expect(assessVerdict(valid,['contrato','retirada','linha_tempo','autoria','motivacao']).ok).toBe(true);
  const wrong=assessVerdict({...valid,suspect:'FUN-001'},['contrato','retirada','linha_tempo','autoria','motivacao']);
  expect(wrong.ok).toBe(false);
  expect(wrong.errors.join(' ')).not.toContain('Rafael');
 });
});
