import {expect,type Page} from '@playwright/test';

export async function closeHelena(page:Page){
 await expect(page.getByRole('dialog')).toContainText('cliente Aurora');
 await page.getByRole('button',{name:'Começar Missão 1 no escritório',exact:true}).click();
}

export async function enterGame(page:Page,guided=false){
 await page.goto('/#investigacao');
 await page.getByRole('button',{name:guided?'Investigar com orientação':'Investigar livremente',exact:true}).click();
 await closeHelena(page);
}

export async function queryGame(page:Page,sql:string){
 await page.getByRole('navigation',{name:'Ambientes do caso'}).getByRole('button',{name:'Computador'}).click();
 await expect(page.getByText('SQLite conectado',{exact:true})).toBeVisible();
 await page.getByLabel('Editor de consulta SQL').fill(sql);
 await page.getByRole('button',{name:'Executar consulta',exact:true}).click();
 await expect(page.getByText('SQLite conectado',{exact:true})).toBeVisible();
}
