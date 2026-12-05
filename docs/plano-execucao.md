# Plano de execução do MVP — proposta documental

**Estado atual — execução autorizada:** o usuário declarou “aprovo e autorizo” para o pacote e o plano. O MVP foi implementado e verificado pelo programador, aguardando revisão independente do produto. Decisões locais, critérios e evidências em [entrega do MVP](entrega-mvp.md). As formulações históricas de proposta abaixo foram aceitas nessa autorização; não representam um impedimento atual à implementação.


Registro: 2026-11-29, America/Bahia. Origem: decisões de projeto do arquiteto sob
a [arquitetura-base aceita](decisoes/0002-arquitetura-mvp-no-navegador.md).
**Plano aprovado e execução autorizada pelo usuário; implementação concluída pelo programador, sem aprovação independente do produto ainda.**
Plano e pacote do caso são propostas prontas para revisão, não evidências de execução.
O prazo acadêmico permanece 2026-11-30 sem hora, sem promessa de viabilidade.

## Bases e fontes canônicas

Produto/requisitos em [visão](visao.md) e [requisitos](requisitos.md); campos/ER em
[banco de dados](banco-de-dados.md); fatos, alegações, dados ficcionais e regras de
evidência no [pacote do caso](casos/001-o-contrato-que-evaporou.md). Não duplicar os
registros iniciais fora desse pacote. Módulos já aceitos em [arquitetura](arquitetura.md).

## Contratos propostos em prosa

**Execução:** pedido tem identificador único e texto da consulta. Resposta preserva
identificador, colunas, linhas tipadas, indicação de truncamento, tempo de execução
e erro quando houver. Estados do motor: carregando, pronto ou erro; timeout só
conta para execução após pronto. Resposta não atualiza evidências se pertencer a
pedido/geração do Worker já descartados. Contratos exatos e validação serão revisados.

**Avaliação:** recebe projeção tipada inequívoca dos fatos reconhecidos do resultado
completo não truncado, compara com relações de referência do pacote e estado do caso;
devolve novas descobertas ou avaliação das associações do relatório. Não compara
SQL com gabarito textual nem transforma consulta ampla em prova de competência.

**Persistência:** carregar, salvar e reiniciar apenas o estado do jogo daquele
aplicativo/caso. Estrutura versionada mínima: identificação/versão do caso,
evidências, interações, dicas e conclusão. Reidratação valida tipos, versão e IDs;
política para incompatibilidade deve ser definida, sem reutilização silenciosa.
Não persistir motor nem banco mutável. Falha de armazenamento permite jogar,
informando claramente que o progresso não está sendo salvo.

## Decisões técnicas propostas e garantias a verificar

Rastreabilidade: PA-01 modelo/ER; PA-02 execução limitada; PA-03 evidências/relatório;
PA-04 estado/persistência; PA-05 entrega/verificações. São decisões propostas do
arquiteto, não aprovações individuais do usuário; índice em [decisões](decisoes/README.md).

Só uma instrução de consulta de leitura por execução. Bloquear escrita, administração,
transações e anexação de bancos **antes de preparar a instrução**. A validação deve
compreender estrutura, comentários e strings; prefixo ou expressão regular não podem
ser a proteção única. PRAGMAs do jogador são bloqueados antes de preparar, pois
preparação pode ter efeitos. Acrescentar proteção de leitura do motor SQLite;
query_only não é fronteira única. A API disponível e o mecanismo estrutural deverão
ser confirmados na implementação e revistos, sem fixar biblioteca sem necessidade.

Orçamento inicial ajustável por testes reais: 10.000 caracteres por consulta,
500 linhas retornadas e timeout de execução de 3 segundos após motor pronto.
Definir e verificar limite de tamanho por célula/payload e política explícita de
truncamento antes da entrega; os números destes dois limites ainda não estão fechados.
Mostrar truncamento; não gerar cartões a partir de resultado truncado conforme pacote.

Timeout encerra o Worker e o recria com os dados originais. Progresso investigativo
não é perdido. Descartar respostas tardias por identificador e geração; detalhes
de cancelamento/recuperação devem ser verificados. Erros de sintaxe e resultados
vazios não punem o jogador. Worker não é garantia de leitura ou antifraude.

## Tarefas sequenciais e critérios observáveis propostos

| ID | Tarefa delimitada | Critério de aceite proposto |
| --- | --- | --- |
| T-01 | Fechar pacote do caso | Cronologia, diálogos, objetos, dados, solução, objetivos e regras positivas/negativas coerentes; distinguir depoimentos falsos dos fatos; validar detalhes propostos |
| T-02 | Preparar base React/TypeScript/Vite e módulos | Responsabilidades separadas, conteúdo desacoplado e navegação desktop entre cena, computador e dossiê; nenhum backend/login |
| T-03 | Integrar Worker/sql.js/SQLite | Assets JS/WASM correspondentes carregados localmente pela aplicação; pronto/erro visíveis; consulta real ao dataset do caso; falha de inicialização recuperável |
| T-04 | Implementar execução limitada de leitura | Uma instrução; validação estrutural antes de preparar e defesa do motor; bloqueios e orçamentos acima verificados; fechar limites célula/payload e truncamento; timeout/recriação sem perda e sem aceitar retorno tardio |
| T-05 | Integrar descobertas/dossiê | E1/E2 exigem fatos mínimos e ausência de relações contraditórias no resultado completo; E3 por interação; aliases/ordens/extras inequívocos aceitos; cartesiano/condição errada/ambiguidade/truncamento não geram cartão; mapeamento e referência definidos e revisados |
| T-06 | Implementar relatório guiado | Só ao solicitar conclusão; responsável + associações propostas; erro aponta fragilidade sem revelar solução/perder progresso; retorno à investigação; consulta alternativa com fatos mínimos aceita |
| T-07 | Persistir progresso versionado | Recarregar preserva estado válido; erro de storage permite jogar sem salvamento com aviso; incompatibilidades tratadas; reset só apaga chaves próprias, sem afetar outros dados |
| T-08 | Finalizar arte/efeitos e acessibilidade | Estilo coerente com referências, assets com direitos adequados; cena/diálogos/consultas/relatório utilizáveis por teclado, foco visível, contraste legível e opção de reduzir movimentos; critérios desktop verificados |
| T-09 | Verificar integração e ciclo completo | Engine real, alternativas, erros, vazios, bloqueios, múltiplas instruções, comentários/strings, timeout/retorno tardio, relatório errado/correto, reload/reset e build verificados; evidências reais; revisão independente do estado final |
| T-10 | Documentar operação | README com execução local e produção estática coerentes com build/Worker/assets; limitações registradas; nenhuma publicação, deploy ou merge sem autorização |

Somente um programador escreve por vez; correções retornam a ele e passam por
nova revisão. Versões, biblioteca de editor e ferramentas de teste serão escolhidas
após checar ambiente e necessidade. Instalação e configuração local do produto foram posteriormente autorizadas e executadas.

## Estratégia de validação planejada

Verificações proporcionais: regras de domínio e avaliação com entradas positivas e
negativas; engine SQLite real para sintaxe, resultados e bloqueios; integração Worker
para timeout/retorno tardio e recuperação; fluxo completo do único caso na interface.
Incluir instruções múltiplas, comentários/strings com palavras de comandos, PRAGMAs,
escrita/administração/transação/anexação e falhas de carregamento/storage. Resultados
alternativos com mesmos fatos mínimos consistentes não exigem SQL idêntico.
Obrigatórios: relação ampla correta, consulta alternativa, aliases/reordenação,
extras inequívocos, cartesiano, condição de relação errada, papéis ambíguos,
truncamento e nome isolado. Verificar que contradição em outro par retornado impede
E2 e tupla contraditória do mesmo movimento impede E1. Conferir build estático,
assets correspondentes e execução documentada. Verificações reais executadas constam na entrega; aprovação do produto ainda depende do revisor.

## Pendências explícitas para revisão/implementação

- Validar o pacote ficcional e finalizar textos, opções, epílogo e dicas.
- Escolher/verificar mecanismo estrutural e defesa adicional do motor antes da aprovação final.
- Fechar limites de célula/payload, truncamento e detalhes de recuperação/incompatibilidade.
- Definir mapeamento tipado de resultados/aliases; não prometer equivalência ou proveniência universal.
- Distinguir descoberta obtida de competência aprendida: consulta ampla legítima pode
  gerar evidência, sem provar domínio. Não há avaliação antifraude no cliente.
- Definir ambientes/versões e critérios de compatibilidade desktop após verificar contexto.
- Autorização recebida e executada; submeter produto e evidências ao revisor independente.
