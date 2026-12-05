import {clueInfo,documents,employees,movements,type ClueId} from '../content/case';
import type {Cell,QueryResult} from '../sql/types';

export type MissionId='m1'|'m2'|'m3'|'m4'|'m5';

export interface MissionHelp {
 concept:string;
 tip:string;
 exampleSql:string;
 exampleNote:string;
 parts:[string,string][];
}

export interface MissionDefinition {
 id:MissionId;
 number:number;
 title:string;
 badge:string;
 practicedLabel?:string;
 objective:string;
 sqlQuestion?:string;
 clueId:ClueId;
 help?:MissionHelp;
}

export const missionOrder:MissionId[]=['m1','m2','m3','m4','m5'];

export const missions:MissionDefinition[]=[
 {
  id:'m1',
  number:1,
  title:'Localizar o contrato desaparecido',
  badge:'Escritório + SELECT / WHERE',
  practicedLabel:'Praticado: SELECT + WHERE',
  objective:'Ouça a equipe no escritório e consulte a tabela documentos usando WHERE para descobrir o código e o responsável pelo contrato do cliente Aurora.',
  sqlQuestion:'Qual é o id_documento e o id_responsavel do contrato do cliente Aurora na tabela documentos?',
  clueId:'contrato',
  help:{
   concept:'SELECT escolhe as colunas visíveis, FROM define a tabela e WHERE filtra apenas as linhas que atendem à condição. Textos vão entre aspas simples.',
   tip:'Consulte documentos filtrando pelo título ou pelo tipo, sem esquecer de incluir id_documento e id_responsavel.',
   exampleSql:"SELECT id_documento, titulo, id_responsavel\nFROM documentos\nWHERE tipo = 'planilha';",
   exampleNote:'Exemplo usando planilhas (outros documentos do escritório). Adapte para encontrar o contrato da Aurora.',
   parts:[
    ['SELECT id_documento, titulo, id_responsavel','Escolhe as colunas necessárias para responder à missão.'],
    ['FROM documentos','Indica a tabela que guarda o catálogo de documentos.'],
    ["WHERE tipo = 'planilha'",'Filtra apenas as linhas onde tipo é planilha. Textos ficam entre aspas simples.'],
   ],
  },
 },
 {
  id:'m2',
  number:2,
  title:'Conferir a retirada do contrato',
  badge:'WHERE + AND',
  practicedLabel:'Praticado: WHERE + AND',
  objective:'Com o código DOC-101 em mãos, filtre movimentacoes combinando o documento e o evento retirada para descobrir se o contrato saiu do arquivo e a que horas.',
  sqlQuestion:'Há alguma retirada registrada para DOC-101 em movimentacoes? Em que horário ela ocorreu?',
  clueId:'retirada',
  help:{
   concept:'AND exige que duas condições sejam verdadeiras na mesma linha. Em movimentacoes, um documento pode ter acesso, retirada e devolucao.',
   tip:'Combine o filtro de id_documento com AND tipo_evento = \'retirada\' para isolar apenas retiradas desse contrato.',
   exampleSql:"SELECT id_movimentacao, id_documento, tipo_evento, data_hora\nFROM movimentacoes\nWHERE id_documento = 'DOC-104'\n  AND tipo_evento = 'retirada';",
   exampleNote:'Exemplo buscando retiradas de DOC-104 (Anexo técnico Aurora). Adapte o código para o contrato desaparecido.',
   parts:[
    ["WHERE id_documento = 'DOC-104'",'Seleciona apenas movimentações daquele documento específico.'],
    ["AND tipo_evento = 'retirada'",'Exige também que o evento seja uma retirada (sem acento em devolucao/retirada).'],
    ['data_hora','Mostra o horário exato no formato ISO 8601 (fuso -03:00).'],
   ],
  },
 },
 {
  id:'m3',
  number:3,
  title:'Reconstruir a linha do tempo da manhã',
  badge:'ORDER BY',
  practicedLabel:'Praticado: ORDER BY',
  objective:'Os registros do banco não vêm em ordem cronológica. Ordene movimentacoes por data_hora para verificar o que Clara realmente fez às 09h05–09h08.',
  sqlQuestion:'Ordene as movimentações da manhã por data_hora (incluindo funcionário, documento e evento) para confirmar o que Clara fez às 09h05–09h08.',
  clueId:'linha_tempo',
  help:{
   concept:'Tabelas não garantem ordem de exibição. ORDER BY organiza as linhas pela coluna escolhida (crescente por padrão, ou DESC para decrescente).',
   tip:'Traga id_funcionario, id_documento, tipo_evento e data_hora de movimentacoes e adicione ORDER BY data_hora (ou ORDER BY data_hora DESC).',
   exampleSql:"SELECT id_movimentacao, id_funcionario, id_documento, tipo_evento, data_hora\nFROM movimentacoes\nWHERE tipo_evento = 'devolucao'\nORDER BY data_hora DESC;",
   exampleNote:'Exemplo ordenando apenas devoluções. Para a missão, remova o filtro de evento para ver a sequência completa com acessos, retiradas e devoluções.',
   parts:[
    ['ORDER BY data_hora','Organiza os registros em sequência cronológica do mais cedo para o mais tarde.'],
    ['DESC (opcional)','Inverte a ordenação para mostrar os eventos mais recentes primeiro.'],
    ['id_documento','Permite conferir qual documento foi retirado e devolvido logo após o acesso de 09h05.'],
   ],
  },
 },
 {
  id:'m4',
  number:4,
  title:'Cruzar o registro com o funcionário',
  badge:'JOIN',
  practicedLabel:'Praticado: JOIN',
  objective:'Sabemos qual registro retirou o contrato às 08h42, mas movimentacoes traz apenas códigos. Use JOIN com funcionarios para revelar o nome da pessoa.',
  sqlQuestion:'Quem é o funcionário associado à retirada do contrato DOC-101? Cruze movimentacoes e funcionarios usando JOIN ... ON.',
  clueId:'autoria',
  help:{
   concept:'JOIN combina colunas de duas tabelas na mesma linha usando uma chave em comum no ON (neste caso, id_funcionario).',
   tip:'Relacione movimentacoes AS m com funcionarios AS f usando ON m.id_funcionario = f.id_funcionario, trazendo id_movimentacao e f.nome.',
   exampleSql:"SELECT m.id_movimentacao, m.id_documento, m.tipo_evento, f.nome\nFROM movimentacoes AS m\nJOIN funcionarios AS f\n  ON m.id_funcionario = f.id_funcionario\nWHERE m.id_documento = 'DOC-102';",
   exampleNote:'Exemplo cruzando movimentações do DOC-102 (Checklist). Adapte o filtro para DOC-101 ou liste o registro de retirada.',
   parts:[
    ['AS m / AS f','Apelidos curtos para evitar repetir os nomes completos das tabelas.'],
    ['JOIN funcionarios AS f','Inclui os dados do cadastro de funcionários na consulta.'],
    ['ON m.id_funcionario = f.id_funcionario','Garante que cada movimentação receba apenas o nome do funcionário dono daquele código.'],
   ],
  },
 },
 {
  id:'m5',
  number:5,
  title:'Motivo na impressora e Veredito Final',
  badge:'Impressora + Veredito no Dossiê',
  objective:'Examine a impressora no escritório para descobrir o que motivou o sumiço do contrato e apresente o Veredito Final no Dossiê.',
  clueId:'motivacao',
 },
];

export const timelineQuickQuestion={
 prompt:'Olhando a sequência ordenada: o que Clara (FUN-001) realmente fez ao entrar às 09h05?',
 options:[
  'Entrou às 09h05, retirou apenas a pauta (DOC-103) às 09h06 e a devolveu às 09h08.',
  'Entrou às 09h05 e retirou o contrato Aurora (DOC-101).',
  'Foi o último registro de toda a manhã no arquivo.',
 ],
 answer:0,
 retry:'Confira as linhas entre 09h05 e 09h08 na tabela ordenada: observe o documento (DOC-103), a devolução às 09h08 e as devoluções de outros colegas após 09h08.',
};

type Role='mov'|'doc'|'title'|'docType'|'emp'|'event'|'date'|'name';
const docTypes=new Set(documents.map(d=>d.tipo));
const docTitles=new Set(documents.map(d=>d.titulo));
const empNames=new Set(employees.map(e=>e.nome));

const domainChecks:Record<Role,(v:Cell)=>boolean>={
 mov:v=>typeof v==='string'&&/^MOV-\d+$/.test(v),
 doc:v=>typeof v==='string'&&/^DOC-\d+$/.test(v),
 title:v=>typeof v==='string'&&docTitles.has(v),
 docType:v=>typeof v==='string'&&docTypes.has(v),
 emp:v=>typeof v==='string'&&/^FUN-\d+$/.test(v),
 event:v=>typeof v==='string'&&['acesso','retirada','devolucao'].includes(v),
 date:v=>typeof v==='string'&&/^2026-11-16T\d{2}:\d{2}:00-03:00$/.test(v),
 name:v=>typeof v==='string'&&empNames.has(v),
};

function detectColumns(result:QueryResult):{cols:Partial<Record<Role,number>>;ambiguous:Role[]}{
 const candidates={} as Record<Role,number[]>;
 for(const role of Object.keys(domainChecks) as Role[]){
  candidates[role]=result.columns.flatMap((_,index)=>{
   const values=result.rows.map(r=>r[index]).filter(v=>v!==null);
   return values.length>0&&values.every(domainChecks[role])?[index]:[];
  });
 }
 const cols:Partial<Record<Role,number>>={};
 const ambiguous:Role[]=[];
 for(const role of Object.keys(domainChecks) as Role[]){
  if(candidates[role].length===1)cols[role]=candidates[role][0];
  else if(candidates[role].length>1)ambiguous.push(role);
 }
 return {cols,ambiguous};
}

export interface MissionQueryEvaluation {
 matched:boolean;
 kind:'success'|'incomplete'|'exploratory'|'error'|'truncated'|'empty';
 message:string;
 unlockedClue?:ClueId;
}

function rowMatchesMovement(row:Cell[],cols:Partial<Record<Role,number>>):boolean {
 const mvId=cols.mov!==undefined?row[cols.mov]:undefined;
 const docId=cols.doc!==undefined?row[cols.doc]:undefined;
 const empId=cols.emp!==undefined?row[cols.emp]:undefined;
 const ev=cols.event!==undefined?row[cols.event]:undefined;
 const dt=cols.date!==undefined?row[cols.date]:undefined;
 const nm=cols.name!==undefined?row[cols.name]:undefined;
 const empFromName=nm!==undefined?employees.find(e=>e.nome===nm)?.id:undefined;
 if(nm!==undefined&&!empFromName)return false;
 return movements.some(m=>{
  if(mvId!==undefined&&m.id!==mvId)return false;
  if(docId!==undefined&&m.documento!==docId)return false;
  if(empId!==undefined&&m.funcionario!==empId)return false;
  if(empFromName!==undefined&&m.funcionario!==empFromName)return false;
  if(ev!==undefined&&m.tipo!==ev)return false;
  if(dt!==undefined&&m.data_hora!==dt)return false;
  return true;
 });
}

function isOrderedByDate(rows:Cell[][],dateCol:number):boolean {
 if(rows.length<=1)return true;
 let asc=true;
 let desc=true;
 for(let i=1;i<rows.length;i++){
  const prev=String(rows[i-1][dateCol]);
  const curr=String(rows[i][dateCol]);
  if(prev>curr)asc=false;
  if(prev<curr)desc=false;
 }
 return asc||desc;
}

export function diagnoseSqlError(rawError:string):string {
 const colMatch=rawError.match(/no such column:\s*([^\s;]+)/i);
 if(colMatch){
  return `A coluna "${colMatch[1]}" não existe nessa tabela. Confira os nomes exatos em “Banco completo: tabelas, colunas e relações”.`;
 }
 const tableMatch=rawError.match(/no such table:\s*([^\s;]+)/i);
 if(tableMatch){
  return `A tabela "${tableMatch[1]}" não existe neste banco. Use funcionarios, documentos ou movimentacoes.`;
 }
 const ambigMatch=rawError.match(/ambiguous column name:\s*([^\s;]+)/i);
 if(ambigMatch){
  return `A coluna "${ambigMatch[1]}" aparece em mais de uma tabela. Indique de qual tabela ela vem (ex.: m.${ambigMatch[1]} ou f.${ambigMatch[1]}).`;
 }
 const nearMatch=rawError.match(/near\s+"([^"]+)":\s*syntax error/i);
 if(nearMatch){
  return `Erro de sintaxe perto de "${nearMatch[1]}". Confira vírgulas, palavras-chave e aspas simples ('texto').`;
 }
 if(/unrecognized token/i.test(rawError)){
  return "Caractere ou texto inválido na consulta. Use aspas simples ('texto') para valores textuais e evite aspas curvas.";
 }
 if(/incomplete input/i.test(rawError)){
  return 'A consulta está incompleta. Confira se fechou todos os parênteses e aspas simples.';
 }
 if(/misuse of aggregate/i.test(rawError)){
  return 'Uso incorreto de função de agregação nesta consulta.';
 }
 return rawError;
}

export function evaluateMissionQuery(missionId:MissionId,result:QueryResult):MissionQueryEvaluation {
 if(result.error){
  return {matched:false,kind:'error',message:diagnoseSqlError(result.error)};
 }
 if(result.truncated){
  return {matched:false,kind:'truncated',message:'Resultado parcial: um limite de linhas ou tamanho foi atingido. Refine sua consulta.'};
 }
 if(result.rows.length===0){
  return {matched:false,kind:'empty',message:'A consulta executou, mas não retornou linhas. Verifique o texto entre aspas e as condições do WHERE.'};
 }

 const {cols,ambiguous}=detectColumns(result);
 if(ambiguous.length>0){
  return {matched:false,kind:'incomplete',message:'Há colunas repetidas ou ambíguas no resultado. Selecione cada informação necessária uma única vez.'};
 }

 if(missionId==='m1'){
  // Verifica se todas as linhas correspondem a documentos reais (com possível join de responsável).
  const allDocs=result.rows.every(row=>documents.some(d=>{
   if(cols.doc!==undefined&&row[cols.doc]!==d.id)return false;
   if(cols.title!==undefined&&row[cols.title]!==d.titulo)return false;
   if(cols.docType!==undefined&&row[cols.docType]!==d.tipo)return false;
   if(cols.emp!==undefined&&row[cols.emp]!==d.responsavel)return false;
   if(cols.name!==undefined&&employees.find(e=>e.id===d.responsavel)?.nome!==row[cols.name])return false;
   return true;
  }));

  if(!allDocs||(cols.doc===undefined&&cols.title===undefined)){
   return {matched:false,kind:'exploratory',message:'Na Missão 1, consulte a tabela documentos e filtre com WHERE para localizar o contrato do cliente Aurora.'};
  }
  if(result.rows.length>=documents.length){
   return {matched:false,kind:'incomplete',message:`Você listou todos os ${result.rows.length} documentos. Use WHERE para filtrar apenas o contrato do cliente Aurora.`};
  }
  if(result.rows.length>1){
   return {matched:false,kind:'incomplete',message:`Sua consulta retornou ${result.rows.length} registros. Refine o WHERE para isolar apenas o "Contrato cliente Aurora".`};
  }
  const hasAurora=result.rows.some(r=>(cols.doc!==undefined&&r[cols.doc]==='DOC-101')||(cols.title!==undefined&&r[cols.title]==='Contrato cliente Aurora'));
  if(!hasAurora){
   return {matched:false,kind:'incomplete',message:'Esse registro não é o contrato desaparecido. Procure pelo "Contrato cliente Aurora" na tabela documentos.'};
  }
  if(cols.doc===undefined||(cols.emp===undefined&&cols.name===undefined)){
   return {matched:false,kind:'incomplete',message:'Você encontrou o contrato, mas inclua o código (id_documento) e o responsável (id_responsavel) nas colunas do SELECT.'};
  }
  return {
   matched:true,
   kind:'success',
   unlockedClue:'contrato',
   message:'Contrato localizado! DOC-101 ("Contrato cliente Aurora") tem o funcionário FUN-002 como responsável. Pista registrada no Dossiê.',
  };
 }

 if(missionId==='m2'){
  const hasMovOrDoc=cols.mov!==undefined||cols.doc!==undefined;
  const allMovs=result.rows.every(row=>rowMatchesMovement(row,cols));
  if(!allMovs||(!hasMovOrDoc&&cols.event===undefined)){
   return {matched:false,kind:'exploratory',message:'Na Missão 2, consulte movimentacoes filtrando pelo contrato DOC-101 e pelo evento retirada.'};
  }
  if(result.rows.length>=15){
   return {matched:false,kind:'incomplete',message:`Você listou ${result.rows.length} movimentações. Use WHERE id_documento = 'DOC-101' AND tipo_evento = 'retirada' para isolar a retirada do contrato.`};
  }
  const hasOtherDocsOrEvents=result.rows.some(r=>(cols.doc!==undefined&&r[cols.doc]!=='DOC-101')||(cols.event!==undefined&&r[cols.event]!=='retirada')||(cols.mov!==undefined&&r[cols.mov]!=='MOV-018'));
  if(hasOtherDocsOrEvents||result.rows.length!==1){
   return {matched:false,kind:'incomplete',message:'Sua consulta ainda mistura outros documentos ou eventos. Combine os critérios com AND para isolar apenas a retirada de DOC-101.'};
  }
  if(!hasMovOrDoc||cols.event===undefined||cols.date===undefined){
   return {matched:false,kind:'incomplete',message:'Você achou o registro de DOC-101, mas exiba também id_movimentacao (ou id_documento), tipo_evento e data_hora.'};
  }
  return {
   matched:true,
   kind:'success',
   unlockedClue:'retirada',
   message:'Retirada confirmada! Registro MOV-018 mostra retirada de DOC-101 às 08h42, sem devolução na manhã. Pista registrada no Dossiê.',
  };
 }

 if(missionId==='m3'){
  const hasPerson=cols.emp!==undefined||cols.name!==undefined;
  const dateCol=cols.date;
  const eventCol=cols.event;
  const docCol=cols.doc;
  if(dateCol===undefined||eventCol===undefined||docCol===undefined||!hasPerson){
   return {matched:false,kind:'incomplete',message:'Para reconstruir a linha do tempo, inclua funcionário (id_funcionario ou nome), id_documento, tipo_evento e data_hora.'};
  }
  const allMovs=result.rows.every(row=>rowMatchesMovement(row,cols));
  if(!allMovs){
   return {matched:false,kind:'exploratory',message:'As linhas precisam vir diretamente da relação válida de movimentacoes.'};
  }
  if(!isOrderedByDate(result.rows,dateCol)){
   return {matched:false,kind:'incomplete',message:'Os horários apareceram fora de ordem. Adicione ORDER BY data_hora (ou ORDER BY data_hora DESC) para ver a sequência correta.'};
  }
  const matchClara=(r:Cell[])=>(cols.emp!==undefined?r[cols.emp]==='FUN-001':r[cols.name!]==='Clara');
  const hasClaraAccess=result.rows.some(r=>matchClara(r)&&r[eventCol]==='acesso'&&String(r[dateCol]).includes('09:05'));
  const hasClaraRetirada=result.rows.some(r=>matchClara(r)&&r[docCol]==='DOC-103'&&r[eventCol]==='retirada');
  const hasClaraDevolucao=result.rows.some(r=>matchClara(r)&&r[docCol]==='DOC-103'&&r[eventCol]==='devolucao');
  if(!hasClaraAccess||!hasClaraRetirada||!hasClaraDevolucao){
   return {matched:false,kind:'incomplete',message:'Sua consulta precisa mostrar os três eventos de Clara (entrada às 09h05, retirada e devolução da pauta DOC-103 às 09h06–09h08) ordenados por data_hora.'};
  }
  return {
   matched:true,
   kind:'success',
   message:'Linha do tempo ordenada! Confira os horários entre 09h05 e 09h08 e responda à confirmação rápida no painel da missão.',
  };
 }

 if(missionId==='m4'){
  if(cols.name===undefined){
   if(cols.emp!==undefined){
    return {matched:false,kind:'incomplete',message:'Você trouxe apenas o código do funcionário (como FUN-002). Use JOIN funcionarios para buscar o nome da pessoa.'};
   }
   return {matched:false,kind:'exploratory',message:'Use JOIN entre movimentacoes e funcionarios para associar o registro de retirada ao nome da pessoa.'};
  }
  if(cols.mov===undefined&&!(cols.doc!==undefined&&cols.event!==undefined)){
   return {matched:false,kind:'incomplete',message:'Inclua id_movimentacao (ou id_documento e tipo_evento) junto com nome para ligar o registro da retirada à pessoa.'};
  }
  const consistent=result.rows.every(row=>rowMatchesMovement(row,cols));
  if(!consistent){
   return {matched:false,kind:'incomplete',message:'A junção associou registros a funcionários incompatíveis (produto cartesiano ou ON incorreto). Confira ON m.id_funcionario = f.id_funcionario.'};
  }
  const hasRafaelWithdrawal=result.rows.some(row=>{
   if(row[cols.name!]!=='Rafael')return false;
   if(cols.mov!==undefined)return row[cols.mov]==='MOV-018';
   return row[cols.doc!]==='DOC-101'&&row[cols.event!]==='retirada';
  });
  if(!hasRafaelWithdrawal){
   return {matched:false,kind:'incomplete',message:'O JOIN está válido, mas o resultado não contém a retirada do contrato DOC-101 (MOV-018). Ajuste o filtro WHERE.'};
  }
  return {
   matched:true,
   kind:'success',
   unlockedClue:'autoria',
   message:'Identidade revelada! O cruzamento associa MOV-018 diretamente a Rafael, contradizendo o depoimento dele. Pista registrada no Dossiê.',
  };
 }

 return {
  matched:false,
  kind:'exploratory',
  message:'Consulta executada. As investigações SQL das missões 1 a 4 já foram concluídas; examine a impressora no Escritório e apresente o Veredito no Dossiê.',
 };
}

export function activeMissionId(completedMissions:MissionId[]):MissionId {
 for(const id of missionOrder){
  if(!completedMissions.includes(id))return id;
 }
 return 'm5';
}

export function getMission(id:MissionId):MissionDefinition {
 return missions.find(m=>m.id===id)??missions[0];
}

export function getClue(id:ClueId){
 return clueInfo[id];
}
