---
type: concept
tags: [cash-leg, stablecoin, tokenized-deposit, cbdc]
sources: [paycodex, paycodex-onchain]
updated: 2026-07-23
---

# Tokenized deposit vs stablecoin

The core cash-leg distinction, drawn from [[sources/paycodex-onchain]]'s 5 cash-leg types and
grounded in [[sources/paycodex]]'s incumbent rails.

| | Stablecoin | Tokenized deposit |
|---|---|---|
| Legal form | bearer instrument | bank liability (registered) |
| Access | permissionless | KYC-gated, freezable |
| Token model | plain ERC-20 | [[concepts/cmtat]] / ERC-1400 / [[concepts/erc-3643-trex]] |
| Redemption | issuer reserves | deposit at the bank |
| Incumbent analog | e-money | commercial bank money (SCT Inst, CHAPS in [[sources/paycodex]]) |

This is exactly the contrast built as a runnable demo in repo issue **#34** (sejmasijaric):
ERC-20 "fails open" vs CMTAT enforcing the rule. Also connects to wholesale/retail CBDC and
tokenized MMF as further cash-legs.
