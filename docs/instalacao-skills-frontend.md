# Instalação de skills frontend/UI/UX

Data local: 2026-11-30, America/Bahia. Origem: autorização explícita do usuário para instalar somente ui-ux-pro-max e frontend-design, após a [pesquisa](pesquisa-skills-frontend.md). Estado: instalação APROVADA pelo revisor independente, sem impeditivos, para integridade em disco e rastreabilidade: [parecer0009](revisoes/0009-instalacao-skills-frontend.md). Não houve autorização nem execução de redesenho da aplicação nesta tarefa.

## Pacotes instalados

Os caminhos locais usam `%USERPROFILE%` para omitir o nome do usuário na publicação.

| Skill | Origem oficial e revisão fixada | Caminho original | Destino |
|---|---|---|---|
| ui-ux-pro-max | [NextLevelBuilder, commit8dcc92c1970fa40d204dcdcce42bda9862371501](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/8dcc92c1970fa40d204dcdcce42bda9862371501) | .claude/skills/ui-ux-pro-max | %USERPROFILE%/.codex/skills/ui-ux-pro-max |
| frontend-design | [Anthropic, commite4bb5d960d87126ff3b3a8af1a104b7db67560ba](https://github.com/anthropics/skills/tree/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/frontend-design) | skills/frontend-design | %USERPROFILE%/.codex/skills/frontend-design |

Inspeção prévia encontrou somente .system na pasta global, sem destinos existentes; nenhuma skill foi sobrescrita. As árvores oficiais foram consultadas pela API GitHub e os SKILL.md lidos antes da instalação. O pacote UIUX nessa revisão contém scripts, data e references no próprio caminho .claude, com arquivos regulares: não precisou copiar recursos de outro diretório nem adaptar runners.

## Método e comandos efetivos

Foi lida e seguida a skill local skill-installer. Executou-se o helper oficial %USERPROFILE%/.codex/skills/.system/skill-installer/scripts/install-skill-from-github.py com Python já disponível em %USERPROFILE%/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe.

Duas chamadas separadas, ambas exit0:

- --repo nextlevelbuilder/ui-ux-pro-max-skill --ref 8dcc92c1970fa40d204dcdcce42bda9862371501 --path .claude/skills/ui-ux-pro-max --dest %USERPROFILE%/.codex/skills
- --repo anthropics/skills --ref e4bb5d960d87126ff3b3a8af1a104b7db67560ba --path skills/frontend-design --dest %USERPROFILE%/.codex/skills

Nas chamadas reais, --ref e o SHA foram argumentos separados. Não se executou instalador do autor, npm global, código de busca, geração de design system ou instrução de redesenho dessas skills.

## Conferências reais

A conferência comparou cada arquivo instalado com o blob Git correspondente na árvore do commit fixado, usando SHA-1 no formato de blob Git, sem executar scripts do pacote. Frontend-design:2arquivos, incluindo SKILL.md e LICENSE.txt; UIUX:83arquivos, incluindo SKILL.md, scripts, dados e duas referências. Nenhum arquivo ausente, divergente ou symlink foi identificado nessa comparação. Nome e descrição dos dois metadados foram lidos; referências locais references/quick-reference.md e references/pro-rules.md e scripts/search.py estão presentes no pacote completo.

SHA-256 dos SKILL.md:

- frontend-design: D91970639E9F5C37682AC7AB60094D35F1C7C1F38D731BD56396563AEE10C1D3
- ui-ux-pro-max:39A82568D06B2555AD248AFA7DFD035ED991C5D8BD23AE53460BF955DA3AF967

Inventário global final: .system, frontend-design e ui-ux-pro-max. Web-design-guidelines e React-best-practices não foram instaladas. Aplicação, assets, casos, dependências/configuração do produto e instruções de agentes não foram alterados.

## Disponibilidade e limites

Conforme o helper oficial, as skills estarão disponíveis no próximo turno. Instalação em disco não comprova ativação nesta sessão; não se exigiu reinício sem evidência. Não foram executadas buscas ou scripts dessas skills, auditoria integral de seu código, testes do produto ou estudo de eficácia/usabilidade. Instalar não altera a divisão de papéis: arquiteto planeja, programador implementa e revisor verifica; aplicação futura requer escopo autorizado e preservação dos cenários, casefiles, perfis de suspeitos e dossiê.
