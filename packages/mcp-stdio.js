// MCP 2025-11-25 legacy lifecycle subset; one local read-only echo tool.
export function createSession(){
 let state='new';
 const info={protocolVersion:'2025-11-25',capabilities:{tools:{listChanged:false}},serverInfo:{name:'crypg-js-lab',version:'0.2.0'}};
 return q=>{
  const id=q?.id??null;const validId=typeof id==='string'||typeof id==='number'&&Number.isFinite(id);
  const fail=(code,message)=>({jsonrpc:'2.0',id,error:{code,message}});
  const ok=result=>({jsonrpc:'2.0',id,result});
  if(!q||q.jsonrpc!=='2.0'||typeof q.method!=='string')return fail(-32600,'Invalid request');
  if(!Object.hasOwn(q,'id')){if(q.method==='notifications/initialized'&&state==='negotiated')state='ready';return null;}
  if(!validId)return fail(-32600,'Invalid id');
  if(q.method==='initialize'){if(state!=='new'||typeof q.params?.protocolVersion!=='string')return fail(-32602,'Invalid initialization');state='negotiated';return ok(info);}
  if(q.method==='ping')return ok({});
  if(state!=='ready')return fail(-32000,'Not initialized');
  if(q.method==='tools/list')return ok({tools:[{name:'echo',description:'Return local text without external calls',inputSchema:{type:'object',properties:{text:{type:'string',maxLength:2000}},required:['text'],additionalProperties:false}}]});
  if(q.method==='tools/call'){
   if(q.params?.name!=='echo')return fail(-32602,'Unknown tool');
   const a=q.params?.arguments;if(!a||typeof a.text!=='string'||a.text.length>2000||Object.keys(a).length!==1)return fail(-32602,'Invalid arguments');
   return ok({content:[{type:'text',text:a.text}]});
  }
  return fail(-32601,'Method not found');
 };
}
