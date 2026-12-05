import type {Cell,QueryResult} from '../sql/types';
import type {Lesson} from './curriculum';
export interface LessonFeedback {kind:'success'|'example'|'error'|'empty'|'columns'|'order'|'different'|'partial';message:string}
// Compara fatos tipados, aceitando aliases, permutação de colunas e consultas equivalentes.
// Não consulta texto SQL nem declara domínio ou proveniência/antifraude.
export function matches(rows:Cell[][],expected:Cell[][],ordered:boolean):boolean {
 if(rows.length!==expected.length||rows.length===0)return false;
 const width=expected[0].length;if(rows.some(r=>r.length!==width))return false;
 const candidates=expected[0].map((_,col)=>Array.from({length:width},(_,i)=>i).filter(i=>rows.every(row=>expected.some(ref=>ref[col]===row[i]))));
 const compare=(map:number[])=>{
  const a=rows.map(row=>JSON.stringify(map.map(i=>row[i])));const b=expected.map(row=>JSON.stringify(row));
  if(!ordered){a.sort();b.sort();}return a.every((row,i)=>row===b[i]);
 };
 const visit=(map:number[]):boolean=>map.length===width?compare(map):candidates[map.length].some(i=>!map.includes(i)&&visit([...map,i]));
 return visit([]);
}
export function evaluateLesson(lesson:Lesson,result:QueryResult):LessonFeedback {
 if(result.error)return {kind:'error',message:'A consulta não executou. Leia o aviso do terminal, confira os nomes e as aspas do exemplo e tente novamente. '+lesson.trouble};
 if(result.truncated)return {kind:'partial',message:'O resultado foi cortado por um limite. Uma prática precisa do resultado completo. Simplifique a consulta; suas descobertas continuam salvas.'};
 if(result.rows.length===0)return {kind:'empty',message:'A consulta executou, mas não encontrou linhas. Confira o texto entre aspas e se os critérios combinam com a pergunta. '+lesson.trouble};
 if(matches(result.rows,lesson.expected,!!lesson.ordered))return {kind:'success',message:lesson.success};
 if(matches(result.rows,lesson.exampleExpected,!!lesson.ordered))return {kind:'example',message:'Esse é o resultado do exemplo de ensino. Agora faça a alteração indicada na prática e execute sua versão. '+lesson.practice};
 if(result.columns.length!==lesson.expected[0].length)return {kind:'columns',message:'A consulta é válida para explorar, mas a prática pede '+lesson.expected[0].length+' colunas. '+lesson.trouble};
 if(lesson.ordered&&matches(result.rows,lesson.expected,false))return {kind:'order',message:'Você encontrou as linhas certas, mas a sequência está diferente. Use DESC para começar pelo horário mais recente.'};
 return {kind:'different',message:'A consulta é válida para explorar, mas ainda não responde à prática desta lição. '+lesson.trouble};
}
