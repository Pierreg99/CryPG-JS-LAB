![CryPG JS Lab](assets/banner.svg)

[![QUICKSTART](assets/icons/start.svg)](#quickstart) [![100 PHASES](assets/icons/roadmap.svg)](ROADMAP.md) [![JS STUDIO](assets/icons/studio.svg)](apps/studio/) [![AGENT CENTER](assets/icons/agents.svg)](AGENTS.md) [![DE MASTERCLASS](assets/icons/de.svg)](masterclass/de/) [![EN MASTERCLASS](assets/icons/en.svg)](masterclass/en/)

# CryPG-JS-LAB
JavaScript engineering platform · [Deutsch](README.de.md)

**Foundation preview, not production-ready.** Local dependency-free modules, browser studio, CLI, offline agent and trusted plugins. [Roadmap](ROADMAP.md) separates source from acceptance.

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

Deno: `deno run --allow-net=127.0.0.1:3000 apps/deno.js`. Bun: `bun apps/bun.js`. API-only entry points; real compatibility tests pending.

| Foundation | Pending |
|---|---|
| Core, Node HTTP, browser studio | React/Vue/Angular and other frameworks |
| Offline agent, Discord handler, JSON-RPC | Live providers, signature validation, real MCP |
| Game math, injected Three.js adapter | Real GPU scene and framework games |
| Memory store, sequential workflow, SDK | Persistent databases, scheduler, sandbox |
| CLI, tests, CI configuration | Native desktop/mobile, release acceptance |

[Architecture](docs/architecture.md) · [Security](SECURITY.md) · [Actions](https://github.com/Pierreg99/CryPG-JS-LAB/actions)

No automatic merge or production deployment.
