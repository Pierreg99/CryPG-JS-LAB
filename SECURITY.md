# Security / Sicherheit
Loopback demo only; do not expose to internet. Plugins execute trusted in-process code and are not sandboxed. The Discord handler lacks signature verification. JSON-RPC dispatcher is not a compliant MCP server. No secret or paid API required. Report vulnerabilities privately to the maintainer.


Expansion: raw-body Discord verification helper does not replace replay protection or a verified public endpoint. The separate MCP stdio example implements a legacy subset only. SQLite uses fixed statements; plugins remain trusted in-process. See [threat model](docs/threat-model.md).
