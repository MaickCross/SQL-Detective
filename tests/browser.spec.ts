import {closeHelena,queryGame} from './game-helpers';
import {test,expect} from '@playwright/test';

async function enter(page:import('@playwright/test').Page){
 await page.goto('/#investigacao');
 await page.getByRole('button',{name:'Investigar livremente',exact:true}).click();
 await closeHelena(page);
}

test('caso completo 5 missões, Worker real, dossiê, veredito, reload e imagens',async({page})=>{
 const errors:string[]=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.setViewportSize({width:1366,height:768});
 await enter(page);

 await page.getByRole('button',{name:'Examinar Clara',exact:true}).click();
 await expect(page.getByRole('dialog')).toContainText('pauta');
 await page.getByRole('button',{name:'Fechar',exact:true}).click();

 // Diagnóstico amigável de erro SQLite sem quebrar travas
 await queryGame(page,'SELECT coluna_inexistente FROM documentos;');
 await expect(page.getByRole('alert')).toContainText('não existe nessa tabela');

 // Missão 1: localizar contrato com WHERE em documentos
 await queryGame(page,"SELECT id_documento, titulo, id_responsavel FROM documentos WHERE id_documento='DOC-101';");
 await expect(page.locator('.investigation-host td').filter({hasText:'DOC-101'})).toBeVisible();

 // Missão 2: filtrar movimentacoes com WHERE + AND
 await queryGame(page,"SELECT id_movimentacao, id_documento, tipo_evento, data_hora FROM movimentacoes WHERE id_documento='DOC-101' AND tipo_evento='retirada';");
 await expect(page.locator('.investigation-host td').filter({hasText:'MOV-018'})).toBeVisible();

 // Missão 3: ordenar movimentacoes por data_hora e responder confirmação rápida
 await queryGame(page,'SELECT id_funcionario, id_documento, tipo_evento, data_hora FROM movimentacoes ORDER BY data_hora ASC;');
 const timelineCheck=page.getByRole('region',{name:'Confirmação da linha do tempo'});
 await expect(timelineCheck).toBeVisible();
 await timelineCheck.getByRole('radio').first().check();
 await timelineCheck.getByRole('button',{name:'Confirmar leitura da linha do tempo'}).click();

 // Missão 4: JOIN entre movimentacoes e funcionarios
 await queryGame(page,"SELECT m.id_movimentacao, f.nome FROM movimentacoes m JOIN funcionarios f ON m.id_funcionario=f.id_funcionario WHERE m.id_documento='DOC-101';");
 await expect(page.locator('.investigation-host td').filter({hasText:'Rafael'})).toBeVisible();

 // Missão 5: Impressora + Veredito no Dossiê
 await page.getByRole('navigation',{name:'Ambientes do caso'}).getByRole('button',{name:'Escritório'}).click();
 await page.locator('.hotspot',{hasText:'Impressora'}).click();
 await expect(page.getByRole('dialog')).toContainText('divergente');
 await page.getByRole('button',{name:'Ir ao Dossiê',exact:true}).click();

 await expect(page.getByRole('heading',{name:'Contrato identificado (DOC-101)'})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Retirada às 08h42 sem devolução'})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Álibi de Clara confirmado'})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Retirada vinculada a Rafael'})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Divergência de valor na impressora'})).toBeVisible();

 await page.locator('.report-panel').getByRole('button',{name:'Apresentar Veredito Final'}).click();
 await page.getByRole('button',{name:'Confirmar Veredito'}).click();
 await expect(page.getByRole('alert')).toContainText('Há pontos a revisar');

 const dialog=page.getByRole('dialog');
 await dialog.locator('select').nth(0).selectOption('FUN-002');
 await dialog.locator('select').nth(1).selectOption('mov018_0842');
 await dialog.locator('select').nth(2).selectOption('clara_pauta');
 await dialog.locator('select').nth(3).selectOption('valor_divergente');
 await page.getByRole('button',{name:'Confirmar Veredito'}).click();
 await expect(page.getByRole('dialog')).toContainText('admitiu');
 await expect(page.getByRole('dialog')).toContainText('Consultas executadas');
 await expect(page.getByRole('dialog')).toContainText('4 de 4');
 await expect(page.getByRole('dialog')).toContainText('SELECT, WHERE, AND, ORDER BY, JOIN');

 await page.getByRole('button',{name:'Rever o Dossiê'}).click();
 await page.reload();
 await expect(page.getByText('CASO ENCERRADO',{exact:true})).toBeVisible();
 expect(errors).toEqual([]);
});

test('timeout real termina Worker, restaura dados e preserva progresso',async({page})=>{
 await enter(page);
 await page.getByRole('button',{name:'Examinar Impressora'}).click();
 await page.getByRole('button',{name:'Fechar',exact:true}).click();
 const joins='abcdefgh'.split('').map(a=>`movimentacoes ${a}`).join(' CROSS JOIN ');
 await queryGame(page,`SELECT count(*) FROM ${joins};`);
 await expect(page.getByRole('alert')).toContainText('excedeu 3 segundos');
 await expect(page.getByText('SQLite conectado')).toBeVisible();
 await queryGame(page,'SELECT * FROM documentos;');
 await expect(page.locator('.investigation-host td').filter({hasText:'DOC-101'})).toBeVisible();
 await page.getByRole('navigation',{name:'Ambientes do caso'}).getByRole('button',{name:'Dossiê'}).click();
 await expect(page.getByRole('heading',{name:'Divergência de valor na impressora'})).toBeVisible();
});

test('cartesiano não conclui Missão 4, escrita bloqueada e storage corrompido recupera',async({page})=>{
 await page.goto('/#investigacao');
 await page.evaluate(()=>localStorage.setItem('sql-detective:contrato-001:v1','{quebrado'));
 await page.reload();
 await expect(page.getByRole('status').filter({hasText:'progresso anterior'})).toBeVisible();
 await page.getByRole('button',{name:'Investigar livremente',exact:true}).click();
 await closeHelena(page);

 await queryGame(page,"SELECT id_documento, id_responsavel FROM documentos WHERE id_documento='DOC-101';");
 await queryGame(page,"SELECT id_movimentacao, id_documento, tipo_evento, data_hora FROM movimentacoes WHERE id_documento='DOC-101' AND tipo_evento='retirada';");
 await queryGame(page,'SELECT id_funcionario, id_documento, tipo_evento, data_hora FROM movimentacoes ORDER BY data_hora;');
 await page.getByRole('region',{name:'Confirmação da linha do tempo'}).getByRole('radio').first().check();
 await page.getByRole('button',{name:'Confirmar leitura da linha do tempo'}).click();

 await queryGame(page,'SELECT m.id_movimentacao, f.nome FROM movimentacoes m CROSS JOIN funcionarios f;');
 await expect(page.getByTestId('mission-feedback')).toContainText('ON');

 await page.getByRole('navigation',{name:'Ambientes do caso'}).getByRole('button',{name:'Dossiê'}).click();
 await expect(page.getByRole('heading',{name:'Retirada vinculada a Rafael'})).not.toBeVisible();

 await queryGame(page,'PRAGMA query_only=OFF;');
 await expect(page.getByRole('alert')).toBeVisible();
 await queryGame(page,'DELETE FROM documentos;');
 await expect(page.getByRole('alert')).toBeVisible();
 await queryGame(page,'SELECT * FROM documentos;');
 await expect(page.locator('.investigation-host tbody tr')).toHaveCount(10);
});

test('sem storage continua jogável',async({page})=>{
 await page.addInitScript(()=>{
  Storage.prototype.setItem=function(){throw new DOMException('bloqueado','SecurityError');};
 });
 await enter(page);
 await expect(page.getByRole('status').filter({hasText:'Sem salvamento'})).toBeVisible();
 await queryGame(page,'SELECT * FROM funcionarios;');
 await expect(page.locator('.investigation-host tbody tr')).toHaveCount(12);
});

test('notebook 1366x768, teclado, começo do editor, redução de movimento e reset',async({page})=>{
 await page.setViewportSize({width:1366,height:768});
 await enter(page);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);

 await page.getByRole('button',{name:'Examinar Helena'}).focus();
 await page.keyboard.press('Enter');
 await expect(page.getByRole('dialog')).toBeVisible();
 await expect(page.getByRole('button',{name:'Fechar',exact:true})).toBeFocused();
 await page.keyboard.press('Escape');
 await expect(page.getByRole('dialog')).not.toBeVisible();

 await page.keyboard.press('Alt+2');
 await expect(page.getByLabel('Editor de consulta SQL')).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
 await expect(page.getByText('SQLite conectado')).toBeVisible();

 const editor=page.getByLabel('Editor de consulta SQL');
 await editor.fill('SELECT f.nome AS pessoa,m.id_movimentacao AS registro FROM movimentacoes m JOIN funcionarios f ON m.id_funcionario=f.id_funcionario ORDER BY m.data_hora;');
 await editor.press('Home');
 expect(await editor.evaluate(e=>(e as HTMLTextAreaElement).selectionStart)).toBe(0);
 expect(await editor.evaluate(e=>(e as HTMLTextAreaElement).scrollLeft)).toBe(0);
 await editor.press('Control+Enter');
 await expect(page.locator('.investigation-host tbody tr')).toHaveCount(32);

 await page.getByRole('button',{name:'Preferências'}).click();
 await page.getByRole('checkbox',{name:'Reduzir movimentos'}).check();
 await expect(page.locator('.app')).toHaveClass(/reduce-motion/);
 await page.getByRole('button',{name:'Fechar',exact:true}).click();

 await page.evaluate(()=>localStorage.setItem('outro-aplicativo','preservar'));
 await page.getByRole('button',{name:'Preferências'}).click();
 await page.getByRole('button',{name:'Reiniciar este caso'}).click();
 await page.getByRole('button',{name:'Confirmar reinício'}).click();
 await expect(page.getByRole('button',{name:'Investigar com orientação',exact:true})).toBeVisible();
 await expect(page.locator('.toast')).toHaveCount(0);
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('sql-detective:contrato-001:v1')!).completedMissions)).toEqual([]);
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('sql-detective:contrato-001:v1')!).totalQueries)).toBe(0);
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('sql-detective:contrato-001:v1')!).missionAttempts)).toEqual({});
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('sql-detective:contrato-001:v1')!).examplesViewed)).toEqual([]);
 expect(await page.evaluate(()=>localStorage.getItem('outro-aplicativo'))).toBe('preservar');
});
