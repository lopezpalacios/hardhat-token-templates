---
type: source
tags: [dlt, evm, cash-management, tokenization, knowledge-graph]
sources: [paycodex-onchain]
updated: 2026-07-23
---

# Source: paycodex-onchain

**Origin:** `lopezpalacios/paycodex-onchain` (public, MIT / docs CC-BY-SA-4.0) · **Notes:** 205 md files, 24 Solidity snippets.
**What:** Cash Management on **DLT/EVM** — the same products as [[sources/paycodex]] mapped onto
permissioned + permissionless ledgers.

## Structure
- 5 foundation notes · **37 concept atoms** (Solidity, Hardhat, OZ, AA, MPC, oracles, bridges…)
- **12 ERC deep dives** — ERC-20, 721, 1155, **1400**, **3643 (T-REX)**, 4626, **4337 (AA)**, 2535 (Diamond), 2612 (permit), 7281, 1967
- **15 platforms** (Ethereum, Base, Arbitrum, zkSync, Besu, Quorum, Canton EVM, Fabric, Corda…)
- **5 cash-leg types** — stablecoin, tokenized deposit, wholesale CBDC, retail CBDC, tokenized MMF
- 14 bank integrations, **9 compliance patterns** (Travel Rule on-chain, T-REX, MiCA, FINMA DLT Act, Basel III crypto, OFAC on-chain), 7 architecture patterns, 6 ADRs, top-100 ranked use cases

## Graph health (see [[lint]]) — ⚠️ needs repair
avg out-degree 3.4, but **26% broken links (182)** and **28% orphans (57)**. This graph is
the priority target for a lint/repair pass.

## Feeds these concepts
- [[concepts/tokenized-deposit-vs-stablecoin]] — the on-chain cash-legs
- [[concepts/erc-3643-trex]] — permissioned security-token compliance
- [[concepts/cmtat]] — CMTAT sits alongside T-REX/ERC-1400 as a security-token standard
- [[concepts/static-analysis]] — its Solidity snippets are exactly what [[sources/velvet]] analyzes

## Relation to this repo
Direct sibling: this repo (`hardhat-token-templates`) *implements* many of paycodex-onchain's
patterns (ERC-20/721, CMTAT, escrow, Aave, Uniswap, AA). The demos here are runnable versions
of its catalog.
