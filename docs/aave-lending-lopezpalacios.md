# Aave v3 USDC lending — issue #21 (lopezpalacios)

## What was built

`AaveVault_lopezpalacios` — an owner-controlled Aave v3 position vault that integrates the **existing** Aave money market (not a reimplementation):

- `deposit(amount)` — pull collateral from owner, `pool.supply`
- `borrow(asset, amount)` — `pool.borrow` (variable rate) against the collateral, funds to owner
- `repay(asset, amount)` — pull asset from owner, `pool.repay`
- `withdraw(amount)` — `pool.withdraw` to owner (`type(uint256).max` = all)
- `accountData()` — collateral / debt / available-borrow / health factor snapshot

Tests: `test/aave_vault_lopezpalacios.test.ts` (4 passing, against `MockAavePool`).

## The USDC twist (and a real testnet gotcha)

The original plan was *supply USDC as collateral*. On live Sepolia that **reverts with Aave error `51` (SUPPLY_CAP_EXCEEDED)** — the test-market USDC reserve is at 3.95B supplied against a 2B cap (all stablecoins USDC/USDT/DAI are similarly over cap; LINK/WBTC/WETH/AAVE/GHO are uncapped).

So the demonstrated use case became the more realistic one: **borrow USDC against LINK collateral** — get stablecoin liquidity without selling your assets. That's the everyday reason people touch a money market with USDC.

## Live Sepolia run

Vault (LINK collateral): [`0x8E1c55D149Ff28E42Eb83Db5754279023fC6d7A8`](https://sepolia.etherscan.io/address/0x8E1c55D149Ff28E42Eb83Db5754279023fC6d7A8)
Canonical USDC-collateral vault (deployed, but supply is cap-blocked): [`0xce9f7f11b2C0Fa9DCe322828e337FFe99800a91f`](https://sepolia.etherscan.io/address/0xce9f7f11b2C0Fa9DCe322828e337FFe99800a91f)

| Step | Action | Tx |
|---|---|---|
| 1 | faucet mint 100 LINK | [`0x26c6a0…54ee0`](https://sepolia.etherscan.io/tx/0x26c6a0795d535a637a019d8349160221e054eda80ca7b0cb826a56fdf9654ee0) |
| 2 | supply 100 LINK (collateral $300, HF ∞) | [`0xa22221…1552f9`](https://sepolia.etherscan.io/tx/0xa222210d8411f8070f19f1780685691f1114b7e486077a7c94dea3724e1552f9) |
| 3 | borrow 100 USDC (debt $100, **HF 22.5**) | [`0x0bfb1f…c03124`](https://sepolia.etherscan.io/tx/0x0bfb1f9268224fb698789c7c43aec7915ef1c6ee0c5fcf93d1e46f59fac03124) |
| 4 | repay 100 USDC | [`0xf16f27…d6a788`](https://sepolia.etherscan.io/tx/0xf16f27d16f922ff03e9338cf0d7ef79b98af204fd6a0a45d555c54d9c6d6a788) |
| 5a | repay dust interest | [`0x60ea0b…f422c8`](https://sepolia.etherscan.io/tx/0x60ea0b40a80894e03a0592531029ada783b3877c3974ce886fa819f819f422c8) |
| 5b | withdraw all LINK (debt 0, HF ∞) | [`0x2c73c4…e9f757`](https://sepolia.etherscan.io/tx/0x2c73c4fc6bbe432358c6e1200a0f254952c1dc7722db83295dc941602ce9f757) |

## Findings / lessons

1. **Supply caps are real.** Repaying/withdrawing the exact borrowed amount left a **dust debt** (interest accrues per block: debt was `100.000001 USDC` after one block). Withdrawing *all* collateral then reverts with error `35` (health-factor guard). Fix: repay slightly more than borrowed, or leave a sliver of collateral. The reusable script (`scripts/aave-lending-lopezpalacios.ts`) approves `101 USDC` to cover it.
2. **Health factor** at 100 LINK collateral / 100 USDC debt was **22.5** — LINK's 80% liquidation threshold at a $3 price gives huge headroom. Below HF 1.0, the position is liquidatable.
3. `forceApprove` (not `approve`) is needed because USDT-style tokens revert on non-zero→non-zero allowance changes; used it throughout for safety.

## Go/no-go

**GO** for testnet demo. Production notes: add slippage/oracle checks before borrowing, expose partial-withdraw, and never leave the position at a low health factor unattended.
