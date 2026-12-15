# Wave 08 — Local API contract / Lokaler API-Vertrag

Base: b1c289cd72e1a91e57d2395504f4188b54dafba3 (external merge of PR 5; same tree as cb0bd78f43098ecfe9239f8c2d744e346f94b86c). See [acceptance](acceptance.md) for preceding CI evidence.

Executable `packages/rpc-http.js` exports a bounded Fetch Request/Response handler. GET /api/schema returns an OpenAPI document; POST /api/rpc supports only echo and sum. Fixed dispatch, 16 KiB streaming body limit, strict UTF-8, safe integer inputs and exact BigInt accumulation, structured errors. No arbitrary code dispatch.

Local command: `node --test tests/rpc-http.test.js` (Node v22.16.0): 4 passed, 0 failed. Tested Git blob IDs: source 69461a2f4378fcdf87f5062ab7eafc608d670e1e; test 6e3deaf8624d9c1f08e90d7cbdad479d87a117ec. Full CI pending.

Partial phases 52 and 55: the handler is not wired into the existing network server. No batch or notifications, authentication, rate limiting, timeouts, full OpenAPI validation or full protocol conformance. GraphQL and WebSocket remain planned. No new dependencies or lockfile changes.

DE: Ausführbarer lokaler Request/Response-Vertrag mit begrenzter Nutzlast. Netzwerkintegration, vollständige Protokollkonformität und Produktionsabnahme bleiben offen.
