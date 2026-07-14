---
name: audit-contracts
description: Run a security pass over the repo's contracts — Slither static analysis plus a manual checklist for token-specific risks. Use when the user says "audit", "security check", "is this safe to deploy", or before any mainnet deployment.
---

# Audit the contracts

## 1. Static analysis

```bash
npx hardhat compile
slither . 2>&1 | tee slither-report.txt   # config in slither.config.json
```

If slither is missing: `pipx install slither-analyzer`. Triage output by severity; `filter_paths` already excludes node_modules and tests. High findings block (CI enforces); mediums need written justification.

## 2. Manual checklist (template-specific)

ERC-20 / NFT (Ownable pattern):
- [ ] Is single-key `owner` acceptable, or should this be a multisig / AccessControl?
- [ ] Unbounded `mint` — is uncapped supply intended? Add a cap if not.
- [ ] NFT `setBaseURI` can rug metadata post-mint — acceptable for the use case?

CMTAT:
- [ ] Admin address: multisig on mainnet, never an EOA hot key.
- [ ] Roles split (MINTER ≠ PAUSER ≠ ENFORCER) before go-live.
- [ ] RuleEngine wired if transfers must be KYC-restricted (default = unrestricted transfers).
- [ ] Terms `documentHash` actually matches the legal document at `uri`.
- [ ] Forwarder: address(0) unless gasless flow is required — it is irrevocable.

General:
- [ ] `npx hardhat test` green; tests cover access-control reverts.
- [ ] Pinned dependency versions unchanged (`cmtat#v3.0.0`, OZ v5).
- [ ] No secrets in tracked files (`git grep -iE 'private.?key|0x[a-f0-9]{64}'` over tracked files, minus test fixtures).

## 3. Report

Summarize: findings by severity, checklist misses, and a go/no-go recommendation. Do not deploy to mainnet in the same session as an audit that produced unresolved highs.
