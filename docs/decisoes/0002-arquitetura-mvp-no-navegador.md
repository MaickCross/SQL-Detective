# ADR-0002 — Arquitetura do MVP no navegador

Registro: 2026-11-29, America/Bahia. Status: **aceito pelo usuário** na aprovação
da proposta técnica. Registro documental ainda sujeito à revisão independente.

## Contexto e restrições

Um caso introdutório completo, individual, web para computadores/notebooks, SQL
real apenas de leitura, prazo acadêmico 2026-11-30 sem hora. A faculdade não exige
linguagem. Não há necessidade aprovada de contas, turmas ou autoria docente no MVP.
Escopo e arquitetura aprovados não autorizam código: plano detalhado ainda pendente.

## Opções consideradas

| Opção | Consequências discutidas |
| --- | --- |
| Aplicação no navegador com SQLite/sql.js | Execução SQL real local, sem backend; adequada ao recorte individual; conteúdo acessível ao jogador e progresso local |
| Backend/API com PostgreSQL | Mais infraestrutura e operação; útil para contas, turmas e estado central em evolução futura, sem escolha dessa stack |
| PGlite no navegador | Alternativa PostgreSQL sem servidor; considerada, mas não selecionada |

Não foi registrado benchmark entre engines nem motivo adicional específico para
descartar PGlite. A preferência apresentada foi reduzir infraestrutura para o
MVP acadêmico individual, mantendo execução SQL real e responsabilidades separadas.

## Decisão aceita

- React e TypeScript para o frontend, Vite para desenvolvimento/build.
- CSS para aparência e pequenas animações.
- SQLite via sql.js/WebAssembly no navegador, executado em Web Worker.
- localStorage para progresso do jogo; sem backend ou login no MVP.
- Conteúdo do caso separado da lógica; banco investigativo separado do estado do jogo.
- Responsabilidades: experiência (cena, personagens, objetos, diálogos), investigação
  (descobertas/progresso), consultas (execução, resultados, erros/limites),
  evidências/relatório, persistência e conteúdo. Docs e verificações acompanham a entrega.

Essa organização não define ainda diretórios, contratos de mensagens, schema ou
biblioteca de estado. Worker não deve ser apresentado como garantia de somente leitura.

## Consequências e limites aceitos

Progresso fica somente no navegador e pode se perder quando dados locais forem
limpos; não há sincronização ou recuperação central previstas. Conteúdo, banco e
solução entregues ao navegador são inspecionáveis. Não é avaliação resistente a
manipulação pelo jogador. Esses limites foram explicitados e aceitos pelo usuário.

O [plano detalhado posterior](../plano-execucao.md) propõe bloqueio de escrita,
limites, recuperação e avaliação/evidências. Depois desta decisão-base, o usuário
aprovou três tabelas conceituais; campos e ER estão propostos em
[banco](../banco-de-dados.md), sem schema implementado. Hospedagem, versões, navegadores específicos,
resoluções, exigência de rede contínua e suporte offline continuam em aberto.

Direção do usuário: primeiro concluir MVP funcional; depois evoluir arquitetura
robusta, modular e escalável conforme necessidades, com modularidade básica já no
MVP. Não é promessa de capacidade, autorização de reescrita ou seleção de backend.

## Verificação planejada

Revisar aderência das fontes canônicas a esta decisão. Antes de implementar,
fechar critérios de execução real/leitura, Worker, recuperação, persistência e
ciclo completo do caso; executar verificações somente no escopo autorizado.
Nenhuma dependência foi instalada ou teste de produto executado nesta documentação.

## Fontes oficiais pesquisadas no planejamento

- [React — aplicação do zero](https://react.dev/learn/build-a-react-app-from-scratch)
- [Vite — build](https://vite.dev/guide/build.html)
- [sql.js — projeto e WebAssembly](https://github.com/sql-js/sql.js)
- [MDN — Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers)
- [MDN — localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [PGlite — alternativa considerada](https://pglite.dev/docs/about)

Fontes apoiam características das ferramentas; a seleção e as limitações aceitas
decorrem da discussão com o usuário, não de uma exigência dessas fontes.
