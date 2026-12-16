import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { serveRpc } from '../packages/rpc-node.js';
const token = 'local-test-token-not-a-production-secret';
async function fixture(t, secret) {
  const server = createServer(async(req,res)=>{
    try { if (!await serveRpc(req,res,new URL(req.url,'http://127.0.0.1'),secret)) {res.writeHead(404);res.end();} }
    catch {res.writeHead(500);res.end();}
  });
  server.listen(0,'127.0.0.1'); await once(server,'listening');
  t.after(()=>{server.closeAllConnections();return new Promise(resolve=>server.close(resolve));});
  return 'http://127.0.0.1:'+server.address().port;
}
const headers = {authorization:'Bearer '+token,'content-type':'application/json'};
test('RPC transport denies missing, invalid and unconfigured credentials',async t=>{
  const url=await fixture(t,token);
  assert.equal((await fetch(url+'/api/schema')).status,401);
  assert.equal((await fetch(url+'/api/schema',{headers:{authorization:'Bearer wrong'}})).status,401);
  const disabled=await fixture(t,undefined);
  assert.equal((await fetch(disabled+'/api/schema',{headers})).status,401);
});
test('RPC transport returns schema and executes authenticated request',async t=>{
  const url=await fixture(t,token);
  const s=await fetch(url+'/api/schema',{headers});assert.equal(s.status,200);assert.equal((await s.json()).openapi,'3.1.0');
  const r=await fetch(url+'/api/rpc',{method:'POST',headers,body:JSON.stringify({jsonrpc:'2.0',id:1,method:'sum',params:{values:[2,3]}})});
  assert.deepEqual(await r.json(),{jsonrpc:'2.0',id:1,result:5});
  assert.equal((await fetch(url+'/missing',{headers})).status,404);
});
test('RPC transport rejects oversized bytes and invalid UTF-8',async t=>{
  const url=await fixture(t,token);
  const r=await fetch(url+'/api/rpc',{method:'POST',headers,body:'x'.repeat(17000)});assert.equal(r.status,413);
  const bad=await fetch(url+'/api/rpc',{method:'POST',headers,body:new Uint8Array([255])});assert.equal(bad.status,400);
  assert.equal((await bad.json()).error.code,-32700);
});
