/**
 * Re-runnable on-chain assertions for the shared Sepolia deployments.
 * Usage: npx ts-node scripts/verify-mints.ts [holderAddress]
 * Defaults to the original deployer if no holder is given.
 */
import { ethers } from "ethers";

const RPC = process.env.SEPOLIA_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com";
const ERC20 = "0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58";
const NFT = "0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E";
const CMTAT = "0xb7B7ACFEb7c485143AC289315C8c7D441AF97201";
const DEPLOYER = "0x664644392ecd16D81c8af69D548c7870D4436930";

const erc20Abi = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function balanceOf(address) view returns (uint256)",
];
const nftAbi = [
  ...erc20Abi,
  "function ownerOf(uint256) view returns (address)",
  "function totalSupply() view returns (uint256)",
];

async function main() {
  const holder = process.argv[2] || DEPLOYER;
  const p = new ethers.JsonRpcProvider(RPC);

  const erc20 = new ethers.Contract(ERC20, erc20Abi, p);
  const nft = new ethers.Contract(NFT, nftAbi, p);
  const cmtat = new ethers.Contract(CMTAT, erc20Abi, p);

  console.log("holder:", holder);
  console.log(
    `${await erc20.symbol()} balance:`,
    ethers.formatEther(await erc20.balanceOf(holder))
  );
  console.log(
    `${await nft.symbol()} totalSupply:`,
    (await nft.totalSupply()).toString(),
    "| ownerOf(0):",
    await nft.ownerOf(0)
  );
  console.log(
    `${await cmtat.symbol()} balance (0 decimals):`,
    (await cmtat.balanceOf(holder)).toString()
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
