import test from 'node:test';
import assert from 'node:assert/strict';
import {rpcResponse} from '../packages/rpc-http.js';
const url='http://localhost/api/rpc';
const send=(body,headers={'content-type':'application/json'})=>rpcResponse(new Request(url,{method:'POST',headers,body}));
const call=(method,params,id=1)=>send(JSON.stringify({jsonrpc:'2.0',id,method,params}));
test('RPC schema and method restrictions',async()=>{
  const r=await rpcResponse(new Request('http://localhost/api/schema'));
  assert.equal((await r.json()).openapi,'3.1.0');
  assert.equal((await rpcResponse(new Request(url))).status,405);
  assert.equal((await send('{}',{})).status,415);
});
test('RPC fixed methods and exact integer sums',async()=>{
  assert.deepEqual(await (await call('echo',{text:'hello'},'a')).json(),{jsonrpc:'2.0',id:'a',result:'hello'});
  assert.equal((await (await call('sum',{values:[Number.MAX_SAFE_INTEGER,1,-1]})).json()).result,Number.MAX_SAFE_INTEGER);
  assert.equal((await (await call('sum',{values:[Number.MAX_SAFE_INTEGER,1]})).json()).error.code,-32602);
});
test('RPC rejects malformed messages, unknown methods and unsupported batches',async()=>{
  assert.equal((await (await send('{')).json()).error.code,-32700);
  assert.equal((await (await send('[]')).json()).error.code,-32600);
  assert.equal((await (await send('{"jsonrpc":"2.0","method":"echo"}')).json()).error.code,-32600);
  assert.equal((await (await call('__proto__',{})).json()).error.code,-32601);
  assert.equal((await (await call('echo',{text:3})).json()).error.code,-32602);
});
test('RPC bounds streamed bytes and rejects malformed UTF-8',async()=>{
  let cancelled=false;
  const stream=new ReadableStream({pull(c){c.enqueue(new Uint8Array(9000));},cancel(){cancelled=true;}});
  const r=await rpcResponse(new Request(url,{method:'POST',headers:{'content-type':'application/json'},body:stream,duplex:'half'}));
  assert.equal(r.status,413); assert.equal(cancelled,true);
  assert.equal((await (await send(new Uint8Array([0xff]))).json()).error.code,-32700);
});
