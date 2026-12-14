import {text} from './core.js';import {budget} from './security.js';
export function localAgent(max=3){let remaining=budget(max);return {async run(prompt){const input=text(prompt,2000);if(!remaining)throw new Error('Budget exhausted');remaining--;return {provider:'local-echo',output:input,externalCalls:0,remaining};}};}
