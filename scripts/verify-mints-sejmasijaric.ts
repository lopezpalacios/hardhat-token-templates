import { execFileSync } from "child_process";
import { ethers } from "ethers";

const RPC = process.env.SEPOLIA_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com";
const ERC20 = "0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58";
const NFT = "0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E";
const CMTAT = "0xb7B7ACFEb7c485143AC289315C8c7D441AF97201";
const RECIPIENT = process.env.COLLABORATOR || "0xE993508070EB1EA74f88dbe5A99e6E2D5F1e6625";
const TOKEN_ID = 2;

const privateKey = execFileSync(
  "security",
  ["find-generic-password", "-s", "eth-deployer-sejmasijaric", "-w"],
  { encoding: "utf8" }
).trim();

const provider = new ethers.JsonRpcProvider(RPC);
const wallet = new ethers.Wallet(privateKey, provider);

const erc20Abi = [
  "function balanceOf(address) view returns (uint256)",
  "function symbol() view returns (string)",
  "function transfer(address,uint256) returns (bool)",
  "function mint(address,uint256) external",
];

const nftAbi = [
  "function balanceOf(address) view returns (uint256)",
  "function ownerOf(uint256) view returns (address)",
  "function tokenURI(uint256) view returns (string)",
  "function safeMint(address) external returns (uint256)",
];

const cmtatAbi = [
  "function balanceOf(address) view returns (uint256)",
  "function symbol() view returns (string)",
  "function mint(address,uint256) external",
  "function transfer(address,uint256) returns (bool)",
];

async function main() {
  console.log("wallet:", wallet.address);
  console.log("recipient:", RECIPIENT);

  const erc20 = new ethers.Contract(ERC20, erc20Abi, wallet);
  const nft = new ethers.Contract(NFT, nftAbi, wallet);
  const cmtat = new ethers.Contract(CMTAT, cmtatAbi, wallet);

  const erc20BalanceBefore = await erc20.balanceOf(wallet.address);
  console.log("ERC20 balance before transfer:", ethers.formatUnits(erc20BalanceBefore, 18));

  if (erc20BalanceBefore > 0n) {
    const transferTx = await erc20.transfer(RECIPIENT, ethers.parseUnits("1", 18));
    await transferTx.wait();
    console.log("ERC20 transfer tx:", transferTx.hash);
  } else {
    console.log("ERC20 balance was zero, so no transfer was sent.");
  }

  const erc20BalanceAfter = await erc20.balanceOf(wallet.address);
  const recipientBalance = await erc20.balanceOf(RECIPIENT);
  console.log("ERC20 balance after transfer:", ethers.formatUnits(erc20BalanceAfter, 18));
  console.log("Recipient ERC20 balance:", ethers.formatUnits(recipientBalance, 18));

  const nftBalance = await nft.balanceOf(wallet.address);
  console.log("NFT balance:", nftBalance.toString());
  const nftOwner = await nft.ownerOf(TOKEN_ID);
  const nftTokenUri = await nft.tokenURI(TOKEN_ID);
  console.log("NFT ownerOf(2):", nftOwner);
  console.log("NFT tokenURI(2):", nftTokenUri);

  try {
    const mintTx = await nft.safeMint(wallet.address);
    await mintTx.wait();
    console.log("NFT safeMint tx:", mintTx.hash);
  } catch (error: any) {
    console.log("NFT safeMint status:", error.shortMessage || error.message);
  }

  const cmtatBalanceBefore = await cmtat.balanceOf(wallet.address);
  console.log("CMTAT balance before mint:", cmtatBalanceBefore.toString());

  const mintTx = await cmtat.mint(wallet.address, 100n);
  await mintTx.wait();
  console.log("CMTAT mint tx:", mintTx.hash);

  const transferTx = await cmtat.transfer(RECIPIENT, 10n);
  await transferTx.wait();
  console.log("CMTAT transfer tx:", transferTx.hash);

  const cmtatBalanceAfter = await cmtat.balanceOf(wallet.address);
  const recipientCmtatBalance = await cmtat.balanceOf(RECIPIENT);
  console.log("CMTAT balance after mint/transfer:", cmtatBalanceAfter.toString());
  console.log("Recipient CMTAT balance:", recipientCmtatBalance.toString());

  try {
    await erc20.mint(wallet.address, 1n);
    console.log("Unexpected ERC20 mint success from unauthorized wallet");
  } catch (error: any) {
    console.log("Negative test revert:", error.shortMessage || error.reason || error.message);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
