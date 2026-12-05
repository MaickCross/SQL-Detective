import {it,expect} from 'vitest';
import {createStaticServer} from '../scripts/serve.mjs';
import {readdir} from 'node:fs/promises';
import {request} from 'node:http';
it('serve build, Worker e WASM com MIME correto sem expor arquivos fora de dist',async()=>{
 const server=createStaticServer();await new Promise<void>(resolve=>server.listen(0,'127.0.0.1',resolve));
 const address=server.address();if(!address||typeof address==='string')throw Error('porta');
 const base=`http://127.0.0.1:${address.port}`;
 try{
  expect((await fetch(base+'/')).status).toBe(200);
  const assets=await readdir('dist/assets');
  const wasm=await fetch(base+'/assets/'+assets.find(f=>f.endsWith('.wasm')));expect(wasm.status).toBe(200);expect(wasm.headers.get('content-type')).toBe('application/wasm');
  const worker=await fetch(base+'/assets/'+assets.find(f=>f.startsWith('query.worker-')));expect(worker.status).toBe(200);expect(worker.headers.get('content-type')).toContain('text/javascript');
  const response=await new Promise<number>(resolve=>{const req=request(base,{path:'/%2e%2e%2fAGENTS.md'},res=>{res.resume();resolve(res.statusCode??0);});req.end();});expect(response).toBe(403);
  expect((await fetch(base+'/assets/inexistente.js')).status).toBe(404);
  expect((await fetch(base+'/',{method:'POST'})).status).toBe(405);
 }finally{await new Promise<void>(resolve=>server.close(()=>resolve()));}
});
