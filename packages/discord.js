// Pure handler: no live bot or signature validation.
export function discord(i){if(i?.type===1)return {type:1};if(i?.type===2&&i.data?.name==='ping')return {type:4,data:{content:'Pong!',flags:64}};throw new Error('Unsupported interaction');}
