import {basics} from './content-basics';import {patterns} from './content-patterns';import {relations} from './content-relations';import {advanced} from './content-advanced';import {matches} from '../learning/evaluate';import type {QueryResult} from '../sql/types';import type {Lesson} from './model';
export type {Lesson as AcademyLesson,Example} from './model';
const order=['introducao','tipos','sintaxe','colunas','distinct','where','texto','ordem','and','condicoes','not','insert','null','update','delete','limit','agregacoes','min','max','count','sum','avg','like','wildcards','subconsulta','in','between','alias','joins','inner-join','left-join','right-join','full-join','self-join','union','union-all','group','having','exists','any','all','select-into','insert-select','case','null-functions','procedures','comments','operators'];
const content=[...basics,...patterns,...relations,...advanced];
export const academyLessons:Lesson[]=order.map(id=>{const lesson=content.find(l=>l.id===id);if(!lesson)throw Error('Lição ausente: '+id);return lesson;});
export function assessAcademy(lesson:Lesson,result:QueryResult):{ok:boolean;text:string}{
 if(lesson.exercise.mode!=='query')return {ok:false,text:'Esta prática é de interpretação. Escolha uma alternativa e use Conferir resposta; não é preciso executar escrita.'};
 if(result.error)return {ok:false,text:'A consulta não executou. Confira nomes, vírgulas, aspas e a mensagem do editor. Nenhum progresso foi perdido.'};
 if(result.truncated)return {ok:false,text:'Resultado parcial não permite conferir a prática. Refine a consulta e execute novamente.'};
 if(lesson.id==='alias'&&(result.columns.length!==1||result.columns[0].toLowerCase()!=='valor'))return {ok:false,text:'Esta prática pede o cabeçalho valor. Use AS valor depois de preco; isso nomeia o resultado sem alterar o cadastro.'};
 if(matches(result.rows,lesson.expected,!!lesson.ordered))return {ok:true,text:'Prática realizada: o resultado responde ao objetivo. '+lesson.solutionNotes};
 if(!result.rows.length)return {ok:false,text:'Não há linhas para estes critérios. Confira a pergunta da prática e os valores utilizados.'};
 if(lesson.ordered&&matches(result.rows,lesson.expected,false))return {ok:false,text:'As informações estão certas; falta a sequência solicitada. Confira ASC/DESC e os campos de ordenação.'};
 return {ok:false,text:'A consulta é válida para explorar, mas ainda não responde à prática. '+lesson.practice};
}
export function assessComprehension(lesson:Lesson,selected:number|undefined):{ok:boolean;text:string}{if(lesson.exercise.mode!=='comprehension')return {ok:false,text:'Use o editor para esta prática de consulta.'};if(selected===undefined)return {ok:false,text:'Escolha uma alternativa antes de conferir.'};return {ok:selected===lesson.exercise.answer,text:lesson.exercise.feedback[selected]??'Escolha uma das alternativas apresentadas.'};}
