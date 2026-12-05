import parser from 'sqlite-parser';
import type { Database, SqlJsStatic } from 'sql.js';
import {employees,documents,movements} from '../content/case';
import type {Cell,QueryResult} from './types';
export const LIMITS = {sql:10000,rows:500,timeout:3000,cell:4096,payload:262144};
const safeFunctions = new Set(['abs','round','length','lower','upper','trim','ltrim','rtrim','substr','substring','replace','coalesce','ifnull','nullif','date','time','datetime','strftime','julianday','unixepoch','count','sum','avg','min','max','total','typeof','instr','like','glob','printf','format','iif']);
export const CASE_TABLES:readonly string[]=['funcionarios','documentos','movimentacoes'];
export function validateReadQuery(sql:string,tables:readonly string[]=CASE_TABLES):void {
 if(!sql.trim())throw new Error('Escreva uma consulta antes de executar.');
 if(sql.length>LIMITS.sql)throw new Error('A consulta ultrapassa 10.000 caracteres. Simplifique e tente novamente.');
 let ast:Record<string,unknown>;
 try{ast=parser(sql);}catch{throw new Error('Não foi possível entender a consulta. Confira nomes, aspas, parênteses e a sintaxe SQL.');}
 const statements=ast.statement as Record<string,unknown>[]|undefined;
 if(ast.type!=='statement'||ast.variant!=='list'||!statements||statements.length!==1||!['select','compound'].includes(String(statements[0].variant)))throw new Error('Execute uma única consulta de leitura. Alterações, PRAGMA e comandos administrativos não são permitidos.');
 function walk(node:unknown):void {
  if(!node||typeof node!=='object')return;
  if(Array.isArray(node)){node.forEach(walk);return;}
  const n=node as Record<string,unknown>;
  if(n.explain||(n.type==='statement'&&!['select','compound'].includes(String(n.variant))))throw new Error('Somente consultas de leitura são permitidas neste caso.');
  if(n.type==='identifier'&&n.variant==='table'){
   const name=String(n.name).toLowerCase();
   if(!tables.includes(name))throw new Error('Consulte apenas as tabelas deste ambiente: '+tables.join(', ')+'.');
  }
  if(n.type==='function'){
   const name=typeof n.name==='object'&&n.name ? String((n.name as Record<string,unknown>).name).toLowerCase():String(n.name).toLowerCase();
   if(!safeFunctions.has(name))throw new Error('Essa função não está disponível no ambiente de investigação.');
  }
  Object.values(n).forEach(walk);
 }
 walk(statements[0]);
}
export function createCaseDatabase(SQL:SqlJsStatic):Database {
 const db=new SQL.Database();
 db.run(`PRAGMA foreign_keys=ON;
 CREATE TABLE funcionarios(id_funcionario TEXT PRIMARY KEY, nome TEXT NOT NULL UNIQUE, cargo TEXT NOT NULL);
 CREATE TABLE documentos(id_documento TEXT PRIMARY KEY,titulo TEXT NOT NULL,tipo TEXT NOT NULL,id_responsavel TEXT NOT NULL REFERENCES funcionarios(id_funcionario));
 CREATE TABLE movimentacoes(id_movimentacao TEXT PRIMARY KEY,id_funcionario TEXT NOT NULL REFERENCES funcionarios(id_funcionario),id_documento TEXT REFERENCES documentos(id_documento),tipo_evento TEXT NOT NULL CHECK(tipo_evento IN ('acesso','retirada','devolucao')),data_hora TEXT NOT NULL,CHECK(tipo_evento='acesso' OR id_documento IS NOT NULL));`);
 const insert=(sql:string,rows:(string|null)[][])=>{const s=db.prepare(sql);try{rows.forEach(row=>s.run(row));}finally{s.free();}};
 insert('INSERT INTO funcionarios VALUES(?,?,?)',employees.map(e=>[e.id,e.nome,e.cargo]));
 insert('INSERT INTO documentos VALUES(?,?,?,?)',documents.map(d=>[d.id,d.titulo,d.tipo,d.responsavel]));
 insert('INSERT INTO movimentacoes VALUES(?,?,?,?,?)',movements.map(m=>[m.id,m.funcionario,m.documento,m.tipo,m.data_hora]));
 db.run('PRAGMA query_only=ON');
 return db;
}
export function executeRead(db:Database,sql:string,id=1,tables:readonly string[]=CASE_TABLES):QueryResult {
 const started=performance.now();
 const result:QueryResult={id,columns:[],rows:[],truncated:false,elapsed:0};
 try{
  validateReadQuery(sql,tables);
  const s=db.prepare(sql);
  try{
   result.columns=s.getColumnNames();
   if(result.columns.length>64)throw new Error('Selecione até 64 colunas para manter o resultado legível.');
   let bytes=new TextEncoder().encode(JSON.stringify(result.columns)).length;
   while(s.step()){
    if(result.rows.length>=LIMITS.rows){result.truncated=true;break;}
    const row=s.get().map(v=>{
     if(v instanceof Uint8Array){result.truncated=true;return '[conteúdo binário omitido]';}
     if(typeof v==='string'&&v.length>LIMITS.cell){result.truncated=true;return v.slice(0,LIMITS.cell)+'…';}
     return v;
    }) as Cell[];
    const rowBytes=new TextEncoder().encode(JSON.stringify(row)).length;
    if(bytes+rowBytes>LIMITS.payload){result.truncated=true;break;}
    result.rows.push(row);bytes+=rowBytes;
   }
  }finally{s.free();}
 }catch(e){result.error=e instanceof Error?e.message:'Não foi possível executar. Revise a consulta.';result.rows=[];}
 result.elapsed=Math.round(performance.now()-started);
 return result;
}
