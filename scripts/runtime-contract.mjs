import {runtime} from '../packages/runtime.js';
import {route} from '../packages/api.js';
import {series} from '../packages/core.js';
const actual=runtime();const expected=globalThis.Deno?'deno':globalThis.Bun?'bun':'node';
if(actual!==expected)throw Error('Runtime mismatch');
const r=route(new Request('http://localhost/health'));
if(r.status!==200||(await r.json()).runtime!==expected)throw Error('Health mismatch');
if(JSON.stringify(await series([1,2],x=>x*2))!=='[2,4]')throw Error('Series mismatch');
console.log('Runtime contract passed: '+actual);
