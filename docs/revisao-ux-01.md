# Entrega UX-01 — ensino explícito e orientação

Estado em 2026-11-29 (America/Bahia): implementação APROVADA pelo revisor independente no estado inspecionado, sem impeditivos: [parecer0007](revisoes/0007-ux-ensino-sql.md). O [parecer 0006](revisoes/0006-aprovacao-mvp.md) cobre o MVP anterior. Nenhum deploy, merge ou publicação.

## Escopo e comportamento

Feedback do usuário: jogo funcional, porém pouco intuitivo e insuficiente para quem nunca usou SQL. O [plano de aprendizagem](aprendizagem.md) é a fonte dos critérios RF-23 a RF-26 e do mapa de sete lições. Colega rotulado fica disponível na cena, computador e dossiê; iniciante recebe painel em fluxo no computador e experiente pode investigar sem aulas. Objetivo e ação concreta aparecem na cena.

Cada lição apresenta exemplo real formatado, objetivo, explicação, interpretação e prática diferente com alterações descritas. Carregar exemplo avisa substituição e não executa. Trocar lição preserva o editor. “Entenda cada parte” fica visível junto ao exemplo, leva por foco à explicação sem modal e oferece retorno ao código. Exemplos, terminal e ações permanecem utilizáveis juntos no notebook. Banco completo continua acessível pelo botão rotulado, sem referência espacial desatualizada.

Avaliador próprio compara resultados tipados, aceita aliases, permutação de colunas e consultas equivalentes; exige ordenação somente na prática pertinente. Exemplos, resultados vazios/errados ou consultas quaisquer não conferem conclusão. Aprendizagem não depende de E1/E2/E3 e não bloqueia investigação/relatório. Sucesso descreve prática observada, sem alegar domínio de SQL.

Persistência formato2 mantém a chave existente e migra formato1 válido sem perder evidências, interações ou conclusão. Estado didático inválido recupera apenas aprendizagem; falha de storage continua permitindo jogar com aviso. Reset limpa caso/aulas e avisos transitórios, preservando outras aplicações. Resultados em trânsito anteriores ao reset são descartados.

## Arquivos da revisão

Novos: src/learning/curriculum.ts, evaluate.ts, progress.ts, useLearning.ts; src/ui/LearningPanel.tsx e NextStep.tsx; tests/learning.test.ts e learning-browser.spec.ts; docs/aprendizagem.md e este registro.

Alterados: src/ui/App.tsx e styles.css; src/game/storage.ts; src/content/case.ts (retirada do mecanismo antigo de dicas); playwright.config.ts; tests/browser.spec.ts. Documentação sincronizada: README da raiz; docs/README.md, experiencia.md, requisitos.md, tarefas.md, arquitetura.md, decisoes/README.md, revisoes/README.md e entrega-mvp.md.

Sem alteração nesta revisão: dependências/lockfile, engine, Worker, cliente SQL, avaliador de evidências, registros narrativos/seed, imagem original e composição/conteúdo das fichas e dossiê. SHA-256 esperado do PNG: 439FEBFD149B714644547FECC8505DE894BEA87E4E74C3FDFC4F5E1B71C7ABBD.

## Verificações realmente executadas pelo programador

- TypeScript e Vite: build final exit0 após o último ajuste de acesso à explicação.
- pnpm test: 58/58 Vitest, quatro arquivos; inclui SQLite/WASM real, proteção, evidências, armazenamento, cliente e 23 testes novos de aprendizagem.
- QA_BASE_URL=http://127.0.0.1:4173/ com pnpm exec playwright test: 8/8 testes Edge isolado sobre build estático, 15,2s. Abrange os cinco testes originais e três novos, antes do último ajuste de acesso à explicação.
- Após esse último ajuste: pnpm exec playwright test tests/learning-browser.spec.ts, 3/3, 6,7s. Inclui acesso/foco/retorno da explicação e visibilidade inicial de exemplo/carregar/explicação/execução. A suíte completa não foi repetida depois dessa mudança localizada; revisor deve validar o estado final independentemente.

O percurso simulado de novato extrai exemplos e mudanças dos próprios controles/textos da aplicação, sem consultas de solução externas no teste. Executa exemplo sem crédito, edita prática, percorre sete lições, recarrega progresso e conclui investigação. Também verifica modo livre, migração antiga, sintaxe/vazio, teclado/reset e preservação de outras chaves. Essas verificações não equivalem a estudo com alunos reais.

Capturas reais: [início](../artifacts/qa-learning/01-inicio.png), [primeira lição](../artifacts/qa-learning/02-primeira-licao.png), [prática e resultado](../artifacts/qa-learning/03-pratica-e-resultado.png), [dossiê](../artifacts/qa-learning/04-dossie.png). As capturas 02 e03 usam viewport1366×768, sem fullPage; a inicial do computador foi capturada sem rolagem prévia. CUA indisponível por falha de infraestrutura; alternativa usada foi Playwright com Edge isolado, sem perfil pessoal.

## Operação e limites

Build estático local servido em http://127.0.0.1:4173/ durante QA. Para reabrir: instruções do [README](../README.md), Node e scripts/serve.mjs; nenhum backend de aplicação. Servidor QA deve ser encerrado após revisão.

Não houve teste pedagógico com aluno real, certificação geral de acessibilidade ou compatibilidade universal. Resultados equivalentes demonstram a prática requerida, sem provar uso de operador específico ou domínio; não existe garantia antifraude/proveniência. Persistência é local ao navegador. Limites e proteção SQL originais permanecem. Aprovação registrada somente após o parecer real.

## Validação independente posterior

O revisor confirmou build final exit0,58/58 Vitest e8/8 Playwright finais em15,1s, além de92links válidos. [Parecer0007](revisoes/0007-ux-ensino-sql.md) delimita escopo, hashes, limites e sugestão não impeditiva de foco ao retornar ao código, não implementada agora.
