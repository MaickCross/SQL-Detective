# Revisão 0006 — Aprovação do MVP

Registro: 2026-11-29, America/Bahia. Veredito do revisor independente: **APROVADO** para o estado efetivamente inspecionado e testado, sem achados impeditivos. Não autoriza merge, deploy ou publicação.

## Estado e evidências

O revisor inspecionou código real de UI, conteúdo, AST/engine, Worker/client, evidências, relatório, persistência e servidor estático. Confirmou build TypeScript+Vite com código zero, incluindo a microcopy final do epílogo; 35/35 testes Vitest com SQLite/WASM real; 5/5 testes Playwright no Edge isolado sobre build estático em127.0.0.1:4173, em12,1s. Executou os comandos pnpm run build, pnpm test e pnpm exec playwright test com QA_BASE_URL4173 e o caminho de operação do README.

Conferiu 47 links locais, sem destinos quebrados, e capturas independentes de cenário, consultas e epílogo.

| Arquivo do estado aprovado | Prefixo SHA-256 informado pelo revisor |
|---|---|
| src/ui/App.tsx | F70FADF38AD07144 |
| src/content/case.ts | 1256BBA10E913687 |
| src/sql/engine.ts | BB07131697E8204C |
| src/sql/client.ts | 753B5C292AF168F2 |
| src/game/evidence.ts | 6B7335EED05C8EB5 |
| src/game/storage.ts | 56F6E36CA42CE1BF |
| pnpm-lock.yaml | FFB56CA317141725 |
| dist/assets/index-CYY27ipO.js | 2B520668B8C2507F |
| dist/assets/query.worker-BFPx3Zy6.js | A288ADAA2D18C2C9 |
| dist/assets/sql-wasm-Bu87Kycj.wasm | 6918FD54C1192011 |

## Critérios confirmados

- Caso completo coerente e consultas reais somente de leitura com proteção antes de preparar instruções.
- Limites e truncamento; timeout real e recuperação do Worker preservando descobertas; respostas tardias rejeitadas.
- E1/E2 rejeitam relações contraditórias e aceitam resultados alternativos consistentes.
- Relatório aberto por iniciativa do jogador mesmo incompleto; erro sem perda; conclusão/epílogo persistentes.
- Corrupção/falha de storage tratadas e reset preservando dados de outros aplicativos.
- Operação estática com MIME correto de Worker/WASM e resultados renderizados como texto React, sem HTML interpolado.

## Limites e sugestões não impeditivas

A verificação cobre Edge/Windows e dimensões testadas, sem certificação universal de acessibilidade, compatibilidade ou eficácia pedagógica. Permanecem documentados parser conservador, progresso local e ausência de antifraude.

Sugestões do revisor, apenas registradas e não implementadas nesta rodada:

1. Limpar toast e timer ao reiniciar o caso, no trecho de src/ui/App.tsx próximo da linha66.
2. Explicitar como históricos os trechos de pendências de banco-de-dados.md próximo da linha20 e plano-execucao.md próximo da linha56; cabeçalhos/entrega já mostram o estado implementado.

## Encerramento

Este registro transcreve fielmente o parecer comunicado ao arquiteto. Fonte, testes, lockfile e dist não são alterados por esta atualização documental. Mudança posterior de código exige nova revisão da parte afetada. Aprovação não é autorização para publicar. Servidores QA são temporários; o usuário pode reabrir o build com Node conforme README.
