import http from 'node:http';
import {readFile,realpath,stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../dist/',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.wasm':'application/wasm','.png':'image/png','.svg':'image/svg+xml','.json':'application/json; charset=utf-8','.ico':'image/x-icon'};
export function createStaticServer(directory=root){
 return http.createServer(async(req,res)=>{
  const reply=(code,message)=>{res.writeHead(code,{'Content-Type':'text/plain; charset=utf-8','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?'':message);};
  if(!['GET','HEAD'].includes(req.method??'')){reply(405,'Método não permitido.');return;}
  let urlPath;
  try{urlPath=decodeURIComponent((req.url??'/').split('?')[0]);}catch{reply(400,'Endereço inválido.');return;}
  if(urlPath.includes('\0')||urlPath.includes('\\')){reply(400,'Endereço inválido.');return;}
  const target=path.resolve(directory,'.'+(urlPath==='/'?'/index.html':urlPath));
  const relative=path.relative(directory,target);
  if(relative.startsWith('..')||path.isAbsolute(relative)){reply(403,'Acesso negado.');return;}
  try{
   const resolved=await realpath(target);
   const resolvedRoot=await realpath(directory);
   const inside=path.relative(resolvedRoot,resolved);
   if(inside.startsWith('..')||path.isAbsolute(inside)){reply(403,'Acesso negado.');return;}
   if(!(await stat(resolved)).isFile()){reply(404,'Arquivo não encontrado.');return;}
   const content=await readFile(resolved);
   res.writeHead(200,{'Content-Type':types[path.extname(resolved)]??'application/octet-stream','Content-Length':content.length,'X-Content-Type-Options':'nosniff','Cache-Control':'no-cache'});
   res.end(req.method==='HEAD'?undefined:content);
  }catch{reply(404,'Arquivo não encontrado. Gere o build se a pasta dist não existir.');}
 });
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const port=Number(process.argv[2]??4173);
 if(!Number.isInteger(port)||port<1||port>65535){console.error('Porta inválida. Use: node scripts/serve.mjs 4173');process.exit(1);}
 try{await stat(path.join(root,'index.html'));}catch{console.error('Build ausente. Gere dist com pnpm run build ou use a pasta dist entregue.');process.exit(1);}
 const server=createStaticServer();
 server.on('error',error=>{console.error('Não foi possível abrir a prévia local: '+error.message);process.exitCode=1;});
 server.listen(port,'127.0.0.1',()=>console.log(`SQL Detective: http://127.0.0.1:${port}/\nSomente arquivos estáticos locais. Para encerrar, pressione Ctrl+C.`));
}
