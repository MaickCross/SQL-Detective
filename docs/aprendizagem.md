# UX-01 — Ensino explícito de SQL pelo colega

Estado: revisão AUTORIZADA pelo usuário após experimentar o MVP, implementada e verificada pelo programador; APROVADA pelo revisor independente no estado inspecionado: [parecer0007](revisoes/0007-ux-ensino-sql.md). O parecer0006 permanece histórico de funcionalidade, sem demonstrar aprendizagem por novatos. A aprovação não comprova eficácia pedagógica com alunos reais.

Feedback do usuário: interface pouco intuitiva; dicas pressupõem conhecimento, faltam exemplos de código e colega visível. Arte, cenário, dossiê e fichas foram aprovados e serão preservados. Sem novos casos, IA, backend ou serviços.

## Decisões e sequência

Colega/Aprender SQL fica rotulado no cabeçalho nos três ambientes. No modo iniciante, painel em fluxo abre ao entrar no computador; recolhível, sem modal cobrir editor/resultados. Banco completo acessível por controle de esquema. Cena recebe objetivo concreto e próximo passo. Modo livre não abre aula obrigatória.

Sete lições independentes de E1/E2/E3. Cada uma tem objetivo, explicação sem pressupor termos, exemplo SQL real formatado desde início, partes explicadas, interpretação esperada e prática diferente. Carregar exemplo é explícito, sem executar, e o botão rotulado tem aviso visível de substituição, que constitui consentimento sem modal extra; trocar lição não apaga editor. Próxima lição só habilita após prática, mas nenhuma aula bloqueia cena/dossiê/relatório/caso. Referências de aulas podem ser consultadas sem concluir.

| Lição | Exemplo de ensino | Prática diferente e critério observável |
|---|---|---|
| L1 banco/tabela/linha/coluna, seleção/origem | Todas as linhas de funcionários, asterisco e ponto e vírgula explicados | Trocar origem para documentos; 3 documentos e4campos completos |
| L2 escolher colunas | Título e tipo dos documentos | Nomes e cargos dos3funcionários; exatamente2colunas, aliases/ordem das colunas aceitos |
| L3 filtro/texto/aspas | Documento DOC-102 | Trocar texto para DOC-101; somente contrato com campos completos |
| L4 combinar condições | Retirada de DOC-102 | Devolução de DOC-103; somente MOV-008. Remover um dos critérios traz linhas adicionais e não conclui |
| L5 ordenar e acesso/evento | Eventos de acesso, do recente ao antigo | Remover filtro, manter4campos registro/documento/evento/data e ordenar todos8eventos do recente ao antigo; ordem das linhas importa |
| L6 chaves e aliases | IDs de registro/funcionário das movimentações DOC-102 | Trocar para DOC-101; par MOV-002/FUN-002, sem deduzir nome só pelo identificador |
| L7 relação de duas tabelas | Números de registros+nomes de DOC-102, explicando alias, ponto e condição da relação | Trocar para DOC-101; MOV-002/Rafael, sem pares errados/extras; apoiar interpretação e apontar impressora/dossiê |

Avaliador didático em módulo próprio: resultados tipados do SQLite real, conjunto exato de fatos/projeções e ordem quando exigida. Não compara consulta com texto gabarito. Exemplos têm resultados diferentes das práticas; executar/carregar exemplo não conclui. Erro/vazio/colunas faltantes/linhas extras/ordem errada devolvem orientação específica; sucesso nomeia prática realizada, não domínio. Equivalentes/aliases/ordem condições aceitos. Isto não verifica antifraude/proveniência universal nem eficácia pedagógica real.

## Contratos e persistência

Aprendizagem tem lição atual, práticas concluídas, tentativas e apoio por lição, separada das evidências. Resultado pertence à lição ativa no momento da execução. Formato2 de progresso mantém a chave existente e aceita formato1 válido, preservando caso/evidências/interações/conclusão e acrescentando defaults didáticos. Campos didáticos inválidos são recuperados sem descartar caso válido; versões desconhecidas/caso inválido continuam rejeitados. Reset limpa caso+lições e toast/timer, preservando outras aplicações.

## Aceite e verificações previstas

Percurso de novato só com instruções/controles internos, exemplos reais e edição indicada na UI; nenhuma consulta solução injetada de fora no teste. Testar cada prática correta/errada/exemplo/equivalente e ordenação com SQLite real; migração1→2, reabertura/reset; modo livre; colega visível sem scroll inicial em1366x768; teclado/foco/Escape/reduzir movimento. Manter35testes anteriores e fluxos de caso/proteções/timeout. Capturas do início, painel com exemplo/prática/resultado e dossiê. PNG permanece idêntico byte a byte, dossiê/fichas preservados.

## Fundamentação e limites

Alternar exemplos resolvidos com prática é orientação de desenho por analogia, não prova de eficácia específica de SQL Detective. Referências fornecidas pelo arquiteto:

- [IES — Organizing Instruction and Study](https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/20072004.pdf)
- [EEF — Supporting pupils with worked examples](https://educationendowmentfoundation.org.uk/news/supporting-pupils-with-worked-examples)

Resultados reais em [entrega UX-01](revisao-ux-01.md):58Vitest,8fluxos Edge estáticos e3checagens afetadas após o último ajuste do painel. Isto é walkthrough simulado, não estudo com alunos.

Acesso visível Entenda cada parte acompanha o botão carregar e leva à seção nomeada de explicação/interpretação, no mesmo painel, com foco e retorno explícito ao código. Exemplos, carregamento e esse acesso foram verificados integralmente no viewport1366x768 sem rolagem inicial. A prática tem instrução inicial visível e retorno específico.
