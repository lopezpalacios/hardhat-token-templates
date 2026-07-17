# Evidence — Uniswap v3 CASINO/USDC swap + concentrated liquidity (marmayer)

Deployer: `0xcBED6E8a9971baF761992cCC25f664875C1Ead52`

**Status:** live on Sepolia. Full flow run end-to-end with real transactions.

## Confirmed Sepolia addresses (docs.uniswap.org, 2026-07-16)

| Contract | Address |
|---|---|
| UniswapV3Factory | `0x0227628f3F023bb0B980b67D528571c95c6DaC1c` |
| SwapRouter02 | `0x3bFA4769FB09eefC5a80d6E87c3B9C650f7Ae48E` |
| NonfungiblePositionManager | `0x1238536071E1c677A632429e3655c799b22cDA52` |
| QuoterV2 | `0xEd1f6473345F45b75F8179591dd5bA1888cf2FB3` |
| USDC (6 dec) | `0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238` |
| CASINO (18 dec) | `0x98aba14E18115B75F9FE23A00B26A2166a89810A` |

Pool: [`0xa33EDbADCbD5113c490B289EFD62B8aBc1B83B9c`](https://sepolia.etherscan.io/address/0xa33EDbADCbD5113c490B289EFD62B8aBc1B83B9c)
(newly created by this run — did not exist before).
Fee tier **3000 (0.30%, tick spacing 60)**, token0 = USDC, token1 = CASINO,
range = ±50 tick-spacings (±3000 ticks) around spot, snapped to usable ticks
(`319380` – `325380`, spot tick `322378`).

## Actions (live run)

| # | Action | Function | What / params | Tx | Result |
|---|---|---|---|---|---|
| 1 | Create + init pool | `NPM.createAndInitializePoolIfNecessary(token0,token1,3000,sqrtPriceX96)` | Initial price 100 CASINO/USDC | [`0x245dd9c7…872ac4d`](https://sepolia.etherscan.io/tx/0x245dd9c7e794fcb670c4ccdc9fa25f86f6d45dd2374a9c93f7a616396872ac4d) | pool `0xa33EDb…3B9c` created |
| 2 | Approve USDC/CASINO → router + NPM | `approve(...)` ×3 | 1 USDC→router, 5 USDC + 500 CASINO→NPM | (3 approve txs, not itemized) | allowances set |
| 3 | Mint concentrated position | `NPM.mint(...)` | ticks `319380`–`325380`, ~5 USDC + ~500 CASINO desired | [`0x39df9ed7…f0de248`](https://sepolia.etherscan.io/tx/0x39df9ed76f82ac134d14a5c9e015a4b91c73366e42279889156a3ebeaf0de248) | **tokenId = 230160** |
| 4 | Swap USDC → CASINO | `SwapRouter02.exactInputSingle(...)` | `amountIn = 1 USDC` | [`0xde1605ad…8bf1ccd`](https://sepolia.etherscan.io/tx/0xde1605add92e3e2ec2c49d37511d09e2e524522ea67eb22119e946ed98bf1ccd) | **amountOut = 98.333632607353932525 CASINO** |
| 5 | Collect fees | `NPM.collect(tokenId, recipient, maxU128, maxU128)` | sweep fees to owner | [`0xa6964a22…c2ad708`](https://sepolia.etherscan.io/tx/0xa6964a2224f1660dbaf5f9783e553953bd3c0299c36521714a5e19aecb2ad708) | fees collected |
| 6 | Decrease all liquidity | `NPM.decreaseLiquidity(tokenId, liquidity, 0, 0, deadline)` | remove 100% | [`0x69ef88ac…3c6da6c`](https://sepolia.etherscan.io/tx/0x69ef88ac4699b547f8f1d37088e6f18b4a529e7a3f3ceda755d9e4f9d3c6da6c) | principal freed |
| 7 | Burn position NFT | `NPM.burn(tokenId)` | NFT cleared | [`0xe06b7f2c…4e0691f4c`](https://sepolia.etherscan.io/tx/0xe06b7f2c67d992937d8c1d2d7de919c24d235fe21c53c4c0ead4e2d4e0691f4c) | position closed |

## A real bug found + fixed during the live run

The script originally swapped *before* minting any liquidity. On a **freshly
created** pool (zero liquidity), that swap has nothing to fill against —
ethers' pre-flight gas estimation caught the revert client-side and refused
to broadcast (no tx, no gas spent). **Fix:** reordered the script to mint the
LP position first, then swap — matches how a real market maker would
bootstrap a new pool.

A second issue surfaced after reordering: the swap transaction (tx
`0x0dd4ad40…e62a627c`, not listed above — this is the **failed attempt**,
mined but reverted, `status: 0`) was mined but reverted with no revert
data. Replaying the exact same call via `eth_call` at the same block with no
gas-limit cap succeeded and returned a valid `amountOut` — meaning
`eth_estimateGas` had under-budgeted the transaction relative to what it
actually needed on-chain (a known sharp edge with Uniswap v3's periphery
contracts and nested calls). **Fix:** pass explicit, generous `gasLimit`
overrides on every NPM/router write call (`mint`: 600k, `exactInputSingle`:
400k, `collect`/`decreaseLiquidity`: 300k, `burn`: 150k) instead of relying
on estimation. The re-run above succeeded cleanly with these overrides.

The reverted attempt left an orphaned LP position (`tokenId 230158`, minted
by [`0x450085c4…8f36c76e`](https://sepolia.etherscan.io/tx/0x450085c47a3daf534877127ec45e620a30e2660cdbac7a10a96978ce8f36c76e)
just before the swap that then failed) with liquidity locked in it. It was
cleaned up separately:
`decreaseLiquidity` → [`0xcaaa6f95…f5489984`](https://sepolia.etherscan.io/tx/0xcaaa6f956d7f189fcd0b9b3d07870985512ff154ca8005cc8017c7a3f5489984),
`collect` → [`0xf48d6ed3…23f1ed1b6`](https://sepolia.etherscan.io/tx/0xf48d6ed38aba75439fb22dd79f30354986d6bd892ddd5be42c187cc23f1ed1b6),
`burn` → [`0x22b92f23…981bde99d`](https://sepolia.etherscan.io/tx/0x22b92f2344815c02325427b40fc05b79af14745ac3e025a220d987ba81bde99d).
No value was lost — both principal and fees were fully recovered before
burning.

### Bonus — house pool as LP (`CasinoLpVault_marmayer`)

Not exercised live in this run (contract + tests only, unit-tested with a
mock position manager — see `test/uniswap_v3_marmayer.test.ts`). Would
follow the same live-run pattern as above; left as a follow-up if desired.

## How to reproduce on Sepolia

1. **Fund with test USDC.** <https://faucet.circle.com> → Ethereum Sepolia →
   paste your deployer address → request. Confirm on
   [Etherscan](https://sepolia.etherscan.io/token/0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238).
   Needs a little Sepolia ETH for gas too, and some CASINO (mint via
   `Token_marmayer.mint`, owner-only).
2. **Run the flow** (prints every tx hash):
   ```bash
   PRIVATE_KEY=0x... SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/KEY \
     npx ts-node scripts/uniswap-v3-marmayer.ts
   ```
   Re-running against the same pool skips pool creation (`getPool` already
   resolves) and mints a new position each time — each run is a fresh,
   fully-idempotent demo.

## Decimal / slippage gotchas confirmed live

- **18 vs 6 decimals:** every human amount must be scaled with the *correct*
  token's decimals — mixing them up inflates/deflates by up to 10¹²×. Pinned
  by unit tests (`scaleAmount`) and confirmed correct in the live run
  (`amountOut` was ~98 CASINO for 1 USDC at the ~100:1 price, as expected).
- **`sqrtPriceX96` uses RAW reserve ratios**, not human ratios — the decimal
  gap is already baked in via `encodePriceSqrt`.
- **`amountOut` isn't returned by a mined tx** — read from the balance delta
  (`casinoAfter - casinoBefore`), not the receipt.
- **`amountOutMinimum = 0`** was used for this small demo swap (thin/new
  pool, single LP). For a real deployment, quote via `QuoterV2.staticCall`
  first and apply `applySlippage`.
- **Gas estimation underestimates Uniswap v3 periphery calls** — see the bug
  writeup above. Always pass an explicit `gasLimit` margin on these calls.

## Verification (network-free, runs in CI)

```
npx hardhat test test/uniswap_v3_marmayer.test.ts
  16 passing, 1 pending (live-fork block skipped — no SEPOLIA_RPC_URL)
```
