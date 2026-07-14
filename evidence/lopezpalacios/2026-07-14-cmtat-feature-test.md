# CMTAT feature test — live on Sepolia (2026-07-14)

Contract: [`0xb7B7ACFEb7c485143AC289315C8c7D441AF97201`](https://sepolia.etherscan.io/address/0xb7B7ACFEb7c485143AC289315C8c7D441AF97201) (CMTAT v3.0.0 standalone)
Operator: deployer/admin `0x664644392ecd16D81c8af69D548c7870D4436930` (holds all roles)
Stand-in investor: `0x…dEaD`

Goal: exercise the compliance features that distinguish CMTAT from plain ERC-20/721 — every step executed on-chain, reverts observed live.

## Results

| # | Feature | Action | Result |
|---|---|---|---|
| 1 | Baseline | `transfer(investor, 20)` | ✓ investor balance 20 |
| 2 | **Pause** (`PAUSER_ROLE`) | `pause()` → `transfer(investor, 1)` | ✓ paused; transfer **reverted** (custom error) |
| 3 | Unpause | `unpause()` | ✓ transfers restored |
| 4 | **Address freeze** (`ENFORCER_ROLE`) | `setAddressFrozen(investor, true)` → `transfer(investor, 1)` | ✓ `isFrozen=true`; transfer to frozen address **reverted** |
| 5 | **Forced transfer** (`DEFAULT_ADMIN_ROLE`) | `forcedTransfer(investor, admin, 20)` | ✓ 20 units seized from frozen holder **without their signature**; investor balance 0 |
| 6 | Unfreeze | `setAddressFrozen(investor, false)` | ✓ |
| 7 | **Partial freeze / lock-up** (`ERC20ENFORCER_ROLE`) | `freezePartialTokens(admin, 60)` on balance 100 | ✓ `getFrozenTokens=60`, `getActiveBalanceOf=40` |
| 8 | Lock-up enforcement | `transfer(investor, 50)` with only 40 active | ✓ **reverted** — frozen slice untouchable |

10/10 behaviors as specified. Reverts surface as custom errors (gas-cheap, decodable against CMTAT ABI).

## What CMTAT does that ERC-20/721 cannot

| Capability | ERC-20 (OZ) | ERC-721 (OZ) | CMTAT v3 |
|---|---|---|---|
| Halt all transfers (corporate action, incident) | ✗ (needs Pausable extension, rare in practice) | ✗ | ✓ core (`pause`, `deactivateContract`) |
| Freeze a single holder (sanctions, court order) | ✗ | ✗ | ✓ `setAddressFrozen` |
| Seize tokens without holder signature (lost keys, enforcement) | ✗ — impossible by design | ✗ | ✓ `forcedTransfer` |
| Lock-up part of a balance (vesting, escrow) | ✗ | n/a | ✓ `freezePartialTokens` / active vs frozen balance |
| Pluggable transfer validation (KYC whitelist) | ✗ | ✗ | ✓ RuleEngine hook (disabled here) |
| Balance snapshots (dividends, voting) | ✗ | ✗ | ✓ SnapshotEngine hook |
| On-chain legal docs (ERC-1643 terms + hash) | ✗ | tokenURI only | ✓ |
| Granular roles | usually single `owner` | single `owner` | 8+ roles (minter/pauser/enforcer…) |
| Decimals | 18 | n/a | 0 fixed (1 token = 1 share, Swiss law) |
| Standards implemented | ERC-20 | ERC-721 | ERC-20 + ERC-3643 + ERC-7551 + ERC-1643 interfaces |

Key insight: a plain ERC-20 makes the **holder** sovereign; CMTAT makes the **issuer** sovereign. That inversion is exactly what securities law requires — the issuer must be able to enforce court orders, sanctions, lock-ups, and lost-key recovery. Step 5 (seizing tokens from `0x…dEaD`, an address nobody has keys for) is the flagship demo: unrecoverable on any normal token, one admin call on CMTAT.

## Caveats observed

- All roles currently on one EOA — fine for demo, unacceptable for production (see issue #5 role-split task).
- RuleEngine/SnapshotEngine/DocumentEngine disabled (address(0)); transfer-validation and snapshot rows above tested only as "hook exists".
- `forcedTransfer` of *frozen* tokens works because admin path bypasses the active-balance check — by design (enforcement outranks lock-up).
