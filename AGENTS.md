# Engineering agents / Agenten
Role profiles only, not running agents.
- Orchestrator: bounded batches, dependency ordering, capacity checks.
- Core/runtime: portable modules and runtime evidence.
- Frontend/game/graphics: UI, accessibility and device evidence.
- AI/MCP/bots: no external calls without approval.
- Security: threat review and isolation; trusted plugins only.
- QA/CI: commit-pinned tests; no inferred acceptance.
- Docs/release: bilingual docs; no automatic merge.
Stop on denied permissions, missing test infrastructure or failing tests.
