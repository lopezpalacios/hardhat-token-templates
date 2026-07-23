---
type: source
tags: [cash-management, payments, ch-eu-uk, knowledge-graph]
sources: [paycodex]
updated: 2026-07-23
---

# Source: paycodex

**Origin:** `lopezpalacios/paycodex` (public, MIT / docs CC-BY-SA-4.0) · **Notes:** 328 md files.
**What:** Cash Management Knowledge Graph for **Switzerland, EU, and UK** — how banks deliver
cash management to corporate clients. Stack-agnostic + vendor-aware.

## Structure
- **7 sectors** — onboarding, products, tech integration, daily ops, relationships, pricing, risk
- **16 worked vertical slices** — SCT Inst, SDD, QR-bill, cross-border SWIFT/gpi, RTGS (CHAPS/T2/SIC), Bacs DD, FPS, liquidity, securities cash-leg, CBDC, cards, trade finance, BaaS, FX, ESG-linked, Open Banking
- **91 concept atoms**, **21 regulations** (with deadline tracker), **16 operators**, **33 vendor profiles**, **5 cross-rail comparison matrices**, ISO 20022 message catalog, 300+ acronym glossary

## Graph health (see [[lint]])
Strong: avg out-degree **5.2**, only **2% broken links**, ~0 orphans. Weakness: **0% YAML
frontmatter** (no Dataview layer). Top hubs: `sct-inst`, `07-risk-controls`, `vop`, `sic`.

## Feeds these concepts
- [[concepts/tokenized-deposit-vs-stablecoin]] — the off-chain incumbent side of the comparison
- Companion on-chain graph → [[sources/paycodex-onchain]]

## Relation to this repo
The off-chain counterpart to the on-chain payment/security work here. Cash rails (SCT Inst,
CHAPS, T2) are what tokenized-deposit and stablecoin cash-legs aim to replace or mirror.
