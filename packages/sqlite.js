import {DatabaseSync} from 'node:sqlite';
// Fixed parameterized statements, no caller-controlled SQL.
export function sqliteStore(path=':memory:'){
 const db=new DatabaseSync(path);db.exec('CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT NOT NULL)');
 const put=db.prepare('INSERT INTO kv(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v'),get=db.prepare('SELECT v FROM kv WHERE k=?'),del=db.prepare('DELETE FROM kv WHERE k=?');
 const key=k=>{if(typeof k!=='string'||!k||k.length>256)throw new TypeError('Invalid key');return k;};
 return {set(k,v){const s=JSON.stringify(v);if(s===undefined||Buffer.byteLength(s)>65536)throw new RangeError('Invalid value');put.run(key(k),s);},get(k){const r=get.get(key(k));return r?JSON.parse(r.v):undefined;},delete(k){return del.run(key(k)).changes>0;},close(){db.close();}};
}
