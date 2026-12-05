# Visão do produto

**Estado atual — UX-02:** caso introdutório ampliado, fluxo unificado em 5 missões sequenciais e vitrine da trilha futura implementados pelo programador, aguardando revisão independente. As aprovações anteriores ([0006](revisoes/0006-aprovacao-mvp.md) e [0007](revisoes/0007-ux-ensino-sql.md)) permanecem históricas. O catálogo exibe prévias concretas dos Casos 02 e 03 explicitamente marcadas como indisponíveis no momento.


## Problema e proposta

A proposta é contextualizar a aprendizagem e a prática de SQL em investigações
fictícias. O problema descrito no material inicial é a falta de propósito percebido
em exercícios descontextualizados; sua prevalência ainda não foi validada com alunos.

O usuário confirmou que deseja um jogo de investigação com histórias cativantes,
em que descobrir a solução e conseguir usar SQL tenham importância semelhante.
Conversas, objetos e consultas devem participar da investigação.

## Público e aprendizagem

Pessoas sem conhecimento de SQL devem aprender enquanto jogam; pessoas que já
conhecem a linguagem devem poder praticar e resolver os mistérios sem ensino
forçado. A meta é familiaridade com SQL básico/intermediário, ainda sem currículo
ou métricas de domínio definidos. Estudantes de cursos de informática são um
público sugerido no texto inicial; uso exclusivamente acadêmico não foi confirmado.

A progressão combina ordem recomendada e indicação dos conhecimentos usados por
investigação com acesso livre a outros casos, sem exigir conclusão dos anteriores.
Detalhes em [experiência](experiencia.md) e RF-13 em [requisitos](requisitos.md).

PBL, gamificação e aprendizagem por descoberta foram sugeridas no material inicial.
Não há validação de eficácia pedagógica nem metodologia formal definitivamente escolhida.

## Experiência e escopo

A primeira entrega será um trabalho acadêmico e deverá ser completamente funcional
no núcleo de MVP definido abaixo. O usuário expressou ambição além do uso acadêmico,
mas o objetivo secundário exato permanece em aberto. Não há autorização de publicação.
Prazo informado: “até amanhã”, correspondente a **2026-11-30, America/Bahia**, pela
data da conversa (2026-11-29). O usuário pediu não focar em horário por enquanto;
o prazo fica registrado sem hora. A viabilidade não foi validada e não há cronograma.

A primeira versão prioriza a experiência individual: a pessoa acessa o jogo,
escolhe um caso e investiga com orientação disponível. Um professor poderá usar
o jogo como complemento, sem recursos próprios nessa versão. Turmas, autoria e
acompanhamento específicos para professores ficam fora dela, sem promessa de
evolução. O MVP não terá backend nem login.

A primeira versão será exclusivamente web, acessada pelo navegador em computadores
e notebooks; celulares ficam fora do escopo inicial. Arquitetura-base aprovada:
React e TypeScript, Vite, CSS, SQLite via sql.js/WebAssembly no navegador, execução
SQL em Web Worker e progresso em localStorage, sem backend no MVP. A faculdade
não exige linguagem específica. Hospedagem, navegadores específicos, resoluções
e condições de conexão ou uso offline ainda não foram definidos.

O usuário confirmou **um único caso introdutório completo** como MVP: história
com começo, investigação e solução; um cenário fixo com personagens e objetos
clicáveis; colega orientador e dicas progressivas; banco explorável e consultas
SQL reais; evidências automáticas no dossiê; relatório guiado, avaliação e
possibilidade de continuar após erro sem perder progresso. Introdução e
demonstração do jogo acontecem nesse mesmo caso.

O caso será ambientado no escritório de uma pequena empresa: antes de receber um
cliente importante, um contrato impresso desaparece e um funcionário é acusado;
alguém esconde um erro profissional e desvia responsabilidade para um colega. Detalhes
em [experiência](experiencia.md). O tom é suspense leve com humor de escritório;
Rafael esconde o contrato com valor errado e tenta responsabilizar Clara; Helena
é gestora. Último acesso de Clara não equivale à retirada anterior por Rafael.
Solução, nomes e três tabelas conceituais foram aprovados. Título, cronologia,
registros, diálogos e regras detalhadas estão propostos no
[pacote do caso](casos/001-o-contrato-que-evaporou.md), sem aceite individual dos detalhes.

Não se pretende cobrir todo o SQL básico/intermediário na entrega de amanhã.
O núcleo pedagógico inclui selecionar informações, linhas/colunas, filtros,
combinação de condições, ordenação e relação de duas tabelas em descoberta final
orientada pelo colega. Agrupamentos, cálculos e subconsultas ficam fora do MVP.
O pacote e o [plano](plano-execucao.md) concretizam atividades, dados ficcionais,
avaliação e verificações como propostas do arquiteto, sujeitas à revisão e validação.
Outros casos, variedade de cenários e conteúdo aprofundado ficam fora do MVP,
como possíveis evoluções sem promessa. Materiais acadêmicos além da aplicação
ainda não foram informados. Recorte aprovado não autoriza implementar código:
a conversa avança ao planejamento arquitetural, antes de plano técnico completo
e pedido de execução. O usuário permite definir arquitetura quando o arquiteto
julgar a ideia pronta; o arquiteto considera visão e recorte suficientes para
iniciar esse planejamento. Depois, o usuário aprovou a arquitetura-base descrita
no [ADR-0002](decisoes/0002-arquitetura-mvp-no-navegador.md); o plano técnico
detalhado está documentado como proposta antes de qualquer execução autorizada.
Detalhes em [experiência](experiencia.md) e [requisitos](requisitos.md).

Uma fronteira da primeira versão está confirmada: o jogador poderá apenas consultar
dados para leitura. Criação de tabelas, inserção, alteração e exclusão ficam para
possível discussão futura, sem compromisso. Isso não fecha currículo ou garantias técnicas.

Ficam fora do MVP: login, backend, turmas, ambiente do professor,
autoria de casos, relatórios de desempenho para professores, XP, patentes,
conquistas, IA, monetização ou publicação. O relatório guiado de conclusão do caso
foi definido separadamente em [experiência](experiencia.md).
Retorno a suspeitos e registro manual são possibilidades de evolução, sem compromisso
de implementação. Hospedagem segue em aberto; o prazo acadêmico consta acima.

O usuário definiu a sequência: concluir primeiro o MVP funcional e depois evoluir
para uma arquitetura mais robusta, modular e escalável conforme necessidades.
Separação básica de responsabilidades já faz parte do MVP. Isso não promete
capacidade futura, reescrita ou escolha de stack de servidor.

Limitações aceitas: progresso apenas no navegador, sujeito à perda ao limpar dados;
conteúdo e solução inspecionáveis pelo jogador; sem garantia de avaliação resistente
a manipulação. Não há sincronização de progresso entre dispositivos prevista.

## Questões em aberto

- Validar textos, cronologia, dados ficcionais, dicas e epílogo propostos no pacote.
- Duração do caso e detalhamento final das atividades; quantidade definida em um para o MVP.
- Validar regras propostas de evidência/relatório e mapeamento tipado de resultados.
- Como iniciar sem orientação; acesso a outros casos sem concluir a introdução
  já foi definido pela livre escolha.
- Relação entre descobertas antecipadas, progressão narrativa e banco completo.
- Fechar limites de célula/payload, detalhes de persistência, compatibilidade e distribuição;
  eventual escopo futuro de professor,
  cujos recursos específicos já foram excluídos da primeira versão.
- Testes com usuários para validar interesse, compreensão e autonomia.
