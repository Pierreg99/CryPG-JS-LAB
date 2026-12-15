import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { durableScheduler } from '../packages/durable-scheduler.js';

function fixture(t, handlers) {
  const dir = mkdtempSync(join(tmpdir(),'jsom-jobs-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const path = join(dir,'jobs.db');
  return {path, open:()=>durableScheduler(path,handlers)};
}
test('persistent jobs respect order, time and budget across reopen',async t=>{
  const seen=[]; const f=fixture(t,new Map([['echo',x=>seen.push(x)]]));
  let q=f.open();
  for(const [id,at] of [['c',20],['b',10],['a',10]]) q.enqueue({id,kind:'echo',at,payload:id});
  q.close(); q=f.open();
  try {
    assert.deepEqual(await q.runDue(10,{limit:1}),[{id:'a',state:'done'}]);
    assert.deepEqual(await q.runDue(10),[{id:'b',state:'done'}]);
    assert.equal(q.status('c'),'pending'); assert.deepEqual(seen,['a','b']);
    assert.deepEqual(await q.runDue(20),[{id:'c',state:'done'}]);
  } finally {q.close();}
});
test('interrupted claim stays quarantined until explicit operator resolution',async t=>{
  const f=fixture(t,new Map([['echo',()=>{}]])); let q=f.open();
  q.enqueue({id:'a',kind:'echo',at:0}); q.close();
  const raw=new DatabaseSync(f.path); raw.exec("UPDATE jobs SET state='running' WHERE id='a'"); raw.close();
  q=f.open(); try {
    assert.deepEqual(q.interrupted(),['a']); assert.deepEqual(await q.runDue(0),[]);
    assert.equal(q.resolveInterrupted('a','pending'),true);
    assert.deepEqual(await q.runDue(0),[{id:'a',state:'done'}]);
    assert.equal(q.resolveInterrupted('a','pending'),false);
  } finally {q.close();}
});
test('invalid jobs, duplicate IDs and failed handlers',async t=>{
  const q=fixture(t,new Map([['fail',()=>{throw Error('failure');}]] )).open();
  try {
    assert.throws(()=>q.enqueue({id:'a',kind:'unknown',at:0}));
    assert.throws(()=>q.enqueue({id:'a',kind:'fail',at:0,payload:'x'.repeat(16385)}));
    q.enqueue({id:'a',kind:'fail',at:0}); assert.throws(()=>q.enqueue({id:'a',kind:'fail',at:0}));
    await assert.rejects(q.runDue(0,{limit:101}));
    assert.deepEqual(await q.runDue(0),[{id:'a',state:'failed'}]); assert.deepEqual(await q.runDue(0),[]);
  } finally {q.close();}
});
test('cancellation and concurrent calls do not claim additional jobs',async t=>{
  const c=new AbortController(); let release;
  const q=fixture(t,new Map([['wait',()=>new Promise(r=>{release=r;})]])).open();
  try {
    for(const id of ['a','b']) q.enqueue({id,kind:'wait',at:0});
    const running=q.runDue(0,{signal:c.signal});
    await assert.rejects(q.runDue(0),/Consumer active/);
    assert.throws(()=>q.resolveInterrupted('a','pending'),/Consumer active/);
    c.abort(); release(); await assert.rejects(running);
    assert.equal(q.status('a'),'done'); assert.equal(q.status('b'),'pending');
  } finally {q.close();}
});
