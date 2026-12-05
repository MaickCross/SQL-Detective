import type {ClueId} from '../content/case';

export interface Verdict {
 suspect:string;
 withdrawalFact:string;
 timelineFact:string;
 motiveFact:string;
}

export const verdictQuestions=[
 {
  key:'withdrawalFact' as const,
  label:'1. O que os registros comprovam sobre a retirada do contrato DOC-101?',
  options:[
   {value:'mov018_0842',label:'O contrato foi retirado às 08h42 (MOV-018) e não houve devolução.'},
   {value:'clara_0905',label:'O contrato saiu às 09h05 junto com a última entrada do arquivo.'},
   {value:'never_left',label:'Não houve nenhuma retirada de contrato registrada pela manhã.'},
  ],
  correct:'mov018_0842',
  error:'Revise o registro da retirada do contrato DOC-101: confira o tipo de evento e o horário encontrados nos dados.',
 },
 {
  key:'timelineFact' as const,
  label:'2. Por que o último acesso às 09h05 não sustenta a acusação contra Clara?',
  options:[
   {value:'clara_pauta',label:'A linha do tempo mostra que Clara entrou às 09h05, retirou apenas a pauta (DOC-103) às 09h06 e a devolveu às 09h08.'},
   {value:'no_badge',label:'O registro de 09h05 foi uma falha do leitor sem ligação com nenhum documento.'},
   {value:'last_event',label:'Clara foi o último registro geral da manhã às 09h12, sem devoluções.'},
  ],
  correct:'clara_pauta',
  error:'Revise a linha do tempo ordenada por data_hora entre 09h05 e 09h08 para explicar o que Clara realmente fez.',
 },
 {
  key:'motiveFact' as const,
  label:'3. Que evidência do escritório explica a possível motivação do sumiço?',
  options:[
   {value:'valor_divergente',label:'A anotação na impressora aponta divergência de valor no contrato Aurora antes da assinatura.'},
   {value:'coffee_rule',label:'O bilhete deixado na cafeteira sobre quem termina o café.'},
   {value:'drawer_note',label:'A anotação genérica da gaveta sobre organização do arquivo.'},
  ],
  correct:'valor_divergente',
  error:'Confira a pista encontrada no escritório (impressora) para sustentar a motivação por trás do desaparecimento.',
 },
];

const requiredClues:ClueId[]=['contrato','retirada','linha_tempo','autoria','motivacao'];

export function assessVerdict(verdict:Verdict,clues:ClueId[]):{ok:boolean;errors:string[]}{
 const errors:string[]=[];
 const missingClues=requiredClues.filter(c=>!clues.includes(c));
 if(missingClues.length>0){
  if(missingClues.some(c=>c!=='motivacao')){
   errors.push('Ainda faltam pistas das consultas SQL (missões 1 a 4) para sustentar seu veredito com registros.');
  }
  if(missingClues.includes('motivacao')){
   errors.push('Examine a impressora no Escritório para registrar a anotação de revisão antes de fechar o veredito.');
  }
 }
 if(!verdict.suspect){
  errors.push('Selecione o funcionário responsável pelo desaparecimento do contrato.');
 }else if(verdict.suspect!=='FUN-002'){
  errors.push('O funcionário indicado não corresponde ao registro de retirada do contrato DOC-101. Revise o cruzamento entre movimentações e funcionários.');
 }
 for(const q of verdictQuestions){
  if(verdict[q.key]!==q.correct){
   errors.push(q.error);
  }
 }
 return {ok:errors.length===0,errors};
}
