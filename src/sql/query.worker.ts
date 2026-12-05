import initSqlJs from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url';
import {createCaseDatabase,executeRead} from './engine';
import type {WorkerReply} from './types';
const send=(reply:WorkerReply)=>self.postMessage(reply);
async function start(){
 try{
  const SQL=await initSqlJs({locateFile:()=>wasmUrl});
  const db=createCaseDatabase(SQL);
  self.onmessage=(event:MessageEvent<{id:number;sql:string}>)=>{
   if(typeof event.data?.id!=='number'||typeof event.data?.sql!=='string')return;
   send({kind:'result',result:executeRead(db,event.data.sql,event.data.id)});
  };
  send({kind:'ready'});
 }catch(e){send({kind:'init-error',error:'O banco não carregou. Confira os arquivos locais e tente reconectar. '+String(e)});}
}
void start();
