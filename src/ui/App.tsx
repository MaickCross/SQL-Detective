import {useEffect,useRef,useState} from 'react';
import type {ReactNode} from 'react';
import {
 ArrowRight,
 ArrowUpRight,
 Check,
 ChevronRight,
 Clock,
 Coffee,
 Command,
 Database,
 FileText,
 FolderOpen,
 Link2,
 MapPin,
 MessageCircle,
 Play,
 Printer,
 RotateCcw,
 Search,
 Settings,
 Shield,
 Terminal,
 X,
} from 'lucide-react';
import {clueInfo,employees,sceneEmployees,schema,type ClueId} from '../content/case';
import {assessVerdict,verdictQuestions,type Verdict} from '../game/evidence';
import {
 activeMissionId,
 diagnoseSqlError,
 evaluateMissionQuery,
 getMission,
 missionOrder,
 timelineQuickQuestion,
 type MissionId,
 type MissionQueryEvaluation,
} from '../game/missions';
import {freshProgress,loadProgress,resetProgress,saveProgress,type Progress} from '../game/storage';
import {QueryClient,type EngineStatus,type WorkerPort} from '../sql/client';
import type {QueryResult} from '../sql/types';
import {CaseSummary} from './CaseSummary';
import {MissionPanel} from './MissionPanel';

type View='scene'|'sql'|'dossier';

function Modal({title,children,onClose,wide=false}:{title:string;children:ReactNode;onClose:()=>void;wide?:boolean}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{
  const opener=document.activeElement as HTMLElement|null;
  ref.current?.showModal();
  const d=ref.current;
  return()=>{
   d?.close();
   requestAnimationFrame(()=>{
    if(opener?.isConnected)opener.focus();
   });
  };
 },[]);
 return (
  <dialog ref={ref} onCancel={onClose} className={wide?'modal wide':'modal'} aria-label={title}>
   <div className="modal-top">
    <span className="eyebrow">SQL DETECTIVE / ARQUIVO 001</span>
    <button aria-label="Fechar" onClick={onClose} className="icon-button"><X size={20}/></button>
   </div>
   <h2>{title}</h2>
   {children}
  </dialog>
 );
}

function Portrait({name,size='normal'}:{name:string;size?:string}){
 return <div aria-hidden="true" className={`portrait ${name.toLowerCase()} ${size}`}/>;
}

const emptyVerdict:Verdict={suspect:'',withdrawalFact:'',timelineFact:'',motiveFact:''};

export default function App({active=true,launch}:{active?:boolean;launch?:{guided:boolean;token:number}}){
 const [initial]=useState(()=>{
  try{
   return loadProgress(window.localStorage);
  }catch{
   return {
    progress:freshProgress(),
    warning:'Armazenamento indisponível. Você pode jogar, mas o progresso não será salvo.',
   };
  }
 });

 const [progress,setProgress]=useState<Progress>(initial.progress);
 const [viewedMission,setViewedMission]=useState<MissionId>(()=>activeMissionId(initial.progress.completedMissions));
 const [missionPanelOpen,setMissionPanelOpen]=useState(true);
 const [schemaOpen,setSchemaOpen]=useState(false);
 const runGeneration=useRef(0);
 const [warning,setWarning]=useState(initial.warning);
 const [view,setView]=useState<View>('scene');
 const [modal,setModal]=useState<string|null>(null);
 const summaryTrigger=useRef<HTMLButtonElement|null>(null);

 function openSummary(trigger:HTMLButtonElement){
  summaryTrigger.current=trigger;
  setModal('case-summary');
 }
 function closeSummary(){
  setModal(null);
  requestAnimationFrame(()=>summaryTrigger.current?.focus());
 }

 const [status,setStatus]=useState<EngineStatus>('loading');
 const client=useRef<QueryClient|null>(null);
 const [sql,setSql]=useState('');
 const [result,setResult]=useState<QueryResult|null>(null);
 const [queryEvaluation,setQueryEvaluation]=useState<MissionQueryEvaluation|null>(null);
 const [toast,setToast]=useState('');
 const [answer,setAnswer]=useState<Verdict>(emptyVerdict);
 const [errors,setErrors]=useState<string[]>([]);
 const [history,setHistory]=useState<string[]>([]);
 const toastTimer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);

 const notify=(message:string)=>{
  setToast(message);
  clearTimeout(toastTimer.current);
  toastTimer.current=setTimeout(()=>setToast(''),5500);
 };

 useEffect(()=>{
  client.current=new QueryClient(
   ()=>new Worker(new URL('../sql/query.worker.ts',import.meta.url),{type:'module'}) as unknown as WorkerPort,
   setStatus,
  );
  return()=>{
   client.current?.dispose();
   clearTimeout(toastTimer.current);
  };
 },[]);

 useEffect(()=>{
  try{
   if(!saveProgress(window.localStorage,progress)){
    setWarning('Sem salvamento neste navegador. Você pode continuar jogando; mantenha esta página aberta.');
   }
  }catch{
   setWarning('Sem acesso ao armazenamento. O jogo continua, mas o progresso não será salvo.');
  }
 },[progress]);

 useEffect(()=>{
  const listener=(event:KeyboardEvent)=>{
   if(!active)return;
   if(event.altKey&&['1','2','3'].includes(event.key)&&!modal){
    event.preventDefault();
    setView(({1:'scene',2:'sql',3:'dossier'} as Record<string,View>)[event.key]);
   }
  };
  window.addEventListener('keydown',listener);
  return()=>window.removeEventListener('keydown',listener);
 },[modal,active]);

 function touch(id:string){
  setProgress(p=>({...p,interactions:[...new Set([...p.interactions,id])]}));
 }

 function interact(id:string){
  touch(id);
  if(id==='computador'){
   setView('sql');
   return;
  }
  if(id==='impressora'){
   const firstTime=!progress.clues.includes('motivacao');
   setProgress(p=>({
    ...p,
    printerInspected:true,
    clues:p.clues.includes('motivacao')?p.clues:[...p.clues,'motivacao'],
   }));
   if(firstTime)notify('Anotação da impressora registrada no Dossiê.');
  }
  setModal(id);
 }

 async function execute(query=sql){
  const current=client.current;
  if(!current)return;
  const generation=runGeneration.current;
  const targetMission=viewedMission;
  const countedAttempt=query.trim().length>0;

  const response=await current.run(query);
  if(generation!==runGeneration.current)return;
  setResult(response);
  setHistory(h=>[query,...h.filter(q=>q!==query)].slice(0,6));

  const activeId=activeMissionId(progress.completedMissions);
  const evalTarget=targetMission==='m5'&&activeId!=='m5'?activeId:targetMission;
  const evaluation=evaluateMissionQuery(evalTarget,response);
  setQueryEvaluation(evaluation);

  const isM3Done=evaluation.matched&&evalTarget==='m3'&&!progress.m3QueryDone&&!progress.completedMissions.includes('m3');
  const isMissionCompleted=evaluation.matched&&evalTarget!=='m3'&&!progress.completedMissions.includes(evalTarget);

  if(countedAttempt||isM3Done||isMissionCompleted){
   setProgress(p=>{
    const nextAttempts=countedAttempt&&evalTarget!=='m5'
     ?{...p.missionAttempts,[evalTarget]:Math.min(100000,(p.missionAttempts[evalTarget]??0)+1)}
     :p.missionAttempts;
    const nextTotal=countedAttempt?Math.min(100000,p.totalQueries+1):p.totalQueries;
    const nextCompleted=isMissionCompleted
     ?missionOrder.filter(m=>m===evalTarget||p.completedMissions.includes(m))
     :p.completedMissions;
    const nextClues=isMissionCompleted&&evaluation.unlockedClue
     ?[...new Set([...p.clues,evaluation.unlockedClue])]
     :p.clues;
    return {
     ...p,
     missionAttempts:nextAttempts,
     totalQueries:nextTotal,
     m3QueryDone:p.m3QueryDone||isM3Done,
     completedMissions:nextCompleted,
     clues:nextClues,
    };
   });
  }

  if(isMissionCompleted){
   const nextCompleted=missionOrder.filter(m=>m===evalTarget||progress.completedMissions.includes(m));
   const nextActive=activeMissionId(nextCompleted);
   setViewedMission(nextActive);
   notify(`Missão ${getMission(evalTarget).number} concluída · Pista registrada no Dossiê.`);
  }
 }

 function handleViewExample(id:MissionId){
  setProgress(p=>p.examplesViewed.includes(id)?p:{...p,examplesViewed:[...p.examplesViewed,id]});
 }

 function handleAnswerTimeline(optionIndex:number):boolean {
  if(optionIndex!==timelineQuickQuestion.answer)return false;
  setProgress(p=>{
   const nextCompleted=missionOrder.filter(m=>m==='m3'||p.completedMissions.includes(m));
   const nextClues:ClueId[]=p.clues.includes('linha_tempo')?p.clues:[...p.clues,'linha_tempo'];
   return {...p,m3QueryDone:true,completedMissions:nextCompleted,clues:nextClues};
  });
  const nextActive=activeMissionId([...new Set([...progress.completedMissions,'m3' as MissionId])]);
  setViewedMission(nextActive);
  setQueryEvaluation(null);
  notify('Missão 3 concluída · Álibi de Clara confirmado no Dossiê.');
  return true;
 }

 const currentMissionId=activeMissionId(progress.completedMissions);
 const currentMission=getMission(currentMissionId);
 const person=sceneEmployees.find(e=>e.nome.toLowerCase()===modal);
 const started=progress.started;
 const cluesCount=progress.clues.length;

 const begin=(guided:boolean)=>{
  setProgress(p=>({...p,started:true,guided,interactions:[...new Set([...p.interactions,'helena'])]}));
  setModal('intro');
 };

 useEffect(()=>{
  if(launch){
   if(!progress.started)begin(launch.guided);
   else setProgress(p=>({...p,guided:launch.guided}));
  }
 },[launch]);

 useEffect(()=>{
  if(!active)setModal(null);
 },[active]);

 function submitVerdict(){
  const outcome=assessVerdict(answer,progress.clues);
  setErrors(outcome.errors);
  if(outcome.ok){
   setProgress(p=>({
    ...p,
    completed:true,
    completedMissions:[...missionOrder],
   }));
   setModal('epilogue');
   notify('Veredito confirmado! Caso encerrado e arquivado.');
  }
 }

 function restart(){
  clearTimeout(toastTimer.current);
  toastTimer.current=undefined;
  setToast('');
  setWarning('');
  ++runGeneration.current;
  setSchemaOpen(false);
  setMissionPanelOpen(true);
  try{
   resetProgress(window.localStorage);
  }catch{/* aviso de salvamento será tratado pelo efeito */}
  const fresh=freshProgress();
  setProgress(fresh);
  setViewedMission('m1');
  setResult(null);
  setQueryEvaluation(null);
  setSql('');
  setAnswer(emptyVerdict);
  setErrors([]);
  setHistory([]);
  setView('scene');
  setModal(null);
  client.current?.reconnect();
 }

 const nav=[
  {view:'scene' as View,label:'Escritório',icon:MapPin,key:'1'},
  {view:'sql' as View,label:'Computador',icon:Terminal,key:'2'},
  {view:'dossier' as View,label:'Dossiê',icon:FolderOpen,key:'3'},
 ];

 const modalTitle=person
  ?`Ficha de ${person.nome}`
  :({
     intro:'O contrato que evaporou',
     'case-summary':'Resumo do caso',
     arquivo:'O arquivo não esquece.',
     impressora:'Uma revisão ficou para trás.',
     cafe:'Café e outras urgências.',
     verdict:'Veredito Final',
     epilogue:'O que os registros revelaram.',
     settings:'Preferências da investigação',
     reset:'Reiniciar investigação',
    } as Record<string,string>)[modal??'']??'Investigação';

 return (
  <div className={`app ${started&&view==='sql'?'sql-mode':''} ${progress.reducedMotion?'reduce-motion':''}`}>
   <div className="shell">
    <header className="topbar game-controls">
     <a className="game-back" href="#casos">Voltar aos casos</a>
     <div className="top-right">
      {progress.completed?(
       <span className="status done">CASO ENCERRADO</span>
      ):(
       started&&(
        <button
         className="colleague-toggle"
         onClick={()=>{
          if(view==='sql')setMissionPanelOpen(o=>!o);
          else setView('sql');
         }}
         aria-expanded={view==='sql'?missionPanelOpen:undefined}
        >
         <MessageCircle size={17}/>
         {view==='sql'
          ?(missionPanelOpen?`Missão ${currentMission.number} de 5`:`Abrir Missão ${currentMission.number} de 5`)
          :`Missão ${currentMission.number} de 5`}
        </button>
       )
      )}
      <button className="secondary" onClick={e=>openSummary(e.currentTarget)}>Resumo do caso</button>
      <button className="icon-button" aria-label="Preferências" onClick={()=>setModal('settings')}>
       <Settings size={19}/>
      </button>
     </div>
    </header>

    {warning&&<div className="storage-warning" role="status">{warning}</div>}

    <main id="main" tabIndex={-1}>
     {!started?(
      <section className="landing">
       <div className="landing-art"/>
       <div className="landing-shade"/>
       <div className="landing-copy">
        <div className="case-kicker"><span>ARQUIVO 001</span><i/> CASO INTRODUTÓRIO · 5 MISSÕES</div>
        <h1>O contrato<br/>que <em>evaporou.</em></h1>
        <p>09h15. Falta menos de uma hora para a reunião decisiva com o cliente Aurora — e o contrato sumiu.<br/>Ouça a equipe, investigue os registros em SQL e descubra quem está escondendo a verdade.</p>
        <div className="landing-meta">
         <span><Clock size={16}/> 5 MISSÕES PROGRESSIVAS</span>
         <span><Database size={16}/> SELECT · WHERE · AND · ORDER BY · JOIN</span>
        </div>
        <button className="primary large" onClick={()=>begin(true)}>Investigar com orientação <ArrowRight size={19}/></button>
        <button className="text-button" onClick={()=>begin(false)}>Investigar livremente <ArrowUpRight size={16}/></button>
        <div className="landing-note"><span>EXPLORE</span><ChevronRight size={13}/><span>CONSULTE</span><ChevronRight size={13}/><span>CONCLUA</span></div>
       </div>
       <div className="landing-footer">
        <span>16 NOV 2026 · 09H15 · ESCRITÓRIO AURORA</span>
        <span>Aprenda SQL resolvendo casos.</span>
       </div>
      </section>
     ):(
      <>
       <div className="workspace-heading">
        <div>
         <div className="breadcrumb">CENTRAL DE INVESTIGAÇÕES <ChevronRight size={12}/> CASO 001</div>
         <h1>
          {view==='scene'
           ?'Toda história deixa um registro.'
           :view==='sql'
            ?'Consulte os registros para avançar.'
            :'Os fatos sobre a mesa.'}
         </h1>
         <p>
          {view==='scene'
           ?'Converse com a equipe, examine objetos e acompanhe a missão atual.'
           :view==='sql'
            ?'Resolva a pergunta da missão no terminal. Se precisar, abra “Ajuda com SQL” para ver dicas e um exemplo com outros dados.'
            :'Confira as pistas registradas pelas missões e apresente o Veredito Final.'}
         </p>
        </div>
        <button className="secondary compact" onClick={e=>openSummary(e.currentTarget)}>
         <FileText size={16}/> Resumo do caso <ArrowUpRight size={14}/>
        </button>
       </div>

       <div className="workspace-tabs" role="navigation" aria-label="Ambientes do caso">
        {nav.map(n=>(
         <button key={n.view} className={view===n.view?'selected':''} onClick={()=>setView(n.view)}>
          <n.icon size={16}/>{n.label}<kbd>Alt {n.key}</kbd>
         </button>
        ))}
        <span className="tabs-meta">
         CASO 001 <span>/</span> {progress.completed?'ENCERRADO':`MISSÃO ${currentMission.number} DE 5`} <span>/</span> {cluesCount} DE 5 PISTAS
        </span>
       </div>

       {view==='scene'&&(
        <div className="scene-layout">
         <section className="scene-column">
          <div className="scene-frame">
           <img
            src="/assets/escritorio.png"
            alt="Escritório ilustrado com Clara à esquerda, Rafael ao centro, Helena à direita, computador, arquivo e impressora."
           />
           <div className="scene-label">
            <span className="eyebrow">LOCAL DA INVESTIGAÇÃO</span>
            <strong>O escritório</strong>
            <span><MapPin size={12}/> Empresa Aurora · 09h15</span>
           </div>
           <span className="scene-live"><i/> CENA EXPLORÁVEL</span>
           {[
            {id:'clara',name:'Clara',x:24,y:65,icon:MessageCircle},
            {id:'rafael',name:'Rafael',x:61,y:64,icon:MessageCircle},
            {id:'helena',name:'Helena',x:84,y:48,icon:MessageCircle},
            {id:'arquivo',name:'Arquivo',x:42,y:55,icon:FolderOpen},
            {id:'computador',name:'Computador',x:10,y:69,icon:Terminal},
            {id:'impressora',name:'Impressora',x:85,y:79,icon:Printer},
            {id:'cafe',name:'Café',x:40,y:82,icon:Coffee},
           ].map(h=>(
            <button
             key={h.id}
             className={`hotspot ${progress.interactions.includes(h.id)?'visited':''}`}
             style={{left:`${h.x}%`,top:`${h.y}%`}}
             onClick={()=>interact(h.id)}
             aria-label={`Examinar ${h.name}`}
            >
             <h.icon size={14}/><span>{h.name}</span>{progress.interactions.includes(h.id)&&<Check size={11}/>}
            </button>
           ))}
          </div>
          <div className="scene-caption">
           <span><Search size={15}/> Clique em pessoas e objetos para investigar livremente.</span>
           <span>{progress.interactions.length} / 7 INTERAÇÕES</span>
          </div>
         </section>

         <aside className="fieldbook">
          <div className="fieldbook-mentor">
           <img src="/assets/mentor-perfil.png" alt="Seu mentor, de chapéu e sobretudo, com rosto oculto na sombra."/>
           <div><strong>Seu mentor</strong><span>Guia das 5 missões</span></div>
          </div>

          <MissionPanel
           mode="scene"
           progress={progress}
           viewedMission={viewedMission}
           onSelectMission={setViewedMission}
           queryEvaluation={queryEvaluation}
           onLoadExample={q=>{setSql(q);setView('sql');}}
           onViewExample={handleViewExample}
           onAnswerTimeline={handleAnswerTimeline}
           onGoSql={()=>setView('sql')}
           onGoDossier={()=>setView('dossier')}
           onPerson={interact}
           onPrinter={()=>interact('impressora')}
           onOpenVerdict={()=>{setErrors([]);setModal('verdict');}}
          />

          <div className="notebook-note">
           <span>REGRA DE OURO</span>
           <p>Depoimentos são versões. Só os registros do banco e os objetos do escritório comprovam os fatos.</p>
          </div>
         </aside>
        </div>
       )}

       {view==='sql'&&(
        <section className={`sql-layout ${missionPanelOpen?'with-learning':''}`}>
         {missionPanelOpen&&(
          <MissionPanel
           mode="sql"
           progress={progress}
           viewedMission={viewedMission}
           onSelectMission={id=>{setViewedMission(id);setQueryEvaluation(null);}}
           queryEvaluation={queryEvaluation}
           onLoadExample={q=>{
            setSql(q);
            requestAnimationFrame(()=>document.getElementById('sql-editor')?.focus());
           }}
           onViewExample={handleViewExample}
           onAnswerTimeline={handleAnswerTimeline}
           onGoSql={()=>setView('sql')}
           onGoDossier={()=>setView('dossier')}
           onPerson={interact}
           onPrinter={()=>{setView('scene');interact('impressora');}}
           onOpenVerdict={()=>{setView('dossier');setErrors([]);setModal('verdict');}}
           onClose={()=>setMissionPanelOpen(false)}
          />
         )}

         <details className="database-drawer" open={schemaOpen} onToggle={e=>setSchemaOpen(e.currentTarget.open)}>
          <summary>
           <Database size={16}/> Banco completo: tabelas, colunas e relações
           <span>{schemaOpen?'Recolher':'Abrir esquema'}</span>
          </summary>
          <aside className="database-panel">
           <div className="panel-title">
            <span className="eyebrow">BANCO DO CASO</span>
            <Database size={16}/>
           </div>
           <div className="database-name">
            <span className="db-dot"/> arquivo_aurora.db <span className="pill">LEITURA</span>
           </div>
           {schema.map(table=>(
            <details key={table.name} open>
             <summary>
              <Database size={14}/><strong>{table.name}</strong><small>{table.detail}</small>
             </summary>
             <ul>{table.fields.map(f=><li key={f}>{f}</li>)}</ul>
             <button
              className="table-query"
              onClick={()=>{
               const q=`SELECT * FROM ${table.name};`;
               setSql(q);
               void execute(q);
              }}
              disabled={status!=='ready'}
             >
              Explorar tabela <ArrowUpRight size={13}/>
             </button>
            </details>
           ))}
           <div className="relation-note">
            <Link2 size={16}/>
            <p>
             As chaves ligam as tabelas.<br/>
             movimentacoes.id_funcionario → funcionarios.id_funcionario<br/>
             documentos.id_responsavel → funcionarios.id_funcionario<br/>
             movimentacoes.id_documento → documentos.id_documento
            </p>
           </div>
           <p className="muted tiny">
            Datas: 16/11/2026 · fuso −03:00.<br/>
            Acesso genérico pode não ter documento. Retirada e devolução têm.
           </p>
          </aside>
         </details>

         <div className="query-space">
          {!missionPanelOpen&&(
           <div className="mission-collapsed-bar">
            <span>
             <strong>Missão {currentMission.number} de 5:</strong> {currentMission.title}
            </span>
            <button className="secondary compact" onClick={()=>setMissionPanelOpen(true)}>
             Abrir painel da missão
            </button>
           </div>
          )}

          <section className="editor-panel">
           <div className="editor-top">
            <span><Terminal size={16}/> TERMINAL SQL · DIGITE AQUI</span>
            <div className={`engine-state ${status}`} role="status">
             <i/>{status==='ready'?'SQLite conectado':status==='busy'?'Consultando…':status==='loading'?'Preparando banco…':'Banco desconectado'}
            </div>
           </div>
           <label htmlFor="sql-editor" className="sr-only">Editor de consulta SQL</label>
           <div className="code-editor">
            <div className="line-numbers" aria-hidden="true">
             {sql.split('\n').map((_,i)=><span key={i}>{i+1}</span>)}
            </div>
            <textarea
             id="sql-editor"
             placeholder="Escreva sua consulta SQL aqui ou abra Ajuda com SQL no painel ao lado."
             spellCheck={false}
             value={sql}
             onChange={e=>setSql(e.target.value)}
             onKeyDown={e=>{
              if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){
               e.preventDefault();
               void execute();
              }
             }}
             aria-describedby="editor-help"
            />
           </div>
           <div className="editor-footer">
            <span id="editor-help">SQLITE · SOMENTE LEITURA <kbd>Ctrl ↵</kbd></span>
            <div>
             <button className="icon-button" aria-label="Reconectar banco" onClick={()=>client.current?.reconnect()}>
              <RotateCcw size={15}/>
             </button>
             <button className="primary" disabled={status!=='ready'} onClick={()=>void execute()}>
              <Play size={14}/> Executar consulta
             </button>
            </div>
           </div>
          </section>

          <section className="results-panel">
           <div className="panel-title">
            <span className="eyebrow">RESULTADO DA CONSULTA</span>
            {result&&!result.error&&(
             <span className="result-count">
              {result.rows.length} {result.rows.length===1?'linha':'linhas'} · {result.elapsed} ms
             </span>
            )}
           </div>
           {!result?(
            <div className="empty-results">
             <Database size={35}/>
             <h3>Os dados estão à sua disposição.</h3>
             <p>Execute uma consulta para responder à missão atual ou explore as tabelas no esquema acima.</p>
            </div>
           ):result.error?(
            <div className="query-error" role="alert">
             <strong>Vamos revisar essa consulta.</strong>
             <p>{diagnoseSqlError(result.error)}</p>
             <span>Suas pistas continuam registradas no Dossiê.</span>
            </div>
           ):(
            <>
             <div className="results-scroll">
              <table>
               <thead>
                <tr>{result.columns.map((c,i)=><th key={i}>{c}</th>)}</tr>
               </thead>
               <tbody>
                {result.rows.map((row,i)=>(
                 <tr key={i}>
                  {row.map((c,j)=><td key={j}>{c===null?<span className="null">NULL</span>:String(c)}</td>)}
                 </tr>
                ))}
               </tbody>
              </table>
              {result.rows.length===0&&(
               <p className="empty-line">Nenhum registro para esses critérios. Confira os valores e tente novamente.</p>
              )}
             </div>
             {result.truncated&&(
              <p className="truncation" role="status">
               Resultado parcial: limite de linhas, célula ou tamanho atingido. Refine a consulta.
              </p>
             )}
             {queryEvaluation&&(
              <div className={`query-feedback ${queryEvaluation.kind}`} role="status">
               <Search size={16}/>
               <p>{queryEvaluation.message}</p>
              </div>
             )}
            </>
           )}
          </section>

          {history.length>0&&(
           <details className="history">
            <summary>Consultas recentes <span>{history.length}</span></summary>
            {history.map((q,i)=>(
             <button key={i} onClick={()=>setSql(q)} title="Trazer para o editor">{q}</button>
            ))}
           </details>
          )}
         </div>
        </section>
       )}

       {view==='dossier'&&(
        <section className="dossier-layout">
         <div>
          <MissionPanel
           mode="dossier"
           progress={progress}
           viewedMission={viewedMission}
           onSelectMission={setViewedMission}
           queryEvaluation={queryEvaluation}
           onLoadExample={q=>{setSql(q);setView('sql');}}
           onViewExample={handleViewExample}
           onAnswerTimeline={handleAnswerTimeline}
           onGoSql={()=>setView('sql')}
           onGoDossier={()=>setView('dossier')}
           onPerson={interact}
           onPrinter={()=>{setView('scene');interact('impressora');}}
           onOpenVerdict={()=>{setErrors([]);setModal(progress.completed?'epilogue':'verdict');}}
          />

          <div className="section-heading">
           <h2>Pistas registradas <span>{cluesCount} / 5</span></h2>
           <span className="eyebrow">FATOS CONFIRMADOS PELAS MISSÕES</span>
          </div>

          <div className="evidence-grid">
           {progress.clues.map(id=>(
            <article key={id} className="evidence-card">
             <div className={`evidence-visual ${id}`}>
              <span className="pin"/>
              {id==='autoria'?<Portrait name="Rafael" size="evidence-portrait"/>:id==='motivacao'?<Printer size={48}/>:<FileText size={48}/>}
             </div>
             <div className="evidence-copy">
              <span className="eyebrow">{clueInfo[id].kind}</span>
              <h3>{clueInfo[id].title}</h3>
              <span className="evidence-subtitle">{clueInfo[id].subtitle}</span>
              <p>{clueInfo[id].text}</p>
              <footer><Check size={12}/>{clueInfo[id].source}</footer>
             </div>
            </article>
           ))}
           {cluesCount===0&&(
            <div className="empty-dossier">
             <FolderOpen size={36}/>
             <h3>Um dossiê começa com perguntas.</h3>
             <p>As pistas são registradas automaticamente conforme você conclui as 5 missões no Computador e no Escritório.</p>
             <button className="secondary" onClick={()=>setView('sql')}>Ir ao Computador <ArrowRight size={15}/></button>
            </div>
           )}
          </div>

          <div className="section-heading people-heading">
           <h2>Pessoas envolvidas na cena</h2>
           <span className="eyebrow">FICHAS PRINCIPAIS · {employees.length} FUNCIONÁRIOS NO BANCO</span>
          </div>
          <div className="people-grid">
           {sceneEmployees.map(e=>(
            <button key={e.id} className="person-card" onClick={()=>interact(e.nome.toLowerCase())}>
             <Portrait name={e.nome}/>
             <div>
              <span className="eyebrow">{e.id}</span>
              <h3>{e.nome}</h3>
              <p>{e.cargo}</p>
              <span className="open-file">Abrir ficha <ArrowUpRight size={13}/></span>
             </div>
            </button>
           ))}
          </div>
         </div>

         <aside className="report-panel">
          <div className="panel-title">
           <span className="eyebrow">VEREDITO FINAL</span>
           <FileText size={16}/>
          </div>
          <div className="report-seal"><Shield size={39}/></div>
          <h2>{progress.completed?'Caso encerrado.':'Pronto para o veredito?'}</h2>
          <p>
           {progress.completed
            ?'Seu veredito foi confirmado pelos registros e pela anotação encontrada no escritório.'
            :`Você reuniu ${cluesCount} de 5 pistas. Indique o responsável e sustente os fatos descobertos nas missões.`}
          </p>
          <span className="report-tip">Errar o veredito orienta o que revisar sem revelar o culpado e sem apagar seu progresso.</span>
          <button
           className="primary block"
           onClick={()=>{setErrors([]);setModal(progress.completed?'epilogue':'verdict');}}
          >
           {progress.completed?'Ler o desfecho':'Apresentar Veredito Final'} <ArrowUpRight size={16}/>
          </button>
         </aside>
        </section>
       )}
      </>
     )}
    </main>

    <footer className="app-footer">
     <span><span className="small-dot"/> SQL DETECTIVE <span className="footer-sep">/</span> A VERDADE ESTÁ NOS DETALHES.</span>
     <span>PROGRESSO LOCAL · SEM CONTA <Command size={12}/></span>
    </footer>
   </div>

   {toast&&(
    <div className="toast" role="status">
     <Check size={17}/>{toast}
     <button aria-label="Fechar aviso" onClick={()=>setToast('')}><X size={14}/></button>
    </div>
   )}

   {active&&modal&&(
    <Modal
     title={modalTitle}
     onClose={()=>{if(modal==='case-summary')closeSummary();else setModal(null);}}
     wide={modal==='verdict'||modal==='epilogue'}
    >
     {modal==='intro'&&(
      <div className="case-introduction">
       <p className="lead">09h15. Falta menos de uma hora para a reunião decisiva.</p>
       <p>
        O cliente Aurora chega às 10h00 para fechar o contrato do trimestre. Mas, às 09h15, o arquivo físico do contrato desapareceu. Entre murmúrios sobre possível vazamento ou erro escondido antes da assinatura, alguém apontou o último acesso ao arquivo às 09h05 — e uma xícara de café ficou esquecida perto da impressora.
       </p>
       <div className="statement intro-helena-statement">
        <Portrait name="Helena" size="intro-helena-portrait"/>
        <div>
         <span className="eyebrow">HELENA · GESTORA</span>
         <blockquote>
          “O contrato do cliente Aurora sumiu antes da reunião das 10h. Preciso que você ouça as pessoas e confira os registros reais no computador antes de tirarmos conclusões apressadas.”
         </blockquote>
        </div>
       </div>
       <p>Você vai avançar por 5 missões guiadas para reunir os fatos e apresentar seu veredito.</p>
       <button className="primary" onClick={()=>setModal(null)}>
        Começar Missão 1 no escritório <ArrowRight size={16}/>
       </button>
      </div>
     )}

     {person&&(
      <>
       <div className="dossier-file">
        <Portrait name={person.nome} size="large"/>
        <div>
         <span className="file-stamp">PESSOA ENVOLVIDA</span>
         <h3>{person.nome}</h3>
         <dl>
          <dt>Registro</dt><dd>{person.id}</dd>
          <dt>Função</dt><dd>{person.cargo}</dd>
          <dt>Data do caso</dt><dd>16 de novembro de 2026</dd>
         </dl>
        </div>
       </div>
       <h4 className="eyebrow">HISTÓRICO</h4>
       <p>{person.description}</p>
       <div className="statement">
        <MessageCircle size={18}/>
        <div>
         <span className="eyebrow">DEPOIMENTO · VERSÃO DA PESSOA</span>
         <blockquote>“{person.dialogue}”</blockquote>
        </div>
       </div>
       <p className="muted tiny">Depoimentos são alegações. Confira os registros no computador antes de concluir.</p>
       <div className="person-file-actions">
        <button className="secondary" onClick={()=>{touch(person.nome.toLowerCase());setModal(null);}}>
         Voltar à investigação <ArrowRight size={16}/>
        </button>
        <button className="primary" onClick={()=>{touch(person.nome.toLowerCase());setModal(null);setView('sql');}}>
         Conferir dados <Terminal size={16}/>
        </button>
       </div>
      </>
     )}

     {modal==='case-summary'&&(
      <CaseSummary
       clues={progress.clues}
       interactions={progress.interactions}
       completed={progress.completed}
       onClose={closeSummary}
       onEpilogue={()=>setModal('epilogue')}
      />
     )}

     {modal==='arquivo'&&(
      <>
       <p>As pastas estão organizadas por setor. O leitor eletrônico diferencia <strong>acesso ao arquivo</strong>, <strong>retirada</strong> e <strong>devolução</strong> de documentos.</p>
       <p>Os crachás são individuais e os registros estão íntegros. Entrar no arquivo gera um evento de acesso sem documento; retirar ou devolver registra exatamente qual documento saiu ou voltou.</p>
       <div className="paper-note">
        “Quem só olha quem entrou por último quase sempre acusa a pessoa errada.”
        <small>— bilhete de auditoria interna colado na gaveta</small>
       </div>
       <button className="primary" onClick={()=>{setModal(null);setView('sql');}}>
        Consultar movimentações <ArrowRight size={16}/>
       </button>
      </>
     )}

     {modal==='impressora'&&(
      <>
       <p>A impressora está em modo de espera. Na bandeja de saída, uma folha de revisão chama atenção:</p>
       <div className="paper-note">
        Rafael — contrato Aurora:<br/>
        valor divergente da proposta aprovada;<br/>
        revisar antes da assinatura.
        <small>REVISÃO INTERNA · ENCONTRADA NO ESCRITÓRIO</small>
       </div>
       <p>A anotação explica o porquê da pressa: havia um erro de valor no contrato sob responsabilidade de Rafael.</p>
       <div className="success-note">
        <Check size={17}/> Pista de motivação registrada automaticamente no Dossiê.
       </div>
       <div className="hint-actions">
        <button className="secondary" onClick={()=>setModal(null)}>Voltar ao escritório</button>
        <button className="primary" onClick={()=>{setModal(null);setView('dossier');}}>
         Ir ao Dossiê <ArrowRight size={16}/>
        </button>
       </div>
      </>
     )}

     {modal==='cafe'&&(
      <>
       <p>Uma xícara ainda morna ficou ao lado da cafeteira perto da impressora. O bilhete colado na garrafa diz:</p>
       <div className="paper-note">
        “Quem terminar o café faz mais.<br/>
        Não é uma hipótese. É uma regra.”
       </div>
       <p className="muted">Parece suspeito na correria das 09h15, mas não passa de humor corporativo — o mistério está nos registros e na impressora.</p>
      </>
     )}

     {modal==='verdict'&&(
      <>
       <p>Escolha quem retirou o contrato desaparecido e sustente o veredito com os fatos encontrados nas missões.</p>
       <label className="report-field">
        Responsável pelo sumiço do contrato
        <select value={answer.suspect} onChange={e=>setAnswer(a=>({...a,suspect:e.target.value}))}>
         <option value="">Selecione um funcionário</option>
         {employees.map(e=>(
          <option key={e.id} value={e.id}>{e.nome} · {e.cargo}</option>
         ))}
        </select>
       </label>
       {verdictQuestions.map(q=>(
        <label key={q.key} className="report-field">
         {q.label}
         <select value={answer[q.key]} onChange={e=>setAnswer(a=>({...a,[q.key]:e.target.value}))}>
          <option value="">Selecione o fato comprovado</option>
          {q.options.map(opt=>(
           <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
         </select>
        </label>
       ))}
       {errors.length>0&&(
        <div className="report-errors" role="alert">
         <strong>Há pontos a revisar.</strong>
         <ul>{errors.map(e=><li key={e}>{e}</li>)}</ul>
        </div>
       )}
       <div className="hint-actions">
        <button className="secondary" onClick={()=>setModal(null)}>Voltar a investigar</button>
        <button className="primary" onClick={submitVerdict}>
         Confirmar Veredito <ArrowRight size={16}/>
        </button>
       </div>
      </>
     )}

     {modal==='epilogue'&&(
      <>
       <div className="case-closed"><Check size={25}/><span>CASO 001 · ENCERRADO</span></div>
       <p className="lead">O contrato não evaporou. A versão de Rafael é que não resistiu aos dados.</p>
       <p>
        Os registros mostraram que Rafael retirou o contrato DOC-101 às 08h42 (MOV-018) e nunca o devolveu. Clara só entrou no arquivo às 09h05 para pegar a pauta DOC-103 às 09h06 e devolvê-la às 09h08 — e outras movimentações ocorreram depois.
       </p>
       <p>
        Confrontado com o cruzamento dos dados e a anotação da impressora sobre o valor divergente, Rafael admitiu que escondeu o contrato para ganhar tempo antes da reunião das 10h e tentou desviar a atenção para o último acesso de Clara. O contrato foi corrigido a tempo de receber o cliente Aurora.
       </p>
       <div className="learning-recap">
        <span className="eyebrow">PERCURSO DE APRENDIZAGEM</span>
        <dl className="epilogue-metrics" aria-label="Resumo do seu percurso">
         <div>
          <dt>Consultas executadas</dt>
          <dd>{progress.totalQueries}</dd>
         </div>
         <div>
          <dt>Missões SQL sem ver exemplo</dt>
          <dd>{(['m1','m2','m3','m4'] as MissionId[]).filter(id=>!progress.examplesViewed.includes(id)).length} de 4</dd>
         </div>
         <div>
          <dt>Conceitos praticados</dt>
          <dd>SELECT, WHERE, AND, ORDER BY, JOIN</dd>
         </div>
        </dl>
        <small>Quer continuar treinando novos comandos como COUNT, GROUP BY e LEFT JOIN? Visite a Academia em Aprender SQL.</small>
       </div>
       <button className="primary" onClick={()=>{setModal(null);setView('dossier');}}>
        Rever o Dossiê <FolderOpen size={17}/>
       </button>
      </>
     )}

     {modal==='settings'&&(
      <>
       <label className="toggle">
        <input
         type="checkbox"
         checked={progress.guided}
         onChange={e=>setProgress(p=>({...p,guided:e.target.checked}))}
        />
        <span>
         Investigar com orientação
         <small>Mantém dicas contextuais no painel; em cada missão SQL a Ajuda com SQL começa fechada e libera após 2 tentativas.</small>
        </span>
       </label>
       <label className="toggle">
        <input
         type="checkbox"
         checked={progress.reducedMotion}
         onChange={e=>setProgress(p=>({...p,reducedMotion:e.target.checked}))}
        />
        <span>
         Reduzir movimentos
         <small>Desativa efeitos e transições decorativas.</small>
        </span>
       </label>
       <p className="muted">Progresso salvo localmente neste navegador.</p>
       <button className="danger" onClick={()=>setModal('reset')}>
        Reiniciar este caso <RotateCcw size={16}/>
       </button>
      </>
     )}

     {modal==='reset'&&(
      <>
       <p>Reiniciar remove apenas o progresso deste caso. Suas missões concluídas, pistas e conclusão serão apagadas.</p>
       <div className="hint-actions">
        <button className="secondary" onClick={()=>setModal(null)}>Manter investigação</button>
        <button className="danger" onClick={restart}>Confirmar reinício</button>
       </div>
      </>
     )}
    </Modal>
   )}
  </div>
 );
}
