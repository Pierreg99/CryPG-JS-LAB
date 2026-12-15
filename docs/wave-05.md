# Wave 05 — native execution and bounded builds

## Baseline (verified)
Commit 053e8ea112d9447e785d6449a558ae582fb6e383, [CI 49451536598](https://github.com/Pierreg99/JS-OM/actions/runs/49451536598).
Node 22, Node 24, portable passed. Studio logs confirm strict lock replay, production Vite build, real React/Vue/Svelte/Angular counters, Monaco JSON, Three.js software WebGL, responsive 390px, disposal, modern MCP roundtrip, Electron binary installation and Linux x64 package creation. Electron launch failed with exit 133: official chrome-sandbox helper was not owned by root with mode 4755. Native execution was NOT accepted. Prior 30-test log from run 49451208505 remains evidence; both committed lockfiles retained unchanged.

## Correction
Configure only the official copied Chromium helper on the ephemeral GitHub-hosted CI runner; validate owner/mode, then run with sandbox enabled. Assert renderer sandbox, contextIsolation and disabled nodeIntegration preferences. Do not use --no-sandbox, relax renderer permissions, or distribute a setuid helper from CI as a release artifact.

## Native queue
Same-repository Wave 05 PR only: core jobs -> portable -> studio/Electron -> Tauri Linux -> Capacitor Android -> React Native Android. Reusable workflow also supports a single manual target. One native target per job; 18-minute timeout, at most two Cargo/Gradle workers. Android targets do not run if the studio/Electron prerequisite fails; independent Android targets can proceed after a failed Tauri build. No paid model calls, deployments or merge.
Tauri: generate deterministic PNG then compile actual Rust/WebKitGTK debug executable, inspect ELF and SHA256. Capacitor: replay studio lock, build Android debug APK, inspect ZIP/manifest/DEX/studio assets and SHA256. React Native: official pinned template and independent renderer, build Android debug APK, inspect ZIP/manifest/DEX/native libraries and SHA256. No claims of installation, emulator execution, device acceptance, iOS, signing or native release. No upload of large binaries by default.

## Evidence boundaries
The original Studio/Electron lockfiles are unchanged. Android/Cargo lockfiles have not been committed or replayed across clean runners. All newly configured native gates await logs on the new commit. No physical GPU claim. SDK subprocess is not an arbitrary untrusted-code sandbox.
