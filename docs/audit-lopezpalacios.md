# Audit — Token_lopezpalacios (2026-07-14)

Contract: capped ERC-20 (`ERC20Capped` + `ERC20Burnable` + `Ownable`).
Deployed (Sepolia): [`0x729C7F7205281666af557162F77Ca5E03d3c1469`](https://sepolia.etherscan.io/address/0x729C7F7205281666af557162F77Ca5E03d3c1469).

## Static analysis

Slither not installed on the build machine (`pipx install slither-analyzer` pending); CI `slither` job covers it on push. Manual review below stands in for the interim.

## Manual checklist

| Check | Result |
|---|---|
| Uncapped mint | ✅ Fixed — `ERC20Capped` reverts `mint` past `cap()`; verified by test `reverts minting past the cap`. |
| Single-key owner risk | ⚠️ `Ownable` single EOA can `mint` up to cap. Acceptable for demo; production should use AccessControl/multisig. |
| Burn vs cap interaction | ✅ Intentional and tested: burning lowers `totalSupply`, freeing headroom to re-mint up to cap. Documented in NatSpec so it's not a surprise. |
| Reentrancy | ✅ None — no external calls, no ETH handling. |
| Integer overflow | ✅ Solidity 0.8.28 checked arithmetic. |
| Access control on mutators | ✅ `mint` is `onlyOwner`; test `blocks non-owner mint` confirms `OwnableUnauthorizedAccount` revert. |
| `_update` override correctness | ✅ Diamond override of `ERC20` + `ERC20Capped` resolved with `super._update`; compiles, cap enforced through transfer/mint path. |

## Findings

None high/medium. One informational: the burn-frees-headroom semantics differ from a "hard lifetime cap" — if the intent were *ever-minted ≤ cap*, this contract does not enforce that. As-built it enforces *outstanding supply ≤ cap*, which is the standard OZ `ERC20Capped` behavior and is documented.

## Go/no-go

**GO** for testnet/demo. For mainnet: swap `Ownable` → `AccessControl` with a multisig minter, and confirm the desired cap semantics (outstanding vs lifetime).
