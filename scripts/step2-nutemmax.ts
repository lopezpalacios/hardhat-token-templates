import { ethers } from "ethers";

const RPC =
  process.env.SEPOLIA_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com";
const PRIVATE_KEY = process.env.PRIVATE_KEY;

const HOLDER = "0x7d5A0cABCcF994edB1B55fA1f156E67e8A34D094";
const COLLABORATOR = "0x664644392ecd16D81c8af69D548c7870D4436930";

const ERC20 = "0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58";
const NFT = "0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E";
const CMTAT = "0xb7B7ACFEb7c485143AC289315C8c7D441AF97201";
const NFT_TOKEN_ID = 4n;

const erc20Abi = [
  "error OwnableUnauthorizedAccount(address account)",
  "function balanceOf(address) view returns (uint256)",
  "function transfer(address,uint256) returns (bool)",
  "function mint(address,uint256)",
];

const nftAbi = [
  "function ownerOf(uint256) view returns (address)",
  "function tokenURI(uint256) view returns (string)",
];

async function main() {
  if (!PRIVATE_KEY) {
    throw new Error("PRIVATE_KEY is required");
  }

  const provider = new ethers.JsonRpcProvider(RPC);
  const signer = new ethers.Wallet(PRIVATE_KEY, provider);
  const address = await signer.getAddress();
  if (address.toLowerCase() !== HOLDER.toLowerCase()) {
    throw new Error(`PRIVATE_KEY resolves to ${address}, expected ${HOLDER}`);
  }

  const erc20 = new ethers.Contract(ERC20, erc20Abi, signer);
  const nft = new ethers.Contract(NFT, nftAbi, provider);
  const cmtat = new ethers.Contract(CMTAT, erc20Abi, signer);

  console.log("holder:", address);

  const erc20Transfer = await erc20.transfer(
    COLLABORATOR,
    ethers.parseEther("1")
  );
  console.log("MTK transfer tx:", erc20Transfer.hash);
  await erc20Transfer.wait();

  const nftOwner = await nft.ownerOf(NFT_TOKEN_ID);
  const nftUri = await nft.tokenURI(NFT_TOKEN_ID);
  console.log(`NFT #${NFT_TOKEN_ID} owner:`, nftOwner);
  console.log(`NFT #${NFT_TOKEN_ID} tokenURI:`, nftUri);

  const cmtatMint = await cmtat["mint(address,uint256)"](HOLDER, 100n);
  console.log("CMTAT mint tx:", cmtatMint.hash);
  await cmtatMint.wait();

  const cmtatTransfer = await cmtat.transfer(COLLABORATOR, 10n);
  console.log("CMTAT transfer tx:", cmtatTransfer.hash);
  await cmtatTransfer.wait();

  try {
    await erc20["mint(address,uint256)"].staticCall(HOLDER, 1n);
    throw new Error("Unexpected ERC-20 mint success");
  } catch (error) {
    console.log("Restricted ERC-20 mint revert:", error);
  }

  console.log(
    "Final MTK balance:",
    ethers.formatEther(await erc20.balanceOf(HOLDER))
  );
  console.log("Final CMTAT balance:", (await cmtat.balanceOf(HOLDER)).toString());
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
