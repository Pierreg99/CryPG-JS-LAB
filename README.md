![CryPG JS Lab](assets/banner.svg)

[![QUICKSTART](assets/icons/start.svg)](#quickstart) [![100 PHASES](assets/icons/roadmap.svg)](ROADMAP.md) [![JS STUDIO](assets/icons/studio.svg)](apps/studio/) [![AGENT CENTER](assets/icons/agents.svg)](AGENTS.md) [![DE MASTERCLASS](assets/icons/de.svg)](masterclass/de/) [![EN MASTERCLASS](assets/icons/en.svg)](masterclass/en/)

# CryPG-JS-LAB
JavaScript engineering platform · [Deutsch](README.de.md)

**Runtime & security preview — not production-ready.** Local dependency-free modules, browser studio, CLI, offline agent and trusted plugins. [Roadmap](ROADMAP.md) separates source from acceptance.

## Quickstart
Node.js 22+; no npm dependencies or API key required.

```sh
npm run check
npm test
npm start
# Visit http://127.0.0.1:3000
npm run cli -- runtime
npm run benchmark
```

Deno: `deno run --allow-net=127.0.0.1:3000 apps/deno.js`. Bun: `bun apps/bun.js`. API-only entry points; runtime smoke checks are configured in CI.

| Foundation | Pending |
|---|---|
| Core, Node HTTP, browser studio | React/Vue/Angular and other frameworks |
| Offline agent, Discord handler, JSON-RPC | Live providers, signature validation, real MCP |
| Game math, injected Three.js adapter | Real GPU scene and framework games |
| Memory store, sequential workflow, SDK | Persistent databases, scheduler, sandbox |
| CLI, tests, CI configuration | Native desktop/mobile, release acceptance |

[Architecture](docs/architecture.md) · [Security](SECURITY.md) · [Actions](https://github.com/Pierreg99/JS-OM/actions)

No automatic merge or production deployment.

## Runtime & security lab

[![Runtime matrix](assets/icons/runtime.svg)](.github/workflows/ci.yml) [![Evidence](assets/icons/evidence.svg)](docs/acceptance.md) [![Security](assets/icons/security.svg)](docs/threat-model.md)

- `node apps/mcp-stdio.js`: local MCP 2025-11-25 legacy stdio echo subset; not full/current conformance.
- Discord raw-body Ed25519 verification, budget reservations, SQLite, cancellable task runner and SDK manifest validation.
- [Platform plan](docs/platforms.md) · [Acceptance ledger](docs/acceptance.md) · [Threat model](docs/threat-model.md).

Node 22 latest patch or 24 recommended for node:sqlite. No paid API configured.

## Wave 03 — Studio & modern MCP
[![Framework Studio](assets/icons/studiolab.svg)](labs/studio/) · [Evidence](docs/acceptance.md) · [Wave 03](docs/wave-03.md)

Optional isolated lab (Node 24): `cd labs/studio && npm install --ignore-scripts && npm run build && npm run preview`. React, Vue, Svelte, Angular JIT, Monaco JSON and Three.js; browser evidence pending CI. Official MCP v2: `npm run mcp:smoke`. Electron source is unverified; mobile/native builds remain open.

## Wave 04 — Native Lab
[Desktop](labs/desktop/) · [Mobile](labs/mobile/) · [Evidence](docs/wave-04.md) · [Native CI](.github/workflows/native-opt-in.yml)

Linux Electron bundle and smoke, fixed SDK worker operations and opt-in Tauri/Capacitor/React Native Android gates. Native acceptance requires actual CI evidence; hardware GPU checked separately.


## Wave 05 — Native validation queue
[Native evidence](docs/wave-05.md) · [CI](.github/workflows/ci.yml)
Electron sandbox-helper correction and sequential Tauri/Capacitor/React Native debug gates; only commit-pinned logs can establish acceptance.
