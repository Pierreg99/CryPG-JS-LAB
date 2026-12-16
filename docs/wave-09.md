# Wave 09 — Authenticated local RPC transport / Authentifizierter lokaler RPC-Transport

Base 129ca14a9854a9161694f7feb544bf19c0063f5a. [Acceptance](acceptance.md) records the verified preceding CI logs.

## Contract v0.1

Node server remains bound to 127.0.0.1. GET /api/schema and POST /api/rpc require Authorization: Bearer <operator-configured token>. Set JSOM_RPC_TOKEN (at least 32 characters, randomly generated, never committed); absent or invalid credentials produce 401. Existing health and static routes retain their contract. Only echo and sum are available. Maximum request body 16 KiB, malformed UTF-8/JSON rejected, no arbitrary execution. Responses disable caching. OpenAPI document describes handler input; transport authentication is documented here, not yet in the schema. No public exposure or TLS claim.

## Evidence

Node v22.16.0: node --test tests/rpc-node.test.js — 3 pass, 0 fail using real HTTP sockets and the exact existing handler (blob 69461a2f4378fcdf87f5062ab7eafc608d670e1e). Tested new blobs: 811f1f9c8a3e289d10dbcee673aa9628f816348f (adapter), 385227d09cc0f0c5edf2262f81f7bc51013031f2 (tests). Tests use a fixture server, not the complete studio app. Application wiring and 41-test CI pending; Deno/Bun RPC not integrated. No rate limits, full schema validation, full JSON-RPC conformance, GraphQL or WebSocket claims. No dependencies, lockfiles, sandbox or CI workflow changes.

DE: Drei echte lokale HTTP-Tests bestanden. Standardmäßig ist der RPC-Zugang gesperrt. Node-Server-Anbindung vorhanden, vollständige Anwendungsregression noch offen. Phasen 52 und 55 bleiben teilweise abgenommen.
