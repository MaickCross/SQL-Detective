import {academyLessons} from './curriculum';
export const ACADEMY_KEY='sql-detective:academia:v1';
export interface AcademyProgress {version:1;drafts:Record<string,string>;completed:string[]}
export const freshAcademy=():AcademyProgress=>({version:1,drafts:{},completed:[]});
export function readAcademy(storage:Pick<Storage,'getItem'>):{progress:AcademyProgress;warning?:string}{try{const raw=storage.getItem(ACADEMY_KEY);if(!raw)return {progress:freshAcademy()};const p=JSON.parse(raw);const ids=new Set(academyLessons.map(l=>l.id));if(p?.version!==1||!p.drafts||typeof p.drafts!=='object'||Array.isArray(p.drafts)||!Array.isArray(p.completed)||p.completed.some((x:unknown)=>typeof x!=='string'||!ids.has(x))||Object.entries(p.drafts).some(([id,value])=>!ids.has(id)||typeof value!=='string'||value.length>10000))throw Error();return {progress:{version:1,drafts:{...p.drafts},completed:[...new Set<string>(p.completed)]}};}catch{return {progress:freshAcademy(),warning:'Não foi possível recuperar o laboratório. O progresso da investigação não foi alterado.'};}}
export function writeAcademy(storage:Pick<Storage,'setItem'>,progress:AcademyProgress):boolean{try{storage.setItem(ACADEMY_KEY,JSON.stringify(progress));return true;}catch{return false;}}
export function resetAcademy(storage:Pick<Storage,'removeItem'>){storage.removeItem(ACADEMY_KEY);}
