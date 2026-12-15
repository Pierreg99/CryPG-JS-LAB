# Threat model / Bedrohungsmodell
Assets: local source, tool arguments, user data, provider budget and credentials.
Trust boundaries: loopback HTTP, untrusted JSON, stdio frames, trusted in-process plugins, potential external Discord endpoint.
Controls: fixed asset allowlist, CSP, bounded inputs, fixed SQL with parameters, offline default, provider reservations, Ed25519 raw body verification and timestamp window.
Residual risk: Discord replay inside timestamp window needs a replay cache before deployment; plugin code is not sandboxed; MCP only supports a legacy local echo subset; no external provider reconciliation; runtime setup actions use mutable tags; no public network binding, release or production claims.
Review gate: browser testing, native signing and device tests, pinned dependency audit, protocol SDK interop, fuzzing and independent security review.
