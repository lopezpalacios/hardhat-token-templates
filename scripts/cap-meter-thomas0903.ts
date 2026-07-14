/**
 * A small live dashboard for @thomas0903's capped Sepolia token.
 * Usage: npx ts-node scripts/cap-meter-thomas0903.ts [tokenAddress]
 */
import assert from "node:assert/strict";
import { ethers } from "ethers";

const RPC =
  process.env.SEPOLIA_RPC_URL ||
  "https://ethereum-sepolia-rpc.publicnode.com";
const DEFAULT_TOKEN = "0x07c818767E30ECCe747b8ab3fFD066Fbfc418D6E";
const BAR_WIDTH = 30;

const abi = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function owner() view returns (address)",
  "function totalSupply() view returns (uint256)",
  "function cap() view returns (uint256)",
];

async function main() {
  const address = ethers.getAddress(process.argv[2] || DEFAULT_TOKEN);
  const provider = new ethers.JsonRpcProvider(RPC);
  const token = new ethers.Contract(address, abi, provider);

  const [name, symbol, decimals, owner, supply, cap] = await Promise.all([
    token.name() as Promise<string>,
    token.symbol() as Promise<string>,
    token.decimals() as Promise<bigint>,
    token.owner() as Promise<string>,
    token.totalSupply() as Promise<bigint>,
    token.cap() as Promise<bigint>,
  ]);

  assert.ok(cap > 0n, "cap must be greater than zero");
  assert.ok(supply <= cap, "total supply exceeds the permanent cap");

  const filled = Number((supply * BigInt(BAR_WIDTH)) / cap);
  const basisPoints = (supply * 10_000n) / cap;
  const percentage = `${basisPoints / 100n}.${(basisPoints % 100n)
    .toString()
    .padStart(2, "0")}%`;
  const bar = `${"█".repeat(filled)}${"░".repeat(BAR_WIDTH - filled)}`;

  console.log(`\n${name} (${symbol}) — live Sepolia cap meter`);
  console.log(`[${bar}] ${percentage}`);
  console.log(
    `Supply: ${ethers.formatUnits(supply, decimals)} / ${ethers.formatUnits(
      cap,
      decimals
    )} ${symbol}`
  );
  console.log(
    `Minting room: ${ethers.formatUnits(cap - supply, decimals)} ${symbol}`
  );
  console.log(`Owner: ${owner}`);
  console.log(`Contract: ${address}\n`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
