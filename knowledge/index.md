---
type: hub
tags: [index, knowledge-graph]
updated: 2026-07-23
---

# Knowledge Wiki — Index

LLM-maintained wiki unifying the project's knowledge graphs (payments, on-chain, static
analysis, education) via the [LLM Wiki pattern](https://karpathy.ai). Schema: [[SCHEMA]] ·
Health: [[lint]] · Timeline: [[log]].

## Sources (6)
| Source | Domain | Notes |
|---|---|---|
| [[sources/paycodex]] | Cash management (CH/EU/UK) | 328 |
| [[sources/paycodex-onchain]] | Cash management on DLT/EVM | 205 |
| [[sources/velvet]] | Static analysis framework | vendored `/velvet` |
| [[sources/cmtat-course]] | Education: CMTAT/Solidity | 93 |
| [[sources/carbonforge]] | Education: carbon tokenization | vendored `/carbonforge` |
| [[sources/newman-energy-academy]] | Education: energy sales | 68 |

## Concepts (synthesis nodes)
- [[concepts/cmtat]] — security-token standard; the most-connected node (4 sources)
- [[concepts/tokenized-deposit-vs-stablecoin]] — the core cash-leg distinction
- [[concepts/erc-3643-trex]] — permissioned security tokens
- [[concepts/static-analysis]] — Slither / Velvet tooling

## Entities
_(seed as needed: CMTA, OpenZeppelin, Slither, Tokeny, Circle…)_

## How this maps to the repo
This wiki sits beside the code it describes: `/velvet` (+ its detector graph `/velvet/wiki`),
`/carbonforge`, the CMTAT deployment, and the demo issues. Concepts link to live artifacts.
