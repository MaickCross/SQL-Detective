import {beforeAll,afterEach,describe,it,expect} from 'vitest';
import initSqlJs from 'sql.js';
import type {Database,SqlJsStatic} from 'sql.js';
import {createRequire} from 'node:module';
import {lessons} from '../src/learning/curriculum';
import {evaluateLesson} from '../src/learning/evaluate';
import {createCaseDatabase,executeRead} from '../src/sql/engine';
import {freshProgress,loadProgress,saveProgress,resetProgress,STORAGE_KEY,type Store} from '../src/game/storage';

let SQL:SqlJsStatic;
let db:Database;

beforeAll(async()=>{
 const require=createRequire(import.meta.url);
 SQL=await initSqlJs({locateFile:()=>require.resolve('sql.js/dist/sql-wasm.wasm')});
});

afterEach(()=>db?.close());

function practice(index:number){
 let query=lessons[index].example;
 for(const change of lessons[index].changes)query=query.replaceAll(change.from,change.to);
 return query;
}
function run(query:string){
 return executeRead(db,query);
}

describe('lições sobre SQLite real, separadas das evidências',()=>{
 lessons.forEach((lesson,index)=>{
  it(lesson.id+': exemplo ensina mas não conclui a prática diferente',()=>{
   db=createCaseDatabase(SQL);
   const r=run(lesson.example);
   expect(r.error).toBeUndefined();
   expect(r.rows.length).toBeGreaterThan(0);
   expect(evaluateLesson(lesson,r).kind).toBe('example');
  });
  it(lesson.id+': prática editada executa e recebe feedback específico',()=>{
   db=createCaseDatabase(SQL);
   const r=run(practice(index));
   expect(r.error).toBeUndefined();
   expect(evaluateLesson(lesson,r)).toEqual({kind:'success',message:lesson.success});
  });
 });

 it('aceita aliases, colunas reordenadas e linhas fora de ordem quando não importa',()=>{
  db=createCaseDatabase(SQL);
  expect(evaluateLesson(lessons[1],run('SELECT cargo AS trabalho,nome AS pessoa FROM funcionarios ORDER BY nome DESC')).kind).toBe('success');
 });

 it('aceita condições reordenadas e relação equivalente sem comparar texto',()=>{
  db=createCaseDatabase(SQL);
  expect(evaluateLesson(lessons[3],run("SELECT * FROM movimentacoes WHERE tipo_evento='devolucao' AND id_documento='DOC-103'")).kind).toBe('success');
  expect(evaluateLesson(lessons[6],run("SELECT f.nome AS pessoa,m.id_movimentacao AS numero FROM funcionarios f JOIN movimentacoes m ON f.id_funcionario=m.id_funcionario WHERE m.id_documento='DOC-101'")).kind).toBe('success');
 });

 it('não aceita prática de condições sem um dos dois critérios',()=>{
  db=createCaseDatabase(SQL);
  for(const query of ["SELECT * FROM movimentacoes WHERE id_documento='DOC-103'","SELECT * FROM movimentacoes WHERE tipo_evento='devolucao'"]){
   expect(evaluateLesson(lessons[3],run(query)).kind).not.toBe('success');
  }
 });

 it('ordenação exige DESC e todos os eventos, não só fatos em qualquer ordem',()=>{
  db=createCaseDatabase(SQL);
  expect(evaluateLesson(lessons[4],run(practice(4).replace('DESC','ASC'))).kind).toBe('order');
  expect(evaluateLesson(lessons[4],run(lessons[4].example)).kind).toBe('example');
 });

 it('explica erro, vazio, colunas faltantes, resultados parciais e critério diferente',()=>{
  db=createCaseDatabase(SQL);
  const lesson=lessons[0];
  expect(evaluateLesson(lesson,run('SELECT FROM')).kind).toBe('error');
  expect(evaluateLesson(lesson,run("SELECT * FROM documentos WHERE id_documento='sem registro'")).kind).toBe('empty');
  expect(evaluateLesson(lesson,run('SELECT titulo FROM documentos')).kind).toBe('columns');
  expect(evaluateLesson(lesson,run("SELECT * FROM documentos WHERE tipo='contrato'")).kind).toBe('different');
  const many=run('SELECT a.id_movimentacao FROM movimentacoes a CROSS JOIN movimentacoes b');
  expect(evaluateLesson(lesson,many).kind).toBe('partial');
 });
});

function memory():Store{
 const m=new Map<string,string>();
 return {getItem:k=>m.get(k)??null,setItem:(k,v)=>{m.set(k,v);},removeItem:k=>{m.delete(k);}};
}

describe('migração UX-02 de saves legados',()=>{
 it('migra formato 1 sem apagar caso, interações ou conclusão válida',()=>{
  const store=memory();
  store.setItem(STORAGE_KEY,JSON.stringify({
   version:1,
   caseId:'contrato-001',
   caseVersion:1,
   evidence:['E1','E2','E3'],
   completed:true,
   started:true,
   guided:true,
   reducedMotion:false,
   interactions:['helena','impressora'],
   hints:8,
  }));
  const loaded=loadProgress(store);
  expect(loaded.warning).toBe('');
  expect(loaded.progress.version).toBe(4);
  expect(loaded.progress.completed).toBe(true);
  expect(loaded.progress.interactions).toEqual(['helena','impressora']);
  expect(loaded.progress.completedMissions).toEqual(['m1','m2','m3','m4','m5']);
 });

 it('salva e reidrata estado v4 com reset isolado',()=>{
  const store=memory();
  store.setItem('outra-app','ficar');
  const p=freshProgress();
  p.completedMissions=['m1'];
  p.clues=['contrato'];
  saveProgress(store,p);
  expect(loadProgress(store).progress).toEqual(p);
  resetProgress(store);
  expect(loadProgress(store).progress.completedMissions).toEqual([]);
  expect(store.getItem('outra-app')).toBe('ficar');
 });
});
