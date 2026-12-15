import test from 'node:test';import assert from 'node:assert/strict';import {invokeIsolated} from '../packages/sdk-isolated.js';
test('isolated SDK worker returns result',async()=>assert.equal(await invokeIsolated('sum',[1,2,3],{allowed:['sum']}),6));
test('isolated SDK denies arbitrary executable operations',async()=>{await assert.rejects(invokeIsolated('exec','anything',{allowed:['exec']}),/denied/);await assert.rejects(invokeIsolated('echo','hi'),/denied/);});
test('isolated SDK rejects invalid and oversized inputs',async()=>{await assert.rejects(invokeIsolated('sum',[1,'2'],{allowed:['sum']}));await assert.rejects(invokeIsolated('echo','x'.repeat(17000),{allowed:['echo']}),/limit/);});
test('isolated SDK rejects nonfinite result',async()=>{await assert.rejects(invokeIsolated('sum',[Number.MAX_VALUE,Number.MAX_VALUE],{allowed:['sum']}));});
