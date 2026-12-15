# JavaScript Masterclass — first lesson
Install Node.js 22+. Run `npm run check`, `npm test`, `npm run cli -- runtime` and `npm start`. Open http://127.0.0.1:3000. Exercise: register a tool, reject a duplicate and add a unit test. Next: [100 phases](../../ROADMAP.md).


## Further lessons

### 2. Core & runtimes
Run the runtime contract; compare runtime identifiers and explain ESM/CJS.

### 3. HTTP & Studio
Run the loopback smoke test; check 404, CSP and the allowlist.

### 4. Bots & MCP
Run expansion tests; explain why signature validation alone does not stop replay and why the stdio subset is not full MCP.

### 5. Data & SDK
Extend SQLite tests with an upsert; create an invalid manifest and verify rejection.

### 6. Workflows & budget
Abort a two-task workflow and test budget exhaustion without provider calls.

### 7. Games & platforms
Test movement, then design a real renderer and device acceptance checklist.

### 8. CI & security
Inspect the evidence ledger and classify real versus simulated checks.

Further framework, native and GPU lessons remain open.


## Wave 03 – framework and security exercises
1. Build the studio and compare lifecycle behavior in four counters.
2. Validate Monaco JSON, try invalid input; never execute arbitrary code.
3. Render the Three.js scene and verify disposal when switching back to React.
4. Run the official SDK v2 roundtrip pinned to MCP 2026-07-28; compare legacy.
5. Test duplicate signatures and explain bounded cache and multi-instance risks.
6. Write desktop/mobile acceptance criteria; never mark an untested platform complete.



## Wave 04 — Native engineering
1. Replay the studio lock using npm ci; distinguish direct and transitive pins.
2. Inspect the Electron bundle, renderer isolation and local asset scheme.
3. Test allowed SDK sum and denied arbitrary commands.
4. Choose one native build gate; distinguish compilation, installation and device acceptance.
5. Run the GPU evidence check and reject software renderers.

