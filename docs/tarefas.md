# Tarefas e critérios

**Estado atual — UX-02:** reformulação do fluxo investigativo e do caso implementada pelo programador, aguardando revisão independente. Os pareceres [0006](revisoes/0006-aprovacao-mvp.md) (MVP anterior) e [0007](revisoes/0007-ux-ensino-sql.md) (UX-01) permanecem históricos para seus respectivos estados.


## UX-03 — Melhorias pedagógicas (trava de 2 tentativas, 2 camadas, diagnóstico e resumo no Epílogo)

Escopo autorizado pelo usuário:
- `Ajuda com SQL` começa sempre fechada em `m1`–`m4`, bloqueada até 2 tentativas (`0/2`, `1/2`), liberando Camada 1 (dica conceitual) e depois Camada 2 (`Ver exemplo com outros dados`).
- Diagnóstico amigável em português para erros comuns do SQLite (`no such column`, `no such table`, `syntax error`, `unrecognized token`, `ambiguous column name`, `incomplete input`), mantendo todas as travas de `validateReadQuery` intactas.
- Etiqueta curta `Praticado: ...` sem poluir com parágrafos extras, e bloco discreto no Epílogo com `Consultas executadas`, `Missões SQL sem ver exemplo` (`X de 4`) e conceitos praticados, zerados no `restart()`.

## UX-02 — Fluxo unificado em 5 missões, caso turbinado e vitrine futura

Escopo autorizado pelo usuário:
- Preservar 100% das imagens existentes, retratos/hotspots da cena, `src/sql/engine.ts` e a independência de `src/pages/Academy.tsx` (`#aprender`).
- Destacar competências do Caso 01 (`SELECT`, `WHERE`, `AND`, `ORDER BY`, `JOIN`) e transformar os dois cards futuros de `Cases.tsx` em prévias explícitas e indisponíveis da trilha futura (Caso 02 *Auditoria no Caixa Central* e Caso 03 *O Álibi da Meia-Noite*), reforçando em `Home.tsx` a proposta de casos progressivos.
- Ampliar `src/content/case.ts` mantendo as 3 tabelas (`12` funcionários, `10` documentos, `32` movimentações em `2026-11-16`, `-03:00`) e aprimorar diálogos/briefing.
- Unificar a investigação em **5 Missões Sequenciais** via **Painel de Missão Atual** nos três ambientes, com bloco recolhível **“Ajuda com SQL”** usando outros dados, validação flexível por resultados reais com feedback educativo, registro automático de pistas no Dossiê e **Veredito Final** enxuto sem códigos `E1/E2/E3`.
- Garantir migração segura de saves antigos (`v1`, `v2`, `v3`) para `v4`, além de testes Vitest e Playwright atualizados.

Critérios de aceite:
- `pnpm typecheck`, `pnpm test` e `pnpm build` passam sem erros.
- Playwright valida o fluxo real completo no navegador em `1366x768` e `1600x1000` sem overflow horizontal.
- Documentação em `docs/` sincronizada com o estado entregue.

## Revisão UX-01 — plano autorizado e executado

Usuário autorizou corrigir ensino/UX após testar o MVP; aprovação0006 é histórica. Colega sempre visível, exemplos resolvidos e práticas diferentes com avaliação própria, migração segura do progresso. Plano e critérios canônicos em [aprendizagem](aprendizagem.md). Arte/caso/dossiê/fichas e proteção SQL preservados. Parecer posterior: [aprovação0007](revisoes/0007-ux-ensino-sql.md).



## DOC-01 — Consolidar ideia e instituir documentação contínua

Autorizado pelo usuário em 2026-11-29. Estado: documentação preparada;
revisão inicial [bloqueada](revisoes/0001-documentacao-inicial.md), posteriormente
[aprovada para nove documentos consolidados](revisoes/0003-consolidacao-produto.md)
no estado anterior à arquitetura-base. Instruções locais, guia e ADR do padrão
receberam [parecer próprio](revisoes/0004-instrucoes-e-padrao.md). A manutenção
técnica atual requer nova revisão.
Responsável pela escrita: programador.

Critérios de aceite:

- Padrão fundamentado em referências oficiais, proporcional à fase atual.
- Ideia, experiência, decisões, requisitos, arquitetura e dados com fontes canônicas.
- Decisões confirmadas separadas de propostas, interpretações e hipóteses.
- Sem stack, modelo de dados, casos ou escopo de MVP inventados.
- AGENTS, LEIA-ME e três instruções locais coerentes com principal arquiteto e
  manutenção documental a cada definição/alteração.
- Links internos verificáveis e revisão real, com limitações explícitas.
- Nenhum código de produto, SQL, dependência, configuração técnica, merge ou deploy.

## Próximas discussões — com implementação autorizada e revisão pendente

Restrição informada pelo usuário: primeira entrega como trabalho acadêmico,
completamente funcional no núcleo aprovado, até **2026-11-30, America/Bahia**
(“até amanhã” na conversa de 2026-11-29). Sem hora; o usuário pediu não focar
horário por enquanto. A viabilidade não foi avaliada; não há cronograma ou
promessa de execução. Nenhum código foi autorizado pela definição de prazo ou MVP.

## MVP-01 — Núcleo aprovado; implementação autorizada, aguardando revisão

Um único caso introdutório completo serve de introdução e demonstração do jogo.
Ambiente escolhido: escritório de pequena empresa. Premissa aceita: contrato
impresso desaparece antes de receber cliente importante; um funcionário é acusado
e alguém encobre erro profissional desviando responsabilidade. Tom: suspense leve
com humor de escritório (RQ-04/DP-22). Rafael esconde contrato com valor errado e
acusa Clara; Helena é gestora; último acesso não equivale à retirada anterior.
Solução e três tabelas conceituais aprovadas em DP-28/DP-29. Detalhes de cronologia,
registros, pistas e relatório são propostas no [pacote](casos/001-o-contrato-que-evaporou.md).
Núcleo pedagógico confirmado em RF-21/DP-26: seleção, linhas/colunas,
filtros, combinação de condições, ordenação e relação de duas tabelas na descoberta
final com orientação do colega. Atividades e currículo minucioso permanecem pendentes.
Título e estrutura de descobertas ficam propostos no pacote; o usuário confirmou
nomes e solução posteriormente à premissa genérica.
Escopo confirmado e critérios propostos para o futuro plano:

- História com começo, investigação e solução em um cenário fixo.
- Personagens e objetos clicáveis; colega orientador e dicas progressivas.
- Banco explorável com execução real de consultas SQL de leitura.
- Evidências registradas automaticamente no dossiê.
- Relatório guiado apresentado quando jogador decidir concluir, com avaliação e
  continuação após erro sem perder progresso.

Não cobrir todo SQL básico/intermediário nessa entrega. Outros casos, variedade
de cenários e conteúdo aprofundado ficam fora do MVP, sem promessa futura.
Materiais acadêmicos além da aplicação ainda não foram informados.

Atividades, apresentação/avaliação, feedback e registros estão concretizados como
propostas no pacote e no [plano](plano-execucao.md). Validar detalhes e pendências
antes da entrega. São especificações, tarefas cuja execução foi posteriormente autorizada.

O usuário permite iniciar planejamento arquitetural quando o arquiteto julgar a
ideia pronta; esse julgamento foi feito com base na visão e no recorte do MVP.
Arquitetura-base aprovada no [ADR-0002](decisoes/0002-arquitetura-mvp-no-navegador.md).
Isso não autoriza código nem substitui o plano técnico necessário à execução.

## TEC-01 — Fechar plano técnico; execução autorizada, aguardando revisão

Base aceita: React/TypeScript, Vite, CSS, SQLite via sql.js/WebAssembly em Worker,
localStorage e ausência de backend/login. Linguagem livre segundo a faculdade.

O [plano proposto](plano-execucao.md) contém contratos em prosa, tarefas T-01 a T-10,
proteção de leitura, limites iniciais ajustáveis, recuperação, evidências/relatório,
persistência, acessibilidade e verificações. Banco tem dicionário/ER propostos;
pacote do caso tem dados ficcionais e positivos/negativos da avaliação. Limites de
célula/payload, mecanismo estrutural, mapeamento de resultados e detalhes narrativos
ainda exigem fechamento/verificação. Verificações reais executadas constam na entrega; essa pendência histórica foi encerrada pelos pareceres0006 e0007.

Sequência do usuário: MVP funcional primeiro; depois evolução robusta, modular e
escalável conforme necessidades. Modularidade básica já desde o início. Não é
promessa de capacidade, reescrita ou seleção de servidor. O produto foi implementado após autorização explícita; a revisão UX-01 foi aprovada no parecer0007.

## UX-01 — Ensino e orientação revisados

Autorizado, implementado e APROVADO no novo estado pelo [parecer0007](revisoes/0007-ux-ensino-sql.md). Critérios RF-23 a RF-26 e plano em [aprendizagem](aprendizagem.md). Evidências em [entrega UX-01](revisao-ux-01.md). Caso/arte/dossiê/fichas e mecanismos de proteção preservados; novas aulas, avaliador tipado separado, migração segura e acesso sempre visível. Nenhuma publicação.
