# Wave 07 — Durable local scheduler / Persistenter lokaler Scheduler

Base: a3d8b036bf23371554bac3e5035eaa03201863be. Main CI 49455339159: four successful jobs, three native opt-in jobs skipped.

## Evidence / Nachweise

Local Node v22.16.0: `node --test tests/durable-scheduler.test.js`, four passed, zero failed. The complete repository suite has not been run locally; CI verification is pending. Source and test Git blob IDs must match fa480493fd168b28ea083c88fe6d6837fe4882b2 and 14ca687b9a73a412c3b8999bc034169fa02fce3e respectively.

- 63: bounded sequential execution ordered by due time and ID; cancellation between claims.
- 64: SQLite file persistence, prepared queries, payload bound, unique job IDs.
- 65: interrupted running state is quarantined; explicit operator resolution only. Test simulates an interrupted claim with a database update, not a real crash.

## Limits / Grenzen

Single active consumer per database is an operational prerequisite, not a distributed lock. Handlers must be trusted, bounded and cooperative. No automatic retry of uncertain side effects, no exactly-once guarantee, no automatic timer, no distributed lease, no device or release approval. Node SQLite emits an experimental-feature warning on the tested version.

Ein aktiver Consumer pro Datenbank; Wiederholung erst nach manueller Klärung. Kein verteilter Scheduler, keine Geräte- oder Releasefreigabe. Die drei Phasen bleiben teilweise abgenommen. Existing lockfiles, sandbox and tests are unchanged.
