# Banco de dados

**Estado atual — UX-02:** o banco investigativo mantém exatamente as três tabelas conceituais aprovadas (`funcionarios`, `documentos`, `movimentacoes`), com volume ampliado no Caso 01 (`12` funcionários, `10` documentos e `32` movimentações inseridas em ordem não-cronológica) implementado em `src/content/case.ts` e carregado pela engine preservada `src/sql/engine.ts`. Aguarda revisão independente desta entrega; os pareceres [0006](revisoes/0006-aprovacao-mvp.md) e [0007](revisoes/0007-ux-ensino-sql.md) permanecem históricos para as versões anteriores.


Estado: engine SQLite via sql.js/WebAssembly aprovada para o navegador, com execução
em Web Worker. O usuário aprovou três tabelas conceituais: funcionários, documentos
e movimentações do arquivo. O dicionário e ER abaixo são **proposta de detalhamento
do arquiteto**, não schema executável ou implementação aprovada. Registros ficcionais
propostos têm fonte única no [pacote do caso](casos/001-o-contrato-que-evaporou.md).

A disponibilidade do banco completo desde o início é uma interpretação vigente
da experiência: veja RF-11 em [requisitos](requisitos.md). Isso não fecha as regras
de progresso narrativo. A execução local está decidida no
[ADR-0002](decisoes/0002-arquitetura-mvp-no-navegador.md).

A primeira versão permitirá ao jogador somente consultas de leitura (RF-14 em
[requisitos](requisitos.md)). Criar tabelas, inserir, alterar e excluir dados ficam
fora desse escopo; uma evolução poderá ser discutida sem promessa. O mecanismo
técnico para garantir leitura ainda não foi definido. O núcleo pedagógico foi
confirmado em RF-21, com relação de duas tabelas em descoberta final; isso não
define sozinho o modelo físico. A confirmação posterior fixa três tabelas conceituais;
a descoberta orientada relaciona duas delas. Depoimentos e nota são conteúdo narrativo.

Há separação aprovada entre o banco relacional investigativo e o estado do jogo:
consultas operam sobre dados do caso; descobertas, evidências e progresso pertencem
ao estado do jogo, persistido em localStorage. Isso não implica dois servidores
ou bancos de produção. Conteúdo do caso é separado da lógica da aplicação.

Worker/sql.js não garantem por si sós a restrição de leitura. Bloqueio de escrita,
limites de tempo/linhas, recuperação e avaliação estão propostos no
[plano](plano-execucao.md), sujeitos à implementação, teste e revisão.
O usuário aceitou que dados e solução distribuídos ao navegador sejam inspecionáveis;
não há garantia anti-manipulação ou armazenamento central de progresso no MVP.

## Dicionário proposto em prosa

| Entidade | Campo conceitual | Significado e restrições propostas |
| --- | --- | --- |
| Funcionários | Identificador | Texto único e obrigatório, chave de identidade |
| Funcionários | Nome | Texto obrigatório do personagem funcionário |
| Funcionários | Cargo | Texto obrigatório do papel profissional |
| Documentos | Identificador | Texto único e obrigatório |
| Documentos | Título | Texto obrigatório para reconhecer o documento |
| Documentos | Tipo | Texto obrigatório que classifica o documento |
| Documentos | Funcionário responsável | Referência obrigatória a um funcionário existente; não prova quem retirou o documento |
| Movimentações do arquivo | Identificador | Texto único e obrigatório para referenciar o registro sem ambiguidade |
| Movimentações do arquivo | Funcionário | Referência obrigatória ao funcionário do evento |
| Movimentações do arquivo | Documento | Referência opcional para acesso genérico ao arquivo; obrigatória para retirada/devolução |
| Movimentações do arquivo | Tipo de evento | Domínio proposto: acesso, retirada ou devolução; acesso não equivale a retirada |
| Movimentações do arquivo | Data e hora | Representação ISO 8601 consistente, no mesmo fuso narrativo definido no pacote; obrigatória |

Identificadores são textuais e inequívocos. Toda referência presente aponta para
entidade existente. Acesso pode não ter documento; retirada/devolução exigem documento.
O modelo não cria tabela de depoimentos ou de anotação. DDL e carga parametrizada estão implementados em src/sql/engine.ts; dados únicos em src/content/case.ts. Nomes físicos, validações de implementação
e garantias de integridade do motor serão definidos no código autorizado depois.

## Relacionamentos conceituais propostos

Um funcionário pode responder por zero ou mais documentos e realizar zero ou mais
movimentações; cada documento tem um responsável e cada movimentação tem um
funcionário. Um documento pode aparecer em zero ou mais movimentações; uma
movimentação referencia zero ou um documento, sujeito à regra do tipo de evento.

```mermaid
erDiagram
    FUNCIONARIOS ||--o{ DOCUMENTOS : responsavel
    FUNCIONARIOS ||--o{ MOVIMENTACOES_ARQUIVO : realiza
    DOCUMENTOS o|--o{ MOVIMENTACOES_ARQUIVO : referencia_quando_presente
```

O diagrama é conceitual. Dados iniciais/cronologia e hipóteses narrativas têm fonte
no pacote, sem duplicar seed. Estado versionado do jogo, contratos de execução,
regras de evidência e verificações ficam no plano. Limites de célula/payload e
detalhes de reidratação continuam pendentes; não inventar fatos para preenchê-los.
