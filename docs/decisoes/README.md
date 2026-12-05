# Decisões

Consolidação em 2026-11-29; a data não pretende datar individualmente as falas.
Origem: conversa com o usuário. Detalhes e critérios em [requisitos](../requisitos.md).

| ID | Decisão confirmada | Origem / justificativa conhecida |
| --- | --- | --- |
| DP-01 | Atender iniciantes e experientes; SQL básico/intermediário, sem ensino obrigatório para quem já sabe | Resposta “Ambos”; aprender e exercitar/puzzle |
| DP-02 | História cativante e SQL com importância semelhante | Desejo de um “jogo de verdade” |
| DP-03 | Colega orientador e ajuda progressiva, mais presente na introdução | Preferência por imersão; aceitação dos três níveis de ajuda |
| DP-04 | Investigação introdutória própria | Escolha explícita entre introdução e caso principal |
| DP-05 | Cenas fixas clicáveis com pequenos efeitos/animações | Escolha explícita; motivação adicional não discutida |
| DP-06 | Interações podem ser pistas, contexto ou descrições sem função; diálogos simples inicialmente | Correção do usuário sobre objetos e escolha de menor complexidade inicial |
| DP-07 | Evidências automáticas primeiros casos; conclusão com responsável e evidências | Escolhas explícitas; registro manual futuro é possibilidade |
| DP-08 | Erro na conclusão permite continuar sem perder progresso, com feedback sem revelar culpado | Aceitação explícita da sugestão correspondente |
| DP-09 | Variedade de crimes e tons | Usuário confirmou casos sérios/humorísticos e crimes variados |
| DP-10 | Cenário + computador + dossiê, referências 1/2 e ficha da 5 | Aceitação da recomendação e seleção visual do usuário |
| DP-11 | Principal é arquiteto/interlocutor; programador escreve, revisor verifica | Atualização explícita da divisão de papéis pelo usuário |
| DP-12 | Documentação contínua do projeto, incluindo diagramas do sistema | Pedido atual; esclarecimento de “histogramas” como diagramas |
| DP-13 | Detalha DP-07: concluir por relatório guiado no dossiê, com responsável e perguntas específicas respondidas selecionando evidências registradas | Usuário aceitou relatório guiado em vez de conclusão livre; exemplos de perguntas não são campos obrigatórios globais |
| DP-14 | Relatório apresentado apenas quando jogador decidir estar pronto para concluir, sem acesso inicial ou rascunho durante investigação | Escolha explícita do usuário sobre o momento de apresentação |
| DP-15 | Ordem recomendada de aprendizagem e indicação dos conhecimentos usados em cada caso, com livre escolha sem bloqueio por conclusão de casos anteriores | Usuário aceitou caminho recomendado para iniciantes e acesso direto aos desafios para experientes |
| DP-16 | Primeira versão apenas com consultas de leitura; criação de tabelas, inserção, alteração e exclusão fora desse escopo | Usuário respondeu “apenas consultas”; evolução futura pode ser discutida sem promessa |
| DP-17 | Priorizar experiência individual na primeira versão; professor pode usar como complemento sem recursos próprios | Usuário aceitou acesso, escolha de caso e jogo com orientação disponível; turmas, autoria e acompanhamento de professor ficam para possível evolução, sem promessa |
| DP-18 | Primeira versão exclusivamente web, pelo navegador para computadores e notebooks; celulares fora do escopo inicial | Usuário: “apenas web para computadores e notebooks” |
| DP-19 | Primeira entrega como trabalho acadêmico completamente funcional, prazo 2026-11-30 America/Bahia, sem hora | Usuário: “até amanhã”, na data 2026-11-29; depois pediu não focar horário; ambição além do acadêmico sem objetivo secundário exato definido |
| DP-20 | MVP de um único caso introdutório completo, em um cenário fixo, com consultas SQL reais e ciclo investigativo completo | Usuário aprovou a proposta (“1. Sim”): história, interações, colega/dicas, banco, evidências automáticas, relatório guiado e feedback com continuidade após erro |
| DP-21 | Caso introdutório ambientado em escritório: documento importante desaparece e alguém tenta responsabilizar outra pessoa | Usuário: “vamos com a ideia do escritorio”; premissa escolhida para desenvolvimento, sem detalhes ou solução definidos |
| DP-22 | Primeiro caso com suspense leve e humor de escritório | Escolha explícita do usuário; não confirma todos os detalhes de abertura sugeridos pelo arquiteto |
| DP-23 | Faculdade não exige linguagem específica | Confirmação do usuário, permitindo escolha livre |
| DP-24 | Arquitetura-base do MVP no navegador, sem backend/login, com limites locais aceitos | Usuário aprovou proposta técnica completa; decisão detalhada no ADR-0002 |
| DP-25 | Concluir MVP funcional e depois evoluir arquitetura robusta, modular e escalável; separação básica já desde MVP | Sequência acrescentada pelo usuário; evolução conforme necessidades, sem stack de servidor ou capacidade prometida |
| DP-26 | Núcleo pedagógico: seleção/linhas/colunas, filtros, combinação de condições, ordenação e relação de duas tabelas em descoberta final orientada pelo colega | Usuário aceitou (“sim”) a proposta incluindo relação final; agrupamentos, cálculos e subconsultas ficam fora do MVP |
| DP-27 | Premissa detalhada: pequena empresa, contrato impresso desaparecido antes de cliente importante, funcionário acusado e encobrimento de erro profissional desviando responsabilidade | Usuário: “sim, a premissa esta boa”; detalhes do desenho narrativo continuam em desenvolvimento |
| DP-28 | Solução e nomes: Rafael esconde contrato com valor errado e acusa Clara; Helena é gestora; último acesso não equivale à retirada anterior | Usuário: “sim, podemos prosseguir”, aceitando a solução apresentada |
| DP-29 | Três tabelas conceituais: funcionários, documentos e movimentações do arquivo | Mesmo aceite; depoimentos e anotação ficam no conteúdo narrativo/dossiê |

## Propostas do arquiteto — não aceites individuais do usuário

| ID | Decisão de projeto proposta | Fonte canônica |
| --- | --- | --- |
| PA-01 | Dicionário/ER com três tabelas, referências e regras de eventos/data | [Banco](../banco-de-dados.md) |
| PA-02 | Uma consulta de leitura, proteção em camadas, orçamentos e recuperação Worker | [Plano](../plano-execucao.md) |
| PA-03 | Regras de fatos tipados consistentes, evidências e três perguntas do relatório | [Pacote](../casos/001-o-contrato-que-evaporou.md) |
| PA-04 | Persistência mínima versionada, reidratação validada e falha sem impedir jogar | [Plano](../plano-execucao.md) |
| PA-05 | Tarefas sequenciais, contratos em prosa, acessibilidade e verificações | [Plano](../plano-execucao.md) |

PA-01 a PA-05 detalham a arquitetura-base sob responsabilidade do arquiteto. São
propostas para revisão/validação antes da entrega; esta documentação não autoriza
execução do produto. Não confundir com DP-28/DP-29, confirmadas pelo usuário.

## Evolução registrada

As duas decisões sobre relatório guiado, inicialmente pendentes de gravação por
falha de acesso, foram registradas conjuntamente nesta manutenção. DP-13 detalha
a conclusão com responsável e evidências de DP-07; DP-14 define quando o relatório
é apresentado. RF-08 e RF-12 traduzem essas decisões em requisitos. Quantidade e
formato de perguntas, avaliação parcial e retorno/cancelamento permanecem abertos.
Não foram acrescentadas exigências de coletar todas as pistas, punições ou bloqueios.
O estado anterior dos três documentos canônicos relativo ao relatório guiado foi
[aprovado em revisão independente](../revisoes/0002-relatorio-guiado.md). A revisão
inicial dos demais arquivos permaneceu bloqueada. Depois, nove documentos de
produto foram [aprovados no estado anterior à arquitetura-base](../revisoes/0003-consolidacao-produto.md).
Essa aprovação não cobre a manutenção técnica atual.

DP-15 resolve a antiga proposta de permitir seguir para outros casos sem concluir
a introdução: agora há acesso livre com ordem recomendada e conhecimentos
indicados. Currículo detalhado segue aberto; quantidade inicial definida
posteriormente em um caso por DP-20. Ranking e nivelamento automático não foram definidos.

DP-16/RF-14 confirmam a fronteira de leitura, antes mencionada somente como proposta
no material inicial. Não aprovam currículo exato, lista de comandos ou arquitetura
de execução. Mecanismos para garantir essa fronteira permanecem pendentes. Esta
manutenção de progressão e leitura foi posteriormente coberta pela revisão 0003,
antes da inclusão da arquitetura-base.

DP-17/RF-15 delimitam a primeira versão à experiência individual, sem impedir uso
do jogo pelo professor como complemento. Login foi depois excluído do MVP em DP-24;
plataforma e dispositivos foram definidos posteriormente por DP-18/RF-16.
Recursos específicos de professor ficam fora da primeira versão,
sem promessa futura. Essa definição foi coberta pela revisão 0003 no estado anterior.

DP-18/RF-16 resolvem a pendência de plataforma inicial: navegador em computadores
e notebooks. Stack, hospedagem, navegadores específicos, resolução, conexão contínua
e funcionamento offline permaneceram em aberto naquele momento. DP-24/ADR-0002
definem posteriormente a stack, preservando as demais pendências. Não há autorização
de implementação ou publicação. A plataforma web foi coberta pela revisão 0003.

DP-19 registra a finalidade e a restrição de prazo, sem concluir viabilidade,
cronograma, autorização de código ou publicação. A antiga proposta de um caso
introdutório completo foi depois aceita em DP-20. Prazo mantido sem hora, conforme
pedido do usuário para não focar horário por enquanto.

DP-20/RF-17/RF-18 confirmam um caso com começo, investigação e solução; um cenário
fixo com personagens/objetos; colega e dicas progressivas; banco explorável e SQL
real; dossiê com evidências automáticas; relatório guiado, avaliação e continuidade
após erro sem perder progresso. Introdução e demonstração coincidem nesse caso.
Não será exigida cobertura de todo básico/intermediário na entrega inicial.
Conceitos centrais foram posteriormente definidos em DP-26; história, atividades,
dados e detalhes da avaliação seguem pendentes. Outros casos,
cenários e conteúdo aprofundado ficam fora do MVP, como possíveis evoluções sem
promessa. Materiais acadêmicos além da aplicação não foram informados. Aprovação
do recorte não autoriza código: continuam necessários plano e pedido de execução.

DP-21/RF-19 definem ambiente e premissa do único caso. Personagens, motivo,
responsável, solução detalhada, pistas e dados permanecem abertos; motivo geral
posteriormente ampliado em DP-27, núcleo de SQL em DP-26 e o tom
foi definido posteriormente em DP-22/RQ-04. A escolha não acrescenta cenários,
funcionalidades ou autorização de código.

DP-22/RQ-04 fixam suspense leve com humor de escritório para este caso. Uma abertura
com reunião e indicação de quem mexeu por último continua sugestão do arquiteto,
sem aprovação dos detalhes. A variedade de tons da visão global é preservada.

Estado técnico: o usuário permite planejar arquitetura quando o arquiteto julgar
a ideia pronta. O arquiteto considera visão e recorte de MVP suficientes para
iniciar planejamento técnico, com detalhes do caso amadurecendo em paralelo.
Depois, DP-23/DP-24 definiram liberdade de linguagem e a arquitetura-base. React e
TypeScript, Vite, CSS, SQLite via sql.js/WebAssembly em Worker e localStorage foram
aceitos, sem backend/login. Detalhes de segurança, execução, recuperação e avaliação
seguem pendentes; não há autorização de implementação.

DP-24/ADR-0002 também registram separação banco investigativo/estado do jogo e
conteúdo separado da lógica, além dos limites aceitos: progresso só local, perda
ao limpar dados e solução/conteúdo inspecionáveis, sem garantia anti-manipulação.
DP-25 orienta evolução após MVP funcional, sem abandonar modularidade básica.

DP-26/RF-21 confirmam o núcleo pedagógico, incluindo a relação final de duas tabelas
com orientação do colega. Não significa somente consultas de uma tabela. Agrupamentos,
cálculos e subconsultas ficam para possíveis casos futuros, sem ampliar o MVP.
Atividades, consultas detalhadas, currículo minucioso e quantidade total de tabelas
ainda não definidos; nenhum modelo físico ou história foi inventado.

DP-27 amplia a premissa do escritório conforme aprovação do usuário. Humor de
personagens/situações, incluindo impressora, e solução sustentada por pistas fazem
parte da proposta aceita. Título “O contrato que evaporou”, três personagens além
do colega e três descobertas continuam desenho proposto: inconsistência da acusação,
ligação documento/erro e identificação por cruzamento de registros e funcionários.
Depois, DP-28 confirmou Rafael, Clara, Helena e a solução; DP-29 fixou três tabelas
conceituais. Título, cronologia, registros e regras específicas têm proposta no
pacote, sem aprovação individual. O aceite de premissa não autoriza código.

DP-28/DP-29 sustentam o [pacote do caso](../casos/001-o-contrato-que-evaporou.md).
Os registros propostos são fatos do universo tutorial; depoimentos são alegações.
Nota de revisão explica motivação, sem provar autoria isoladamente. IDs, horários,
textos e E1/E2/E3 são propostas do arquiteto, não falas do usuário. O modelo de campos
e o plano detalhado foram documentados sem SQL/código de produto.

## Interpretação e propostas preservadas

Banco completo desde o início: interpretação vigente, RF-11. Evoluções possíveis:
registro manual e retorno a suspeitos com evidências. Ajuda separada por assunto,
atalhos, conexões do quadro e universo recorrente continuam propostas.

## ADRs

- [ADR-0001 — Padrão documental](0001-padrao-documentacao.md).
- [ADR-0002 — Arquitetura do MVP no navegador](0002-arquitetura-mvp-no-navegador.md).

Mudanças significativas preservam a decisão anterior, indicam sucessora e atualizam
as fontes afetadas. Não atribuir ao usuário as sugestões do texto inicial gerado por IA.


## DP-30 — Revisão de ensino/UX autorizada

Origem: feedback do usuário de que o jogo funcionava mas não ensinava SQL a um novato. Decisão: executar UX-01 com colega explícito, sete lições/exemplos/práticas, progresso didático separado e migração preservando jogo. Plano detalhado e critérios do arquiteto em [aprendizagem](../aprendizagem.md). Sem mudar arte/caso/dossiê/fichas ou arquitetura. Aprovação0006 permanece histórica; revisão nova obrigatória.

Estado DP-30: implementado e aprovado no [parecer 0007](../revisoes/0007-ux-ensino-sql.md). Evidências e limites em [entrega UX-01](../revisao-ux-01.md).

## DP-31 — Reformulação UX-02 (fluxo em 5 missões, caso ampliado e vitrine futura)

Origem: plano UX-02 aprovado pelo usuário para eliminar vai-e-vem e modais duplicados (`NextStep`, tutorial separado de 4 passos, modal intermediário `E1/E2/E3` e relatório repetitivo), ampliar o banco do Caso 01 para dar volume real às consultas e explicitar a trilha futura de ensino por casos.

Decisão:
- Substituir o fluxo fragmentado por um **Painel de Missão Atual** visível/acessível nos três ambientes (`Escritório`, `Computador`, `Dossiê`) conduzindo **5 Missões Sequenciais** sem bloquear a exploração livre.
- No `Computador`, integrar o bloco recolhível **“Ajuda com SQL”** com dica conceitual e exemplo com outros dados, sem entregar resposta pronta nem executar ao carregar.
- Ampliar `src/content/case.ts` mantendo as 3 tabelas (`12` funcionários, `10` documentos, `32` movimentações em `2026-11-16`, `-03:00`).
- Registrar pistas automaticamente no Dossiê e concluir no **Veredito Final** em linguagem direta, sem códigos `E1/E2/E3`.
- Migrar com segurança saves antigos (`v1`, `v2`, `v3`) para `v4` em `src/game/storage.ts`.
- Preservar 100% das imagens existentes, retratos/hotspots da cena, `src/sql/engine.ts` e a independência de `src/pages/Academy.tsx` (`#aprender`).
- Destacar competências do Caso 01 e transformar os dois cards futuros em `Cases.tsx` em prévias concretas da trilha (Caso 02 `COUNT/SUM/GROUP BY/HAVING` e Caso 03 `LEFT JOIN/subconsultas/CASE`), mantendo explícito que estão indisponíveis/em breve.

Estado DP-31: implementado pelo programador; aguardando revisão independente.
