import {useEffect,useState} from 'react';
import {Check,ChevronRight,HelpCircle,Lightbulb,Lock,Printer,Shield,Terminal,X} from 'lucide-react';
import {sceneEmployees} from '../content/case';
import {activeMissionId,getMission,missionOrder,missions,timelineQuickQuestion,type MissionId,type MissionQueryEvaluation} from '../game/missions';
import type {Progress} from '../game/storage';

const sqlTerms=/(\b(?:SELECT|FROM|WHERE|AND|ORDER BY|DESC|ASC|JOIN|ON|AS|NULL|documentos|movimentacoes|funcionarios|id_documento|id_movimentacao|id_funcionario|id_responsavel|tipo_evento|tipo|data_hora|titulo|nome)\b)/g;

export function HighlightSqlText({text}:{text:string}){
 return <>
  {text.split(sqlTerms).map((part,i)=>(
   i%2?<strong className="mentor-term" key={i}>{part}</strong>:part
  ))}
 </>;
}

function SqlCodeBlock({code}:{code:string}){
 return (
  <pre className="lesson-code">
   <code>
    {code.split(/('(?:[^']|'')*'|\b(?:SELECT|FROM|WHERE|AND|ORDER BY|DESC|ASC|AS|JOIN|ON)\b)/g).map((token,i)=>(
     <span
      key={i}
      className={token.startsWith("'")?'sql-value':/^(SELECT|FROM|WHERE|AND|ORDER BY|DESC|ASC|AS|JOIN|ON)$/.test(token)?'sql-keyword':undefined}
     >
      {token}
     </span>
    ))}
   </code>
  </pre>
 );
}

export interface MissionPanelProps {
 mode:'scene'|'sql'|'dossier';
 progress:Progress;
 viewedMission:MissionId;
 onSelectMission:(id:MissionId)=>void;
 queryEvaluation:MissionQueryEvaluation|null;
 onLoadExample:(sql:string)=>void;
 onViewExample:(id:MissionId)=>void;
 onAnswerTimeline:(optionIndex:number)=>boolean;
 onGoSql:()=>void;
 onGoDossier:()=>void;
 onPerson:(id:string)=>void;
 onPrinter:()=>void;
 onOpenVerdict:()=>void;
 onClose?:()=>void;
}

export function MissionPanel({
 mode,
 progress,
 viewedMission,
 onSelectMission,
 queryEvaluation,
 onLoadExample,
 onViewExample,
 onAnswerTimeline,
 onGoSql,
 onGoDossier,
 onPerson,
 onPrinter,
 onOpenVerdict,
 onClose,
}:MissionPanelProps){
 const currentId=activeMissionId(progress.completedMissions);
 const mission=getMission(mode==='sql'?viewedMission:currentId);
 const isDone=progress.completedMissions.includes(mission.id);
 const [helpOpen,setHelpOpen]=useState(false);
 const [exampleOpen,setExampleOpen]=useState(false);
 const [timelineChoice,setTimelineChoice]=useState<number>();
 const [timelineMsg,setTimelineMsg]=useState('');

 useEffect(()=>{
  setHelpOpen(false);
  setExampleOpen(false);
  setTimelineChoice(undefined);
  setTimelineMsg('');
 },[mission.id]);

 const attempts=progress.missionAttempts[mission.id]??0;
 const helpUnlocked=isDone||progress.completed||attempts>=2;

 const nextUnheard=['rafael','clara','helena']
  .map(id=>sceneEmployees.find(e=>e.nome.toLowerCase()===id))
  .find(e=>e&&!progress.interactions.includes(e.nome.toLowerCase()));
 const showTimelineCheck=mission.id==='m3'&&progress.m3QueryDone&&!progress.completedMissions.includes('m3');

 if(mode==='dossier'){
  return (
   <section className="mission-banner" aria-label="Missão atual">
    <div className="mission-banner-head">
     <span className="mission-pill">
      {progress.completed?'CASO CONCLUÍDO · 5 / 5 MISSÕES':`MISSÃO ${mission.number} DE 5`}
     </span>
     <span className="mission-badge">{mission.badge}</span>
    </div>
    <div className="mission-banner-body">
     <div>
      <h2>{progress.completed?'Todas as missões concluídas':mission.title}</h2>
      <p>
       {progress.completed
        ?'Você reuniu os registros e a motivação para sustentar o caso. O desfecho permanece disponível abaixo.'
        :mission.objective}
      </p>
     </div>
     <div className="mission-banner-actions">
      {progress.completed?(
       <button className="secondary" onClick={onOpenVerdict}>Ler desfecho do caso</button>
      ):mission.id==='m5'?(
       progress.printerInspected?(
        <button className="primary" onClick={onOpenVerdict}>
         Apresentar Veredito Final <ChevronRight size={15}/>
        </button>
       ):(
        <button className="primary" onClick={onPrinter}>
         <Printer size={15}/> Examinar impressora no Escritório
        </button>
       )
      ):(
       <button className="primary" onClick={onGoSql}>
        <Terminal size={15}/> Resolver no Computador
       </button>
      )}
     </div>
    </div>
   </section>
  );
 }

 if(mode==='scene'){
  return (
   <section className="mission-scene-panel" aria-label="Painel de missão atual">
    <div className="mission-steps-row" aria-label="Progresso das missões">
     {missions.map(m=>{
      const done=progress.completedMissions.includes(m.id);
      const active=!progress.completed&&m.id===currentId;
      return (
       <span
        key={m.id}
        className={`mission-dot ${done?'done':''} ${active?'active':''}`}
        title={`Missão ${m.number}: ${m.title}`}
       >
        {done?<Check size={11}/>:m.number}
       </span>
      );
     })}
     <span className="mission-counter">
      {progress.completed?'5 / 5 CONCLUÍDAS':`MISSÃO ${mission.number} DE 5`}
     </span>
    </div>

    <span className="small-tag">{mission.badge}</span>
    <h2>{progress.completed?'Caso encerrado':mission.title}</h2>
    <p>
     {progress.completed
      ?'O contrato foi recuperado e o veredito foi arquivado. Você pode continuar explorando o escritório ou o banco livremente.'
      :mission.objective}
    </p>

    {mission.id==='m1'&&!progress.completed&&(
     <div className="mission-checklist">
      <span className="eyebrow">DEPOIMENTOS DA EQUIPE</span>
      <div className="mission-people-pills">
       {sceneEmployees.map(e=>{
        const heard=progress.interactions.includes(e.nome.toLowerCase());
        return (
         <button
          key={e.id}
          className={`person-pill ${heard?'heard':''}`}
          onClick={()=>onPerson(e.nome.toLowerCase())}
         >
          {heard&&<Check size={12}/>}{e.nome}
         </button>
        );
       })}
      </div>
     </div>
    )}

    {mission.id==='m5'&&!progress.completed&&(
     <div className="mission-checklist">
      <span className="eyebrow">CHECKLIST FINAL</span>
      <ul className="mission-mini-list">
       <li className={progress.printerInspected?'done':''}>
        {progress.printerInspected?<Check size={13}/>:<Printer size={13}/>}
        <span>{progress.printerInspected?'Anotação da impressora registrada':'Examinar a Impressora no escritório'}</span>
       </li>
       <li className={progress.completed?'done':''}>
        <Shield size={13}/>
        <span>Apresentar o Veredito Final no Dossiê</span>
       </li>
      </ul>
     </div>
    )}

    <div className="mission-actions-stack">
     {progress.completed?(
      <button className="primary block" onClick={onGoDossier}>
       Rever Dossiê e desfecho <ChevronRight size={15}/>
      </button>
     ):mission.id==='m1'&&nextUnheard?(
      <>
       <button className="primary block" onClick={()=>onPerson(nextUnheard.nome.toLowerCase())}>
        Ouvir {nextUnheard.nome} <ChevronRight size={15}/>
       </button>
       <button className="secondary block" onClick={onGoSql}>
        Ir ao Computador <Terminal size={15}/>
       </button>
      </>
     ):mission.id==='m5'?(
      progress.printerInspected?(
       <button className="primary block" onClick={onGoDossier}>
        Ir ao Dossiê para o Veredito <ChevronRight size={15}/>
       </button>
      ):(
       <button className="primary block" onClick={onPrinter}>
        <Printer size={15}/> Examinar Impressora
       </button>
      )
     ):(
      <button className="primary block" onClick={onGoSql}>
       <Terminal size={15}/> Ir ao Computador
      </button>
     )}
    </div>
   </section>
  );
 }

 // mode === 'sql'
 return (
  <aside className="learning-panel mission-panel" aria-label="Painel da missão atual">
   <header className="lesson-header">
    <img className="mission-mentor-thumb" src="/assets/mentor-perfil.png" alt="Mentor da investigação"/>
    <div>
     <span className="eyebrow">
      {progress.completed?'CASO CONCLUÍDO · EXPLORAÇÃO LIVRE':`MISSÃO ${mission.number} DE 5 · ${mission.badge.toUpperCase()}`}
     </span>
     <strong>{mission.title}</strong>
    </div>
    {onClose&&(
     <button className="icon-button" onClick={onClose} aria-label="Recolher painel da missão">
      <X size={18}/>
     </button>
    )}
   </header>

   <div className="mission-stepper" role="tablist" aria-label="Etapas da investigação">
    {missions.map(m=>{
     const done=progress.completedMissions.includes(m.id);
     const selected=m.id===mission.id;
     const isCurrent=m.id===currentId;
     return (
      <button
       key={m.id}
       role="tab"
       aria-selected={selected}
       className={`step-chip ${done?'done':''} ${selected?'selected':''} ${isCurrent?'current':''}`}
       onClick={()=>onSelectMission(m.id)}
       title={`Missão ${m.number}: ${m.title}`}
      >
       {done?<Check size={12}/>:m.number}
       <span>M{m.number}</span>
      </button>
     );
    })}
   </div>

   <div className="lesson-body mission-body">
    <p className="mission-narrative"><HighlightSqlText text={mission.objective}/></p>

    {mission.sqlQuestion&&(
     <div className="mission-question-box">
      <span className="eyebrow">PERGUNTA DA MISSÃO</span>
      <p><HighlightSqlText text={mission.sqlQuestion}/></p>
     </div>
    )}

    {isDone&&mission.id!=='m5'&&(
     <div className="mission-done-box" role="status">
      <Check size={16}/>
      <div>
       <strong>Missão {mission.number} concluída</strong>
       {mission.practicedLabel&&<span className="practiced-tag">{mission.practicedLabel}</span>}
       <p>A pista já foi registrada no Dossiê.</p>
       {mission.id!==currentId&&(
        <button className="text-button" onClick={()=>onSelectMission(currentId)}>
         Ir para a Missão {getMission(currentId).number} atual <ChevronRight size={14}/>
        </button>
       )}
      </div>
     </div>
    )}

    {showTimelineCheck&&(
     <section className="timeline-check" aria-label="Confirmação da linha do tempo">
      <h3>Confirme o que os dados mostraram</h3>
      <p>{timelineQuickQuestion.prompt}</p>
      <fieldset>
       <legend className="sr-only">Escolha a leitura correta</legend>
       {timelineQuickQuestion.options.map((opt,idx)=>(
        <label key={opt} className="toggle">
         <input
          type="radio"
          name="timeline-check"
          checked={timelineChoice===idx}
          onChange={()=>{setTimelineChoice(idx);setTimelineMsg('');}}
         />
         <span>{opt}</span>
        </label>
       ))}
      </fieldset>
      <button
       className="primary block"
       onClick={()=>{
        if(timelineChoice===undefined){
         setTimelineMsg('Escolha uma das três opções acima para confirmar.');
         return;
        }
        const ok=onAnswerTimeline(timelineChoice);
        if(!ok)setTimelineMsg(timelineQuickQuestion.retry);
       }}
      >
       Confirmar leitura da linha do tempo
      </button>
      {timelineMsg&&<p className="timeline-retry" role="status">{timelineMsg}</p>}
     </section>
    )}

    {mission.id==='m5'&&(
     <div className="mission-m5-box">
      <p>
       {progress.printerInspected
        ?'Você já encontrou a anotação de divergência na impressora. Agora siga para o Dossiê e apresente o Veredito Final.'
        :'Esta etapa final acontece fora do terminal: volte ao Escritório e examine a Impressora para descobrir a motivação.'}
      </p>
      {progress.printerInspected?(
       <button className="primary block" onClick={onGoDossier}>
        Ir ao Dossiê apresentar Veredito <ChevronRight size={15}/>
       </button>
      ):(
       <button className="primary block" onClick={onPrinter}>
        <Printer size={15}/> Examinar Impressora no Escritório
       </button>
      )}
     </div>
    )}

    {queryEvaluation&&!showTimelineCheck&&mission.id!=='m5'&&(
     <div
      className={`mission-eval ${queryEvaluation.kind}`}
      role="status"
      data-testid="mission-feedback"
     >
      <Lightbulb size={16}/>
      <div>
       <p><HighlightSqlText text={queryEvaluation.message}/></p>
       {queryEvaluation.matched&&mission.practicedLabel&&(
        <span className="practiced-tag">{mission.practicedLabel}</span>
       )}
      </div>
     </div>
    )}

    {mission.help&&(
     <div className="sql-help-box" data-testid="sql-help-box">
      {!helpUnlocked?(
       <button
        type="button"
        className="sql-help-toggle locked"
        disabled
       >
        <Lock size={14}/>
        <span>Ajuda com SQL · tente 2 consultas antes ({Math.min(attempts,2)}/2)</span>
       </button>
      ):(
       <button
        type="button"
        className="sql-help-toggle"
        aria-expanded={helpOpen}
        onClick={()=>setHelpOpen(o=>!o)}
       >
        <HelpCircle size={15}/>
        <span>Ajuda com SQL</span>
        <small>{helpOpen?'Recolher':'Ver dica'}</small>
       </button>
      )}
      {helpUnlocked&&helpOpen&&(
       <div className="sql-help-content">
        <p><HighlightSqlText text={mission.help.concept}/></p>
        <p className="sql-help-tip"><HighlightSqlText text={mission.help.tip}/></p>
        {!exampleOpen?(
         <button
          type="button"
          className="secondary block"
          onClick={()=>{
           setExampleOpen(true);
           onViewExample(mission.id);
          }}
         >
          Ver exemplo com outros dados
         </button>
        ):(
         <>
          <span className="lesson-caption">EXEMPLO COM OUTROS DADOS</span>
          <SqlCodeBlock code={mission.help.exampleSql}/>
          <p className="load-warning">{mission.help.exampleNote}</p>
          <dl className="sql-help-parts">
           {mission.help.parts.map(([term,desc])=>(
            <div key={term}>
             <dt><HighlightSqlText text={term}/></dt>
             <dd><HighlightSqlText text={desc}/></dd>
            </div>
           ))}
          </dl>
          <button
           type="button"
           className="secondary block"
           onClick={()=>onLoadExample(mission.help!.exampleSql)}
          >
           Carregar exemplo no terminal <ChevronRight size={14}/>
          </button>
          <p className="muted tiny">Substitui o texto do terminal sem executar automaticamente.</p>
         </>
        )}
       </div>
      )}
     </div>
    )}
   </div>

   <footer className="lesson-footer mission-footer">
    {mission.id!==currentId&&!progress.completed&&(
     <button className="secondary block" onClick={()=>onSelectMission(currentId)}>
      Voltar à Missão {getMission(currentId).number} atual
     </button>
    )}
    <div className="mission-footer-links">
     <a className="full-lessons-link" href="#aprender/introducao">Abrir lições completas na Academia</a>
     <span>{progress.clues.length} / 5 pistas</span>
    </div>
   </footer>
  </aside>
 );
}
