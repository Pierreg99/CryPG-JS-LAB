export function validateManifest(m){
 if(!m||typeof m.name!=='string'||!/^[a-z][a-z0-9-]{0,63}$/.test(m.name)||typeof m.version!=='string'||!/^\d+\.\d+\.\d+$/.test(m.version)||m.apiVersion!==1||!Array.isArray(m.actions)||m.actions.length>32||m.actions.some(a=>typeof a!=='string'||!/^[a-z][a-z0-9.-]{0,63}$/.test(a))||new Set(m.actions).size!==m.actions.length)throw new TypeError('Invalid manifest');
 return Object.freeze({name:m.name,version:m.version,apiVersion:1,actions:Object.freeze([...m.actions])});
}
