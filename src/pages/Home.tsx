import {Search,Database,FolderCheck} from 'lucide-react';

export default function Home(){
 return (
  <main className="home-page">
   <div className="home-layout">
    <div className="home-content">
     <h1>Resolva mistérios com SQL.</h1>
     <p>
      Aprenda SQL resolvendo casos progressivos. Comece do zero em um escritório cheio de versões conflitantes, avance por missões práticas com banco real e evolua dos primeiros filtros aos cruzamentos entre tabelas.
     </p>
     <div className="home-actions">
      <a className="site-primary" href="#casos">Explorar casos</a>
      <a className="site-secondary" href="#aprender/introducao">Aprender SQL</a>
     </div>
     <ol className="home-steps" aria-label="Como funciona a investigação">
      {[
       {title:'Investigue',text:'Ouça depoimentos, examine objetos e identifique a pergunta certa.',icon:Search},
       {title:'Consulte',text:'Avance por missões reais em SQLite, com ajuda opcional para iniciantes.',icon:Database},
       {title:'Conclua',text:'Registre pistas no dossiê e sustente seu veredito com fatos.',icon:FolderCheck},
      ].map(step=>(
       <li key={step.title}>
        <step.icon size={21} aria-hidden="true"/>
        <h2>{step.title}</h2>
        <p>{step.text}</p>
       </li>
      ))}
     </ol>
    </div>

    <aside className="home-welcome" aria-labelledby="home-welcome-title">
     <div className="home-welcome-logo">
      <img src="/assets/detetive-logo.png" alt=""/>
     </div>
     <h2 id="home-welcome-title">Trilha progressiva por casos.</h2>
     <p>
      Seu primeiro caso já está aberto: um contrato sumiu antes da reunião das 10h e cada missão ensina um novo recurso de SQL até o veredito.
     </p>
     <div className="home-first-case">
      <strong>Caso 01 · O contrato que evaporou</strong>
      <span>Introdutório · SELECT, WHERE, AND, ORDER BY e JOIN</span>
     </div>
     <div className="home-trail-preview">
      <span>Próximos na trilha:</span>
      <small>Caso 02 (GROUP BY / HAVING) · Caso 03 (LEFT JOIN / Subconsultas)</small>
     </div>
    </aside>
   </div>
  </main>
 );
}
