import {test,expect} from '@playwright/test';
import {enterGame,closeHelena} from './game-helpers';

const state=(page:import('@playwright/test').Page)=>page.evaluate(()=>JSON.parse(localStorage.getItem('sql-detective:contrato-001:v1')!));

test('fluxo guiado completo: trava 2 tentativas, ajuda em 2 camadas, 5 missões e métricas no Epílogo',async({page})=>{
 await page.setViewportSize({width:1366,height:768});
 await page.goto('/');
 await expect(page.getByRole('heading',{name:'Resolva mistérios com SQL.'})).toBeVisible();
 await page.getByRole('link',{name:'Explorar casos',exact:true}).click();

 // Vitrine com competências e casos futuros explícitos
 const card1=page.locator('.catalog-card.available');
 await expect(card1).toContainText('SELECT');
 await expect(card1).toContainText('JOIN');
 await expect(page.locator('.catalog-card.upcoming')).toHaveCount(2);
 await expect(page.locator('.case-catalog').getByText('Auditoria no Caixa Central')).toBeVisible();
 await expect(page.locator('.case-catalog').getByText('GROUP BY',{exact:true})).toBeVisible();
 await expect(page.locator('.case-catalog').getByText('O Álibi da Meia-Noite')).toBeVisible();
 await expect(page.locator('.case-catalog').getByText('LEFT JOIN',{exact:true})).toBeVisible();

 await card1.click();
 await page.getByRole('button',{name:'Investigar com orientação',exact:true}).click();
 await closeHelena(page);

 // Missão 1 no Escritório: ouvir Rafael e Clara sem bloquear exploração
 await expect(page.getByText('MISSÃO 1 DE 5',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Ouvir Rafael',exact:true}).click();
 await expect(page.getByRole('dialog')).toContainText('09h05');
 await page.getByRole('button',{name:'Voltar à investigação',exact:true}).click();
 await page.getByRole('button',{name:'Ouvir Clara',exact:true}).click();
 await expect(page.getByRole('dialog')).toContainText('pauta');
 await page.getByRole('button',{name:'Conferir dados',exact:true}).click();

 // Computador: Ajuda com SQL começa SEMPRE fechada e bloqueada até 2 tentativas (0/2)
 const panel=page.getByRole('complementary',{name:'Painel da missão atual'});
 await expect(panel).toBeVisible();
 await expect(panel).toContainText('MISSÃO 1 DE 5');
 const helpToggle=panel.locator('.sql-help-toggle');
 await expect(helpToggle).toBeDisabled();
 await expect(helpToggle).toContainText('0/2');
 await expect(panel.locator('.sql-help-content')).toHaveCount(0);

 // 1ª tentativa: consulta incorreta / outra tabela (sobe para 1/2 e continua bloqueada)
 const editor=page.getByLabel('Editor de consulta SQL');
 await editor.fill('SELECT * FROM funcionarios;');
 await page.getByRole('button',{name:'Executar consulta',exact:true}).click();
 await expect(helpToggle).toBeDisabled();
 await expect(helpToggle).toContainText('1/2');

 // 2ª tentativa: consulta ampla de documentos -> desbloqueia Ajuda (mas ainda começa fechada!)
 await editor.fill('SELECT * FROM documentos;');
 await page.getByRole('button',{name:'Executar consulta',exact:true}).click();
 await expect(page.getByTestId('mission-feedback')).toContainText('10 documentos');
 await expect(helpToggle).toBeEnabled();
 await expect(helpToggle).toContainText('Ver dica');
 await expect(panel.locator('.sql-help-content')).toHaveCount(0);

 // Camada 1: clicar abre apenas a dica conceitual (sem código SQL de exemplo ainda)
 await helpToggle.click();
 await expect(panel.locator('.sql-help-content')).toBeVisible();
 await expect(panel.locator('.sql-help-content code')).toHaveCount(0);
 await expect(panel.getByRole('button',{name:'Ver exemplo com outros dados'})).toBeVisible();

 // Camada 2: clicar revela o exemplo com outros dados e registra m1 em examplesViewed
 await panel.getByRole('button',{name:'Ver exemplo com outros dados'}).click();
 await expect(panel.locator('.sql-help-content code')).toContainText("tipo = 'planilha'");
 expect((await state(page)).examplesViewed).toEqual(['m1']);

 await panel.getByRole('button',{name:'Carregar exemplo no terminal'}).click();
 await expect(editor).toContainText("tipo = 'planilha'");
 await page.getByRole('button',{name:'Executar consulta',exact:true}).click();
 await expect(page.getByTestId('mission-feedback')).toContainText('2 registros');
 expect((await state(page)).completedMissions).toEqual([]);

 // Missão 1 correta -> avança para Missão 2 (que começa com ajuda fechada e 0/2)
 await editor.fill("SELECT id_documento, titulo, id_responsavel FROM documentos WHERE titulo = 'Contrato cliente Aurora';");
 await page.getByRole('button',{name:'Executar consulta',exact:true}).click();
 await expect(panel).toContainText('MISSÃO 2 DE 5');
 await expect(helpToggle).toBeDisabled();
 await expect(helpToggle).toContainText('0/2');
 expect((await state(page)).completedMissions).toEqual(['m1']);

 // Missão 2: WHERE + AND
 await editor.fill("SELECT id_movimentacao, id_documento, tipo_evento, data_hora FROM movimentacoes WHERE id_documento = 'DOC-101' AND tipo_evento = 'retirada';");
 await page.getByRole('button',{name:'Executar consulta',exact:true}).click();
 await expect(panel).toContainText('MISSÃO 3 DE 5');
 expect((await state(page)).completedMissions).toEqual(['m1','m2']);

 // Missão 3: sem ORDER BY avisa; com ORDER BY (filtrada ou ampla) abre confirmação rápida inline
 await editor.fill("SELECT id_movimentacao, id_funcionario, id_documento, tipo_evento, data_hora FROM movimentacoes WHERE id_funcionario = 'FUN-001';");
 await page.getByRole('button',{name:'Executar consulta',exact:true}).click();
 await expect(page.getByTestId('mission-feedback')).toContainText('ORDER BY');

 await editor.fill("SELECT id_movimentacao, id_funcionario, id_documento, tipo_evento, data_hora FROM movimentacoes WHERE id_funcionario = 'FUN-001' ORDER BY data_hora;");
 await page.getByRole('button',{name:'Executar consulta',exact:true}).click();
 const check=panel.getByRole('region',{name:'Confirmação da linha do tempo'});
 await expect(check).toBeVisible();
 await check.getByRole('radio').nth(1).check();
 await check.getByRole('button',{name:'Confirmar leitura da linha do tempo'}).click();
 await expect(check).toContainText('09h05 e 09h08');
 await check.getByRole('radio').first().check();
 await check.getByRole('button',{name:'Confirmar leitura da linha do tempo'}).click();
 await expect(panel).toContainText('MISSÃO 4 DE 5');

 // Missão 4: JOIN
 await editor.fill("SELECT m.id_movimentacao, m.id_documento, m.tipo_evento, f.nome FROM movimentacoes AS m JOIN funcionarios AS f ON m.id_funcionario = f.id_funcionario WHERE m.id_documento = 'DOC-101';");
 await page.getByRole('button',{name:'Executar consulta',exact:true}).click();
 await expect(panel).toContainText('MISSÃO 5 DE 5');

 // Missão 5: Impressora + Veredito Final no Dossiê
 await panel.getByRole('button',{name:'Examinar Impressora no Escritório'}).click();
 await expect(page.getByRole('dialog')).toContainText('divergente');
 await page.getByRole('button',{name:'Ir ao Dossiê',exact:true}).click();
 await page.locator('.report-panel').getByRole('button',{name:'Apresentar Veredito Final'}).click();
 const dialog=page.getByRole('dialog');
 await dialog.locator('select').nth(0).selectOption('FUN-002');
 await dialog.locator('select').nth(1).selectOption('mov018_0842');
 await dialog.locator('select').nth(2).selectOption('clara_pauta');
 await dialog.locator('select').nth(3).selectOption('valor_divergente');
 await dialog.getByRole('button',{name:'Confirmar Veredito'}).click();
 await expect(dialog).toContainText('CASO 001 · ENCERRADO');
 // Métricas do percurso no Epílogo: 8 consultas executadas, 3 de 4 sem ver exemplo (viu só m1)
 await expect(dialog.locator('.epilogue-metrics')).toContainText('8');
 await expect(dialog.locator('.epilogue-metrics')).toContainText('3 de 4');
 await expect(dialog.locator('.epilogue-metrics')).toContainText('SELECT, WHERE, AND, ORDER BY, JOIN');

 await page.reload();
 await expect(page.getByText('CASO ENCERRADO',{exact:true})).toBeVisible();
});

test('modo livre também inicia com Ajuda fechada/bloqueada (0/2) e painel pode ser recolhido/reaberto',async({page})=>{
 await page.setViewportSize({width:1366,height:768});
 await enterGame(page,false);
 await page.getByRole('navigation',{name:'Ambientes do caso'}).getByRole('button',{name:'Computador'}).click();
 const panel=page.getByRole('complementary',{name:'Painel da missão atual'});
 await expect(panel).toBeVisible();
 await expect(panel.locator('.sql-help-toggle')).toBeDisabled();
 await expect(panel.locator('.sql-help-toggle')).toContainText('0/2');

 await page.getByRole('button',{name:'Recolher painel da missão'}).click();
 await expect(panel).not.toBeVisible();
 await page.getByRole('button',{name:'Abrir painel da missão'}).click();
 await expect(panel).toBeVisible();
});

for(const completed of [false,true])test('migra save legado v2 sem abrir introdução novamente: '+completed,async({page})=>{
 await page.addInitScript(({completed})=>{
  localStorage.setItem('sql-detective:contrato-001:v1',JSON.stringify({
   version:2,
   caseId:'contrato-001',
   caseVersion:1,
   evidence:completed?['E1','E2','E3']:[],
   interactions:['helena'],
   hints:0,
   completed,
   started:true,
   guided:false,
   reducedMotion:false,
   learning:{current:'primeira',completed:[],attempts:{},support:{}},
  }));
 },{completed});
 await page.goto('/#investigacao');
 await expect(page.getByRole('dialog')).not.toBeVisible();
 await expect(page.getByRole('button',{name:'Examinar Helena',exact:true})).toBeVisible();
 expect((await state(page)).completed).toBe(completed);
 expect((await state(page)).version).toBe(4);
});
