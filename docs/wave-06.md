# Wave 06 — Native build evidence / Native Build-Nachweise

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
