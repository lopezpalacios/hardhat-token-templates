/**
 * Issue #21 — Aave v3 USDC use case (live Sepolia).
 *
 * Because Aave's Sepolia USDC reserve is over its supply cap, the realistic
 * USDC use case here is BORROWING USDC against other collateral (get stablecoin
 * liquidity without selling the collateral). This script:
 *   1. faucet-mints LINK (uncapped, collateral)
 *   2. supplies LINK to the AaveVault
 *   3. borrows USDC against it
 *   4. prints the health factor
 *   5. repays USDC (incl. dust interest) and withdraws the LINK
 *
 * Usage: PRIVATE_KEY=$(security find-generic-password -s eth-deployer -w) \
 *          npx ts-node scripts/aave-lending-lopezpalacios.ts <vaultAddress>
 */
import { ethers } from "ethers";

const RPC = process.env.SEPOLIA_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com";
const POOL = "0x6Ae43d3271ff6888e7Fc43Fd7321a503ff738951";
const USDC = "0x94a9D9AC8a22534E3FaCa9F4e7F2E2cf85d5E4C8";
const LINK = "0xf8Fb3713D459D7C1018BD0A49D19b4C44290EBE5";
const FAUCET = "0xC959483DBa39aa9E78757139af0e9a2EDEb3f42D";

const erc = (a: string, s: ethers.Signer) =>
  new ethers.Contract(a, [
    "function approve(address,uint256) returns(bool)",
    "function balanceOf(address) view returns(uint256)",
  ], s);

async function main() {
  const vaultAddr = process.argv[2];
  if (!vaultAddr) throw new Error("pass the deployed AaveVault address as arg 1");
  const key = process.env.PRIVATE_KEY;
  if (!key) throw new Error("set PRIVATE_KEY");

  const p = new ethers.JsonRpcProvider(RPC);
  const w = new ethers.Wallet(key, p);
  const link = erc(LINK, w);
  const usdc = erc(USDC, w);
  const faucet = new ethers.Contract(FAUCET, ["function mint(address,address,uint256)"], w);
  const vault = new ethers.Contract(vaultAddr, [
    "function deposit(uint256)",
    "function borrow(address,uint256)",
    "function repay(address,uint256)",
    "function withdraw(uint256)",
    "function accountData() view returns(uint256,uint256,uint256,uint256)",
  ], w);

  await (await faucet.mint(LINK, w.address, ethers.parseEther("100"))).wait();
  await (await link.approve(vaultAddr, ethers.parseEther("100"))).wait();
  await (await vault.deposit(ethers.parseEther("100"))).wait();
  console.log("supplied 100 LINK");

  await (await vault.borrow(USDC, 100n * 10n ** 6n)).wait();
  const [, debt, , hf] = await vault.accountData();
  console.log("borrowed 100 USDC | debt(base8):", debt.toString(), "HF:", ethers.formatUnits(hf, 18));

  await (await usdc.approve(vaultAddr, 101n * 10n ** 6n)).wait();
  await (await vault.repay(USDC, 101n * 10n ** 6n)).wait(); // extra covers dust interest
  await (await vault.withdraw(ethers.MaxUint256)).wait();
  console.log("repaid + withdrew all LINK. Position closed.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
