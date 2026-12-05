import {useEffect,useRef,useState} from 'react';
import {Check} from 'lucide-react';
import {freshProgress,loadProgress} from '../game/storage';

const upcomingCases=[
 {
  id:'caso-02',
  level:'Intermediário · Em breve',
  title:'Auditoria no Caixa Central',
  description:'Divergências nos fechamentos diários apontam lançamentos divididos entre turnos. Agrupe valores e identifique onde a conta não fecha.',
  skills:['COUNT','SUM','GROUP BY','HAVING'],
 },
 {
  id:'caso-03',
  level:'Avançado · Em breve',
  title:'O Álibi da Meia-Noite',
  description:'Um acesso noturno sem registro de saída levanta suspeitas. Cruze ausências, subconsultas e classificações para testar cada álibi.',
  skills:['LEFT JOIN','Subconsultas','CASE'],
 },
];

export default function Cases({onStart}:{onStart:(guided:boolean)=>void}){
 const [details,setDetails]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const trigger=useRef<HTMLButtonElement>(null);

 let progress=freshProgress();
 try{progress=loadProgress(localStorage).progress;}catch{/* jogar não depende de storage */}

 const completed=progress.completed;
 const inProgress=progress.started&&!completed;
 const completedCount=progress.completedMissions.length;
 const cardAction=completed?'Rever caso resolvido':inProgress?'Continuar investigação':'Ver detalhes e iniciar';
 const primaryButtonText=completed?'Rever caso resolvido':inProgress?'Continuar investigação':'Investigar com orientação';

 function closeDetails(){
  dialog.current?.close();
  setDetails(false);
  requestAnimationFrame(()=>trigger.current?.focus());
 }

 useEffect(()=>{
  if(details)dialog.current?.showModal();
  else dialog.current?.close();
 },[details]);

 return (
  <main className="catalog-page">
   <h1>Casos</h1>
   <p className="site-lead">
    Aprenda SQL resolvendo mistérios em ordem progressiva. Cada caso combina narrativa e novos conceitos no banco real.
   </p>

   <div className="case-catalog">
    <button
     ref={trigger}
     className={`catalog-card available ${completed?'completed':''}`}
     onClick={()=>setDetails(true)}
     aria-haspopup="dialog"
    >
     <div className="catalog-cover office-cover"/>
     <div className="catalog-copy">
      <div className="catalog-card-top">
       <span className="catalog-difficulty">Introdutório · Caso 01</span>
       {completed&&(
        <span className="catalog-status done">
         <Check size={13} aria-hidden="true"/> Caso concluído
        </span>
       )}
       {inProgress&&(
        <span className="catalog-status progress">
         Em andamento · {completedCount}/5 missões
        </span>
       )}
      </div>
      <h2>O contrato que evaporou</h2>
      <p>
       Um contrato desaparece antes de uma reunião decisiva. Avance por 5 missões para ouvir versões, consultar registros e apontar quem esconde o erro.
      </p>
      <ul className="catalog-skills" aria-label="Competências SQL ensinadas no Caso 01">
       {['SELECT','WHERE','AND','ORDER BY','JOIN'].map(skill=><li key={skill}>{skill}</li>)}
      </ul>
      <span className="catalog-action">{cardAction}</span>
     </div>
    </button>

    {upcomingCases.map(item=>(
     <article
      key={item.id}
      className="catalog-card upcoming"
      aria-label={`${item.title} — indisponível no momento`}
     >
      <div className="catalog-cover future-cover">
       <span className="folder-silhouette" aria-hidden="true"/>
      </div>
      <div className="catalog-copy">
       <span className="catalog-difficulty">{item.level}</span>
       <h2>{item.title}</h2>
       <p>{item.description}</p>
       <ul className="catalog-skills muted-skills" aria-label={`Competências previstas para ${item.title}`}>
        {item.skills.map(skill=><li key={skill}>{skill}</li>)}
       </ul>
       <span className="catalog-unavailable">Indisponível no momento · em breve</span>
      </div>
     </article>
    ))}
   </div>

   {details&&(
    <dialog
     ref={dialog}
     className="case-detail-dialog"
     aria-labelledby="case-detail-title"
     onCancel={e=>{e.preventDefault();closeDetails();}}
     onClose={()=>{setDetails(false);trigger.current?.focus();}}
    >
     <div className="case-detail-top">
      <span>Caso 01 · Investigação introdutória · 5 missões</span>
      <button aria-label="Fechar detalhes do caso" onClick={closeDetails}>Fechar</button>
     </div>
     <h2 id="case-detail-title">O contrato que evaporou</h2>
     <p>
      09h15 no escritório Aurora. O contrato da reunião das 10h00 desapareceu, e alguém apontou o último acesso às 09h05 como culpado. Você vai percorrer 5 missões sequenciais para testar cada versão nos dados reais.
     </p>
     <h3>Competências SQL praticadas</h3>
     <ul>
      <li><strong>SELECT e WHERE:</strong> localizar o contrato desaparecido entre os documentos do escritório.</li>
      <li><strong>WHERE + AND:</strong> filtrar movimentações combinando documento e tipo de evento.</li>
      <li><strong>ORDER BY:</strong> reconstruir a linha do tempo da manhã e desmontar pistas falsas.</li>
      <li><strong>JOIN ... ON:</strong> cruzar movimentações com funcionários para revelar quem retirou o documento.</li>
      <li><strong>Investigação completa:</strong> unir cena, registros e motivação no Veredito Final.</li>
     </ul>
     <p>
      Iniciantes contam com o bloco recolhível “Ajuda com SQL” e exemplos com outros dados em cada missão. Quem já domina SQL pode ir direto às perguntas no terminal.
     </p>
     <div className="case-start-actions">
      <button className="site-primary" onClick={()=>{setDetails(false);onStart(true);}}>
       {primaryButtonText}
      </button>
      <button className="site-secondary" onClick={()=>{setDetails(false);onStart(false);}}>
       Investigar livremente
      </button>
     </div>
    </dialog>
   )}
  </main>
 );
}
