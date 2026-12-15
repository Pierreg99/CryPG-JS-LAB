import {readFileSync} from 'node:fs';
const path=process.argv[2];if(!['labs/studio/package-lock.json','labs/desktop/electron/package-lock.json'].includes(path))throw Error('Invalid lock path');
const s=readFileSync(path,'utf8');JSON.parse(s);for(let i=0;i<s.length;i+=1800)console.log('JSOM_LOCK '+path+' '+String(i/1800).padStart(5,'0')+' '+JSON.stringify(s.slice(i,i+1800)));console.log('JSOM_LOCK_END '+path+' '+s.length);
