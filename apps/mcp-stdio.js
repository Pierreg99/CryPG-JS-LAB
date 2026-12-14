import {createSession} from '../packages/mcp-stdio.js';
const handle=createSession();let pending=Buffer.alloc(0);
for await(const chunk of process.stdin){
 pending=Buffer.concat([pending,chunk]);let i;
 while((i=pending.indexOf(10))>=0){
  const line=pending.subarray(0,i);pending=pending.subarray(i+1);
  let result;
  if(line.length>65536)result={jsonrpc:'2.0',id:null,error:{code:-32600,message:'Frame too large'}};
  else{try{result=handle(JSON.parse(line.toString('utf8')));}catch{result={jsonrpc:'2.0',id:null,error:{code:-32700,message:'Parse error'}};}}
  if(result)process.stdout.write(JSON.stringify(result)+'\n');
 }
 if(pending.length>65536){process.stderr.write('Frame too large\n');process.exitCode=1;break;}
}
