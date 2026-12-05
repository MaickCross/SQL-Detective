import type {Database,SqlJsStatic} from 'sql.js';
import type {Cell} from '../sql/types';
export const ACADEMY_TABLES:readonly string[]=['categorias','produtos','vendas'];
export const tables:{name:string;columns:string[];rows:Cell[][]}[]=[
{name:'categorias',columns:['id','nome'],rows:[[1,'Papelaria'],[2,'Informática'],[3,'Organização'],[4,'Limpeza']]},
{name:'produtos',columns:['id','nome','preco','estoque','id_categoria'],rows:[[1,'Caderno',12.5,20,1],[2,'Caneta',3,50,1],[3,'Mouse',45,8,2],[4,'Teclado',80,0,2],[5,'Pasta',9,15,3],[6,'Etiqueta',5,30,null],[7,'Agenda',25,0,1]]},
{name:'vendas',columns:['id','id_produto','quantidade','data_venda'],rows:[[1,1,2,'2026-11-01'],[2,2,10,'2026-11-02'],[3,3,1,'2026-11-03'],[4,1,3,'2026-11-10'],[5,5,2,'2026-11-11'],[6,2,5,'2026-11-12']]}
];
export function createAcademyDatabase(SQL:SqlJsStatic):Database {
 const db=new SQL.Database();db.run('PRAGMA foreign_keys=ON; CREATE TABLE categorias(id INTEGER PRIMARY KEY,nome TEXT NOT NULL); CREATE TABLE produtos(id INTEGER PRIMARY KEY,nome TEXT NOT NULL,preco REAL NOT NULL,estoque INTEGER NOT NULL,id_categoria INTEGER REFERENCES categorias(id)); CREATE TABLE vendas(id INTEGER PRIMARY KEY,id_produto INTEGER NOT NULL REFERENCES produtos(id),quantidade INTEGER NOT NULL,data_venda TEXT NOT NULL);');
 for(const table of tables){const stmt=db.prepare('INSERT INTO '+table.name+' VALUES('+table.columns.map(()=>'?').join(',')+')');try{for(const row of table.rows)stmt.run(row);}finally{stmt.free();}}
 db.run('PRAGMA query_only=ON');return db;
}
