import initSqlJs from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url';
import {executeRead} from '../sql/engine';
import {ACADEMY_TABLES,createAcademyDatabase} from './data';
import type {WorkerReply} from '../sql/types';
const send=(r:WorkerReply)=>self.postMessage(r);
async function start(){try{const SQL=await initSqlJs({locateFile:()=>wasmUrl});const db=createAcademyDatabase(SQL);self.onmessage=(e:MessageEvent<{id:number;sql:string}>)=>{if(typeof e.data?.id==='number'&&typeof e.data?.sql==='string')send({kind:'result',result:executeRead(db,e.data.sql,e.data.id,ACADEMY_TABLES)});};send({kind:'ready'});}catch{send({kind:'init-error',error:'O banco de aprendizagem não carregou. Reconecte e confira os arquivos locais.'});}}void start();
