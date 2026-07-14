# Audit — Token_nutemmax (2026-07-14)

Contract: treasury-fee ERC-20 (`ERC20` + `ERC20Burnable` + `Ownable`).
Deployed (Sepolia): [`0xd578cF6c41D46FE13B7AFBEAd8640B35ff4c5632`](https://sepolia.etherscan.io/address/0xd578cF6c41D46FE13B7AFBEAd8640B35ff4c5632).

## Static analysis

Slither was installed into the local `.venv-slither` virtualenv and run with a workspace-local solc-select cache:

```text
HOME=.slither-home .venv-slither/bin/slither .
```

Result: no high/medium findings. Slither reported two informational naming-convention findings:

```text
Contract Token_lopezpalacios is not in CapWords
Contract Token_nutemmax is not in CapWords
```

Triage: accepted for this demo because the assignment requires contributor-namespaced contract names using the `Token_<github-handle>` pattern.

CI-equivalent check:

```text
HOME=.slither-home .venv-slither/bin/slither . --fail-high
```

Result: exit 0.

## Manual checklist

| Check | Result |
|---|---|
| Unbounded mint | ⚠️ `mint` is owner-only but uncapped. Acceptable for demo; production should add a cap or governance-controlled minter. |
| Single-key owner risk | ⚠️ Owner controls minting, fee, and treasury. Acceptable for demo; production should use a multisig or role split. |
| Fee bounds | ✅ `MAX_FEE_BPS` caps the transfer fee at 500 bps (5%); constructor and setter both enforce `FeeTooHigh`. |
| Treasury safety | ✅ Zero-address treasury is rejected by constructor and setter with `ZeroTreasury`. |
| Transfer accounting | ✅ Fee is split inside `_update`: treasury receives fee and recipient receives net amount. Tests cover a 1% transfer. |
| Burn/mint fee interaction | ✅ Fees apply only when `from` and `to` are both non-zero, so mint and burn are not charged. |
| Reentrancy | ✅ No external calls, hooks, ETH handling, or callbacks. |
| Integer overflow | ✅ Solidity 0.8.28 checked arithmetic; fee math uses basis points. |
| Access control on mutators | ✅ Tests cover non-owner reverts for `mint`, `setFeeBps`, and `setTreasury` using `OwnableUnauthorizedAccount`. |

## Findings

No high/medium findings from manual review. Informational: users must understand the owner can change transfer fees up to 5% and rotate the treasury.

## Go/no-go

**GO** for Sepolia/demo after CI Slither passes. **NO-GO** for mainnet until ownership is moved to a multisig and the supply policy is capped or otherwise governed.
