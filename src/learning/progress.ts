export const lessonIds = ['primeira','colunas','filtro','condicoes','ordem','chaves','relacao'] as const;
export type LessonId = typeof lessonIds[number];
export interface LearningState {current:LessonId;completed:LessonId[];attempts:Partial<Record<LessonId,number>>;support:Partial<Record<LessonId,number>>}
export const freshLearning=():LearningState=>({current:'primeira',completed:[],attempts:{},support:{}});
export function validLearning(value:unknown):value is LearningState {
 if(!value||typeof value!=='object')return false;
 const s=value as LearningState;
 const known=(id:unknown)=>typeof id==='string'&&(lessonIds as readonly string[]).includes(id);
 const counts=(v:unknown,max:number)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.entries(v).every(([id,n])=>known(id)&&Number.isInteger(n)&&n>=0&&n<=max);
 return known(s.current)&&Array.isArray(s.completed)&&s.completed.every(known)&&counts(s.attempts,10000)&&counts(s.support,2);
}
