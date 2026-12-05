# Entrega original do MVP — histórico aprovado na revisão 0006

**Estado posterior:** a revisão de ensino/UX foi implementada e aguarda novo parecer; consulte [entrega UX-01](revisao-ux-01.md). As verificações e aprovação abaixo descrevem o MVP anterior.

Usuário aprovou pacote/plano e autorizou explicitamente implementar: “aprovo e autorizo”. MVP implementado e verificado pelo programador, aprovado pelo revisor independente no estado final inspecionado. Não houve merge/deploy/publicação.

## Matriz T01–T10

| Critério | Implementação / evidência |
|---|---|
| T01 conteúdo | src/content/case.ts é fonte única dos registros; src/ui/App.tsx apresenta diálogos, nota e epílogo; cenário/pacote aprovados |
| T02 interface | ReactTS/Vite, cena ilustrada e hotspots, SQL/dossiê, orientação dispensável, atalhos; screenshots reais |
| T03 engine | SQLite real sql.js1.17.0 em Worker; assets JS/WASM locais correspondentes; engine e fluxo browser testados |
| T04 proteção | sqlite-parser1.0.1 gera AST; só uma instrução select/compound; whitelist tabelas/funções, bloqueia escrita/admin/pragma/transação/attach/EXPLAIN antes prepare; query_only no motor como defesa extra |
| T04 recuperação | Timeout3s após pronto encerra/recria Worker com seed; progresso permanece; teste real browser + contrato para id/geração tardios |
| T05 evidências | Papéis tipados inequívocos, fatos na mesma linha, todas as relações retornadas consistentes; amplo correto/alternativa/aliases aceitos, cartesiano/ON errado/ambiguidade/truncado/nome isolado recusados |
| T06 relatório | Sem defaults; abre mesmo incompleto por escolha; pessoa+E1E2E3, erro local sem solução/perda e epílogo; fluxo browser errado/correto |
| T07 progresso | localStorage versionado valida tipos/IDs/versões; inválido/incompatível abre novo com aviso; falha permite jogar sem salvar; reset só chave própria |
| T08 visual/acesso | Asset original, proporção sem recorte, fichas; teclado/foco/Escape/reduzir movimento; QA1600x1000 e1366x768 |
| T09 verificações | 35Vitest aprovados (SQLite/WASM real, política, evidências, storage, cliente e servidor) +5Playwright aprovados sobre BUILD ESTÁTICO no Edge isolado |
| T10 operação | node scripts/serve.mjs, sem dependências; HTTP200, WASM application/wasm, Worker text/javascript, traversal403, ausente404, POST405 |

## Decisões locais fechadas

Limites:10.000 caracteres consulta,500linhas,64colunas,4.096 caracteres célula e262.144bytes UTF8 somando colunas/linhas serializadas. Envelope/separadores acrescentam pequena sobrecarga; não é limite de memória da engine. Texto longo é abreviado/binário omitido com marcação parcial; limite linhas/payload interrompe coleta. Nenhum parcial gera cartão.

Parser AST respeita comentários/strings; política não depende só de regex/prefixo. Query_only não é fronteira única. Consultas SQLite fora da gramática/whitelist podem ser recusadas. Não há promessa de equivalência universal/proveniência/antifraude; constantes podem fabricar valores. Consulta ampla correta pode gerar cartão, sem provar competência.

Persistência chave própria sql-detective:contrato-001:v1, formato/caso versão1. Corrupção/incompatibilidade descarta estado com aviso e salva novo; não há migração/backup/sincronização. Não se persiste motor/banco mutável.

## Verificações reais e limitações

Helper Sites install-dependencies: sucesso com pnpm11.25.0, allowBuilds apenas esbuild, sem instalação global. Typecheck/build passaram. Vitest35/35, Playwright5/5 em13,3s sobre127.0.0.1:4173. Notebook/teclado: modal com foco/Escape, Alt2, editor Home mostra início, CtrlEnter, reduzir movimento e reset preserva outra chave. Timeout real restaura Worker e mantém E3. Capturas artifacts/qa/01–07.

Falhas intermediárias corrigidas: import CSS dataURL e flag EXPLAIN na AST. Instalação inicialmente tentou npm ausente; passou com pnpm existente e allowBuilds específico. Não foram ignorados testes falhos.

CUA/node_repl falharam na infraestrutura; QA alternativo foi Edge já instalado via Playwright isolado, sem perfil pessoal ou navegador novo. Compatibilidade verificada nesse Edge/Windows, sem certificação geral de acessibilidade/navegadores ou validação pedagógica com alunos. Principal inspecionou capturas, sem achado visual impeditivo; não substitui revisor.

Servidores QA5173/4173 são temporários; serão encerrados após revisão. README explica reabrir com Node. Esta autoavaliação não aprova a entrega; aguarda inspeção independente.


## Parecer final independente

[APROVADO — revisão 0006](revisoes/0006-aprovacao-mvp.md), sem achados impeditivos. O revisor confirmou build final incluindo microcopy, 35/35 Vitest, 5/5 Playwright sobre build estático em 12,1s, 47 links locais e inspeção de código/capturas. Registros anteriores acima são evidências do programador; o parecer final prevalece quanto ao estado de aprovação. Sugestões opcionais ficaram somente registradas. Sem autorização de merge, deploy ou publicação.
