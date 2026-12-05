import {LIMITS} from './engine';
import type {QueryResult,WorkerReply} from './types';
export type EngineStatus='loading'|'ready'|'busy'|'error';
export interface WorkerPort {onmessage:((e:MessageEvent<WorkerReply>)=>void)|null;onerror:((e:Event)=>void)|null;postMessage(message:{id:number;sql:string}):void;terminate():void}
export class QueryClient {
 private worker?:WorkerPort;
 private generation=0;
 private sequence=0;
 private initTimer?:ReturnType<typeof setTimeout>;
 private active?:{id:number;resolve:(r:QueryResult)=>void;timer:ReturnType<typeof setTimeout>};
 status:EngineStatus='loading';
 constructor(private factory:()=>WorkerPort,private onStatus:(s:EngineStatus)=>void,private timeout=LIMITS.timeout){this.start();}
 private setStatus(s:EngineStatus){this.status=s;this.onStatus(s);}
 private fail(error:string){
  if(this.active){clearTimeout(this.active.timer);this.active.resolve({id:this.active.id,columns:[],rows:[],elapsed:0,truncated:false,error});this.active=undefined;}
 }
 private start(){
  this.worker?.terminate();clearTimeout(this.initTimer);
  const generation=++this.generation;this.setStatus('loading');
  try{
   const worker=this.factory();this.worker=worker;
   this.initTimer=setTimeout(()=>{if(generation===this.generation){worker.terminate();this.fail('O banco demorou para iniciar. Reconecte para tentar novamente.');this.setStatus('error');}},15000);
   worker.onmessage=(e)=>{
    if(generation!==this.generation)return;
    const reply=e.data;
    if(reply.kind==='ready'){clearTimeout(this.initTimer);this.setStatus('ready');}
    if(reply.kind==='init-error'){clearTimeout(this.initTimer);this.fail(reply.error);this.setStatus('error');}
    if(reply.kind==='result'&&this.active?.id===reply.result.id){
     clearTimeout(this.active.timer);this.active.resolve(reply.result);this.active=undefined;this.setStatus('ready');
    }
   };
   worker.onerror=()=>{if(generation!==this.generation)return;clearTimeout(this.initTimer);this.fail('A conexão com o banco falhou. Reconecte; suas descobertas continuam salvas.');this.setStatus('error');};
  }catch{this.setStatus('error');}
 }
 run(sql:string):Promise<QueryResult>{
  const id=++this.sequence;
  if(this.status!=='ready'||!this.worker)return Promise.resolve({id,columns:[],rows:[],elapsed:0,truncated:false,error:'Aguarde o banco ficar pronto ou reconecte.'});
  this.setStatus('busy');
  return new Promise(resolve=>{
   const timer=setTimeout(()=>{
    if(this.active?.id!==id)return;
    this.fail('A consulta excedeu 3 segundos. O banco foi restaurado; suas descobertas continuam. Reduza a busca e tente novamente.');
    this.start();
   },this.timeout);
   this.active={id,resolve,timer};
   try{this.worker!.postMessage({id,sql});}catch{this.fail('Não foi possível enviar a consulta. Reconecte para tentar novamente.');this.setStatus('error');}
  });
 }
 reconnect(){this.fail('Consulta interrompida ao reconectar. Suas descobertas foram preservadas.');this.start();}
 dispose(){++this.generation;this.fail('Consulta encerrada.');clearTimeout(this.initTimer);this.worker?.terminate();}
}
