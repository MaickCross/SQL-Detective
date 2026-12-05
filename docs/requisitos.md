# Requisitos e rastreabilidade

**Estado atual — UX-02:** reformulação de fluxo e caso implementada pelo programador conforme escopo autorizado pelo usuário, aguardando revisão independente. A aprovação [0006](revisoes/0006-aprovacao-mvp.md) cobre o MVP anterior e o [parecer 0007](revisoes/0007-ux-ensino-sql.md) cobre a UX-01 anterior.


## Revisão UX-02 em andamento

Fluxo fragmentado substituído por 5 missões sequenciais no Painel de Missão Atual, caso ampliado (`12` funcionários, `10` documentos, `32` movimentações), bloco recolhível "Ajuda com SQL" com outros dados, Veredito Final enxuto sem códigos `E1/E2/E3` e vitrine com prévias futuras indisponíveis na página de casos. Arte, `src/sql/engine.ts` e Academia (`#aprender`) preservados.



Consolidação em 2026-11-29. Todos os critérios abaixo são propostas documentais
observáveis derivadas do comportamento confirmado; não são testes já executados
nem especificações técnicas completas. O produto anterior foi aprovado em0006; esta revisão tem evidências próprias e aguarda novo parecer.

| ID | Requisito / status | Origem na conversa | Critério observável proposto |
| --- | --- | --- | --- |
| RF-01 | Confirmado: atender iniciantes e quem já sabe SQL, sem ensino forçado | Resposta sobre público: “Ambos” | Iniciante encontra orientação; experiente consegue investigar sem explicações obrigatórias |
| RF-02 | Confirmado: investigação introdutória para ensinar primeiros conceitos | “em uma investigação introdutoria” | Há uma investigação destinada ao primeiro contato; currículo ainda pendente |
| RF-03 | Confirmado: colega orienta progressivamente, mais presente na introdução e sob demanda depois | Escolha do colega e aceitação da proposta de ajuda | Ajuda passa de objetivo investigativo a conceito e orientação de consulta conforme necessidade |
| RF-04 | Confirmado: explorar cenas fixas clicáveis, com pequenos efeitos e animações | Escolha explícita de cenas fixas | Personagens/objetos são acessíveis na cena, sem exigir movimentação de personagem |
| RF-05 | Confirmado: interações podem dar pistas, contexto ou descrições sem utilidade | Explicação sobre objetos clicáveis | Interações não são todas pistas indispensáveis; SQL participa da investigação |
| RF-06 | Confirmado: diálogos simples inicialmente | Escolha da opção simples | Primeiro escopo não exige sistema de confrontar suspeitos com novas provas |
| RF-07 | Confirmado: registrar automaticamente evidências nos primeiros casos | “primeiramente vamos seguir com o Registro automatico” | Uma descoberta relevante é guardada sem registro manual obrigatório; gatilhos ainda abertos |
| RF-08 | Confirmado: concluir por relatório guiado no dossiê, escolhendo responsável e respondendo perguntas específicas do caso com evidências registradas | Escolha inicial de responsável + evidências, detalhada pela aceitação posterior do relatório guiado | Relatório permite escolher responsável e responder às perguntas selecionando evidências; quantidade, formato e correção parcial permanecem abertos |
| RF-09 | Confirmado: conclusão errada preserva progresso e permite investigar; feedback sem revelar culpado | “podemos seguir com sua sugestao” após proposta correspondente | Após erro, descobertas permanecem e retorno aponta fragilidade sem entregar a solução |
| RF-10 | Confirmado: combinar cenário, computador e dossiê; fichas de personagens | Aceitação da recomendação e imagens 1, 2, 5 | As três funções são acessíveis; layout e navegação exatos pendentes |
| RF-11 | Interpretação vigente: banco completo acessível desde o início | Resposta “ambas” e leitura exposta pelo arquiteto | Exploração integral não depende de liberar registros; confirmar efeitos narrativos antes de implementar |
| RF-12 | Confirmado: apresentar relatório somente quando o jogador decidir estar pronto para concluir | Escolha explícita sobre o momento de acesso ao relatório | Relatório não é exibido desde o início nem fica disponível como rascunho durante a investigação; como voltar ou cancelar envio permanece aberto |
| RF-13 | Confirmado: oferecer ordem recomendada de aprendizagem e indicar os conhecimentos usados em cada investigação, com livre escolha de outros casos sem exigir conclusão dos anteriores | Usuário aceitou caminho recomendado e acesso livre; posteriormente limitou MVP a um caso | Conhecimentos do caso são indicados; ordem e acesso entre múltiplos casos permanecem diretrizes para evolução, sem exigir casos adicionais no MVP |
| RF-14 | Confirmado: primeira versão permite ao jogador apenas consultas de leitura | Resposta explícita do usuário: “apenas consultas” | Ambiente investigativo permite leitura e não permite ao jogador criar tabelas, inserir, alterar ou excluir dados; mecanismo técnico ainda será definido |
| RF-15 | Confirmado: priorizar experiência individual na primeira versão, sem recursos específicos para professores | Usuário aceitou pessoa acessar, escolher caso e jogar com orientação disponível | Jogador escolhe caso e investiga individualmente com ajuda disponível; turmas, autoria e acompanhamento específicos de professor não integram essa versão; uso como complemento pelo professor continua possível |
| RF-16 | Confirmado: primeira versão exclusivamente web, no navegador para computadores e notebooks | Usuário: “apenas web para computadores e notebooks” | Acesso e experiência inicial são projetados para navegador em computadores/notebooks; celulares ficam fora desse escopo; navegadores específicos, resolução e condições de conexão permanecem abertos |
| RF-17 | Confirmado: MVP com um único caso introdutório completo, em um cenário fixo, unindo introdução e demonstração do jogo | Usuário aprovou o recorte: “1. Sim” | Jogador percorre história com começo, investigação e solução; interage com personagens/objetos, recebe orientação progressiva, explora dados, registra evidências automaticamente e conclui por relatório guiado, podendo continuar após erro |
| RF-18 | Confirmado: executar consultas SQL reais no banco explorável do caso | Recorte de MVP e arquitetura-base aceitos pelo usuário | Consultas de leitura são efetivamente executadas em SQLite via sql.js/WebAssembly no navegador, em Web Worker; respostas predefinidas não satisfazem o requisito; detalhes de proteção pendentes |
| RF-19 | Confirmado: caso no escritório de pequena empresa, com contrato desaparecido e acusação indevida | Escolha do escritório, aceite da premissa e posterior “sim, podemos prosseguir” | Rafael esconde contrato com valor errado e acusa Clara; Helena é gestora; último acesso de Clara não prova a retirada anterior por Rafael; detalhes propostos no pacote; tom RQ-04 e pedagogia RF-21 |
| RF-20 | Confirmado: guardar progresso localmente no navegador, sem backend ou login no MVP | Aprovação da proposta técnica, incluindo localStorage e limitações locais | Progresso do jogo usa localStorage; perda ao limpar dados e ausência de sincronização são limites aceitos; formato e recuperação ainda serão definidos |
| RF-21 | Confirmado: ensinar seleção, linhas/colunas, filtros, combinação de condições, ordenação e relação de duas tabelas em descoberta final orientada pelo colega | Usuário respondeu “sim” à proposta pedagógica incluindo a relação final | Caso oferece o núcleo descrito e orientação do colega na descoberta com duas tabelas; agrupamentos, cálculos e subconsultas ficam fora do MVP; modelo físico e atividades detalhadas pendentes |
| RF-22 | Confirmado: banco investigativo com três tabelas conceituais — funcionários, documentos e movimentações do arquivo | Usuário aceitou solução e modelo conceitual apresentados | A descoberta relaciona registros e funcionários; depoimentos e anotação são conteúdo narrativo/dossiê; campos, ER e registros propostos documentados, sem schema executável |
| RF-23 | Confirmado nesta revisão: colega rotulado sempre visível e próximo passo concreto | Feedback do usuário e plano UX-01 do arquiteto | Cabeçalho acessível em cena/SQL/dossiê; painel em fluxo abre para iniciante no computador e pode ser recolhido; modo livre sem aula imposta |
| RF-24 | Confirmado: exemplos resolvidos e práticas diferentes para sete lições progressivas | Autorização para corrigir ensino a novatos | Código de ensino real formatado e partes explicadas; carregar explícito não executa, prática exige mudança explicada e feedback específico |
| RF-25 | Confirmado: avaliar aprendizagem separada de evidências | Plano UX-01 autorizado | Resultado tipado valida prática, aceita aliases/equivalentes e exige ordem quando pertinente; exemplo/consulta qualquer não conclui prática; aulas não bloqueiam caso |
| RF-26 | Confirmado: preservar progresso ao acrescentar aprendizagem | Plano UX-01 autorizado | Formato1 válido migra para2 com defaults didáticos; evidências/interações/conclusão mantidas; reabertura/reset e corrupção/falha tratados |
| RF-27 | Confirmado: fluxo unificado em 5 missões sequenciais com Painel de Missão Atual visível nos três ambientes | Plano UX-02 autorizado | Escritório, Computador e Dossiê exibem Missão X de 5, objetivo e ação direta sem bloquear exploração livre; bloco recolhível "Ajuda com SQL" usa outros dados |
| RF-28 | Confirmado: caso 01 ampliado mantendo as três tabelas conceituais | Plano UX-02 autorizado | Banco do caso contém 12 funcionários, 10 documentos e 32 movimentações (`2026-11-16`, `-03:00`), incluindo retirada às 08h42 sem devolução e sequência de Clara às 09h05–09h08 |
| RF-29 | Confirmado: validação flexível por resultados reais e Veredito Final sem códigos `E1/E2/E3` | Plano UX-02 autorizado | Missões SQL aceitam aliases/ordens/equivalentes, dão feedback educativo quando incompletas, registram pistas automaticamente e concluem no Veredito Final em linguagem direta |
| RF-30 | Confirmado: vitrine com competências do Caso 01 e prévias futuras indisponíveis | Plano UX-02 autorizado | Página de casos exibe `SELECT`, `WHERE`, `AND`, `ORDER BY`, `JOIN` no Caso 01 e prévias explicitamente indisponíveis dos Casos 02 (`COUNT`, `SUM`, `GROUP BY`, `HAVING`) e 03 (`LEFT JOIN`, subconsultas, `CASE`) |
| RF-31 | Confirmado: Ajuda com SQL sempre fechada com trava de 2 tentativas e 2 camadas | Plano UX-03 autorizado | Em `m1`–`m4`, ajuda inicia fechada e desabilitada até 2 tentativas (`0/2`, `1/2`); ao desbloquear, abre Camada 1 (dica conceitual) e revela Camada 2 (exemplo com outros dados) sob clique em `Ver exemplo com outros dados` |
| RF-32 | Confirmado: diagnóstico amigável de erros SQLite, síntese compacta e resumo do percurso no Epílogo | Plano UX-03 autorizado | Erros comuns do SQLite exibem dica em português mantendo `validateReadQuery` intacta; missão concluída exibe tag compacta `Praticado: ...`; Epílogo exibe `Consultas executadas`, `Missões SQL sem ver exemplo` (`X de 4`) e conceitos praticados |
| RQ-01 | Confirmado: interesse narrativo e aprendizagem têm importância semelhante | “ambos”, história cativante e “jogo de verdade” | Validação com usuários ainda precisa de método e métricas |
| RQ-02 | Confirmado: tom e crimes variados conforme caso | Aceitação de combinação e crimes variados | Catálogo poderá variar; não exige todos os gêneros no MVP |
| RQ-03 | Confirmado: objetivo de familiaridade com SQL básico/intermediário | Resposta sobre público e ensino | Currículo e indicadores de familiaridade ainda a definir |
| RQ-04 | Confirmado: suspense leve com humor de escritório no primeiro caso | Escolha explícita do usuário para o caso introdutório | Textos e apresentação do caso seguem esse tom; tom global poderá variar em possíveis casos futuros |
| RQ-05 | Confirmado: responsabilidades separadas desde o MVP e evolução robusta/escalável depois do MVP funcional | Aprovação da organização proposta e sequência acrescentada pelo usuário | Conteúdo, execução SQL, investigação, apresentação, evidências/relatório e persistência têm responsabilidades delimitadas; não pressupõe capacidade futura ou backend escolhido |

As [decisões de produto](decisoes/README.md) agrupam essas escolhas. Propostas de
professor, pontuação, IA e stack do texto inicial não
integram esta lista como requisitos confirmados. Critérios finais de implementação
devem ser detalhados no plano autorizado e revisados antes da execução.

RF-17/RF-18 delimitam o núcleo aprovado, com código posteriormente autorizado. RF-21 define
conceitos centrais; solução/tabelas aprovadas em RF-19/RF-22. Atividades, dados e
avaliação detalhados têm propostas no pacote/plano, ainda sujeitos a validação. O objetivo
amplo básico/intermediário (RQ-03) não deve ser interpretado como cobertura completa
no MVP. Outros casos, cenários e conteúdo aprofundado ficam fora dessa entrega.

A seleção técnica vigente está no [ADR-0002](decisoes/0002-arquitetura-mvp-no-navegador.md).
Os critérios de RF-14 não estão tecnicamente garantidos somente pela escolha de
Worker/sql.js: bloqueio de escrita, tempo, linhas, recuperação e avaliação ainda
foram detalhados como propostas no [plano](plano-execucao.md), ainda sem testes de
produto. Conteúdo e solução inspecionáveis e ausência
de avaliação resistente a manipulação são limitações aceitas, não garantias a implementar.

Critérios técnicos propostos PA-01 a PA-05, tarefas T-01 a T-10 e regras E1/E2/E3
estão no plano/pacote; não são aceites individuais do usuário ou produto implementado.
