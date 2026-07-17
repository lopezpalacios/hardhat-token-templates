import { expect } from "chai";
import { ethers } from "hardhat";
import {
  ADDRESSES,
  TICK_SPACINGS,
  MIN_TICK,
  MAX_TICK,
  bigintSqrt,
  encodePriceSqrt,
  nearestUsableTick,
  applySlippage,
  scaleAmount,
} from "../scripts/uniswap-v3-marmayer";

// ===========================================================================
// Pure helper math — NO network. Guards the slippage + decimal + price logic.
// ===========================================================================
describe("uniswap-v3-marmayer helpers (slippage / decimal / price math)", () => {
  it("bigintSqrt floors correctly", () => {
    expect(bigintSqrt(0n)).to.equal(0n);
    expect(bigintSqrt(1n)).to.equal(1n);
    expect(bigintSqrt(15n)).to.equal(3n);
    expect(bigintSqrt(16n)).to.equal(4n);
    expect(bigintSqrt(10n ** 18n)).to.equal(10n ** 9n);
  });

  it("encodePriceSqrt is monotonic and matches sqrt(price)*2^96 for a 1:1 pool", () => {
    // Equal raw reserves -> price 1 -> sqrtPriceX96 == 2^96.
    expect(encodePriceSqrt(1n, 1n)).to.equal(1n << 96n);
    // 4:1 raw reserves -> sqrt(4) = 2 -> 2 * 2^96.
    expect(encodePriceSqrt(4n, 1n)).to.equal(2n * (1n << 96n));
    // A higher token1/token0 ratio yields a strictly larger sqrtPrice.
    expect(encodePriceSqrt(100n, 1n)).to.be.greaterThan(encodePriceSqrt(50n, 1n));
  });

  it("encodePriceSqrt handles the 18-vs-6 decimal mismatch (CASINO per USDC)", () => {
    // 100 CASINO (1e18 scale) per 1 USDC (1e6 scale). token0=USDC, token1=CASINO.
    const casinoRaw = scaleAmount("100", 18); // 100e18
    const usdcRaw = scaleAmount("1", 6); // 1e6
    const sp = encodePriceSqrt(casinoRaw, usdcRaw);
    // raw price = 100e18 / 1e6 = 1e14, sqrt = 1e7, * 2^96.
    expect(sp).to.equal(10n ** 7n * (1n << 96n));
  });

  it("encodePriceSqrt rejects zero token0", () => {
    expect(() => encodePriceSqrt(1n, 0n)).to.throw();
  });

  it("applySlippage computes amountOutMinimum from basis points", () => {
    // 1% off 1,000,000 raw units.
    expect(applySlippage(1_000_000n, 100)).to.equal(990_000n);
    // 0 bps => unchanged; 10000 bps => zero.
    expect(applySlippage(1_000_000n, 0)).to.equal(1_000_000n);
    expect(applySlippage(1_000_000n, 10000)).to.equal(0n);
    // floors (no rounding up).
    expect(applySlippage(12345n, 50)).to.equal((12345n * 9950n) / 10000n);
  });

  it("applySlippage rejects out-of-range bps", () => {
    expect(() => applySlippage(1n, -1)).to.throw();
    expect(() => applySlippage(1n, 10001)).to.throw();
  });

  it("nearestUsableTick rounds to spacing and clamps to bounds", () => {
    const s = TICK_SPACINGS[3000]; // 60
    expect(nearestUsableTick(0, s)).to.equal(0);
    expect(nearestUsableTick(59, s)).to.equal(60);
    expect(nearestUsableTick(-31, s)).to.equal(-60);
    // clamp: rounding beyond MAX_TICK pulls back inside range.
    expect(nearestUsableTick(MAX_TICK, s)).to.be.lessThanOrEqual(MAX_TICK);
    expect(nearestUsableTick(MIN_TICK, s)).to.be.greaterThanOrEqual(MIN_TICK);
  });

  it("scaleAmount respects per-token decimals (USDC 6, CASINO 18)", () => {
    expect(scaleAmount("1", 6)).to.equal(1_000_000n);
    expect(scaleAmount("1", 18)).to.equal(10n ** 18n);
  });

  it("exposes the confirmed Sepolia addresses", () => {
    expect(ADDRESSES.SWAP_ROUTER_02).to.equal("0x3bFA4769FB09eefC5a80d6E87c3B9C650f7Ae48E");
    expect(ADDRESSES.NONFUNGIBLE_POSITION_MANAGER).to.equal("0x1238536071E1c677A632429e3655c799b22cDA52");
    expect(ADDRESSES.UNISWAP_V3_FACTORY).to.equal("0x0227628f3F023bb0B980b67D528571c95c6DaC1c");
  });
});

// ===========================================================================
// CasinoLpVault_marmayer against a mock NonfungiblePositionManager — NO network.
// ===========================================================================
describe("CasinoLpVault_marmayer (house pool as Uniswap v3 LP)", () => {
  const FEE = 3000;
  const DEADLINE = 9_999_999_999; // far future
  const TICK_LOWER = -60000;
  const TICK_UPPER = 60000;

  async function deploy() {
    const [owner, stranger] = await ethers.getSigners();
    // token0 = USDC (6 dec), token1 = CASINO (18 dec) — canonical order handled by caller.
    const usdc = await ethers.deployContract("MockERC20", ["USD Coin", "USDC", 6]);
    const casino = await ethers.deployContract("MockERC20", ["Casino Token", "CASINO", 18]);
    const npm = await ethers.deployContract("MockPositionManager_marmayer");
    const vault = await ethers.deployContract("CasinoLpVault_marmayer", [
      await npm.getAddress(),
      await usdc.getAddress(),
      await casino.getAddress(),
      FEE,
      owner.address,
    ]);

    const U = (n: string) => ethers.parseUnits(n, 6);
    const C = (n: string) => ethers.parseUnits(n, 18);
    await usdc.mint(owner.address, U("1000"));
    await casino.mint(owner.address, C("100000"));

    return { owner, stranger, usdc, casino, npm, vault, U, C };
  }

  async function openDefault(ctx: Awaited<ReturnType<typeof deploy>>) {
    const { owner, usdc, casino, vault, U, C } = ctx;
    await usdc.connect(owner).approve(await vault.getAddress(), U("5"));
    await casino.connect(owner).approve(await vault.getAddress(), C("500"));
    await vault.openPosition(U("5"), C("500"), TICK_LOWER, TICK_UPPER, 0, 0, DEADLINE);
  }

  it("opens a position: vault holds the NFT, pulls both tokens", async () => {
    const ctx = await deploy();
    const { usdc, casino, npm, vault, U, C } = ctx;
    await openDefault(ctx);

    const tokenId = await vault.positionId();
    expect(tokenId).to.equal(1n);
    expect(await npm.ownerOf(tokenId)).to.equal(await vault.getAddress());
    // NPM (mock) holds the deposited principal.
    expect(await usdc.balanceOf(await npm.getAddress())).to.equal(U("5"));
    expect(await casino.balanceOf(await npm.getAddress())).to.equal(C("500"));
    // liquidity recorded = amount0 + amount1 (mock convention).
    expect(await vault.liquidity()).to.equal(U("5") + C("500"));
  });

  it("collects fees to the owner", async () => {
    const ctx = await deploy();
    const { owner, usdc, casino, npm, vault, U, C } = ctx;
    await openDefault(ctx);
    const tokenId = await vault.positionId();

    // Simulate swap fees accruing, and fund the NPM so it can pay them out.
    await usdc.mint(await npm.getAddress(), U("2"));
    await casino.mint(await npm.getAddress(), C("30"));
    await npm.accrueFees(tokenId, U("2"), C("30"));

    const beforeU = await usdc.balanceOf(owner.address);
    const beforeC = await casino.balanceOf(owner.address);
    await vault.collectFees();
    expect(await usdc.balanceOf(owner.address)).to.equal(beforeU + U("2"));
    expect(await casino.balanceOf(owner.address)).to.equal(beforeC + C("30"));
  });

  it("closes the position: decreases, sweeps principal to owner, burns NFT", async () => {
    const ctx = await deploy();
    const { owner, usdc, casino, npm, vault, U, C } = ctx;
    await openDefault(ctx);
    const tokenId = await vault.positionId();

    const beforeU = await usdc.balanceOf(owner.address);
    const beforeC = await casino.balanceOf(owner.address);
    await vault.closePosition(0, 0, DEADLINE);

    // Principal returned to owner.
    expect(await usdc.balanceOf(owner.address)).to.equal(beforeU + U("5"));
    expect(await casino.balanceOf(owner.address)).to.equal(beforeC + C("500"));
    // Position cleared and NFT burned.
    expect(await vault.positionId()).to.equal(0n);
    expect(await vault.liquidity()).to.equal(0n);
    await expect(npm.ownerOf(tokenId)).to.be.reverted;
  });

  // --- revert paths -------------------------------------------------------
  it("reverts opening a second position while one is open", async () => {
    const ctx = await deploy();
    const { usdc, casino, vault, U, C } = ctx;
    await openDefault(ctx);
    await usdc.approve(await vault.getAddress(), U("5"));
    await casino.approve(await vault.getAddress(), C("500"));
    await expect(
      vault.openPosition(U("5"), C("500"), TICK_LOWER, TICK_UPPER, 0, 0, DEADLINE)
    ).to.be.revertedWithCustomError(vault, "PositionAlreadyOpen");
  });

  it("reverts collect/close when no position is open", async () => {
    const { vault } = await deploy();
    await expect(vault.collectFees()).to.be.revertedWithCustomError(vault, "NoPosition");
    await expect(vault.closePosition(0, 0, DEADLINE)).to.be.revertedWithCustomError(vault, "NoPosition");
  });

  it("blocks non-owner from every mutator", async () => {
    const ctx = await deploy();
    const { stranger, vault, U, C } = ctx;
    await expect(
      vault.connect(stranger).openPosition(U("1"), C("1"), TICK_LOWER, TICK_UPPER, 0, 0, DEADLINE)
    ).to.be.revertedWithCustomError(vault, "OwnableUnauthorizedAccount");
    await expect(vault.connect(stranger).collectFees()).to.be.revertedWithCustomError(
      vault,
      "OwnableUnauthorizedAccount"
    );
    await expect(
      vault.connect(stranger).closePosition(0, 0, DEADLINE)
    ).to.be.revertedWithCustomError(vault, "OwnableUnauthorizedAccount");
  });

  it("enforces the mint deadline (mock NPM reverts on a stale deadline)", async () => {
    const ctx = await deploy();
    const { owner, usdc, casino, npm, vault, U, C } = ctx;
    await usdc.connect(owner).approve(await vault.getAddress(), U("5"));
    await casino.connect(owner).approve(await vault.getAddress(), C("500"));
    await expect(
      vault.openPosition(U("5"), C("500"), TICK_LOWER, TICK_UPPER, 0, 0, 1) // deadline = 1 (past)
    ).to.be.revertedWithCustomError(npm, "DeadlinePassed");
  });
});

// ===========================================================================
// Live Sepolia-fork integration — SKIPPED unless SEPOLIA_RPC_URL is set.
// CI has no live RPC, so this block is guarded and skipped by default.
// ===========================================================================
const FORK_RPC = process.env.SEPOLIA_RPC_URL;
const describeFork = FORK_RPC ? describe : describe.skip;

describeFork("Uniswap v3 CASINO/USDC — live Sepolia fork (needs SEPOLIA_RPC_URL)", () => {
  it("factory returns a pool address type for the CASINO/USDC pair", async function () {
    this.timeout(60_000);
    const provider = new ethers.JsonRpcProvider(FORK_RPC);
    const factory = new ethers.Contract(
      ADDRESSES.UNISWAP_V3_FACTORY,
      ["function getPool(address,address,uint24) view returns (address)"],
      provider
    );
    const pool = await factory.getPool(ADDRESSES.USDC, ADDRESSES.CASINO, 3000);
    expect(ethers.isAddress(pool)).to.equal(true);
  });
});
