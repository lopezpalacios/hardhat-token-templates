# Uniswap v3 — CASINO/USDC swap + concentrated liquidity (marmayer)

Integrates the **live** Uniswap v3 protocol on Sepolia (not a reimplementation): swap
USDC → CASINO via SwapRouter02, then provide concentrated liquidity through the
NonfungiblePositionManager, collect fees, and unwind. A bonus contract parks the
CASINO "house pool" as an LP position instead of letting it sit idle.

## Confirmed Sepolia addresses (docs.uniswap.org, 2026-07-16)

| Contract | Address |
|---|---|
| UniswapV3Factory | `0x0227628f3F023bb0B980b67D528571c95c6DaC1c` |
| SwapRouter02 | `0x3bFA4769FB09eefC5a80d6E87c3B9C650f7Ae48E` |
| NonfungiblePositionManager | `0x1238536071E1c677A632429e3655c799b22cDA52` |
| QuoterV2 | `0xEd1f6473345F45b75F8179591dd5bA1888cf2FB3` |
| USDC (Circle official) | `0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238` (6 dec) |
| CASINO (marmayer) | `0x98aba14E18115B75F9FE23A00B26A2166a89810A` (18 dec) |

## v3 mechanics in one screen

- **Ticks.** v3 quotes price as `1.0001^tick`. Liquidity lives between a `tickLower`
  and `tickUpper` rather than across the whole `(0, ∞)` curve like v2. A position only
  earns fees while the pool's current tick is inside its range.
- **Fee tiers → tick spacing.** Each fee tier has a fixed tick spacing; a position's
  ticks must be multiples of it: `100 → 1` (0.01%), `500 → 10` (0.05%),
  `3000 → 60` (0.30%), `10000 → 200` (1.00%). We use **3000 (0.30%)** — the standard
  tier for a volatile, non-stablecoin pair like CASINO/USDC (a made-up game token, so
  it belongs in the volatile tier, not the 0.05% stable tier).
- **Concentrated ranges.** Narrow ranges = higher capital efficiency (more fees per
  dollar) but you fall out of range and stop earning after a modest price move; wide
  ranges behave more like v2. The script builds a symmetric range of
  `RANGE_SPACINGS` tick-spacings on each side of the current tick
  (default 50 × 60 = ±3000 ticks ≈ ±35%), then snaps each bound to a usable tick via
  `nearestUsableTick`. Widen it if you expect the price to wander.
- **token0 / token1 ordering.** Uniswap always sorts the pair so `token0 < token1` by
  address. For CASINO/USDC that makes **token0 = USDC (6 dec)** and
  **token1 = CASINO (18 dec)** (`0x1c7D… < 0x98ab…`). Price in `slot0` is expressed as
  `token1/token0` = CASINO per USDC.

## The 18-vs-6 decimal handling (read this before touching amounts)

CASINO has 18 decimals, USDC has 6. Two places this bites:

1. **Human → raw scaling.** Always scale each amount by *its own* token's decimals:
   `scaleAmount("1", 6)` for USDC, `scaleAmount("500", 18)` for CASINO. Using 18 for a
   USDC amount inflates it 10¹² ×.
2. **Initial pool price (`sqrtPriceX96`).** The pool price is a ratio of **raw**
   reserves, so the 12-decimal gap is baked into `sqrtPriceX96`. `encodePriceSqrt`
   takes the raw amounts directly: for "100 CASINO per 1 USDC" it uses
   `amount1Raw = 100e18`, `amount0Raw = 1e6`, giving raw price `1e14` and
   `sqrtPriceX96 = 1e7 · 2⁹⁶`. Feed it human numbers and the pool opens at a price
   10⁶ × off. The unit tests pin this exact value.

## Slippage / `amountOutMinimum`

- **Swap.** `exactInputSingle` takes `amountOutMinimum`. In production: quote the swap
  off-chain with QuoterV2 (`quoteExactInputSingle`, a `staticCall` — it's not `view`),
  then `applySlippage(quotedOut, SLIPPAGE_BPS)`. The demo script sends `0` for a
  first run on an empty/thin pool where any output is acceptable; **set a real minimum
  before running with meaningful size** or you invite sandwich attacks.
- **Mint.** `amount0Min` / `amount1Min` protect against the ratio moving between build
  and mine. The script sets them to `applySlippage(desired, SLIPPAGE_BPS)` (default 1%).
- `applySlippage(amount, bps)` = `floor(amount · (10000 − bps) / 10000)`, all bigint,
  always rounding down (never overstates the minimum you'll accept).

## Files

- `scripts/uniswap-v3-marmayer.ts` — full flow + exported pure helpers
  (`encodePriceSqrt`, `nearestUsableTick`, `applySlippage`, `scaleAmount`,
  `bigintSqrt`). `main()` only runs when invoked directly, so the helpers import
  cleanly (and network-free) into tests.
- `contracts/CasinoLpVault_marmayer.sol` — bonus: owner-controlled vault that mints /
  collects / closes a v3 position via the NPM and **holds the position NFT** (the house
  pool as LP). Minimal `INonfungiblePositionManager` interface declared inline — no
  `@uniswap/*` dependency added.
- `contracts/mocks/MockPositionManager_marmayer.sol` — test-only ERC-721 NPM stand-in.
- `ignition/modules/CasinoLpVault_marmayer.ts` — deploy module for the vault.
- `test/uniswap_v3_marmayer.test.ts` — helper math tests + vault tests (happy + revert)
  + a `describe.skip`-guarded live-fork block.

## Live run on Sepolia (step by step)

Prerequisites: the deployer `0xcBED6E8a9971baF761992cCC25f664875C1Ead52` holds a little
Sepolia ETH (gas), some CASINO (already minted at deploy), and test USDC.

1. **Get test USDC.** Go to <https://faucet.circle.com>, pick **Ethereum Sepolia**, paste
   the deployer address, request USDC. Confirm the balance on
   <https://sepolia.etherscan.io/token/0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238?a=0xcBED6E8a9971baF761992cCC25f664875C1Ead52>.
2. **Set env** (`.env` or inline): `PRIVATE_KEY`, `SEPOLIA_RPC_URL` (Alchemy). Optional
   tunables: `FEE` (default 3000), `SWAP_USDC` (1), `LP_USDC` (5), `LP_CASINO` (500),
   `SLIPPAGE_BPS` (100), `RANGE_SPACINGS` (50), `INIT_CASINO_PER_USDC` (100, only used if
   the pool must be created).
3. **Run the flow:**
   ```bash
   PRIVATE_KEY=0x... SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/KEY \
     npx ts-node scripts/uniswap-v3-marmayer.ts
   ```
   It will, in order: create+initialize the pool if missing → approve → `exactInputSingle`
   (prints the CASINO balance delta = `amountOut`) → `mint` (prints the position tokenId)
   → `collect` → `decreaseLiquidity` + `collect` + `burn`. Every step prints its tx hash.
4. **Bonus vault (optional).** Deploy it and route the house pool through it:
   ```bash
   npx hardhat ignition deploy ignition/modules/CasinoLpVault_marmayer.ts --network sepolia
   ```
   Then `openPosition` / `collectFees` / `closePosition` from the owner wallet.
5. Paste the resulting tx hashes into `evidence/marmayer/uniswap-v3.md`.

## Gotchas / lessons

- **QuoterV2 is not `view`.** Call it with `staticCall`, not a normal read, or ethers
  will try to send a tx.
- **`amountOut` isn't a return value of a mined tx.** The script reads it from the
  post-swap CASINO balance delta (you can also decode the pool's `Swap` event).
- **Empty pool = you set the price.** If you're the first LP, `INIT_CASINO_PER_USDC`
  *defines* the market price — pick a sane number, because arbitrage will punish a silly
  one and your single-sided range may end up entirely out of range.
- **`forceApprove`** is used in the vault (not `approve`) so re-approving a non-zero
  allowance never reverts on picky tokens.
