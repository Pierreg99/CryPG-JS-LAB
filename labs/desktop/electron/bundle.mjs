import {cp,mkdir,rm,writeFile,access} from 'node:fs/promises';import {resolve} from 'node:path';
if(process.platform!=='linux'||process.arch!=='x64')throw Error('This gate targets Linux x64 only');
const out=resolve('out/js-om-linux-x64');await access('../../studio/dist/index.html');await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
await cp('node_modules/electron/dist',out,{recursive:true});const target=resolve(out,'resources/app');await mkdir(target,{recursive:true});await cp('main.cjs',resolve(target,'main.cjs'));await cp('../../studio/dist',resolve(target,'dist'),{recursive:true});await writeFile(resolve(target,'package.json'),JSON.stringify({name:'js-om',version:'0.4.0',main:'main.cjs'}));console.log('Linux x64 Electron application bundle created: '+out);
