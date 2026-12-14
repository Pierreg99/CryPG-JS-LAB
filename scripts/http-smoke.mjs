import {spawn} from 'node:child_process';
const [exe,file,expected,...flags]=process.argv.slice(2);
if(!['node','deno','bun'].includes(exe)||!['node','deno','bun'].includes(expected))throw Error('Invalid runtime');
const child=spawn(exe,[...flags,file],{stdio:['ignore','pipe','pipe']});
try{
 let r;for(let i=0;i<80;i++){try{r=await fetch('http://127.0.0.1:3000/health',{signal:AbortSignal.timeout(300)});if(r.ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 if(!r?.ok||(await r.json()).runtime!==expected)throw Error('HTTP smoke failed: '+expected);
 if((await fetch('http://127.0.0.1:3000/missing')).status!==404)throw Error('Missing route');
 if(expected==='node'){const a=await fetch('http://127.0.0.1:3000/');if(!a.ok||!a.headers.get('content-security-policy')||!(await a.text()).includes('JavaScript Studio'))throw Error('Studio/CSP');if((await fetch('http://127.0.0.1:3000/package.json')).status!==404)throw Error('Asset allowlist');}
 console.log('HTTP smoke passed: '+expected);
}finally{child.kill();}
