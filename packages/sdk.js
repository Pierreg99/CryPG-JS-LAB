import {registry} from './core.js';import {authorize} from './security.js';
// Trusted in-process code only; not a sandbox.
export function pluginHost(allowed=[]){const r=registry(),a=[...allowed];return {install(p){if(typeof p?.run!=='function')throw new TypeError('Invalid plugin');r.register(p.name,p.run);},async invoke(n,x){authorize(n,a);const fn=r.get(n);if(!fn)throw new Error('Unknown plugin');return fn(x);}};}
