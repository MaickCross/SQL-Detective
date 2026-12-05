# SQL Detective

Jogo educativo de investigação no navegador para aprender e praticar SQL com banco SQLite real (via `sql.js`/WebAssembly em Web Worker), sem conta ou backend de aplicação.

## O que há no projeto

- **Vitrine e trilha progressiva (`#inicio`, `#casos`):** apresenta o **Caso 01 — *O contrato que evaporou*** (com destaque para `SELECT`, `WHERE`, `AND`, `ORDER BY` e `JOIN`, além de selo local de andamento/conclusão) e prévias indisponíveis dos próximos casos da trilha (**Caso 02 — *Auditoria no Caixa Central*** e **Caso 03 — *O Álibi da Meia-Noite***).
- **Fluxo guiado por 5 missões (`#investigacao`):** Painel de Missão Atual integrado aos ambientes `Escritório`, `Computador` e `Dossiê`, conduzindo o caso sem bloquear a exploração livre de personagens, objetos e tabelas.
- **Ajuda em 2 camadas e diagnóstico em português:** em cada missão SQL (`m1`–`m4`), a **“Ajuda com SQL”** começa fechada e desbloqueia após 2 tentativas (`0/2` → `1/2`), liberando primeiro a dica conceitual (Camada 1) e, sob clique explícito em *“Ver exemplo com outros dados”*, o exemplo explicado para carregar sem execução automática (Camada 2). Erros comuns do SQLite exibem diagnóstico em português simples, e o Epílogo resume consultas executadas, missões sem exemplo e conceitos praticados.
- **Laboratório independente (`#aprender`):** trilha completa da Academia com 48 lições e Worker próprio, sem interferir no progresso do caso.

## Como rodar localmente

Requer **Node.js** (testado com Node 24) e `npm` ou `pnpm`.

### Desenvolvimento

```bash
npm install
npm run dev
```

Ou com `pnpm`:

```bash
pnpm install
pnpm dev
```

O servidor de desenvolvimento abre em `http://127.0.0.1:5173/`.

### Build de produção e prévia estática

```bash
npm run build
npm run preview
```

Você também pode servir a pasta `dist/` diretamente com o servidor estático local incluso (sem dependências externas):

```bash
node scripts/serve.mjs
```

Acesse `http://127.0.0.1:4173/`. Não abra `dist/index.html` diretamente via `file://`, pois Web Workers e WebAssembly exigem HTTP.

## Testes e verificações

```bash
npm run typecheck
npm test
npx playwright test
```

> **Nota:** execute `npm run build` antes de `npm test`, pois `tests/static.test.ts` valida os arquivos gerados em `dist/`. Para testar o build estático no Playwright, mantenha `node scripts/serve.mjs 4173` em execução e defina `QA_BASE_URL=http://127.0.0.1:4173`.

Atalhos no jogo: `Alt+1` (Escritório), `Alt+2` (Computador), `Alt+3` (Dossiê), `Ctrl+Enter` (executar SQL) e `Escape` (fechar diálogos).

## Estrutura e limites técnicos

- `src/content/` — dados fictícios, personagens, diálogos e esquema do Caso 01 (`12` funcionários, `10` documentos, `32` movimentações).
- `src/sql/` — validação AST (`sqlite-parser`), proteção somente leitura (`PRAGMA query_only=ON`), limites e execução em Web Worker.
- `src/game/` — missões, avaliação por fatos do SQLite, diagnóstico de erros, veredito e persistência local (`v4`, com migração de saves `v1`–`v3`).
- `src/pages/` e `src/academy/` — páginas institucionais (`Home`, `Cases`), laboratório independente (`Academy`) e currículo de 48 lições.
- `src/ui/` — componentes de interface, Painel de Missão Atual e estilos.
- `tests/` — suítes Vitest e Playwright.
- `docs/` — documentação contínua ([índice](docs/README.md)).

### Limites vigentes

- **Somente leitura no navegador:** uma única instrução `SELECT`/composta por execução, até `10.000` caracteres, `500` linhas, `64` colunas, `4.096` caracteres por célula, payload de `256 KiB` e timeout de `3s` com recriação automática do Worker sem perda de progresso.
- **Persistência local:** progresso salvo apenas no `localStorage` do navegador (`sql-detective:contrato-001:v1` para o caso e `sql-detective:academia:v1` para a Academia), sem backend, login ou sincronização entre dispositivos.

## Documentação e histórico

- [Índice da documentação](docs/README.md) · [Experiência](docs/experiencia.md) · [Requisitos](docs/requisitos.md) · [Arquitetura](docs/arquitetura.md) · [Banco de dados](docs/banco-de-dados.md) · [Caso 01](docs/casos/001-o-contrato-que-evaporou.md)
- Histórico de revisões em [docs/revisoes/](docs/revisoes/README.md), incluindo o [parecer 0006](docs/revisoes/0006-aprovacao-mvp.md) (MVP) e o [parecer 0007](docs/revisoes/0007-ux-ensino-sql.md) (UX-01). As entregas UX-02/UX-03 aguardam parecer independente; eficácia pedagógica com alunos reais não foi avaliada.
