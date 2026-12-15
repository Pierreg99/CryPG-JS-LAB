![CryPG JS Lab](assets/banner.svg)

[![QUICKSTART](assets/icons/start.svg)](#quickstart) [![100 PHASES](assets/icons/roadmap.svg)](ROADMAP.md) [![JS STUDIO](assets/icons/studio.svg)](apps/studio/) [![AGENT CENTER](assets/icons/agents.svg)](AGENTS.md) [![DE MASTERCLASS](assets/icons/de.svg)](masterclass/de/) [![EN MASTERCLASS](assets/icons/en.svg)](masterclass/en/)

# CryPG-JS-LAB — Deutsch
[English](README.md) · [100 Phasen](ROADMAP.md)

**Grundlagenversion, keine Produktionsfreigabe.** Lokaler Kern, API, Studio, CLI, Offline-Agent und vertrauenswürdige Plugins. Frameworks, externe Dienste und native Apps bleiben offen.

## Quickstart
Node.js ab 22: `npm run check`, `npm test`, `npm start`. Studio: http://127.0.0.1:3000. Keine API-Schlüssel erforderlich.

[Masterclass](masterclass/de/) · [Sicherheit](SECURITY.md) · [Architektur](docs/architecture.md)

## Runtime- und Sicherheitslabor

[![Runtime](assets/icons/runtime.svg)](.github/workflows/ci.yml) [![Nachweise](assets/icons/evidence.svg)](docs/acceptance.md) [![Sicherheit](assets/icons/security.svg)](docs/threat-model.md)

Deno/Bun HTTP-Smoke-Tests, lokaler MCP-stdio-Subset (2025-11-25), Discord-Signaturprüfung, Budgetreservierung, SQLite, abbrechbare Workflows und SDK-Manifeste. Keine Live-Provider oder vollständige MCP-Konformität. Node 22 mit aktuellem Patch oder 24 für node:sqlite.

[Plattformplanung](docs/platforms.md) · [Abnahmen](docs/acceptance.md) · [Bedrohungsmodell](docs/threat-model.md).

## Wave 03 — Studio und modernes MCP
[![Framework Studio](assets/icons/studiolab.svg)](labs/studio/) · [Abnahmen](docs/acceptance.md) · [Wave 03](docs/wave-03.md)

Optionales Labor (Node 24): `cd labs/studio && npm install --ignore-scripts && npm run build && npm run preview`. React, Vue, Svelte, Angular JIT, Monaco JSON, Three.js. MCP-v2-Roundtrip: `npm run mcp:smoke`. Browser-Nachweise per CI; Electron nur Quellcode, native Builds offen.

## Wave 04 — Native Lab
[Desktop](labs/desktop/) · [Mobile](labs/mobile/) · [Nachweise](docs/wave-04.md) · [Native CI](.github/workflows/native-opt-in.yml)

Linux-Electron-Bundle und Smoke-Test, feste SDK-Worker-Operationen sowie Tauri/Capacitor/React-Native-Android-Gates. Native Abnahme nur anhand der CI-Nachweise. Hardware-GPU-Test separat.


## Wave 05 — Native Abnahmewarteschlange
[Native Nachweise](docs/wave-05.md) · [CI](.github/workflows/ci.yml)
Electron-Sandbox-Korrektur und sequenzielle Tauri/Capacitor/React-Native-Debug-Builds; Abnahme ausschließlich anhand tatsächlicher CI-Nachweise.
