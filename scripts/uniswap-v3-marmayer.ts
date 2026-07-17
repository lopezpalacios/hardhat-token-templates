/**
 * Uniswap v3 — CASINO/USDC swap + concentrated liquidity on Sepolia (marmayer).
 *
 * Full flow, matching the repo's "integrate a live external protocol" style
 * (cf. scripts/aave-lending-lopezpalacios.ts):
 *   1. (optional) create + initialize the CASINO/USDC pool if it doesn't exist
 *   2. approve USDC + CASINO to SwapRouter02 and the NonfungiblePositionManager
 *   3. exactInputSingle: swap USDC -> CASINO, print amountOut
 *   4. mint a concentrated-liquidity position (NonfungiblePositionManager.mint)
 *   5. collect fees
 *   6. decreaseLiquidity (all) + collect principal + burn the NFT
 *
 * NOTE ON DECIMALS: USDC has 6 decimals, CASINO has 18. token0/token1 are ordered
 * by address — for this pair token0 = USDC (6), token1 = CASINO (18). Every human
 * amount must be scaled by the *correct* token's decimals.
 *
 * Usage (against Sepolia, once the deployer holds test USDC + CASINO):
 *   PRIVATE_KEY=0x... SEPOLIA_RPC_URL=https://... \
 *     npx ts-node scripts/uniswap-v3-marmayer.ts
 *
 * The pure helpers below (encodePriceSqrt, nearestUsableTick, applySlippage,
 * scaleAmount) are exported and unit-tested with NO network in
 * test/uniswap_v3_marmayer.test.ts.
 */
import { ethers } from "ethers";

// ---------------------------------------------------------------------------
// Sepolia addresses (confirmed against docs.uniswap.org deployments, 2026-07-16)
// ---------------------------------------------------------------------------
export const ADDRESSES = {
  SWAP_ROUTER_02: "0x3bFA4769FB09eefC5a80d6E87c3B9C650f7Ae48E",
  NONFUNGIBLE_POSITION_MANAGER: "0x1238536071E1c677A632429e3655c799b22cDA52",
  UNISWAP_V3_FACTORY: "0x0227628f3F023bb0B980b67D528571c95c6DaC1c",
  QUOTER_V2: "0xEd1f6473345F45b75F8179591dd5bA1888cf2FB3",
  USDC: "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238", // Circle official Sepolia USDC, 6 dec
  CASINO: "0x98aba14E18115B75F9FE23A00B26A2166a89810A", // marmayer CASINO token, 18 dec
};

// Fee tier -> tick spacing (Uniswap v3 canonical mapping).
export const TICK_SPACINGS: Record<number, number> = {
  100: 1, // 0.01%
  500: 10, // 0.05%
  3000: 60, // 0.30%
  10000: 200, // 1.00%
};

// Full v3 tick range bounds.
export const MIN_TICK = -887272;
export const MAX_TICK = 887272;

// ---------------------------------------------------------------------------
// Pure helpers (no network) — unit-tested
// ---------------------------------------------------------------------------

/** Integer square root (floor) for bigints, Newton's method. */
export function bigintSqrt(value: bigint): bigint {
  if (value < 0n) throw new Error("bigintSqrt of negative");
  if (value < 2n) return value;
  let x = value;
  let y = (x + 1n) / 2n;
  while (y < x) {
    x = y;
    y = (x + value / x) / 2n;
  }
  return x;
}

/**
 * Uniswap's encodePriceSqrt: sqrtPriceX96 = floor(sqrt(amount1/amount0) * 2^96),
 * where amount1/amount0 are the RAW (already decimal-scaled) reserve amounts of
 * token1 and token0. For the pool's initial price only.
 */
export function encodePriceSqrt(amount1Raw: bigint, amount0Raw: bigint): bigint {
  if (amount0Raw <= 0n) throw new Error("amount0Raw must be > 0");
  // sqrt((amount1 << 192) / amount0) == sqrt(amount1/amount0) * 2^96
  return bigintSqrt((amount1Raw << 192n) / amount0Raw);
}

/** Round a tick to the nearest usable tick for a given spacing, clamped to bounds. */
export function nearestUsableTick(tick: number, tickSpacing: number): number {
  if (tickSpacing <= 0) throw new Error("tickSpacing must be > 0");
  const rounded = Math.round(tick / tickSpacing) * tickSpacing;
  if (rounded < MIN_TICK) return rounded + tickSpacing;
  if (rounded > MAX_TICK) return rounded - tickSpacing;
  return rounded;
}

/**
 * Apply a slippage tolerance to compute a minimum-out (or minimum-amount) bound.
 * slippageBps is in basis points (100 bps = 1%). Returns floor(amount * (1 - slip)).
 */
export function applySlippage(amount: bigint, slippageBps: number): bigint {
  if (slippageBps < 0 || slippageBps > 10000) throw new Error("slippageBps out of range");
  return (amount * BigInt(10000 - slippageBps)) / 10000n;
}

/** Scale a human decimal string to raw token units for `decimals` (USDC=6, CASINO=18). */
export function scaleAmount(human: string, decimals: number): bigint {
  return ethers.parseUnits(human, decimals);
}

// ---------------------------------------------------------------------------
// Minimal inline ABIs (avoid pulling @uniswap/* into package.json)
// ---------------------------------------------------------------------------
const ERC20_ABI = [
  "function approve(address,uint256) returns (bool)",
  "function allowance(address,address) view returns (uint256)",
  "function balanceOf(address) view returns (uint256)",
  "function decimals() view returns (uint8)",
];

const FACTORY_ABI = ["function getPool(address,address,uint24) view returns (address)"];

const POOL_ABI = [
  "function slot0() view returns (uint160 sqrtPriceX96,int24 tick,uint16,uint16,uint16,uint8,bool)",
  "function liquidity() view returns (uint128)",
];

const ROUTER_ABI = [
  "function exactInputSingle((address tokenIn,address tokenOut,uint24 fee,address recipient,uint256 amountIn,uint256 amountOutMinimum,uint160 sqrtPriceLimitX96)) payable returns (uint256 amountOut)",
];

const NPM_ABI = [
  "function createAndInitializePoolIfNecessary(address token0,address token1,uint24 fee,uint160 sqrtPriceX96) payable returns (address pool)",
  "function mint((address token0,address token1,uint24 fee,int24 tickLower,int24 tickUpper,uint256 amount0Desired,uint256 amount1Desired,uint256 amount0Min,uint256 amount1Min,address recipient,uint256 deadline)) payable returns (uint256 tokenId,uint128 liquidity,uint256 amount0,uint256 amount1)",
  "function decreaseLiquidity((uint256 tokenId,uint128 liquidity,uint256 amount0Min,uint256 amount1Min,uint256 deadline)) payable returns (uint256 amount0,uint256 amount1)",
  "function collect((uint256 tokenId,address recipient,uint128 amount0Max,uint128 amount1Max)) payable returns (uint256 amount0,uint256 amount1)",
  "function burn(uint256 tokenId) payable",
  "function positions(uint256) view returns (uint96,address,address,address,uint24,int24,int24,uint128,uint256,uint256,uint128,uint128)",
];

const MAX_UINT128 = (1n << 128n) - 1n;

// ---------------------------------------------------------------------------
// Live flow
// ---------------------------------------------------------------------------
async function main() {
  const key = process.env.PRIVATE_KEY;
  if (!key) throw new Error("set PRIVATE_KEY");
  const rpc = process.env.SEPOLIA_RPC_URL;
  if (!rpc) throw new Error("set SEPOLIA_RPC_URL");

  // Tunables (env-overridable).
  const FEE = Number(process.env.FEE || 3000);
  const spacing = TICK_SPACINGS[FEE];
  if (!spacing) throw new Error(`unsupported fee tier ${FEE}`);
  const SWAP_USDC = process.env.SWAP_USDC || "1"; // human USDC to swap in
  const LP_USDC = process.env.LP_USDC || "5"; // human USDC for the position
  const LP_CASINO = process.env.LP_CASINO || "500"; // human CASINO for the position
  const SLIPPAGE_BPS = Number(process.env.SLIPPAGE_BPS || 100); // 1%
  const RANGE_SPACINGS = Number(process.env.RANGE_SPACINGS || 50); // width, in tick-spacings, each side
  // Initial price if the pool must be created: CASINO per USDC (token1 per token0).
  const INIT_CASINO_PER_USDC = process.env.INIT_CASINO_PER_USDC || "100";

  const provider = new ethers.JsonRpcProvider(rpc);
  const wallet = new ethers.Wallet(key, provider);
  console.log("signer:", wallet.address);

  const usdc = new ethers.Contract(ADDRESSES.USDC, ERC20_ABI, wallet);
  const casino = new ethers.Contract(ADDRESSES.CASINO, ERC20_ABI, wallet);
  const factory = new ethers.Contract(ADDRESSES.UNISWAP_V3_FACTORY, FACTORY_ABI, provider);
  const router = new ethers.Contract(ADDRESSES.SWAP_ROUTER_02, ROUTER_ABI, wallet);
  const npm = new ethers.Contract(ADDRESSES.NONFUNGIBLE_POSITION_MANAGER, NPM_ABI, wallet);

  // token0 < token1 by address. For this pair token0 = USDC (6), token1 = CASINO (18).
  const [token0, token1, dec0, dec1] =
    ADDRESSES.USDC.toLowerCase() < ADDRESSES.CASINO.toLowerCase()
      ? [ADDRESSES.USDC, ADDRESSES.CASINO, 6, 18]
      : [ADDRESSES.CASINO, ADDRESSES.USDC, 18, 6];
  console.log("token0:", token0, `(${dec0}d)`, "token1:", token1, `(${dec1}d)`);

  // --- 1. Create + initialize the pool if necessary -----------------------
  let pool = await factory.getPool(token0, token1, FEE);
  if (pool === ethers.ZeroAddress) {
    // Initial sqrtPriceX96 from the target CASINO-per-USDC price, using RAW amounts.
    // price = token1Raw / token0Raw. token0=USDC(6), token1=CASINO(18).
    const casinoRaw = scaleAmount(INIT_CASINO_PER_USDC, 18);
    const usdcRaw = scaleAmount("1", 6);
    const [amount1Raw, amount0Raw] =
      token0 === ADDRESSES.USDC ? [casinoRaw, usdcRaw] : [usdcRaw, casinoRaw];
    const sqrtPriceX96 = encodePriceSqrt(amount1Raw, amount0Raw);
    console.log("creating pool, sqrtPriceX96 =", sqrtPriceX96.toString());
    const tx = await npm.createAndInitializePoolIfNecessary(token0, token1, FEE, sqrtPriceX96);
    console.log("create pool tx:", tx.hash);
    await tx.wait();
    pool = await factory.getPool(token0, token1, FEE);
  }
  console.log("pool:", pool);
  const poolC = new ethers.Contract(pool, POOL_ABI, provider);
  const slot0 = await poolC.slot0();
  const currentTick = Number(slot0.tick);
  console.log("current tick:", currentTick, "sqrtPriceX96:", slot0.sqrtPriceX96.toString());

  // --- 2. Approvals -------------------------------------------------------
  const swapIn = scaleAmount(SWAP_USDC, 6);
  const lpUsdc = scaleAmount(LP_USDC, 6);
  const lpCasino = scaleAmount(LP_CASINO, 18);
  await (await usdc.approve(ADDRESSES.SWAP_ROUTER_02, swapIn)).wait();
  await (await usdc.approve(ADDRESSES.NONFUNGIBLE_POSITION_MANAGER, lpUsdc)).wait();
  await (await casino.approve(ADDRESSES.NONFUNGIBLE_POSITION_MANAGER, lpCasino)).wait();
  console.log("approvals done");

  // --- 3. Mint a concentrated position FIRST ------------------------------
  // A freshly created pool has zero liquidity; exactInputSingle would revert
  // with no counterparty liquidity to fill against. Seed the pool before swapping.
  const tickLower = nearestUsableTick(currentTick - RANGE_SPACINGS * spacing, spacing);
  const tickUpper = nearestUsableTick(currentTick + RANGE_SPACINGS * spacing, spacing);
  const [amt0, amt1] = token0 === ADDRESSES.USDC ? [lpUsdc, lpCasino] : [lpCasino, lpUsdc];
  console.log("minting position, ticks:", tickLower, tickUpper);
  const deadline = (await provider.getBlock("latest"))!.timestamp + 1200;
  const mintTx = await npm.mint({
    token0,
    token1,
    fee: FEE,
    tickLower,
    tickUpper,
    amount0Desired: amt0,
    amount1Desired: amt1,
    amount0Min: applySlippage(amt0, SLIPPAGE_BPS),
    amount1Min: applySlippage(amt1, SLIPPAGE_BPS),
    recipient: wallet.address,
    deadline,
  }, { gasLimit: 600000n });
  console.log("mint tx:", mintTx.hash);
  const mintReceipt = await mintTx.wait();
  // tokenId is emitted in the Transfer(0x0 -> recipient) ERC721 event from the NPM.
  const tokenId = decodeMintedTokenId(mintReceipt);
  console.log("minted position tokenId:", tokenId?.toString());
  if (tokenId === undefined) throw new Error("could not decode minted tokenId");

  // --- 4. exactInputSingle USDC -> CASINO, now that the pool has liquidity -
  // amountOutMinimum: for a first demo we accept any output (0). In production
  // quote via QuoterV2 then applySlippage(quotedOut, SLIPPAGE_BPS).
  const amountOutMinimum = 0n;
  const casinoBefore = await casino.balanceOf(wallet.address);
  const swapTx = await router.exactInputSingle({
    tokenIn: ADDRESSES.USDC,
    tokenOut: ADDRESSES.CASINO,
    fee: FEE,
    recipient: wallet.address,
    amountIn: swapIn,
    amountOutMinimum,
    sqrtPriceLimitX96: 0n,
  }, { gasLimit: 400000n });
  console.log("swap tx:", swapTx.hash);
  const swapReceipt = await swapTx.wait();
  // amountOut isn't returned by a mined tx; read it from the CASINO balance delta.
  const casinoAfter = await casino.balanceOf(wallet.address);
  const amountOut = casinoAfter - casinoBefore;
  console.log("swap amountOut (CASINO):", ethers.formatUnits(amountOut, 18));
  console.log("CASINO balance after swap:", ethers.formatUnits(casinoAfter, 18));
  void swapReceipt;
  void SLIPPAGE_BPS;

  // --- 5. Collect fees ----------------------------------------------------
  const collectTx = await npm.collect({
    tokenId,
    recipient: wallet.address,
    amount0Max: MAX_UINT128,
    amount1Max: MAX_UINT128,
  }, { gasLimit: 300000n });
  console.log("collect tx:", collectTx.hash);
  await collectTx.wait();

  // --- 6. Decrease all liquidity + collect principal + burn ---------------
  const pos = await npm.positions(tokenId);
  const liquidity = pos[7] as bigint;
  const deadline2 = (await provider.getBlock("latest"))!.timestamp + 1200;
  const decTx = await npm.decreaseLiquidity({
    tokenId,
    liquidity,
    amount0Min: 0n,
    amount1Min: 0n,
    deadline: deadline2,
  }, { gasLimit: 300000n });
  console.log("decreaseLiquidity tx:", decTx.hash);
  await decTx.wait();
  await (
    await npm.collect({
      tokenId,
      recipient: wallet.address,
      amount0Max: MAX_UINT128,
      amount1Max: MAX_UINT128,
    }, { gasLimit: 300000n })
  ).wait();
  const burnTx = await npm.burn(tokenId, { gasLimit: 150000n });
  console.log("burn tx:", burnTx.hash);
  await burnTx.wait();
  console.log("position closed + burned. Done.");
}

/** Decode the ERC721 Transfer(from=0x0) log emitted by the NPM on mint. */
export function decodeMintedTokenId(receipt: ethers.TransactionReceipt | null): bigint | undefined {
  if (!receipt) return undefined;
  const transferTopic = ethers.id("Transfer(address,address,uint256)");
  for (const log of receipt.logs) {
    if (
      log.address.toLowerCase() === ADDRESSES.NONFUNGIBLE_POSITION_MANAGER.toLowerCase() &&
      log.topics[0] === transferTopic &&
      log.topics.length === 4 &&
      BigInt(log.topics[1]) === 0n // from == address(0) => mint
    ) {
      return BigInt(log.topics[3]);
    }
  }
  return undefined;
}

// Only run the live flow when invoked directly (keeps helpers importable + network-free).
if (require.main === module) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
