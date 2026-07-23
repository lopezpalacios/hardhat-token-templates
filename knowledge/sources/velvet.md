---
type: source
tags: [static-analysis, security, clean-room, solidity]
sources: [velvet]
updated: 2026-07-23
---

# Source: velvet

**Origin:** `NewmanTech27/velvet` (Apache-2.0), vendored here at [`/velvet`](../../velvet).
**What:** Clean-room static-analysis framework for EVM contracts — a permissively-licensed
answer to Slither (AGPL). Named after Velvet Revolver, whose song is "Slither."

## Structure
- `src/velvet/`: core IR+SSA, analyses (dependency/taint/reachability/read-write), compile
  adapters (Foundry/Hardhat/Brownie), **100 detectors**, 10 printers, CLI
- 105 detector fixtures, 28 test files, `spec/` clean-room specs
- Already has a generated knowledge graph at [`/velvet/wiki`](../../velvet/wiki) (100 detector
  nodes + impact/category hubs) — the prototype for this wiki's method.

## Feeds these concepts
- [[concepts/static-analysis]] — the tooling node
- Benchmarked "at parity with Slither 0.11.5 on **CMTAT**" → [[concepts/cmtat]]

## Open threads
Detector count reconciled to **100** (was mislabeled 62). Under review by an intern
(Slither-vs-Velvet, clean-room integrity) — see repo issue #45.
