import {series} from './core.js';
export function workflow(tasks,limit=10){return series(tasks,async t=>({name:t.name,result:await t.run()}),limit);}
