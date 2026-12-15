import {createHash} from 'node:crypto';
import {verifyDiscord} from './discord-verify.js';
// Single-process bounded replay cache. Distributed deployment requires shared atomic storage.
export function createDiscordGuard({capacity=10000,windowMs=300000}={}){
 if(!Number.isSafeInteger(capacity)||capacity<1||capacity>100000||!Number.isSafeInteger(windowMs)||windowMs<1||windowMs>300000)throw new RangeError('Invalid replay policy');
 const seen=new Map();let last=-Infinity;
 return input=>{
  const now=input.now??Date.now();if(!Number.isFinite(now)||now<last)return false;
  last=now;for(const [key,expiry] of seen)if(expiry<now)seen.delete(key);
  if(!verifyDiscord({...input,now,maxAgeMs:windowMs}))return false;
  const key=createHash('sha256').update(input.publicKey.toLowerCase()).update(input.signature.toLowerCase()).digest('hex');
  if(seen.has(key)||seen.size>=capacity)return false;
  seen.set(key,Number(input.timestamp)*1000+windowMs);return true;
 };
}
