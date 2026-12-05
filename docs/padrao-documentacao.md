# Padrão de documentação

Estado: adotado pelo arquiteto no escopo de documentação autorizado pelo usuário
em 2026-11-29. Não representa certificação nem escolha de tecnologias do produto.

## Abordagem

Docs as Code: Markdown em português e UTF-8 junto aos arquivos do projeto, com
histórico de versões quando houver repositório e revisão independente. Arquitetura
segue arc42 adaptado; vistas arquiteturais seguem C4; decisões significativas
usam ADRs no estilo MADR. Produto e aprendizagem possuem especificações próprias,
pois arc42 não substitui o desenho da experiência educativa.

Mermaid é o formato preferencial dos diagramas documentais quando suportado.
Essa convenção não define a stack do aplicativo. Diagramas de contexto, fluxo,
sequência, estados e entidade-relacionamento só entram quando esclarecem decisões
reais; contêineres, componentes e implantação aguardam definição técnica.
O usuário esclareceu que deseja diagramas do sistema, não histogramas estatísticos.

## Status, origem e rastreabilidade

- **Confirmado:** aceito explicitamente pelo usuário, com origem identificada.
- **Diretriz documental:** escolha do arquiteto dentro da autorização documental.
- **Proposta:** sugestão ainda não aceita; não é requisito obrigatório.
- **Interpretação vigente:** entendimento exposto ao usuário, sem confirmação
  inequívoca; pode precisar de esclarecimento antes de implementação.
- **Hipótese:** premissa a validar. **Em aberto:** decisão ainda inexistente.
- **Substituído:** preservar histórico e indicar a decisão sucessora.

Requisitos usam IDs estáveis RF/RQ; decisões de produto usam DP; decisões de
arquitetura/documentação usam ADR. Não renumerar IDs para preencher lacunas.
Cada requisito aponta para sua origem e, quando suficientemente definido, um
critério observável. Critérios documentais propostos pelo arquiteto não fingem
ser detalhes de implementação já aprovados.

ADRs registram título, data, status, contexto, opções consideradas, resultado,
consequências e forma de verificação. Justificativas desconhecidas são marcadas
como não discutidas. Decisões menores de produto podem ficar em tabela, sem um
ADR por interação. A data de consolidação não é apresentada como data histórica
de cada fala.

## Manutenção e revisão

1. Arquiteto distingue decisão, proposta e hipótese e indica impactos.
2. Programador atualiza a fonte canônica e referências afetadas antes de encerrar
   a entrega; decisões importantes preservam histórico por registro sucessor.
3. Revisor inspeciona o estado real, links, coerência, requisitos e evidências.
4. Programador corrige achados e registra fielmente o parecer; mudanças posteriores
   voltam à revisão. Sem aprovação do estado final, não declarar entrega aprovada.

Não duplicar especificações entre documentos. Não preencher lacunas com tecnologias,
esquemas, métricas, testes ou evidências inventados. Futuras interfaces, contratos,
modelo ER, dicionário de dados, execução e implantação serão documentados no mesmo
escopo das respectivas decisões. Imagens de referência não são telas aprovadas.

## Referências oficiais pesquisadas

- [Write the Docs — Docs as Code](https://www.writethedocs.org/guide/docs-as-code/):
  escrita, versionamento e revisão próximos ao desenvolvimento.
- [arc42 — visão geral](https://arc42.org/overview/) e
  [documentação](https://arc42.org/documentation/): estrutura adaptável de arquitetura.
- [C4 — diagramas](https://c4model.com/diagrams): níveis de abstração; usar apenas
  os que acrescentam valor, sem exigir todos os níveis.
- [MADR](https://adr.github.io/madr/): registros concisos de decisões e justificativas.
- [Mermaid — ER](https://mermaid.js.org/syntax/entityRelationshipDiagram.html):
  notação para relações quando a modelagem estiver definida.

Consulta registrada em 2026-11-29. A combinação é uma escolha proporcional ao
projeto, não uma alegação de que exista um padrão universal obrigatório.
