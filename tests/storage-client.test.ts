import {afterEach,describe,expect,it,vi} from 'vitest';
import {freshProgress,loadProgress,saveProgress,resetProgress,STORAGE_KEY,type Store} from '../src/game/storage';
import {QueryClient,type WorkerPort} from '../src/sql/client';
import type {WorkerReply} from '../src/sql/types';

function memory():Store {
 const data=new Map<string,string>();
 return {
  getItem:k=>data.get(k)??null,
  setItem:(k,v)=>{data.set(k,v);},
  removeItem:k=>{data.delete(k);},
 };
}

describe('persistência UX-02 e migração de versões antigas',()=>{
 it('reidrata versão 4, missões e pistas válidas; reset preserva outras aplicações',()=>{
  const s=memory();
  s.setItem('outro-app','preservar');
  const p={
   ...freshProgress(),
   started:true,
   completedMissions:['m1' as const,'m2' as const],
   clues:['contrato' as const,'retirada' as const],
   interactions:['helena','impressora'],
   printerInspected:true,
   missionAttempts:{m1:2,m2:1},
   totalQueries:3,
   examplesViewed:['m1' as const],
  };
  expect(saveProgress(s,p)).toBe(true);
  expect(loadProgress(s).progress).toEqual(p);
  expect(resetProgress(s)).toBe(true);
  expect(s.getItem('outro-app')).toBe('preservar');
  expect(loadProgress(s).progress.clues).toEqual([]);
  expect(loadProgress(s).progress.totalQueries).toBe(0);
  expect(loadProgress(s).progress.missionAttempts).toEqual({});
  expect(loadProgress(s).progress.examplesViewed).toEqual([]);
 });

 it('aceita save v4 antigo sem campos de métricas UX-03 mantendo defaults limpos',()=>{
  const s=memory();
  s.setItem(STORAGE_KEY,JSON.stringify({
   version:4,
   caseId:'contrato-001',
   caseVersion:1,
   completedMissions:['m1'],
   clues:['contrato'],
   m3QueryDone:false,
   printerInspected:false,
   interactions:['helena'],
   completed:false,
   started:true,
   guided:true,
   reducedMotion:false,
  }));
  const loaded=loadProgress(s);
  expect(loaded.warning).toBe('');
  expect(loaded.progress.missionAttempts).toEqual({});
  expect(loaded.progress.totalQueries).toBe(0);
  expect(loaded.progress.examplesViewed).toEqual([]);
 });

 it.each([1,2,3])('migra save legado versão %i concluído sem reabrir caso',version=>{
  const s=memory();
  s.setItem(STORAGE_KEY,JSON.stringify({
   version,
   caseId:'contrato-001',
   caseVersion:1,
   evidence:['E1','E2','E3'],
   interactions:['helena','rafael','impressora'],
   hints:2,
   completed:true,
   started:true,
   guided:false,
   reducedMotion:true,
  }));
  const loaded=loadProgress(s);
  expect(loaded.warning).toBe('');
  expect(loaded.progress.version).toBe(4);
  expect(loaded.progress.completed).toBe(true);
  expect(loaded.progress.completedMissions).toEqual(['m1','m2','m3','m4','m5']);
  expect(loaded.progress.clues).toEqual(['contrato','retirada','linha_tempo','autoria','motivacao']);
  expect(loaded.progress.guided).toBe(false);
  expect(loaded.progress.reducedMotion).toBe(true);
 });

 it('migra save legado parcial preservando pistas equivalentes sem crash',()=>{
  const s=memory();
  s.setItem(STORAGE_KEY,JSON.stringify({
   version:3,
   caseId:'contrato-001',
   caseVersion:1,
   evidence:['E1','E3'],
   rawEvidence:['E1','E3'],
   interactions:['helena','impressora'],
   hints:0,
   completed:false,
   started:true,
   guided:true,
   reducedMotion:false,
  }));
  const loaded=loadProgress(s).progress;
  expect(loaded.version).toBe(4);
  expect(loaded.completedMissions).toEqual(['m1','m2']);
  expect(loaded.clues).toEqual(['contrato','retirada','motivacao']);
  expect(loaded.printerInspected).toBe(true);
 });

 it.each([
  '{quebrado',
  JSON.stringify({...freshProgress(),version:99}),
  JSON.stringify({...freshProgress(),clues:['invalida']}),
  JSON.stringify({...freshProgress(),completedMissions:['m99']}),
  JSON.stringify({...freshProgress(),totalQueries:-1}),
  JSON.stringify({...freshProgress(),examplesViewed:['m99']}),
  JSON.stringify({...freshProgress(),completed:true}),
 ])('descarta estado inválido sem travar: %s',raw=>{
  const s=memory();
  s.setItem(STORAGE_KEY,raw);
  expect(loadProgress(s).warning).toBeTruthy();
  expect(loadProgress(s).progress).toEqual(freshProgress());
 });

 it('storage indisponível não impede estado novo nem execução',()=>{
  const s={
   getItem(){throw Error();},
   setItem(){throw Error();},
   removeItem(){throw Error();},
  };
  expect(loadProgress(s).progress.completed).toBe(false);
  expect(saveProgress(s,freshProgress())).toBe(false);
  expect(resetProgress(s)).toBe(false);
 });
});

class Port implements WorkerPort {
 onmessage:WorkerPort['onmessage']=null;
 onerror:WorkerPort['onerror']=null;
 sent:{id:number;sql:string}[]=[];
 terminated=false;
 postMessage(m:{id:number;sql:string}){this.sent.push(m);}
 terminate(){this.terminated=true;}
 emit(reply:WorkerReply){this.onmessage?.({data:reply} as MessageEvent<WorkerReply>);}
}

afterEach(()=>vi.useRealTimers());

describe('contrato assíncrono Worker',()=>{
 it('timeout só após pronto, recria e descarta geração anterior/retorno tardio',async()=>{
  vi.useFakeTimers();
  const ports:Port[]=[];
  const client=new QueryClient(()=>{const p=new Port();ports.push(p);return p;},()=>{},3000);
  expect((await client.run('SELECT 1')).error).toBeTruthy();
  ports[0].emit({kind:'ready'});
  const pending=client.run('SELECT 1');
  const id=ports[0].sent[0].id;
  vi.advanceTimersByTime(3000);
  expect((await pending).error).toMatch(/3 segundos/);
  expect(ports[0].terminated).toBe(true);
  expect(ports).toHaveLength(2);
  ports[0].emit({kind:'ready'});
  expect(client.status).toBe('loading');
  ports[1].emit({kind:'ready'});
  const next=client.run('SELECT 2');
  ports[0].emit({kind:'result',result:{id,columns:[],rows:[],truncated:false,elapsed:1}});
  expect(client.status).toBe('busy');
  const nextId=ports[1].sent[0].id;
  ports[1].emit({kind:'result',result:{id:nextId,columns:['ok'],rows:[[2]],truncated:false,elapsed:1}});
  expect((await next).rows).toEqual([[2]]);
  client.dispose();
 });

 it('falha de inicialização e reconexão têm estados explícitos',()=>{
  const ports:Port[]=[];
  const client=new QueryClient(()=>{const p=new Port();ports.push(p);return p;},()=>{});
  ports[0].emit({kind:'init-error',error:'falha'});
  expect(client.status).toBe('error');
  client.reconnect();
  ports[1].emit({kind:'ready'});
  expect(client.status).toBe('ready');
  client.dispose();
 });
});
