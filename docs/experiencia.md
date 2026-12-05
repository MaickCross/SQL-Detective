# Experiência, aprendizagem e direção visual

**Estado atual — UX-02:** reformulação do fluxo investigativo e da vitrine de casos autorizada pelo usuário, implementada pelo programador e aguardando revisão independente. Os pareceres [0006](revisoes/0006-aprovacao-mvp.md) (MVP anterior) e [0007](revisoes/0007-ux-ensino-sql.md) (UX-01) permanecem históricos para seus respectivos estados.

## Reformulação UX-02 (fluxo em 5 missões, caso turbinado e vitrine futura)

- **Vitrine progressiva (`Home.tsx` e `Cases.tsx`):** o catálogo destaca explicitamente as competências ensinadas no Caso 01 (`SELECT`, `WHERE`, `AND`, `ORDER BY`, `JOIN`), exibe o status local no card (`Em andamento · X/5 missões` ou `Caso concluído` com ação `Rever caso resolvido`) e apresenta prévias concretas da trilha futura (**Caso 02 — Auditoria no Caixa Central**, Intermediário · Em breve: `COUNT`, `SUM`, `GROUP BY`, `HAVING`; **Caso 03 — O Álibi da Meia-Noite**, Avançado · Em breve: `LEFT JOIN`, subconsultas e `CASE`), marcadas como indisponíveis sem fingir jogabilidade.
- **Caso 01 turbinado (`src/content/case.ts`):** mantém as 3 tabelas (`funcionarios`, `documentos`, `movimentacoes`), ampliadas para `12` funcionários, `10` documentos e `32` movimentações matinais em `2026-11-16` (`-03:00`), inseridas fora de ordem cronológica para exigir filtros (`WHERE`, `AND`), ordenação (`ORDER BY`) e junções (`JOIN`).
- **Fluxo unificado em 5 Missões Sequenciais:** substitui o fluxo fragmentado anterior (`NextStep`, tutorial separado de 4 passos, modal de interpretação `E1/E2/E3` e relatório com códigos) por um **Painel de Missão Atual** sempre acessível nos três ambientes (`Escritório`, `Computador`, `Dossiê`), sem bloquear a exploração livre de pessoas, objetos ou abas.
- **Terminal e Ajuda com SQL em 2 camadas (UX-03):** no `Computador`, o Painel de Missão Atual atua em fluxo com o terminal e traz o bloco **“Ajuda com SQL”**, que começa **sempre fechado** em cada missão (`m1`–`m4`) e fica bloqueado até **2 tentativas** registradas (`0/2`, `1/2`), evitando entrega imediata da resposta. Após 2 tentativas (ou em missão já concluída), desbloqueia primeiro a **Camada 1 (dica conceitual sem SQL)** e oferece o botão **“Ver exemplo com outros dados”** para revelar a **Camada 2** (exemplo explicado e botão para carregar sem execução automática).
- **Diagnóstico amigável, etiqueta curta e resumo no Epílogo (UX-03):** erros comuns do SQLite (`no such column`, `no such table`, `syntax error`, `ambiguous column name`, `unrecognized token`, `incomplete input`) exibem orientação em português simples sem alterar as travas de `validateReadQuery`; cada missão concluída exibe etiqueta compacta (`Praticado: ...`) sem poluir com parágrafos extras; e o Epílogo apresenta métricas reais não punitivas do percurso (`Consultas executadas`, `Missões SQL sem ver exemplo: X de 4` e conceitos praticados).
- **Registro automático e Veredito Final:** ao comprovar uma missão SQL no SQLite real (ou confirmar a leitura rápida na Missão 3 e examinar a impressora na Missão 5), a pista é registrada automaticamente no Dossiê. O **Veredito Final** no Dossiê permite indicar o responsável e sustentar os fatos em linguagem direta, sem códigos `E1/E2/E3`.

## Revisão UX-01 histórica

Usuário autorizou corrigir ensino/UX após testar o MVP; aprovação0006 é histórica. Colega sempre visível, exemplos resolvidos e práticas diferentes com avaliação própria, migração segura do progresso. Plano e critérios canônicos em [aprendizagem](aprendizagem.md). Arte/caso/dossiê/fichas e proteção SQL preservados. Posteriormente substituída pela reformulação UX-02 no fluxo do caso, mantendo a Academia (`#aprender`) independente.



Fonte das decisões: conversa com o usuário, consolidada em 2026-11-29. IDs e
status detalhados estão em [requisitos](requisitos.md) e [decisões](decisoes/README.md).

## Núcleo confirmado

A primeira versão prioriza jogar individualmente: acessar, escolher um caso e
investigar com orientação disponível. Professores podem usar o jogo como apoio,
sem ambiente ou recursos específicos de turmas, autoria e acompanhamento nessa
versão. O MVP não terá login nem backend. A primeira versão será exclusivamente
web, no navegador para computadores e notebooks, com celulares fora do escopo inicial.
A arquitetura-base foi aprovada no [ADR-0002](decisoes/0002-arquitetura-mvp-no-navegador.md).
Hospedagem, navegadores específicos, resolução, exigência de conexão contínua e
funcionamento offline continuam em aberto. Progresso será local no navegador e
poderá ser perdido ao limpar dados; não há garantia contra inspeção da solução
ou manipulação do estado. Essas limitações foram aceitas pelo usuário.

O MVP confirmado é um único caso introdutório completo: começo, investigação e
solução; um cenário fixo com personagens e objetos clicáveis; colega e dicas
progressivas; banco explorável com consultas SQL reais; evidências automáticas no
dossiê; relatório guiado com avaliação e continuação após erro sem perda de progresso.
Esse mesmo caso introduz os conceitos e demonstra o jogo. Solução e três tabelas
conceituais foram aprovadas; detalhes ficcionais e dados estão propostos no
[pacote do caso](casos/001-o-contrato-que-evaporou.md). Outros casos, cenários e conteúdo aprofundado ficam fora
do MVP. Essa definição de escopo não autoriza implementação.

### Premissa escolhida para o caso introdutório

O usuário escolheu o **escritório**: um documento importante desaparece e alguém
tenta responsabilizar outra pessoa. Ambiente e premissa estão confirmados para
desenvolvimento; não constituem história ou solução completas. O tom confirmado é
**suspense leve com humor de escritório**.

O usuário depois aprovou a premissa detalhada: em uma pequena empresa, antes de
receber um cliente importante, um contrato impresso desaparece e um funcionário
é acusado. Alguém tenta esconder um erro profissional e desviar a responsabilidade
para um colega. O humor vem de personagens e situações do escritório, incluindo
a impressora; a solução deve ser sustentada por pistas.

O usuário depois aprovou a solução e nomes: Rafael, autor da proposta comercial,
esconde o contrato ao perceber valor errado e tenta responsabilizar Clara; Helena
é a gestora. Clara foi a última pessoa a acessar o arquivo, mas Rafael retirou o
contrato antes. Relacionar identificador e funcionário identifica a autoria; uma
nota de revisão explica a motivação. Acesso não prova retirada; motivo isolado não
prova autoria. Funcionários, documentos e movimentações do arquivo são as três
tabelas conceituais aceitas; depoimentos/anotação ficam no conteúdo narrativo.

Título “O contrato que evaporou”, horários, identificadores, registros ficcionais,
diálogos, cartões e três perguntas do relatório são propostas concretas do arquiteto
no pacote, ainda não aprovadas individualmente pelo usuário. O pacote separa fatos
dos registros, alegações falsas e hipóteses do universo tutorial.

Na visão de evolução, o jogador poderá investigar crimes fictícios variados,
incluindo furtos, fraudes e assassinatos, sem compromisso de novos casos no MVP.
O tom pode ser sério ou humorístico conforme o caso. A narrativa
deve ter interesse próprio e a solução precisa valer a investigação.

A exploração usa cenas fixas com personagens e objetos clicáveis, pequenos efeitos
e animações. Interações podem fornecer pistas sobre consultas ou próximos passos,
contextualizar a história ou apenas descrever itens sem utilidade investigativa.
Os diálogos iniciais são simples. Retornar a suspeitos com novas descobertas é uma
possibilidade para casos posteriores mais elaborados.

O usuário adotou a combinação de cenário explorável, computador de investigação
para consultar dados e dossiê para rever informações. O banco completo acessível
desde o início é a interpretação vigente de sua resposta; não há confirmação
inequívoca sobre todos os efeitos dessa liberdade na progressão narrativa.

Na primeira versão, o jogador usará apenas consultas de leitura. Criar tabelas,
inserir, alterar e excluir dados ficam fora dessa versão; poderão ser discutidos
como evolução, sem compromisso. Isso delimita a atuação do jogador sobre os dados,
não define currículo exato. SQL será executado em SQLite via sql.js/WebAssembly
em Web Worker; bloqueio de escrita, limites e recuperação estão propostos no
[plano](plano-execucao.md), sem garantias implementadas ou verificadas ainda.

## Aprendizagem e ajuda (UX-02 / UX-03)

UX-02/UX-03 integra a orientação diretamente às **5 missões sequenciais** do caso (`SELECT/WHERE`, `WHERE+AND`, `ORDER BY`, `JOIN ... ON`, `Impressora + Veredito`), mantendo a Academia (`#aprender`, com 48 lições completas e Worker próprio) independente para estudo livre.

Em ambos os modos (**Investigar com orientação** e **Investigar livremente**), a **“Ajuda com SQL”** começa fechada em cada missão (`m1`–`m4`) e exige **2 tentativas** antes de desbloquear a Camada 1 (dica conceitual) e, sob clique explícito em **“Ver exemplo com outros dados”**, a Camada 2 (código de exemplo com outros dados). Consultas válidas porém incompletas e erros comuns do SQLite devolvem diagnóstico claro em português sem punir o progresso.

## Evidências e conclusão

Em UX-02, as pistas são registradas automaticamente no Dossiê ao concluir cada missão (e ao examinar a impressora), eliminando o modal intermediário de códigos `E1/E2/E3`. A conclusão acontece no **Veredito Final** do Dossiê, quando o jogador decidir concluir, escolhendo o responsável e sustentando os três fatos centrais em linguagem natural. Erros orientam o que revisar sem revelar o culpado e preservam todo o progresso.

## Referências visuais

O usuário informou que os conceitos foram gerados por IA, sem serem escolhas
originalmente elaboradas por ele. Identificação pela ordem dos anexos da conversa:

| Referência escolhida | Elementos apreciados | Limite da decisão |
| --- | --- | --- |
| Imagem 1 | Escritório/cena explorável com objetos e personagens | Sem copiar todas as funções ou indicadores |
| Imagem 2 | Central de investigação e organização visual das evidências | Conexões, neon e controles não são requisitos aprovados |
| Imagem 5 | Dossiê de suspeito, retrato, informações e histórico | Preto e branco e composição final não fechados |

Arte e composição atuais foram aprovadas e permanecem preservadas nesta revisão. Os anexos estão
na conversa; cópias duráveis não foram incluídas no projeto nesta entrega.
Não depender de arquivos temporários como fonte documental permanente.

## Fluxo conceitual proposto

Este diagrama sintetiza a proposta discutida e a decisão sobre o momento de
apresentar o relatório, sem prescrever estados técnicos ou bloqueios adicionais.

```mermaid
flowchart LR
    A[Explorar cenas e conversar] --> B[Levantar perguntas ou hipóteses]
    B --> C[Consultar dados no computador]
    C --> D[Interpretar resultados]
    D --> A
    D --> E[Consultar evidências no dossiê]
    E --> H[Jogador decide estar pronto para concluir]
    H --> F[Apresentar relatório guiado no dossiê]
    F -->|Conclusão insuficiente| A
    F -->|Conclusão sustentada| G[Encerrar investigação]
```

Atalhos para computador/dossiê, ambiente inicial de menor gravidade, personagens
recorrentes e cartões sem conexões automáticas são sugestões, não obrigações
adicionadas silenciosamente à primeira versão.
