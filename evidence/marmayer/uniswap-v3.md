# Evidence — Uniswap v3 CASINO/USDC swap + concentrated liquidity (marmayer)

Deployer: `0xcBED6E8a9971baF761992cCC25f664875C1Ead52`

**Status:** code complete, tests green (network-free). Live Sepolia txs are **not yet
broadcast** — the agent environment has no private key / RPC secrets and cannot pull
faucet USDC. Placeholders (`<TX_HASH>`) below are to be filled by running the script per
the reproduction steps.

## Confirmed Sepolia addresses (docs.uniswap.org, 2026-07-16)

| Contract | Address |
|---|---|
| UniswapV3Factory | `0x0227628f3F023bb0B980b67D528571c95c6DaC1c` |
| SwapRouter02 | `0x3bFA4769FB09eefC5a80d6E87c3B9C650f7Ae48E` |
| NonfungiblePositionManager | `0x1238536071E1c677A632429e3655c799b22cDA52` |
| QuoterV2 | `0xEd1f6473345F45b75F8179591dd5bA1888cf2FB3` |
| USDC (6 dec) | `0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238` |
| CASINO (18 dec) | `0x98aba14E18115B75F9FE23A00B26A2166a89810A` |

Pool params: **fee 3000 (0.30%, tick spacing 60)**, token0 = USDC, token1 = CASINO,
range = ±50 tick-spacings (±3000 ticks) around spot, snapped to usable ticks.

## Actions (one row per step)

| # | Action | Function | What / params | Tx | Result |
|---|---|---|---|---|---|
| 1 | Create + init pool | `NPM.createAndInitializePoolIfNecessary(token0,token1,3000,sqrtPriceX96)` | Only if pool missing; `sqrtPriceX96` from `INIT_CASINO_PER_USDC` (raw-decimal aware) | `<TX_HASH_CREATE_POOL>` | pool address returned |
| 2 | Approve USDC → router | `USDC.approve(SwapRouter02, SWAP_USDC)` | 1 USDC (6 dec) | `<TX_HASH_APPROVE_USDC_ROUTER>` | allowance set |
| 3 | Swap USDC → CASINO | `SwapRouter02.exactInputSingle(...)` | `amountIn=1 USDC`, `amountOutMinimum` per slippage | `<TX_HASH_SWAP>` | **amountOut = `<AMOUNT_OUT>` CASINO** (balance delta) |
| 4 | Approve USDC + CASINO → NPM | `approve(NPM, LP_USDC)`, `approve(NPM, LP_CASINO)` | 5 USDC, 500 CASINO | `<TX_HASH_APPROVE_NPM_USDC>`, `<TX_HASH_APPROVE_NPM_CASINO>` | allowances set |
| 5 | Mint concentrated position | `NPM.mint(...)` | ticks ±3000 around spot, `amountXMin` per slippage | `<TX_HASH_MINT>` | **tokenId = `<TOKEN_ID>`**, liquidity minted |
| 6 | Collect fees | `NPM.collect(tokenId, recipient, maxU128, maxU128)` | sweep fees to owner | `<TX_HASH_COLLECT>` | fees collected |
| 7 | Decrease all liquidity | `NPM.decreaseLiquidity(tokenId, liquidity, 0, 0, deadline)` | remove 100% | `<TX_HASH_DECREASE>` | principal freed |
| 8 | Collect principal | `NPM.collect(...)` | sweep principal to owner | `<TX_HASH_COLLECT_2>` | principal returned |
| 9 | Burn position NFT | `NPM.burn(tokenId)` | NFT cleared | `<TX_HASH_BURN>` | position closed |

Required hashes to paste for the deliverable: **swap** (`<TX_HASH_SWAP>`),
**mint** (`<TX_HASH_MINT>`), **collect** (`<TX_HASH_COLLECT>`). Create-pool and
decrease/burn hashes are nice-to-have.

### Bonus — house pool as LP (`CasinoLpVault_marmayer`)

| Action | Function | Tx | Result |
|---|---|---|---|
| Deploy vault | Ignition `CasinoLpVault_marmayer.ts` | `<TX_HASH_VAULT_DEPLOY>` | vault at `<VAULT_ADDR>` |
| Open position (vault holds NFT) | `vault.openPosition(...)` | `<TX_HASH_VAULT_OPEN>` | tokenId `<ID>` owned by vault |
| Collect fees to owner | `vault.collectFees()` | `<TX_HASH_VAULT_COLLECT>` | fees to owner |
| Close + burn | `vault.closePosition(...)` | `<TX_HASH_VAULT_CLOSE>` | principal to owner, NFT burned |

## How to reproduce on Sepolia

1. **Fund with test USDC.** Open <https://faucet.circle.com>, choose **Ethereum Sepolia**,
   paste `0xcBED6E8a9971baF761992cCC25f664875C1Ead52`, request USDC. Confirm on Etherscan:
   <https://sepolia.etherscan.io/token/0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238?a=0xcBED6E8a9971baF761992cCC25f664875C1Ead52>.
   Ensure the deployer also has a little Sepolia ETH for gas (and CASINO — already minted
   to the deployer at token deploy).
2. **Run the flow** (prints every tx hash):
   ```bash
   PRIVATE_KEY=0x... SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/KEY \
     npx ts-node scripts/uniswap-v3-marmayer.ts
   ```
3. **Paste** the printed `swap tx`, `mint tx`, and `collect tx` hashes (plus `amountOut`
   and `tokenId`) into the table above.

## Verification (network-free, runs in CI)

```
npx hardhat test test/uniswap_v3_marmayer.test.ts
  16 passing, 1 pending (live-fork block skipped — no SEPOLIA_RPC_URL)
```

The pending test is the `describe.skip`-guarded live-fork check; it activates only when
`SEPOLIA_RPC_URL` is set. All slippage/decimal/tick math and the full vault
open→collect→close lifecycle (happy + revert paths) are covered against mocks with no
network.
