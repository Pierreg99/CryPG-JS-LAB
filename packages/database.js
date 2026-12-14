import {text} from './core.js';
export function memoryStore(limit=100){if(!Number.isSafeInteger(limit)||limit<1||limit>10000)throw new RangeError('Capacity');const m=new Map();return {set(k,v){k=text(k);if(!m.has(k)&&m.size>=limit)throw new Error('Full');m.set(k,structuredClone(v));},get:k=>structuredClone(m.get(k)),delete:k=>m.delete(k)};}
