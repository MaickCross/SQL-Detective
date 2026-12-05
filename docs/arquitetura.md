# Arquitetura — arc42 adaptado

**Estado atual — UX-02:** reformulação implementada pelo programador e aguardando revisão independente. Os pareceres [0006](revisoes/0006-aprovacao-mvp.md) e [0007](revisoes/0007-ux-ensino-sql.md) permanecem históricos para versões anteriores.

## UX-02 — Fluxo unificado em 5 missões

Substitui o fluxo fragmentado anterior mantendo intactos `src/sql/engine.ts` (SQLite via `sql.js` em Web Worker, `PRAGMA query_only=ON`, validação AST e limites), as imagens e hotspots da cena e o laboratório independente `src/pages/Academy.tsx`.

- `src/content/case.ts`: amplia o Caso 01 para `12` funcionários, `10` documentos e `32` movimentações inseridas em ordem não-cronológica.
- `src/game/missions.ts`: define as 5 missões sequenciais, o bloco "Ajuda com SQL" com exemplos de outros dados e a validação flexível baseada nos fatos retornados pelo SQLite (`evaluateMissionQuery`).
- `src/game/evidence.ts`: avalia o **Veredito Final** (`assessVerdict`) em linguagem direta sem códigos `E1/E2/E3`.
- `src/game/storage.ts`: adota versão `4` de progresso (`completedMissions`, `clues`, `m3QueryDone`, `printerInspected`) com migração segura de saves legados (`v1`, `v2`, `v3`).
- `src/ui/MissionPanel.tsx`: componente unificado para `Escritório`, `Computador` e `Dossiê`.



Estado: arquitetura-base aprovada pelo usuário; plano técnico detalhado documentado
como proposta do arquiteto para revisão, com implementação autorizada e revisão pendente. Decisão canônica no
[ADR-0002](decisoes/0002-arquitetura-mvp-no-navegador.md). Detalhes do caso e do plano
amadurecem no [pacote](casos/001-o-contrato-que-evaporou.md) e no
[plano](plano-execucao.md); aprovação de arquitetura não equivale a código autorizado.
Estrutura inspirada nas [12 seções arc42](https://arc42.org/overview/), com texto
próprio e referências a fontes canônicas para evitar duplicação.

## 1. Introdução e objetivos

Consulte [visão](visao.md) e [requisitos](requisitos.md). Interesse narrativo,
aprendizagem e autonomia são intenções confirmadas, ainda sem metas quantitativas.

## 2. Restrições

Etapa atual: definição e planejamento técnico, com documentação. Arquiteto não edita arquivos nem
implementa; programador registra e implementa somente escopo autorizado; revisor
independente valida. A faculdade não exige linguagem específica. Primeira versão exclusivamente
web para computadores/notebooks (RF-16); operação e hospedagem permanecem abertas.
A primeira versão restringirá a atuação SQL do jogador a consultas de leitura
(RF-14); mecanismos e limites estão propostos no plano, sem verificação de produto.
Primeira entrega: trabalho acadêmico completamente funcional no núcleo de MVP
confirmado, um caso introdutório completo em um cenário fixo, com consultas SQL
reais (RF-17/RF-18). Prazo: 2026-11-30, America/Bahia, sem hora; o usuário pediu
não focar horário por enquanto. Viabilidade não avaliada e cronograma inexistente.
Solução, nomes e três tabelas conceituais foram aprovados; detalhes de atividades,
dados e operação estão propostos no pacote/plano. Conceitos centrais estão em RF-21. Código autorizado posteriormente por “aprovo e autorizo”. Ambição além do acadêmico existe, mas seu objetivo exato está aberto.

## 3. Contexto e escopo

O jogador investiga casos com conversas, objetos e SQL. Cenário, computador e
dossiê são áreas da experiência, não serviços ou componentes técnicos definidos.
A primeira versão prioriza a experiência individual, sem recursos específicos de
professor (RF-15); uso complementar pelo professor continua possível. Integrações
externas, autenticação e serviços de IA não estão aprovados.
O acesso inicial ocorre pelo navegador em computadores e notebooks; celulares não
integram o escopo inicial. Isso não define componentes técnicos ou topologia.
O núcleo do MVP está descrito em [visão](visao.md), RF-17 e RF-18. Outros casos,
cenários e conteúdo aprofundado ficam fora da entrega inicial, sem promessa futura.

## 4. Estratégia de solução

React/TypeScript para a interface, Vite para desenvolvimento/build e CSS para
aparência/animações. SQLite via sql.js/WebAssembly executa SQL real em Web Worker
no navegador. Progresso em localStorage, sem backend/login no MVP. Banco relacional
investigativo e estado do jogo são separados; conteúdo do caso fica separado da lógica.

Primeiro concluir o MVP funcional; depois evoluir robustez, modularidade e escala
conforme necessidades, com separação básica de responsabilidades desde o início.
Não há stack de servidor ou capacidade futura prometida. Alternativas e limites
aceitos constam no ADR-0002. Mecanismos implementados e verificações descritos na entrega.

## 5. Visão de blocos

Vista de contexto e responsabilidades da arquitetura aprovada. Os blocos internos
são módulos conceituais, não serviços independentes nem diretórios já implementados.

```mermaid
flowchart LR
    J[Jogador em computador ou notebook] --> APP
    subgraph APP[SQL Detective no navegador]
        UI[Experiência: cena e diálogos] --> INV[Investigação: descobertas e progresso]
        UI --> CON[Consultas: resultados e erros]
        CON --> WORK[Web Worker: sql.js e SQLite]
        INV --> EVI[Evidências e relatório]
        INV --> PER[Persistência do estado]
        CASO[Conteúdo do caso] --> UI
        CASO --> INV
        CASO --> WORK
        CASO --> EVI
    end
    PER --> LOCAL[localStorage do navegador]
```

Responsabilidades aceitas:

| Área | Responsabilidade |
| --- | --- |
| Experiência | Cena, personagens, objetos, diálogos e ajuda visível |
| Investigação | Estado de descobertas e progresso; integração do ciclo investigativo |
| Consultas | Execução no Worker, resultados, erros e limites a detalhar |
| Evidências/relatório | Descobertas registradas, apresentação e avaliação guiada |
| Persistência | Estado local do jogo, sem misturá-lo ao banco investigativo |
| Conteúdo do caso | História, interações, dados e regras separados da engine |
| Documentação/verificações | Decisões, critérios e evidências de validação |

Não há backend no MVP. Vistas formais adicionais de C4, implantação e contratos
serão acrescentadas apenas quando esclarecerem decisões reais. Este diagrama
de responsabilidades não representa um ER ou contrato completo de dependências.

## 6. Visão de execução

Fluxo do jogador em [experiência](experiencia.md). Sequência conceitual aprovada:
interface solicita execução, módulo de consultas encaminha ao Worker com SQLite,
resultado/erro volta à interface e as descobertas podem atualizar evidências e
progresso. Persistência guarda estado do jogo em localStorage. Mensagens, validação,
gatilhos de evidência, critérios de avaliação e recuperação estão propostos no pacote/plano;
um retorno SQL não deve ser presumido prova automática de uma hipótese.

## 7. Visão de implantação

Confirmado: primeira versão exclusivamente web, pelo navegador em computadores e
notebooks, sem servidor de aplicação no MVP. Vite produzirá os arquivos da aplicação;
hospedagem e forma de entrega ainda estão em aberto. Também pendentes: ambientes,
versões, navegadores específicos e resoluções. Não foram definidos conexão contínua ou funcionamento
offline. Esta fronteira de plataforma não é autorização de deploy ou publicação.

## 8. Conceitos transversais

Documentação segue o [padrão](padrao-documentacao.md). Persistência em localStorage
é decisão aceita; formato versionado, validação e recuperação são propostas no plano. Conteúdo/solução
inspecionáveis e progresso apenas local são limites aceitos, sem garantia anti-manipulação.

SQL somente leitura é requisito: Worker/sql.js não o garantem automaticamente.
Plano propõe uma instrução de leitura, validação estrutural anterior à preparação,
bloqueio de escrita/administração/transações/anexação/PRAGMAs e proteção adicional
do motor, sem usar query_only como fronteira única. Orçamento inicial: 10.000
caracteres, 500 linhas e 3 segundos de execução após motor pronto, ajustáveis por
testes. Timeout recria Worker com dataset original, preserva progresso e ignora
respostas tardias por identificação/geração. Limites célula/payload e detalhes
de truncamento devem ser fechados e verificados antes da entrega.

Contratos propostos em prosa, estado versionado e validação estão no plano. Dados
tipados e fatos mínimos consistentes com referência do pacote geram evidências,
sem gabarito textual. Consulta ampla legítima pode encontrar evidências sem
demonstrar competência. Papéis ambíguos e relações contraditórias não geram cartão;
não há equivalência ou proveniência universal garantida.

## 9. Decisões arquiteturais

Veja [decisões](decisoes/README.md) e [ADR documental](decisoes/0001-padrao-documentacao.md).
Arquitetura-base aceita no [ADR-0002](decisoes/0002-arquitetura-mvp-no-navegador.md).
Modelo de campos/ER está proposto em [banco](banco-de-dados.md), com três tabelas
conceituais aceitas. Currículo detalhado ainda em desenvolvimento; núcleo pedagógico
confirmado em RF-21, incluindo relação orientada de duas tabelas na descoberta final.

## 10. Requisitos de qualidade

Veja os requisitos de qualidade em [requisitos](requisitos.md). Segurança de execução, desempenho,
acessibilidade e continuidade de progresso têm critérios propostos em T-01 a T-10
do plano, ainda sem testes do produto. Orçamentos técnicos são propostas ajustáveis,
não garantias verificadas. Interface desktop deve permitir teclado, foco visível,
contraste legível e redução de movimento.

## 11. Riscos e dívida técnica

Riscos a explorar: orientação excessiva reduzir autonomia; exploração sem apoio
frustrar iniciantes; registro automático revelar importância de uma pista;
liberdade do banco antecipar a narrativa; resultado correto não provar domínio;
produção de histórias e arte ampliar escopo; consultas longas ou escrita indevida.
Limites aceitos: perda do progresso ao limpar armazenamento local, conteúdo e
solução inspecionáveis e ausência de avaliação resistente a manipulação. Plano
de mitigação de escrita/tempo/linhas/recuperação proposto, ainda não implementado.
Restam validação do pacote e decisões de célula/payload, parser e mapeamento de
resultados antes da aprovação técnica final. São riscos e
limites de projeto, não falhas comprovadas. Não foi identificada dívida de código.

## 12. Glossário

**Caso:** investigação fictícia jogável. **Cena:** local visual fixo explorável.
**Pista:** informação que pode orientar uma pergunta. **Evidência:** descoberta
guardada para sustentar análise, sem implicar culpa por si só. **Dossiê:** consulta
de informações e descobertas. **Colega:** personagem que orienta o jogador.
**Banco do caso:** conjunto de dados consultável na investigação.

## UX-01 — Contratos de aprendizagem

Novos módulos src/learning: conteúdo/réguas tipadas, avaliação e controle de lições; LearningPanel e NextStep em src/ui. App apenas integra estado/resultado do motor e navegação. Nenhuma mudança da engine, Worker, seed ou avaliador de evidências. Formato2 de Progress contém learning(current, completed, attempts, support), mantendo mesma chave e migrando formato1; estado didático inválido reinicia apenas aulas, preservando caso válido. Resultado é associado à lição ativa no início da execução; reset invalida retornos em voo e limpa avisos transitórios. Contratos completos em [aprendizagem](aprendizagem.md).
