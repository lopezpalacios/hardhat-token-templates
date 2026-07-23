---
type: concept
tags: [erc-3643, t-rex, compliance, security-token, kyc]
sources: [paycodex-onchain]
updated: 2026-07-23
---

# ERC-3643 (T-REX)

Permissioned security-token standard with on-chain identity + transfer-eligibility (ONCHAINID).
From [[sources/paycodex-onchain]]'s ERC deep dives and compliance stack.

## Relation to CMTAT
Both are security-token standards enforcing holder eligibility. T-REX pushes compliance into an
identity registry + modular compliance contract; [[concepts/cmtat]] uses a pluggable RuleEngine
+ enforcement roles. The repo's CMTAT RuleEngine demo (issue #29/#38) is the CMTAT analog of
T-REX's compliance module. Feeds [[concepts/tokenized-deposit-vs-stablecoin]] (the registered end).
