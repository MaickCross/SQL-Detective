# Pesquisa de skills para frontend, UI e UX

Data da consulta: 2026-11-30, America/Bahia. Origem: pedido do usuário para pesquisar skills; fontes primárias e catálogo conferidos pelo arquiteto. **Estado atual: usuário autorizou instalar ui-ux-pro-max e frontend-design; instalação concluída pelo programador, aguardando revisão independente.** Origem, revisões fixadas e evidências em [instalação](instalacao-skills-frontend.md). A pesquisa abaixo preserva seu contexto anterior à autorização. Aplicação e instruções de agentes não foram alteradas.

## Opções pesquisadas

| Skill e fonte primária | Finalidade | Limites e aplicação possível |
|---|---|---|
| [frontend-design — Anthropic](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) | Direção visual intencional: tipografia, composição, identidade, texto e interação | Apoia o desenho e a implementação visual; não demonstra usabilidade por si só nem substitui avaliação do jogo |
| [ui-ux-pro-max — NextLevelBuilder, autor original](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Base pesquisável local de orientações de UX, estilos, cores, fontes, padrões, design system e recomendações por stack | [Instruções primárias](https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/main/.claude/skills/ui-ux-pro-max/SKILL.md) descrevem busca com Python3 sem dependências externas; README inclui Codex. Recomendações precisam ser adaptadas à investigação educativa, sem aplicar padrões genéricos automaticamente |
| [web-design-guidelines — Vercel](https://raw.githubusercontent.com/vercel-labs/agent-skills/main/skills/web-design-guidelines/SKILL.md) | Revisar código de UI conforme guidelines empacotadas e snapshot fixado, com atenção a UX, acessibilidade e conformidade; indicar achados por arquivo/linha | Ferramenta possível para o revisor; não constitui auditoria já realizada nem certificação de acessibilidade. Conteúdo primário raw confirmado; página GitHub da pasta falhou na consulta |
| [vercel-react-best-practices — Vercel](https://raw.githubusercontent.com/vercel-labs/agent-skills/main/skills/react-best-practices/SKILL.md) | Padrões técnicos de implementação e desempenho para React e Next.js, incluindo efeitos, renderização e bundle | Complemento opcional: usar somente orientações compatíveis com React/Vite. Não implica migrar para Next.js, criar backend ou alterar a arquitetura aprovada |

As fontes acima são dos autores originais, não forks escolhidos por semelhança de nome. Não foram usadas contagens promocionais ou popularidade como critério.

## Recomendação original da pesquisa

Combinar **ui-ux-pro-max e frontend-design** como apoio ao arquiteto/programador na preparação e execução de melhorias autorizadas; usar **web-design-guidelines** como apoio à revisão independente. **vercel-react-best-practices** pode complementar a revisão técnica quando houver necessidade concreta de desempenho ou implementação React.

Na etapa original, tratava-se de proposta de combinação de papéis. A autorização posterior restringe-se à instalação das duas skills registradas acima, sem redesenho da aplicação. As skills não substituem plano aceito, critérios de aceite, revisão independente ou teste da aprendizagem com pessoas. Uma escolha futura deve preservar os cenários, casefiles, perfis dos suspeitos e dossiê indicados pelo usuário como elementos a manter.

## Disponibilidade na pesquisa anterior à instalação

- Sites já está disponível nesta sessão para fluxo de construção e prévia; visualize, para mockups e visualizações interativas. Têm papéis diferentes das bibliotecas especializadas de design pesquisadas.
- As quatro skills externas pesquisadas não constam na lista carregada desta sessão. A pasta global inspecionada continha somente .system; não há evidência de instalação delas nesse local.
- O catálogo curated foi consultado pelo arquiteto com list-skills.py e saída JSON, exit0. Oferecia playwright, playwright-interactive, screenshot e Figma, mas nenhuma das quatro opções externas acima. Essa constatação descreve a consulta desta data, não uma garantia permanente do catálogo.
- A biblioteca Playwright já utilizada pelo aplicativo é distinta de uma skill Playwright. Não se recomenda instalação adicional apenas por essa coincidência de nome.
- Nenhum plugin novo foi necessário para a pesquisa. Não foram executados scripts remotos nem instaladas skills, ferramentas ou dependências nesta tarefa.

## Próximo passo após instalação

Revisar independentemente a instalação e, no próximo turno, confirmar disponibilidade no host. Definir com o usuário eventual revisão concreta antes de usar as skills para modificar o produto. A aplicação e as instruções locais permanecem como estavam.
