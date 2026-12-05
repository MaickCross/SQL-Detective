import {beforeAll,afterEach,describe,it,expect} from 'vitest';
import initSqlJs,{type Database,type SqlJsStatic} from 'sql.js';
import {createRequire} from 'node:module';
import {documents,employees,movements} from '../src/content/case';
import {assessVerdict} from '../src/game/evidence';
import {activeMissionId,diagnoseSqlError,evaluateMissionQuery,missions,timelineQuickQuestion} from '../src/game/missions';
import {createCaseDatabase,executeRead} from '../src/sql/engine';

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

const run=(sql:string)=>{
 db??=createCaseDatabase(SQL);
 return executeRead(db,sql);
};

describe('Caso 01 turbinado e validação flexível das 5 missões',()=>{
 it('possui 12 funcionários, 10 documentos e 32 movimentações coerentes',()=>{
  expect(employees).toHaveLength(12);
  expect(documents).toHaveLength(10);
  expect(movements).toHaveLength(32);

  // Rafael retirou DOC-101 às 08:42 sem devolução.
  const doc101Movs=movements.filter(m=>m.documento==='DOC-101');
  expect(doc101Movs).toEqual([
   {
    id:'MOV-018',
    funcionario:'FUN-002',
    documento:'DOC-101',
    tipo:'retirada',
    data_hora:'2026-11-16T08:42:00-03:00',
   },
  ]);

  // Clara acessou às 09:05 (último acesso da manhã), retirou e devolveu DOC-103.
  const accesses=movements.filter(m=>m.tipo==='acesso').sort((a,b)=>a.data_hora.localeCompare(b.data_hora));
  expect(accesses[accesses.length-1]).toMatchObject({
   id:'MOV-028',
   funcionario:'FUN-001',
   data_hora:'2026-11-16T09:05:00-03:00',
  });
  const afterClara=movements.filter(m=>m.data_hora>'2026-11-16T09:08:00-03:00');
  expect(afterClara.length).toBeGreaterThanOrEqual(2);
 });

 it('todos os exemplos da Ajuda com SQL usam outros dados, executam no SQLite e não completam a missão',()=>{
  db=createCaseDatabase(SQL);
  for(const m of missions){
   if(!m.help)continue;
   const res=run(m.help.exampleSql);
   expect(res.error).toBeUndefined();
   expect(res.rows.length).toBeGreaterThan(0);
   expect(evaluateMissionQuery(m.id,res).matched).toBe(false);
  }
 });

 it('Missão 1 exige filtro WHERE isolando DOC-101 e dá feedback educativo se amplo',()=>{
  db=createCaseDatabase(SQL);
  const all=evaluateMissionQuery('m1',run('SELECT * FROM documentos;'));
  expect(all.matched).toBe(false);
  expect(all.kind).toBe('incomplete');
  expect(all.message).toContain('10 documentos');

  const contracts=evaluateMissionQuery('m1',run("SELECT * FROM documentos WHERE tipo='contrato';"));
  expect(contracts.matched).toBe(false);
  expect(contracts.kind).toBe('incomplete');

  const missingCol=evaluateMissionQuery('m1',run("SELECT titulo FROM documentos WHERE id_documento='DOC-101';"));
  expect(missingCol.matched).toBe(false);

  const ok=evaluateMissionQuery('m1',run("SELECT id_responsavel AS resp, id_documento AS cod FROM documentos WHERE titulo='Contrato cliente Aurora';"));
  expect(ok.matched).toBe(true);
  expect(ok.unlockedClue).toBe('contrato');
 });

 it('Missão 2 exige filtrar retirada de DOC-101 e rejeita consultas amplas',()=>{
  db=createCaseDatabase(SQL);
  const all=evaluateMissionQuery('m2',run('SELECT * FROM movimentacoes;'));
  expect(all.matched).toBe(false);
  expect(all.kind).toBe('incomplete');

  const onlyRetirada=evaluateMissionQuery('m2',run("SELECT * FROM movimentacoes WHERE tipo_evento='retirada';"));
  expect(onlyRetirada.matched).toBe(false);
  expect(onlyRetirada.kind).toBe('incomplete');

  const ok=evaluateMissionQuery('m2',run("SELECT data_hora, tipo_evento, id_movimentacao FROM movimentacoes WHERE id_documento='DOC-101' AND tipo_evento='retirada';"));
  expect(ok.matched).toBe(true);
  expect(ok.unlockedClue).toBe('retirada');
 });

 it('Missão 3 exige ordenação cronológica e aceita tanto filtro em Clara quanto manhã inteira',()=>{
  db=createCaseDatabase(SQL);
  const unorderedAll=evaluateMissionQuery('m3',run('SELECT id_funcionario, id_documento, tipo_evento, data_hora FROM movimentacoes;'));
  expect(unorderedAll.matched).toBe(false);
  expect(unorderedAll.message).toContain('ORDER BY');

  const unorderedClara=evaluateMissionQuery('m3',run("SELECT id_movimentacao, id_funcionario, id_documento, tipo_evento, data_hora FROM movimentacoes WHERE id_funcionario='FUN-001';"));
  expect(unorderedClara.matched).toBe(false);
  expect(unorderedClara.message).toContain('ORDER BY');

  const onlyClaraOrdered=evaluateMissionQuery('m3',run("SELECT id_movimentacao, id_funcionario, id_documento, tipo_evento, data_hora FROM movimentacoes WHERE id_funcionario='FUN-001' ORDER BY data_hora;"));
  expect(onlyClaraOrdered.matched).toBe(true);

  const okAsc=evaluateMissionQuery('m3',run('SELECT id_funcionario, id_documento, tipo_evento, data_hora FROM movimentacoes ORDER BY data_hora ASC;'));
  expect(okAsc.matched).toBe(true);

  const okDesc=evaluateMissionQuery('m3',run('SELECT f.nome, m.id_documento, m.tipo_evento, m.data_hora FROM movimentacoes m JOIN funcionarios f ON f.id_funcionario=m.id_funcionario ORDER BY m.data_hora DESC;'));
  expect(okDesc.matched).toBe(true);
  expect(timelineQuickQuestion.answer).toBe(0);
 });

 it('Missão 4 exige JOIN válido sem pares contraditórios e associa MOV-018 a Rafael',()=>{
  db=createCaseDatabase(SQL);
  const withoutJoin=evaluateMissionQuery('m4',run("SELECT id_movimentacao, id_funcionario FROM movimentacoes WHERE id_documento='DOC-101';"));
  expect(withoutJoin.matched).toBe(false);
  expect(withoutJoin.message).toContain('JOIN');

  const cartesian=evaluateMissionQuery('m4',run('SELECT m.id_movimentacao, f.nome FROM movimentacoes m CROSS JOIN funcionarios f;'));
  expect(cartesian.matched).toBe(false);
  expect(cartesian.message).toContain('ON');

  const okFiltered=evaluateMissionQuery('m4',run("SELECT m.id_movimentacao, m.id_documento, m.tipo_evento, f.nome FROM movimentacoes m JOIN funcionarios f ON m.id_funcionario=f.id_funcionario WHERE m.id_documento='DOC-101';"));
  expect(okFiltered.matched).toBe(true);
  expect(okFiltered.unlockedClue).toBe('autoria');

  const okWithoutMovId=evaluateMissionQuery('m4',run("SELECT m.id_documento, m.tipo_evento, f.nome FROM movimentacoes m JOIN funcionarios f ON m.id_funcionario=f.id_funcionario WHERE m.id_documento='DOC-101';"));
  expect(okWithoutMovId.matched).toBe(true);
 });

 it('progresso de missão avança de m1 até m5 e veredito valida todas as peças sem entregar resposta',()=>{
  expect(activeMissionId([])).toBe('m1');
  expect(activeMissionId(['m1'])).toBe('m2');
  expect(activeMissionId(['m1','m2'])).toBe('m3');
  expect(activeMissionId(['m1','m2','m3'])).toBe('m4');
  expect(activeMissionId(['m1','m2','m3','m4'])).toBe('m5');

  const fullClues:['contrato','retirada','linha_tempo','autoria','motivacao']=['contrato','retirada','linha_tempo','autoria','motivacao'];
  const wrong=assessVerdict({suspect:'FUN-001',withdrawalFact:'clara_0905',timelineFact:'clara_pauta',motiveFact:'valor_divergente'},fullClues);
  expect(wrong.ok).toBe(false);
  expect(wrong.errors.join(' ')).not.toContain('Rafael');

  const ok=assessVerdict({suspect:'FUN-002',withdrawalFact:'mov018_0842',timelineFact:'clara_pauta',motiveFact:'valor_divergente'},fullClues);
  expect(ok.ok).toBe(true);
 });

 it('diagnoseSqlError traduz erros comuns do SQLite preservando travas de validateReadQuery',()=>{
  expect(diagnoseSqlError('no such column: nome_errado')).toContain('não existe nessa tabela');
  expect(diagnoseSqlError('no such table: usuarios')).toContain('não existe neste banco');
  expect(diagnoseSqlError('ambiguous column name: id_funcionario')).toContain('mais de uma tabela');
  expect(diagnoseSqlError('near "FROM": syntax error')).toContain('Erro de sintaxe perto de "FROM"');
  expect(diagnoseSqlError('unrecognized token: "#"')).toContain('aspas simples');
  expect(diagnoseSqlError('incomplete input')).toContain('incompleta');
  expect(diagnoseSqlError('Somente consultas de leitura são permitidas neste caso.')).toBe('Somente consultas de leitura são permitidas neste caso.');
 });

 it('missões m1–m4 possuem etiqueta compacta de conceito praticado',()=>{
  expect(missions.slice(0,4).map(m=>m.practicedLabel)).toEqual([
   'Praticado: SELECT + WHERE',
   'Praticado: WHERE + AND',
   'Praticado: ORDER BY',
   'Praticado: JOIN',
  ]);
 });
});
