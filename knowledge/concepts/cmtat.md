---
type: concept
tags: [cmtat, security-token, compliance, standard]
sources: [velvet, cmtat-course, paycodex-onchain]
updated: 2026-07-23
---

# CMTAT (Capital Markets and Technology Association Token)

Swiss-law security-token standard (ERC-20 + compliance: pause, freeze, forced transfer,
RuleEngine/KYC, snapshots, ERC-1643 documents; 0 decimals). The **most connected node** in
this wiki — it appears in four sources:

- **Implemented** here: live CMTATStandalone deployed on Sepolia (`0xb7B7…7201`); feature
  tests + RuleEngine demos across repo issues #26–#29, #34.
- **Taught** by [[sources/cmtat-course]] — hands-on Solidity course for Swiss core-banking devs.
- **Benchmarked** by [[sources/velvet]] — Velvet claims parity with Slither 0.11.5 *on CMTAT*.
- **Contextualized** by [[sources/paycodex-onchain]] — sits alongside [[concepts/erc-3643-trex]]
  and ERC-1400 as security-token options; underpins the tokenized-deposit cash-leg.

## Contrasts
Vs a plain ERC-20: issuer-sovereign (freeze/seize/pause) vs holder-sovereign. See
[[concepts/tokenized-deposit-vs-stablecoin]] — CMTAT is the "tokenized deposit / registered
security" end; a bare ERC-20 stablecoin is the bearer end.
