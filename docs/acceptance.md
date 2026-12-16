# Acceptance / Abnahme

Baseline commit `f63dd03522f4693d2f0e120fed12b566b3b30d60`: [CI run 49402540356](https://github.com/Pierreg99/CryPG-JS-LAB/actions/runs/49402540356). Individual evidence is scoped to the existing test, not a full production gate.

| Original phase | Evidence | Assessment |
|---:|---|---|
| 1 | core | baseline tested |
| 2 | core (ESM import) | baseline tested |
| 3 | series | baseline tested |
| 6 | runtime (simulated non-Node) | baseline tested |
| 7 | syntax only; HTTP not run | not fully verified |
| 8 | syntax only; real Deno not run | not fully verified |
| 9 | syntax only; real Bun not run | not fully verified |
| 11 | source only; browser not run | not fully verified |
| 12 | source only; browser not run | not fully verified |
| 16 | syntax only; HTTP not run | not fully verified |
| 17 | source only; HTTP not run | not fully verified |
| 21 | discord | baseline tested |
| 26 | agent | baseline tested |
| 27 | dispatcher (not MCP transport) | baseline tested |
| 31 | game | baseline tested |
| 41 | CSS source only; device not run | not fully verified |
| 46 | graphics adapter contract, mock namespace | baseline tested |
| 51 | api | baseline tested |
| 56 | store | baseline tested |
| 61 | workflow | baseline tested |
| 66 | sdk | baseline tested |
| 67 | sdk | baseline tested |
| 71 | CLI runtime workflow step | baseline tested |
| 72 | source only; CLI echo not run | not fully verified |
| 76 | security | baseline tested |
| 77 | source only; HTTP not run | not fully verified |
| 81 | benchmark workflow step | baseline tested |
| 86 | 13 Node unit tests | baseline tested |
| 87 | syntax and roadmap checks | baseline tested |
| 91 | PR workflow succeeded | baseline tested |
| 92 | Node 22 and 24 succeeded | baseline tested |
| 96 | source only; docs inspected | not fully verified |
| 97 | source only; graphics rendering not run | not fully verified |
| 98 | source only; role profiles not active | not fully verified |

## Expansion candidates

- 4: CommonJS bridge. Await new CI or review.
- 10: portable runtime + HTTP smoke. Await new CI or review.
- 22: Ed25519 tamper and age test; replay cache still absent. Await new CI or review.
- 28: legacy 2025-11-25 stdio handshake and subprocess; full/latest MCP and SDK interop open. Await new CI or review.
- 29: local authorization and reservation only; provider billing reconciliation open. Await new CI or review.
- 32: game loop simulated frame test. Await new CI or review.
- 57: real node:sqlite in-memory prepared statements. Await new CI or review.
- 62: workflow cancellation between tasks. Await new CI or review.
- 63: due job selection only; autonomous scheduler open. Await new CI or review.
- 68: manifest validator. Await new CI or review.
- 78: documented threat review. Await new CI or review.
- 88: loopback HTTP smoke. Await new CI or review.
- 93: Deno/Bun compatibility workflow. Await new CI or review.

No native build, live paid provider, public bot, real GPU or full MCP conformance is claimed.


## Wave 02 individual reconciliation / Einzelabnahme

[Run 49403255987](https://github.com/Pierreg99/JS-OM/actions/runs/49403255987), commit e1ee9549b15291b379f43a0aad5ac1973ea498ac. Each of the 47 existing phases classified below. Source alone is not acceptance.

| Phase | Criterion | Evidence status |
|---:|---|---|
| 1 | Registry and validation | prior scoped CI evidence |
| 2 | ESM exports | prior scoped CI evidence |
| 3 | Async task budget | prior scoped CI evidence |
| 4 | CommonJS bridge | scoped CI evidence |
| 6 | Detection | prior scoped CI evidence |
| 7 | Node HTTP entry | scoped CI evidence |
| 8 | Deno HTTP entry | scoped CI evidence |
| 9 | Bun HTTP entry | scoped CI evidence |
| 10 | Real runtime matrix | scoped CI evidence |
| 11 | Responsive studio | source inspected; no complete runtime acceptance |
| 12 | JSON formatter | source inspected; no complete runtime acceptance |
| 16 | Local HTTP server | scoped CI evidence |
| 17 | Static allowlist | scoped CI evidence |
| 21 | Discord pure handler | prior scoped CI evidence |
| 22 | Signature verification | partial test; wider gate open |
| 26 | Offline agent | prior scoped CI evidence |
| 27 | Local JSON-RPC tools | prior scoped CI evidence |
| 28 | MCP transport and lifecycle | partial test; wider gate open |
| 29 | Provider approval and costs | partial test; wider gate open |
| 31 | Movement simulation | prior scoped CI evidence |
| 32 | Game loop and input | scoped CI evidence |
| 41 | Responsive baseline | source inspected; no complete runtime acceptance |
| 46 | Injected Three.js adapter | prior scoped CI evidence |
| 51 | Health and errors | prior scoped CI evidence |
| 56 | Memory store | prior scoped CI evidence |
| 57 | SQLite | scoped CI evidence |
| 61 | Sequential tasks | prior scoped CI evidence |
| 62 | Cancellation | scoped CI evidence |
| 63 | Scheduler | partial test; wider gate open |
| 66 | Plugin registry | prior scoped CI evidence |
| 67 | Permission gate | prior scoped CI evidence |
| 68 | Versioned manifest | scoped CI evidence |
| 71 | Runtime command | prior scoped CI evidence |
| 72 | Offline echo | scoped CI evidence |
| 76 | Payload and permission checks | prior scoped CI evidence |
| 77 | Loopback and CSP | scoped CI evidence |
| 78 | Threat model | source inspected; no complete runtime acceptance |
| 81 | Microbenchmark | prior scoped CI evidence |
| 86 | Unit tests | prior scoped CI evidence |
| 87 | Syntax and roadmap checks | prior scoped CI evidence |
| 88 | HTTP integration | scoped CI evidence |
| 91 | PR workflow | prior scoped CI evidence |
| 92 | Node matrix | prior scoped CI evidence |
| 93 | Deno Bun matrix | scoped CI evidence |
| 96 | Bilingual quickstart | source inspected; no complete runtime acceptance |
| 97 | SVG README | source inspected; no complete runtime acceptance |
| 98 | Agent profiles | source inspected; no complete runtime acceptance |

Wave 03 candidates await new commit CI. See [wave details](wave-03.md).


## Wave 03 reconciliation

[CI 49449966052](https://github.com/Pierreg99/JS-OM/actions/runs/49449966052). All 54 source phases reviewed against existing scoped evidence; no blanket product acceptance.

| ID | Task | Evidence |
|---:|---|---|
| 1 | Registry and validation | Prior scoped CI |
| 2 | ESM exports | Prior scoped CI |
| 3 | Async task budget | Prior scoped CI |
| 4 | CommonJS bridge | Prior scoped CI |
| 6 | Detection | Prior scoped CI |
| 7 | Node HTTP entry | Prior scoped CI |
| 8 | Deno HTTP entry | Prior scoped CI |
| 9 | Bun HTTP entry | Prior scoped CI |
| 10 | Real runtime matrix | Prior scoped CI |
| 11 | Responsive studio | Responsive browser 390px |
| 12 | JSON formatter | Monaco JSON validation |
| 13 | React | React browser counter |
| 14 | Vue | Vue browser counter |
| 15 | Angular Svelte Solid | Angular and Svelte counters; SolidJS not run |
| 16 | Local HTTP server | Prior scoped CI |
| 17 | Static allowlist | Prior scoped CI |
| 21 | Discord pure handler | Prior scoped CI |
| 22 | Signature verification | Three replay tests; local only |
| 26 | Offline agent | Prior scoped CI |
| 27 | Local JSON-RPC tools | Prior scoped CI |
| 28 | MCP transport and lifecycle | Modern SDK roundtrip; partial |
| 29 | Provider approval and costs | Broader acceptance open |
| 31 | Movement simulation | Prior scoped CI |
| 32 | Game loop and input | Prior scoped CI |
| 37 | Electron | Broader acceptance open |
| 41 | Responsive baseline | Responsive browser 390px; no native device |
| 46 | Injected Three.js adapter | Prior scoped CI |
| 47 | Real scene | Three.js scene software WebGL |
| 48 | WebGL tests | Software WebGL only |
| 51 | Health and errors | Prior scoped CI |
| 56 | Memory store | Prior scoped CI |
| 57 | SQLite | Prior scoped CI |
| 61 | Sequential tasks | Prior scoped CI |
| 62 | Cancellation | Prior scoped CI |
| 63 | Scheduler | Broader acceptance open |
| 66 | Plugin registry | Prior scoped CI |
| 67 | Permission gate | Prior scoped CI |
| 68 | Versioned manifest | Prior scoped CI |
| 71 | Runtime command | Prior scoped CI |
| 72 | Offline echo | Prior scoped CI |
| 76 | Payload and permission checks | Prior scoped CI |
| 77 | Loopback and CSP | Prior scoped CI |
| 78 | Threat model | Broader acceptance open |
| 81 | Microbenchmark | Prior scoped CI |
| 86 | Unit tests | Prior scoped CI |
| 87 | Syntax and roadmap checks | Prior scoped CI |
| 88 | HTTP integration | Prior scoped CI |
| 89 | Browser E2E | Browser smoke: counters, Monaco, Three.js disposal |
| 91 | PR workflow | Prior scoped CI |
| 92 | Node matrix | Prior scoped CI |
| 93 | Deno Bun matrix | Prior scoped CI |
| 96 | Bilingual quickstart | Broader acceptance open |
| 97 | SVG README | Broader acceptance open |
| 98 | Agent profiles | Broader acceptance open |

## Wave 04 correction evidence / Wave 05 preflight
[49451536598](https://github.com/Pierreg99/JS-OM/actions/runs/49451536598) at 053e8ea: node matrix and Deno/Bun passed; both committed lockfiles replayed, Vite/browser/MCP regression passed, Linux Electron package built; launch failed with Chromium sandbox-helper permissions. Phase 37 remains partial. Phases 69/80 have bounded subprocess evidence only. Phase 40 has native smoke/build inspection source; 38/42/43 await build logs. See [Wave 05](wave-05.md).

## Wave 06 final reconciliation

2026-12-15. [CI run 49452071055](https://github.com/Pierreg99/JS-OM/actions/runs/49452071055) completed successfully at 03:13:59 UTC, head `e60f2194167b2b8ee624d5e3baa649289da27a4c`. Main base `7a606124188c63d7012b48e0a56976ab743436a3` has the same tree as the tested head. All seven jobs succeeded. PR #3 was merged externally before final native acceptance; this documentation does not reopen it.

| Job | Verified scope |
|---|---|
| 152227731719 | Node 22: 30 tests, 30 pass, 0 fail; runtime and HTTP |
| 152227731306 | Node 24 runtime and HTTP |
| 152227946126 | Deno and Bun runtime and HTTP |
| 152228070932 | MCP 2026-07-28 SDK stdio roundtrip, React/Vue/Svelte/Angular counters, Monaco JSON, software WebGL, Electron native renderer/counter with sandbox enabled |
| 152228302186 | Tauri Linux x86-64 dynamically linked ELF PIE debug executable |
| 152229305847 | Capacitor debug APK, Gradle 1m 27s, 6193357 bytes; manifest/DEX/archive verified |
| 152230126319 | React Native debug APK, Gradle 3m 17s, 109554345 bytes; manifest/DEX/archive verified |

## SHA-256 from job logs
- Tauri: `ce4f013bde10cdeefb15141d34fbb0950c144f051ff3151cac84e6e98c9869db`
- Capacitor: `a8e339431e5e2cd4c1dccda3bf071b395877af7fe8e383d2a3b5a60057a2bc90`
- React Native: `c27db4ea342f0a4dc8239611accad4ce1258653a2698f3141784090792963703`

Hashes and archive checks are log evidence, not independent downloads or signature verification. No Android installation, emulator/device execution, Tauri GUI execution, hardware GPU, signed release, full MCP conformance or SBOM acceptance claimed. No confirmed failed job to repair. Documentation-only change; no source, tests, lockfiles, sandbox or workflow changes.

## Roadmap reconciliation
- 37: Linux Electron native renderer and counter executed with sandbox enabled; other OS and release gates open (PARTIAL_TESTED).
- 38: Linux x86-64 ELF debug executable built and hashed; GUI execution and other platforms open (PARTIAL_TESTED).
- 40: Electron native smoke plus Tauri executable and two Android APK structural checks passed; device/GUI coverage incomplete (PARTIAL_TESTED).
- 42: Capacitor Android debug APK built; manifest/DEX/archive verified; device execution open (PARTIAL_TESTED).
- 43: React Native Android debug APK built; manifest/DEX/archive verified; device execution open (PARTIAL_TESTED).
- 94: Native binaries/APK build evidence and hashes logged; SBOM, artifact distribution and signing open (PARTIAL_TESTED).
- 86: 30 passing unit tests (BASELINE_TESTED).
- Counts: {"BASELINE_TESTED":42,"PLANNED":38,"PARTIAL_TESTED":15,"SOURCE_PRESENT_UNVERIFIED":5}.
- Next bounded gates: Tauri GUI smoke, Android emulator install/launch and interaction, then SBOM and release provenance. No release authorization.

See [Wave 06](wave-06.md).

## Wave 07 CI reconciliation / Wave 08 local evidence

[Run 49455812485](https://github.com/Pierreg99/JS-OM/actions/runs/49455812485), commit cb0bd78f43098ecfe9239f8c2d744e346f94b86c: Node 22 job 152240411869 logs show 34 tests passed, zero failed, including four scheduler tests. Node 24 job 152240412397 logs show all four scheduler tests passed and job success. Portable job 152240726113 Deno/Bun runtime and HTTP passed. Studio job 152240883957 MCP SDK roundtrip, software WebGL and sandboxed Electron passed. Three native jobs skipped. Phases 63–65 remain partial.

Wave 08 adds scoped local evidence for 52/55: four new Request/Response tests on Node v22.16.0, zero failed. No actual network transport, complete JSON-RPC conformance, GraphQL, WebSocket, or production API release claimed. Combined 38-test CI pending. See [Wave 08](wave-08.md).

## Wave 08 main CI / Wave 09 local transport

[Run 49456538169](https://github.com/Pierreg99/JS-OM/actions/runs/49456538169), main 129ca14a9854a9161694f7feb544bf19c0063f5a: Node 22 job 152242863815 and Node 24 job 152242864223 each show 38 tests, 38 pass, zero failures, including all four RPC handler tests. Portable 152243014491 HTTP Deno/Bun passed; studio 152243111126 MCP SDK roundtrip, software WebGL and sandboxed Electron passed. Three native jobs skipped. PR 6 was merged externally.

Wave 09: three actual HTTP loopback adapter tests passed locally under Node v22.16.0. Server wiring added; full server integration and 41-test CI pending. Phases 52/55 remain partial. See [Wave 09](wave-09.md).
