const MAX_BYTES = 16384;
const schema = {
  openapi: '3.1.0', info: {title: 'JS-OM local RPC', version: '0.1.0'},
  paths: {'/api/rpc': {post: {
    requestBody: {required: true, content: {'application/json': {schema: {type: 'object', required: ['jsonrpc','id','method'], properties: {jsonrpc: {const: '2.0'}, id: {type: ['string','integer']}, method: {enum: ['echo','sum']}, params: {type: 'object'}}}}}},
    responses: {'200': {description: 'JSON-RPC response'}, '400': {description: 'Invalid request'}, '413': {description: 'Payload too large'}, '415': {description: 'Unsupported media type'}}
  }}}
};
const error = (id, code, message, status = 200) => Response.json({jsonrpc:'2.0',id,error:{code,message}}, {status});
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
async function readBounded(request) {
  const reader = request.body?.getReader();
  if (!reader) return '';
  const decoder = new TextDecoder('utf-8', {fatal:true});
  let bytes = 0, text = '';
  try {
    while (true) {
      const {done,value} = await reader.read();
      if (done) return text + decoder.decode();
      bytes += value.byteLength;
      if (bytes > MAX_BYTES) { void reader.cancel().catch(()=>{}); return null; }
      text += decoder.decode(value,{stream:true});
    }
  } finally { reader.releaseLock(); }
}
// Deliberately limited local JSON-RPC subset; no batch, notifications or arbitrary dispatch.
export async function rpcResponse(request) {
  const path = new URL(request.url).pathname;
  if (path === '/api/schema' && request.method === 'GET') return Response.json(schema);
  if (path !== '/api/rpc' && path !== '/api/schema') return Response.json({error:'Not found'},{status:404});
  if (path !== '/api/rpc' || request.method !== 'POST') return Response.json({error:'Method not allowed'},{status:405,headers:{allow:path === '/api/schema'?'GET':'POST'}});
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') return error(null,-32600,'Expected application/json',415);
  let q;
  try {
    const text = await readBounded(request);
    if (text === null) return error(null,-32600,'Payload limit',413);
    q = JSON.parse(text);
  } catch { return error(null,-32700,'Parse error',400); }
  if (!object(q) || q.jsonrpc !== '2.0' || !(typeof q.id === 'string' || Number.isSafeInteger(q.id)) || typeof q.method !== 'string') return error(null,-32600,'Invalid request',400);
  const p = q.params;
  let result;
  switch(q.method) {
    case 'echo':
      if (!object(p) || typeof p.text !== 'string' || p.text.length > 4096) return error(q.id,-32602,'Invalid params');
      result = p.text; break;
    case 'sum':
      if (!object(p) || !Array.isArray(p.values) || p.values.length > 100 || !p.values.every(Number.isSafeInteger)) return error(q.id,-32602,'Invalid params');
      result = p.values.reduce((a,b)=>a+BigInt(b),0n);
      if (result > BigInt(Number.MAX_SAFE_INTEGER) || result < BigInt(Number.MIN_SAFE_INTEGER)) return error(q.id,-32602,'Sum out of range');
      result = Number(result); break;
    default: return error(q.id,-32601,'Method not found');
  }
  return Response.json({jsonrpc:'2.0',id:q.id,result});
}
