import { timingSafeEqual } from 'node:crypto';
import { rpcResponse } from './rpc-http.js';

// Only the two exact local routes are handled; default deny until configured.
export async function serveRpc(req, res, url, token) {
  if (!['/api/schema','/api/rpc'].includes(url.pathname)) return false;
  const reply = (status, body, extra={}) => {
    res.writeHead(status, {'content-type':'application/json','cache-control':'no-store','x-content-type-options':'nosniff',...extra});
    res.end(JSON.stringify(body));
    return true;
  };
  const header = req.headers.authorization;
  const expected = typeof token === 'string' && token.length >= 32 ? Buffer.from('Bearer '+token) : null;
  const received = typeof header === 'string' ? Buffer.from(header) : null;
  if (!expected || !received || expected.length !== received.length || !timingSafeEqual(expected,received)) {
    return reply(401,{error:'Unauthorized'},{'www-authenticate':'Bearer','connection':'close'});
  }
  const chunks = [];
  let size = 0;
  if (req.method === 'POST' && url.pathname === '/api/rpc') {
    for await (const chunk of req.iterator({destroyOnReturn:false})) {
      size += chunk.length;
      if (size > 16384) return reply(413,{jsonrpc:'2.0',id:null,error:{code:-32600,message:'Payload limit'}},{connection:'close'});
      chunks.push(chunk);
    }
  }
  const headers = new Headers();
  if (typeof req.headers['content-type'] === 'string') headers.set('content-type',req.headers['content-type']);
  const response = await rpcResponse(new Request(url,{method:req.method,headers,...(req.method==='POST' && url.pathname==='/api/rpc'?{body:Buffer.concat(chunks,size)}:{})}));
  res.writeHead(response.status,{...Object.fromEntries(response.headers),'cache-control':'no-store','x-content-type-options':'nosniff'});
  res.end(await response.text());
  return true;
}
