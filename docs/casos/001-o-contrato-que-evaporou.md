# Caso 001 — O contrato que evaporou

**Estado atual — UX-02:** pacote ampliado e reformulado para o fluxo unificado em 5 missões sequenciais, implementado pelo programador e aguardando revisão independente. Os registros e aprovações históricas do MVP ([entrega do MVP](../entrega-mvp.md)) e da revisão UX-01 ([parecer 0007](../revisoes/0007-ux-ensino-sql.md)) permanecem preservados em seu histórico.

## Núcleo aprovado

Em uma pequena empresa, um contrato impresso desaparece às 09h15 antes da reunião decisiva das 10h00 com o cliente Aurora, levantando suspeitas de vazamento ou erro oculto antes da assinatura. Rafael, autor da proposta comercial, percebe um valor errado no contrato, retira e esconde o documento e tenta responsabilizar Clara. Helena é a gestora.

A acusação explora um fato verdadeiro — Clara foi a última pessoa a acessar o arquivo, às 09h05 —, mas a retirada do contrato por Rafael ocorreu antes, às 08h42, sem devolução. Relacionar movimentações e funcionários identifica o responsável; a anotação na impressora explica o motivo. Último acesso não prova retirada, e motivo sozinho não prova autoria.

Funcionários (`12` registros), documentos (`10` registros) e movimentações do arquivo (`32` registros) mantêm as três tabelas conceituais aprovadas. Depoimentos e a anotação na impressora pertencem ao conteúdo narrativo/dossiê, sem tabelas adicionais. O modelo conceitual de campos está em [banco de dados](../banco-de-dados.md).

## Dados ficcionais ampliados (UX-02)

Data fictícia: `2026-11-16`, fuso `-03:00` (America/Bahia); abertura às `09h15`, reunião decisiva às `10h00`. Todos os horários estão em ISO 8601 consistente. A ordem de inserção dos registros na tabela `movimentacoes` é intencionalmente não-cronológica para tornar `ORDER BY data_hora` necessário na reconstrução da linha do tempo.

### Funcionários (`12` registros em `src/content/case.ts`)

| Identificador | Nome | Cargo | Presença na cena |
| --- | --- | --- | --- |
| FUN-001 | Clara | Assistente administrativa | Cena e ficha clicável |
| FUN-002 | Rafael | Comercial | Cena e ficha clicável |
| FUN-003 | Helena | Gestora | Cena e ficha clicável |
| FUN-004 | Bruno | Financeiro | Cadastro do banco |
| FUN-005 | Marina | Jurídico | Cadastro do banco |
| FUN-006 | Diego | TI e Suporte | Cadastro do banco |
| FUN-007 | Camila | Recursos Humanos | Cadastro do banco |
| FUN-008 | Lucas | Operações | Cadastro do banco |
| FUN-009 | Patrícia | Marketing | Cadastro do banco |
| FUN-010 | Eduardo | Compras | Cadastro do banco |
| FUN-011 | Larissa | Atendimento | Cadastro do banco |
| FUN-012 | Tiago | Logística | Cadastro do banco |

### Documentos (`10` registros em `src/content/case.ts`)

| Identificador | Título | Tipo | Responsável |
| --- | --- | --- | --- |
| DOC-101 | Contrato cliente Aurora | contrato | FUN-002 |
| DOC-102 | Checklist da reunião | checklist | FUN-003 |
| DOC-103 | Pauta da reunião | pauta | FUN-001 |
| DOC-104 | Anexo técnico Aurora | anexo | FUN-006 |
| DOC-105 | Planilha de custos Q4 | planilha | FUN-004 |
| DOC-106 | Memorando de compliance | memorando | FUN-005 |
| DOC-107 | Contrato fornecedor Sul | contrato | FUN-010 |
| DOC-108 | Planilha de metas comerciais | planilha | FUN-002 |
| DOC-109 | Ata da diretoria | ata | FUN-003 |
| DOC-110 | Proposta cliente Horizonte | proposta | FUN-002 |

### Movimentações da manhã (`32` registros cronológicos de `07h50` a `09h12`)

| Identificador | Horário | Funcionário | Evento | Documento |
| --- | --- | --- | --- | --- |
| MOV-001 | 07:50 | FUN-004 | acesso | `NULL` |
| MOV-002 | 07:52 | FUN-004 | retirada | DOC-105 |
| MOV-003 | 07:58 | FUN-005 | acesso | `NULL` |
| MOV-004 | 08:00 | FUN-005 | retirada | DOC-106 |
| MOV-005 | 08:05 | FUN-006 | acesso | `NULL` |
| MOV-006 | 08:07 | FUN-006 | retirada | DOC-104 |
| MOV-007 | 08:11 | FUN-007 | acesso | `NULL` |
| MOV-008 | 08:13 | FUN-007 | retirada | DOC-109 |
| MOV-009 | 08:18 | FUN-006 | devolucao | DOC-104 |
| MOV-010 | 08:21 | FUN-008 | acesso | `NULL` |
| MOV-011 | 08:23 | FUN-008 | retirada | DOC-107 |
| MOV-012 | 08:27 | FUN-007 | devolucao | DOC-109 |
| MOV-013 | 08:30 | FUN-008 | devolucao | DOC-107 |
| MOV-014 | 08:33 | FUN-002 | acesso | `NULL` |
| MOV-015 | 08:35 | FUN-002 | retirada | DOC-108 |
| MOV-016 | 08:38 | FUN-002 | devolucao | DOC-108 |
| MOV-017 | 08:40 | FUN-002 | acesso | `NULL` |
| MOV-018 | 08:42 | FUN-002 | retirada | DOC-101 |
| MOV-019 | 08:46 | FUN-009 | acesso | `NULL` |
| MOV-020 | 08:48 | FUN-009 | retirada | DOC-110 |
| MOV-021 | 08:50 | FUN-003 | acesso | `NULL` |
| MOV-022 | 08:51 | FUN-003 | retirada | DOC-102 |
| MOV-023 | 08:54 | FUN-009 | devolucao | DOC-110 |
| MOV-024 | 08:56 | FUN-003 | devolucao | DOC-102 |
| MOV-025 | 08:59 | FUN-011 | acesso | `NULL` |
| MOV-026 | 09:01 | FUN-011 | retirada | DOC-104 |
| MOV-027 | 09:03 | FUN-011 | devolucao | DOC-104 |
| MOV-028 | 09:05 | FUN-001 | acesso | `NULL` |
| MOV-029 | 09:06 | FUN-001 | retirada | DOC-103 |
| MOV-030 | 09:08 | FUN-001 | devolucao | DOC-103 |
| MOV-031 | 09:10 | FUN-004 | devolucao | DOC-105 |
| MOV-032 | 09:12 | FUN-005 | devolucao | DOC-106 |

Notas de consistência narrativa:
- `MOV-018` (`08:42`, `FUN-002`, `DOC-101`, `retirada`) é a única retirada do contrato desaparecido, sem devolução.
- `MOV-028` (`09:05`, `FUN-001`, `acesso`) é o último `acesso` da manhã; em seguida Clara retira (`MOV-029`, `09:06`) e devolve (`MOV-030`, `09:08`) apenas a pauta `DOC-103`.
- As devoluções `MOV-031` (`09:10`) e `MOV-032` (`09:12`) ocorrem depois da saída de Clara, sem novos acessos, tornando necessário ordenar por `data_hora` para enxergar a sequência real.

## Fluxo unificado em 5 missões sequenciais (UX-02)

Cada missão gera automaticamente sua pista no Dossiê ao ser comprovada, eliminando modais intermediários e códigos internos (`E1/E2/E3`). A exploração de pessoas, objetos e abas permanece livre.

| Missão | Foco | Critério de comprovação e pista registrada |
| --- | --- | --- |
| Missão 1 | Escritório + `SELECT / WHERE` | Consultar `documentos` com `WHERE` isolando `DOC-101` (`id_documento` e `id_responsavel`). Pista: `contrato`. |
| Missão 2 | `WHERE` + `AND` | Consultar `movimentacoes` filtrando `DOC-101` e `retirada`, exibindo `MOV-018` e `08:42`. Pista: `retirada`. |
| Missão 3 | `ORDER BY` + confirmação rápida | Ordenar `movimentacoes` por `data_hora` exibindo a sequência completa de Clara (`09:05–09:08`, filtrada ou na manhã inteira), e responder à confirmação rápida inline sobre Clara. Pista: `linha_tempo`. |
| Missão 4 | `JOIN ... ON` | Cruzar `movimentacoes` e `funcionarios` sem pares contraditórios, ligando `MOV-018` / `DOC-101` a `Rafael`. Pista: `autoria`. |
| Missão 5 | Impressora + Veredito Final | Examinar a impressora no Escritório (anotação de divergência de valor, pista `motivacao`) e concluir o Veredito Final no Dossiê. |

## Validação flexível e Veredito Final

- As consultas SQL das missões 1 a 4 são avaliadas sobre os resultados reais retornados pelo SQLite (`src/game/missions.ts`), aceitando aliases, ordem de colunas e formas equivalentes de consulta, e rejeitando resultados truncados, vazios, amplos demais, fora de ordem (na Missão 3) ou combinações cartesianas/contraditórias (na Missão 4), sempre com feedback educativo específico.
- O bloco **“Ajuda com SQL”** acompanha as missões 1 a 4 no terminal, iniciando sempre fechado e bloqueado até **2 tentativas** (`0/2`, `1/2`); ao desbloquear, revela primeiro a dica conceitual (Camada 1) e só exibe o exemplo com **outros dados** (`planilha`, `DOC-104`, `devolucao`, `DOC-102`) após clique em **“Ver exemplo com outros dados”** (Camada 2), carregando no editor sem execução automática.
- O **Veredito Final** no Dossiê (`src/game/evidence.ts`) exige selecionar o funcionário responsável (`FUN-002` — Rafael) e sustentar os três fatos descobertos (retirada às 08h42 sem devolução, linha do tempo da Clara 09h05–09h08 apenas com a pauta, anotação de divergência na impressora) em linguagem direta, sem códigos `E1/E2/E3`. Erros apontam fragilidades sem revelar o culpado e preservam todo o progresso.
