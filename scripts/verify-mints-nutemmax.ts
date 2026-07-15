import assert from "node:assert/strict";
import { ethers } from "ethers";

const RPC =
  process.env.SEPOLIA_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com";

const HOLDER = "0x7d5A0cABCcF994edB1B55fA1f156E67e8A34D094";
const ERC20 = "0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58";
const NFT = "0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E";
const CMTAT = "0xb7B7ACFEb7c485143AC289315C8c7D441AF97201";
const NFT_TOKEN_ID = 4n;

const erc20Abi = [
  "function symbol() view returns (string)",
  "function balanceOf(address) view returns (uint256)",
];
const nftAbi = [
  "function ownerOf(uint256) view returns (address)",
  "function tokenURI(uint256) view returns (string)",
];

async function main() {
  const provider = new ethers.JsonRpcProvider(RPC);
  const erc20 = new ethers.Contract(ERC20, erc20Abi, provider);
  const nft = new ethers.Contract(NFT, nftAbi, provider);
  const cmtat = new ethers.Contract(CMTAT, erc20Abi, provider);

  const mtkBalance = await erc20.balanceOf(HOLDER);
  const nftOwner = await nft.ownerOf(NFT_TOKEN_ID);
  const tokenURI = await nft.tokenURI(NFT_TOKEN_ID);
  const cmtatBalance = await cmtat.balanceOf(HOLDER);

  assert.equal(await erc20.symbol(), "MTK");
  assert(mtkBalance >= ethers.parseEther("9"), "expected at least 9 MTK");
  assert.equal(nftOwner.toLowerCase(), HOLDER.toLowerCase());
  assert(tokenURI.length > 0, "expected NFT tokenURI");
  assert.equal(await cmtat.symbol(), "CMTAT");
  assert.equal(cmtatBalance, 90n);

  console.log("holder:", HOLDER);
  console.log("MTK balance:", ethers.formatEther(mtkBalance));
  console.log(`NFT #${NFT_TOKEN_ID} owner:`, nftOwner);
  console.log(`NFT #${NFT_TOKEN_ID} tokenURI:`, tokenURI);
  console.log("CMTAT balance:", cmtatBalance.toString());
  console.log("All nutemmax mint assertions passed.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
