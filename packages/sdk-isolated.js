import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const worker=fileURLToPath(new URL('./sdk-worker.js',import.meta.url));
// Fixed trusted worker operations only; never loads user-supplied executable code.
export async function invokeIsolated(action,input,{allowed=[],timeoutMs=1000}={}){
 if(!['echo','sum'].includes(action)||!allowed.includes(action))throw Error('Action denied');
 if(!Number.isSafeInteger(timeoutMs)||timeoutMs<100||timeoutMs>5000)throw RangeError('Timeout');
 const payload=JSON.stringify({action,input});if(Buffer.byteLength(payload)>16384)throw RangeError('Input limit');
 return new Promise((resolve,reject)=>{
  const child=spawn(process.execPath,['--max-old-space-size=32',worker],{env:{},stdio:['pipe','pipe','ignore']});
  let output='',settled=false;
  const finish=(error,value)=>{if(settled)return;settled=true;clearTimeout(timer);if(error){child.kill('SIGKILL');reject(error);}else resolve(value);};
  const timer=setTimeout(()=>finish(Error('Worker deadline')),timeoutMs);
  child.on('error',e=>finish(e));child.stdin.on('error',e=>finish(e));
  child.stdout.on('data',chunk=>{output+=chunk.toString();if(Buffer.byteLength(output)>32768)finish(Error('Output limit'));});
  child.on('close',code=>{if(code!==0)return finish(Error('Worker rejected input'));try{finish(null,JSON.parse(output).value);}catch{finish(Error('Invalid worker output'));}});
  child.stdin.end(payload);
 });
}
