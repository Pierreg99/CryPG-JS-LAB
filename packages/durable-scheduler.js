import { DatabaseSync } from 'node:sqlite';

// One active consumer per database. Interrupted claims require explicit resolution.
export function durableScheduler(path, handlers) {
  if (!(handlers instanceof Map)) throw new TypeError('Expected handler Map');
  const db = new DatabaseSync(path);
  db.exec(`PRAGMA busy_timeout=1000;
    CREATE TABLE IF NOT EXISTS jobs (
      id TEXT PRIMARY KEY, kind TEXT NOT NULL, at INTEGER NOT NULL,
      payload TEXT NOT NULL, state TEXT NOT NULL CHECK(state IN ('pending','running','done','failed'))
    ) STRICT;`);
  const get = db.prepare('SELECT * FROM jobs WHERE id=?');
  const claim = db.prepare(`UPDATE jobs SET state='running' WHERE id=(
    SELECT id FROM jobs WHERE state='pending' AND at<=? ORDER BY at,id LIMIT 1
  ) RETURNING *`);
  const finish = db.prepare("UPDATE jobs SET state=? WHERE id=? AND state='running'");
  let active = false;
  const validateId = id => {
    if (typeof id !== 'string' || !/^[A-Za-z0-9_-]{1,80}$/.test(id)) throw new TypeError('Invalid job id');
  };
  return {
    enqueue({id, kind, at, payload = null}) {
      validateId(id);
      if (!handlers.has(kind) || typeof handlers.get(kind) !== 'function') throw new TypeError('Unknown handler');
      if (!Number.isSafeInteger(at) || at < 0) throw new RangeError('Invalid time');
      const encoded = JSON.stringify(payload);
      if (typeof encoded !== 'string' || Buffer.byteLength(encoded) > 16384) throw new RangeError('Payload limit');
      db.prepare("INSERT INTO jobs VALUES (?,?,?,?,'pending')").run(id,kind,at,encoded);
    },
    status(id) { return get.get(id)?.state; },
    interrupted() { return db.prepare("SELECT id FROM jobs WHERE state='running' ORDER BY id LIMIT 100").all().map(row=>row.id); },
    // Operator must establish that no worker is still running; never replay automatically.
    resolveInterrupted(id, decision) {
      validateId(id);
      if (active) throw new Error('Consumer active');
      if (!['pending','failed','done'].includes(decision)) throw new TypeError('Invalid decision');
      return finish.run(decision,id).changes === 1;
    },
    async runDue(now, {limit=10, signal}={}) {
      if (active) throw new Error('Consumer active');
      if (!Number.isSafeInteger(now) || now < 0 || !Number.isSafeInteger(limit) || limit < 1 || limit > 100) throw new RangeError('Invalid budget');
      active = true;
      try {
        const results = [];
        while (results.length < limit) {
          signal?.throwIfAborted();
          const job = claim.get(now);
          if (!job) break;
          let state = 'done';
          try { await handlers.get(job.kind)(JSON.parse(job.payload),signal); }
          catch { state = 'failed'; }
          finish.run(state,job.id);
          results.push({id:job.id,state});
        }
        return results;
      } finally { active = false; }
    },
    close() { if (active) throw new Error('Consumer active'); db.close(); }
  };
}
