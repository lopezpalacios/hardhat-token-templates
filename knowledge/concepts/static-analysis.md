---
type: concept
tags: [static-analysis, security, slither, velvet, ci]
sources: [velvet, paycodex-onchain, carbonforge]
updated: 2026-07-23
---

# Static analysis (Slither / Velvet)

Finding contract vulnerabilities without executing code. Central tooling node.

- [[sources/velvet]] — clean-room, Apache-2.0, **100 detectors**; the framework itself, with a
  generated detector knowledge graph at `/velvet/wiki`.
- **Slither** — the AGPL incumbent Velvet mirrors; used in this repo's CI (`.github/workflows`).
- Targets: the Solidity snippets in [[sources/paycodex-onchain]] and the contracts in this repo.
- Education gap: [[sources/carbonforge]] lacks a reentrancy/CEI lesson — the #1 class these
  tools detect. A natural cross-source improvement (feed a detector's exploit_scenario into a
  lesson).

## Licensing thread
Velvet exists because Slither is AGPL (network-copyleft blocks productizing). Velvet is the
clean-room, permissive alternative. Detector-count reconciled to 100 (was 62). Review: issue #45.
