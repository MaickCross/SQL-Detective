# ADR-0001 — Padrão de documentação

Data de registro: 2026-11-29. Status: aceito pelo arquiteto dentro da autorização
documental do usuário; sujeito à revisão independente da entrega.

## Contexto

O usuário pediu documentação eficiente e reconhecida para ideia, especificações,
arquitetura, banco e diagramas, regras persistentes para agentes e atualização a
cada definição ou alteração. O produto ainda está em discussão.

## Opções consideradas

- Texto livre único: simples no começo, mas mistura decisões, dúvidas e vistas.
- arc42 sozinho: organiza arquitetura, mas não cobre toda a experiência pedagógica.
- Documentação de produto + arc42 adaptado + C4 + ADRs: separa responsabilidades
  e permite amadurecer sem inventar detalhes técnicos.

## Resultado e consequências

Adotar a terceira opção com Docs as Code em Markdown e diagramas Mermaid quando
úteis. Requisitos e decisões recebem IDs estáveis e origem; propostas/hipóteses
ficam explícitas. Programador escreve, arquiteto determina decisões, revisor valida.

Benefícios esperados: rastreabilidade, revisão e evolução incremental. Custo:
manutenção contínua e disciplina para evitar duplicações. Não exigir todos os
diagramas ou decisões técnicas agora. O padrão não determina stack nem publicação.

## Verificação

Inspecionar fontes canônicas, links, fidelidade à conversa e instruções dos agentes;
revisar cada entrega documental e técnica. Referências oficiais e regras completas
em [padrão](../padrao-documentacao.md).
