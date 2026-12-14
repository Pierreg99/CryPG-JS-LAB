import {createPublicKey,verify} from 'node:crypto';
// Verify the exact raw body before JSON parsing; caller must also reject replayed requests.
export function verifyDiscord({publicKey,signature,timestamp,body,now=Date.now(),maxAgeMs=300000}){
 if(!/^[a-f0-9]{64}$/i.test(publicKey??'')||!/^[a-f0-9]{128}$/i.test(signature??'')||!/^\d{1,12}$/.test(timestamp??'')||!Buffer.isBuffer(body)||body.length>65536)return false;
 if(!Number.isFinite(now)||!Number.isFinite(maxAgeMs)||maxAgeMs<0||Math.abs(now-Number(timestamp)*1000)>maxAgeMs)return false;
 try{const key=createPublicKey({key:Buffer.concat([Buffer.from('302a300506032b6570032100','hex'),Buffer.from(publicKey,'hex')]),format:'der',type:'spki'});return verify(null,Buffer.concat([Buffer.from(timestamp),body]),key,Buffer.from(signature,'hex'));}catch{return false;}
}
