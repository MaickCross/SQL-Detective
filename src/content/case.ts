export const CASE_ID = 'contrato-001';
export const CASE_VERSION = 1;

export interface Employee {
  id: string;
  nome: string;
  cargo: string;
  description: string;
  dialogue?: string;
  portrait?: 'clara' | 'rafael' | 'helena';
}

export const employees: Employee[] = [
  {
    id: 'FUN-001',
    nome: 'Clara',
    cargo: 'Assistente administrativa',
    description: 'Organiza pautas, prazos de diretoria e a circulação de pastas antes das reuniões estratégicas.',
    dialogue: 'Entrei no arquivo às 09h05 só para pegar a pauta da reunião e devolvi em seguida às 09h08. O contrato da Aurora? Nem cheguei a encostar nele hoje.',
    portrait: 'clara',
  },
  {
    id: 'FUN-002',
    nome: 'Rafael',
    cargo: 'Comercial',
    description: 'Responsável pelas propostas comerciais e negociações diretas com os clientes estratégicos da empresa.',
    dialogue: 'Eu não retirei o contrato da Aurora nesta manhã. Passei cedo só para conferir metas comerciais e já fui preparar a recepção. A Clara foi a última a acessar o arquivo, às 09h05 — ela deve ter levado.',
    portrait: 'rafael',
  },
  {
    id: 'FUN-003',
    nome: 'Helena',
    cargo: 'Gestora',
    description: 'Coordena a reunião decisiva com o cliente Aurora às 10h00 e responde pelo fechamento do acordo.',
    dialogue: 'Às 09h15 percebi que o contrato assinado para a reunião das 10h com o cliente Aurora sumiu do arquivo. Há receio de vazamento ou erro escondido antes da assinatura. O painel só mostrou o último acesso às 09h05, da Clara, e alguém deixou uma xícara perto da impressora. Preciso dos fatos reais antes que o cliente chegue.',
    portrait: 'helena',
  },
  {id: 'FUN-004', nome: 'Bruno', cargo: 'Financeiro', description: 'Analisa custos, margens e fechamentos trimestrais.'},
  {id: 'FUN-005', nome: 'Marina', cargo: 'Jurídico', description: 'Revisa cláusulas contratuais e normas internas de compliance.'},
  {id: 'FUN-006', nome: 'Diego', cargo: 'TI e Suporte', description: 'Cuida dos sistemas internos, anexos técnicos e controle de acesso.'},
  {id: 'FUN-007', nome: 'Camila', cargo: 'Recursos Humanos', description: 'Acompanha rotinas internas, atas e comunicações da equipe.'},
  {id: 'FUN-008', nome: 'Lucas', cargo: 'Operações', description: 'Coordena fluxos operacionais e contratos de fornecedores.'},
  {id: 'FUN-009', nome: 'Patrícia', cargo: 'Marketing', description: 'Prepara apresentações institucionais e materiais de propostas.'},
  {id: 'FUN-010', nome: 'Eduardo', cargo: 'Compras', description: 'Negocia cotações, suprimentos e contratos de prestação de serviço.'},
  {id: 'FUN-011', nome: 'Larissa', cargo: 'Atendimento', description: 'Faz a triagem de solicitações e agendamentos de clientes.'},
  {id: 'FUN-012', nome: 'Tiago', cargo: 'Logística', description: 'Controla entregas físicas, malotes e recebimentos externos.'},
];

export const sceneEmployees = employees.filter((e): e is Employee & {portrait: 'clara' | 'rafael' | 'helena'; dialogue: string} => !!e.portrait && !!e.dialogue);

export const documents = [
  {id: 'DOC-101', titulo: 'Contrato cliente Aurora', tipo: 'contrato', responsavel: 'FUN-002'},
  {id: 'DOC-102', titulo: 'Checklist da reunião', tipo: 'checklist', responsavel: 'FUN-003'},
  {id: 'DOC-103', titulo: 'Pauta da reunião', tipo: 'pauta', responsavel: 'FUN-001'},
  {id: 'DOC-104', titulo: 'Anexo técnico Aurora', tipo: 'anexo', responsavel: 'FUN-006'},
  {id: 'DOC-105', titulo: 'Planilha de custos Q4', tipo: 'planilha', responsavel: 'FUN-004'},
  {id: 'DOC-106', titulo: 'Memorando de compliance', tipo: 'memorando', responsavel: 'FUN-005'},
  {id: 'DOC-107', titulo: 'Contrato fornecedor Sul', tipo: 'contrato', responsavel: 'FUN-010'},
  {id: 'DOC-108', titulo: 'Planilha de metas comerciais', tipo: 'planilha', responsavel: 'FUN-002'},
  {id: 'DOC-109', titulo: 'Ata da diretoria', tipo: 'ata', responsavel: 'FUN-003'},
  {id: 'DOC-110', titulo: 'Proposta cliente Horizonte', tipo: 'proposta', responsavel: 'FUN-002'},
];

// Ordem de inserção intencionalmente não-cronológica para tornar ORDER BY data_hora necessário.
const rawMovements: [string, string, string | null, string, string][] = [
  ['MOV-014', 'FUN-002', null, 'acesso', '08:33'],
  ['MOV-001', 'FUN-004', null, 'acesso', '07:50'],
  ['MOV-022', 'FUN-003', 'DOC-102', 'retirada', '08:51'],
  ['MOV-006', 'FUN-006', 'DOC-104', 'retirada', '08:07'],
  ['MOV-029', 'FUN-001', 'DOC-103', 'retirada', '09:06'],
  ['MOV-011', 'FUN-008', 'DOC-107', 'retirada', '08:23'],
  ['MOV-031', 'FUN-004', 'DOC-105', 'devolucao', '09:10'],
  ['MOV-002', 'FUN-004', 'DOC-105', 'retirada', '07:52'],
  ['MOV-018', 'FUN-002', 'DOC-101', 'retirada', '08:42'],
  ['MOV-025', 'FUN-011', null, 'acesso', '08:59'],
  ['MOV-009', 'FUN-006', 'DOC-104', 'devolucao', '08:18'],
  ['MOV-015', 'FUN-002', 'DOC-108', 'retirada', '08:35'],
  ['MOV-004', 'FUN-005', 'DOC-106', 'retirada', '08:00'],
  ['MOV-030', 'FUN-001', 'DOC-103', 'devolucao', '09:08'],
  ['MOV-019', 'FUN-009', null, 'acesso', '08:46'],
  ['MOV-007', 'FUN-007', null, 'acesso', '08:11'],
  ['MOV-024', 'FUN-003', 'DOC-102', 'devolucao', '08:56'],
  ['MOV-012', 'FUN-007', 'DOC-109', 'devolucao', '08:27'],
  ['MOV-032', 'FUN-005', 'DOC-106', 'devolucao', '09:12'],
  ['MOV-003', 'FUN-005', null, 'acesso', '07:58'],
  ['MOV-020', 'FUN-009', 'DOC-110', 'retirada', '08:48'],
  ['MOV-016', 'FUN-002', 'DOC-108', 'devolucao', '08:38'],
  ['MOV-027', 'FUN-011', 'DOC-104', 'devolucao', '09:03'],
  ['MOV-008', 'FUN-007', 'DOC-109', 'retirada', '08:13'],
  ['MOV-017', 'FUN-002', null, 'acesso', '08:40'],
  ['MOV-028', 'FUN-001', null, 'acesso', '09:05'],
  ['MOV-010', 'FUN-008', null, 'acesso', '08:21'],
  ['MOV-021', 'FUN-003', null, 'acesso', '08:50'],
  ['MOV-005', 'FUN-006', null, 'acesso', '08:05'],
  ['MOV-023', 'FUN-009', 'DOC-110', 'devolucao', '08:54'],
  ['MOV-013', 'FUN-008', 'DOC-107', 'devolucao', '08:30'],
  ['MOV-026', 'FUN-011', 'DOC-104', 'retirada', '09:01'],
];

export const movements = rawMovements.map(([id, funcionario, documento, tipo, horario]) => ({
  id,
  funcionario,
  documento,
  tipo,
  data_hora: `2026-11-16T${horario}:00-03:00`,
}));

export const clueInfo = {
  contrato: {
    title: 'Contrato identificado (DOC-101)',
    subtitle: 'Cadastro de documentos • DOC-101',
    text: 'O documento desaparecido é o DOC-101 ("Contrato cliente Aurora"), cujo responsável cadastrado é o funcionário FUN-002.',
    source: 'Banco de dados • documentos',
    kind: 'DOCUMENTO',
  },
  retirada: {
    title: 'Retirada às 08h42 sem devolução',
    subtitle: 'Registro eletrônico • MOV-018',
    text: 'O contrato DOC-101 foi retirado do arquivo às 08h42 (MOV-018) e não possui registro de devolução nesta manhã.',
    source: 'Banco de dados • movimentacoes',
    kind: 'REGISTRO',
  },
  linha_tempo: {
    title: 'Álibi de Clara confirmado',
    subtitle: 'Linha do tempo • 09h05 às 09h08',
    text: 'A ordenação cronológica comprova que Clara (FUN-001) acessou o arquivo às 09h05, retirou apenas a pauta DOC-103 às 09h06 e a devolveu às 09h08.',
    source: 'Banco de dados • linha do tempo',
    kind: 'CRONOLOGIA',
  },
  autoria: {
    title: 'Retirada vinculada a Rafael',
    subtitle: 'Cruzamento de tabelas • MOV-018',
    text: 'O cruzamento entre movimentacoes e funcionarios associa o registro MOV-018 diretamente a Rafael, contradizendo sua versão.',
    source: 'Banco de dados • JOIN com funcionarios',
    kind: 'IDENTIDADE',
  },
  motivacao: {
    title: 'Divergência de valor na impressora',
    subtitle: 'Anotação de revisão interna',
    text: '“Rafael — contrato Aurora: valor divergente da proposta aprovada; revisar antes da assinatura.” Explica por que Rafael tentou ganhar tempo.',
    source: 'Escritório • impressora',
    kind: 'MOTIVAÇÃO',
  },
} as const;

export type ClueId = keyof typeof clueInfo;

export const interactions = ['clara', 'rafael', 'helena', 'arquivo', 'impressora', 'cafe', 'computador'] as const;

export const schema = [
  {
    name: 'funcionarios',
    detail: '12 registros',
    fields: ['id_funcionario · texto · PK', 'nome · texto', 'cargo · texto'],
  },
  {
    name: 'documentos',
    detail: '10 registros',
    fields: ['id_documento · texto · PK', 'titulo · texto', 'tipo · texto', 'id_responsavel → funcionarios'],
  },
  {
    name: 'movimentacoes',
    detail: '32 registros',
    fields: [
      'id_movimentacao · texto · PK',
      'id_funcionario → funcionarios',
      'id_documento → documentos · pode ser nulo no acesso',
      'tipo_evento · acesso / retirada / devolucao',
      'data_hora · ISO 8601 · −03:00',
    ],
  },
];
