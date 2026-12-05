import {clueInfo,sceneEmployees,type ClueId} from '../content/case';

export function CaseSummary({
 clues,
 interactions,
 completed,
 onClose,
 onEpilogue,
}:{
 clues:ClueId[];
 interactions:string[];
 completed:boolean;
 onClose:()=>void;
 onEpilogue:()=>void;
}){
 const accusation=interactions.includes('rafael');
 return (
  <div className="case-summary">
   <h3>O contrato que evaporou</h3>
   {completed&&<p className="case-summary-status">Caso encerrado</p>}
   <p>Às 09h15, Helena percebeu que o contrato decisivo do cliente Aurora havia desaparecido do arquivo. A reunião começa às 10h00.</p>
   {accusation&&<p>Rafael negou ter retirado o contrato e apontou Clara pelo último acesso ao arquivo às 09h05. Essa é apenas a versão dele — precisa ser testada nos registros.</p>}
   {interactions.includes('clara')&&<p>Clara afirmou que entrou às 09h05 apenas para buscar a pauta da reunião e devolveu o documento às 09h08.</p>}
   <section>
    <h4>Sua missão</h4>
    <p>Avançar pelas 5 missões investigativas para esclarecer o que aconteceu com o contrato e sustentar o Veredito Final com os fatos do banco e do escritório.</p>
   </section>
   <section>
    <h4>Pessoas envolvidas na cena</h4>
    <ul className="case-summary-people">
     {sceneEmployees.map(p=>(
      <li key={p.id}><strong>{p.nome}</strong><span>{p.cargo}</span></li>
     ))}
    </ul>
   </section>
   <section>
    <h4>Pistas registradas ({clues.length} / 5)</h4>
    {clues.length?(
     <ul className="case-summary-findings">
      {clues.map(id=>(
       <li key={id}>
        <strong>{clueInfo[id].title}</strong>
        <p>{clueInfo[id].text}</p>
       </li>
      ))}
     </ul>
    ):(
     <p>Nenhuma pista registrada ainda. Ouça a equipe e comece a Missão 1 no Computador.</p>
    )}
   </section>
   <div className="case-summary-actions">
    <button className="secondary" onClick={onClose}>Voltar à investigação</button>
    {completed&&<button className="primary" onClick={onEpilogue}>Rever desfecho</button>}
   </div>
  </div>
 );
}
