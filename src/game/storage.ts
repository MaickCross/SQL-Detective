import {CASE_ID,CASE_VERSION,clueInfo,interactions,type ClueId} from '../content/case';
import {missionOrder,type MissionId} from './missions';

export const STORAGE_KEY='sql-detective:contrato-001:v1';

export interface Progress {
 version:number;
 caseId:string;
 caseVersion:number;
 completedMissions:MissionId[];
 clues:ClueId[];
 m3QueryDone:boolean;
 printerInspected:boolean;
 interactions:string[];
 completed:boolean;
 started:boolean;
 guided:boolean;
 reducedMotion:boolean;
 missionAttempts:Partial<Record<MissionId,number>>;
 totalQueries:number;
 examplesViewed:MissionId[];
}

const validClues=new Set<string>(Object.keys(clueInfo));
const validMissions=new Set<string>(missionOrder);

export function freshProgress():Progress {
 return {
  version:4,
  caseId:CASE_ID,
  caseVersion:CASE_VERSION,
  completedMissions:[],
  clues:[],
  m3QueryDone:false,
  printerInspected:false,
  interactions:[],
  completed:false,
  started:false,
  guided:true,
  reducedMotion:false,
  missionAttempts:{},
  totalQueries:0,
  examplesViewed:[],
 };
}

export interface Store {
 getItem(key:string):string|null;
 setItem(key:string,value:string):void;
 removeItem(key:string):void;
}

interface LegacyProgress {
 version:number;
 caseId:string;
 caseVersion:number;
 evidence?:string[];
 rawEvidence?:string[];
 interactions:string[];
 hints?:number;
 completed:boolean;
 started:boolean;
 guided:boolean;
 reducedMotion:boolean;
 mentor?:{sawDocuments?:boolean};
}

function migrateLegacy(s:LegacyProgress):Progress {
 if(!Array.isArray(s.evidence)||!s.evidence.every(v=>['E1','E2','E3'].includes(v)))throw new Error('evidências inválidas');
 if(!Array.isArray(s.interactions)||!s.interactions.every(v=>(interactions as readonly string[]).includes(v)))throw new Error('interações inválidas');
 if(['started','completed','guided','reducedMotion'].some(k=>typeof s[k as keyof LegacyProgress]!=='boolean'))throw new Error('flags inválidas');
 if(s.hints!==undefined&&(!Number.isInteger(s.hints)||s.hints<0||s.hints>12))throw new Error('dicas inválidas');
 if(s.completed&&!['E1','E2','E3'].every(e=>s.evidence!.includes(e)))throw new Error('conclusão incompleta');

 const base=freshProgress();
 base.started=s.started;
 base.guided=s.guided;
 base.reducedMotion=s.reducedMotion;
 base.completed=s.completed;
 base.interactions=[...new Set(s.interactions)];

 if(s.completed){
  base.completedMissions=[...missionOrder];
  base.clues=['contrato','retirada','linha_tempo','autoria','motivacao'];
  base.m3QueryDone=true;
  base.printerInspected=true;
  return base;
 }

 const clues=new Set<ClueId>();
 const completedMissions=new Set<MissionId>();
 const hasE1=s.evidence.includes('E1');
 const hasE2=s.evidence.includes('E2');
 const hasE3=s.evidence.includes('E3')||(Array.isArray(s.rawEvidence)&&s.rawEvidence.includes('E3'))||base.interactions.includes('impressora');

 if(s.mentor?.sawDocuments||hasE1||hasE2){
  clues.add('contrato');
  completedMissions.add('m1');
 }
 if(hasE1){
  clues.add('retirada');
  completedMissions.add('m2');
 }
 if(hasE2){
  clues.add('autoria');
  completedMissions.add('m4');
 }
 if(hasE3){
  clues.add('motivacao');
  base.printerInspected=true;
 }

 base.clues=[...clues];
 base.completedMissions=missionOrder.filter(m=>completedMissions.has(m));
 return base;
}

function validAttempts(v:unknown):v is Partial<Record<MissionId,number>>{
 if(!v||typeof v!=='object'||Array.isArray(v))return false;
 return Object.entries(v).every(([k,n])=>validMissions.has(k)&&Number.isInteger(n)&&typeof n==='number'&&n>=0&&n<=100000);
}

export function loadProgress(store:Store):{progress:Progress;warning:string}{
 try{
  const raw=store.getItem(STORAGE_KEY);
  if(!raw)return {progress:freshProgress(),warning:''};
  const parsed=JSON.parse(raw) as Record<string,unknown>;
  if(!parsed||typeof parsed!=='object')throw new Error('formato');
  if(parsed.caseId!==CASE_ID||parsed.caseVersion!==CASE_VERSION)throw new Error('caso');

  if(parsed.version===1||parsed.version===2||parsed.version===3){
   return {progress:migrateLegacy(parsed as unknown as LegacyProgress),warning:''};
  }

  if(parsed.version!==4)throw new Error('versão');
  const s=parsed as unknown as Progress;
  if(
   !Array.isArray(s.completedMissions)||!s.completedMissions.every(v=>typeof v==='string'&&validMissions.has(v))||
   !Array.isArray(s.clues)||!s.clues.every(v=>typeof v==='string'&&validClues.has(v))||
   !Array.isArray(s.interactions)||!s.interactions.every(v=>(interactions as readonly string[]).includes(v))||
   typeof s.m3QueryDone!=='boolean'||
   typeof s.printerInspected!=='boolean'||
   ['started','completed','guided','reducedMotion'].some(k=>typeof s[k as keyof Progress]!=='boolean')||
   (s.completed&&!missionOrder.every(m=>s.completedMissions.includes(m)))||
   (s.missionAttempts!==undefined&&!validAttempts(s.missionAttempts))||
   (s.totalQueries!==undefined&&(!Number.isInteger(s.totalQueries)||s.totalQueries<0||s.totalQueries>100000))||
   (s.examplesViewed!==undefined&&(!Array.isArray(s.examplesViewed)||!s.examplesViewed.every(v=>typeof v==='string'&&validMissions.has(v))))
  ){
   throw new Error('conteúdo');
  }

  return {
   progress:{
    ...freshProgress(),
    ...s,
    version:4,
    completedMissions:[...new Set(s.completedMissions)],
    clues:[...new Set(s.clues)],
    interactions:[...new Set(s.interactions)],
    missionAttempts:s.missionAttempts??{},
    totalQueries:s.totalQueries??0,
    examplesViewed:[...new Set(s.examplesViewed??[])],
   },
   warning:'',
  };
 }catch{
  return {
   progress:freshProgress(),
   warning:'O progresso anterior está indisponível, incompatível ou inválido. Uma investigação nova foi aberta.',
  };
 }
}

export function saveProgress(store:Store,progress:Progress):boolean {
 try{
  store.setItem(STORAGE_KEY,JSON.stringify(progress));
  return true;
 }catch{
  return false;
 }
}

export function resetProgress(store:Store):boolean {
 try{
  store.removeItem(STORAGE_KEY);
  return true;
 }catch{
  return false;
 }
}
