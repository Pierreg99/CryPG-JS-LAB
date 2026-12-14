export function authorize(action,allowed){if(!Array.isArray(allowed)||!allowed.includes(action))throw new Error('Denied');}
export function budget(n,max=100){if(!Number.isSafeInteger(n)||n<0||n>max)throw new RangeError('Invalid budget');return n;}
export function safeJson(s,max=16384){if(typeof s!=='string'||new TextEncoder().encode(s).length>max)throw new RangeError('Payload limit');return JSON.parse(s);}
