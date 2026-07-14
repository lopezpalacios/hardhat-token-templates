/**
 * Re-runnable assertions for @thomas0903 on the shared Sepolia contracts.
 *
 * Usage:
 *   npx ts-node scripts/verify-mints-thomas0903.ts [holder] [recipient]
 *
 * The recipient is optional until another collaborator shares an address. When
 * supplied, the script also checks the required 1 MTK and 10 CMTAT transfers.
 */
import assert from "node:assert/strict";
import { ethers } from "ethers";

const RPC =
  process.env.SEPOLIA_RPC_URL ||
  "https://ethereum-sepolia-rpc.publicnode.com";
const ERC20 = "0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58";
const NFT = "0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E";
const CMTAT = "0xb7B7ACFEb7c485143AC289315C8c7D441AF97201";
const DEFAULT_HOLDER = "0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36";

const erc20Abi = [
  "function symbol() view returns (string)",
  "function balanceOf(address) view returns (uint256)",
];
const nftAbi = [
  ...erc20Abi,
  "function totalSupply() view returns (uint256)",
  "function tokenOfOwnerByIndex(address,uint256) view returns (uint256)",
  "function ownerOf(uint256) view returns (address)",
  "function tokenURI(uint256) view returns (string)",
];

async function main() {
  const holder = ethers.getAddress(process.argv[2] || DEFAULT_HOLDER);
  const recipient = process.argv[3]
    ? ethers.getAddress(process.argv[3])
    : undefined;
  const provider = new ethers.JsonRpcProvider(RPC);

  const erc20 = new ethers.Contract(ERC20, erc20Abi, provider);
  const nft = new ethers.Contract(NFT, nftAbi, provider);
  const cmtat = new ethers.Contract(CMTAT, erc20Abi, provider);

  const [mtkSymbol, mtkBalance, nftSymbol, nftSupply, nftBalance, cmtatSymbol, cmtatBalance] =
    await Promise.all([
      erc20.symbol() as Promise<string>,
      erc20.balanceOf(holder) as Promise<bigint>,
      nft.symbol() as Promise<string>,
      nft.totalSupply() as Promise<bigint>,
      nft.balanceOf(holder) as Promise<bigint>,
      cmtat.symbol() as Promise<string>,
      cmtat.balanceOf(holder) as Promise<bigint>,
    ]);

  console.log("holder:", holder);
  console.log(`${mtkSymbol} balance:`, ethers.formatEther(mtkBalance));
  console.log(`${nftSymbol} totalSupply:`, nftSupply.toString());
  console.log(`${nftSymbol} holder balance:`, nftBalance.toString());
  console.log(
    `${cmtatSymbol} balance (0 decimals):`,
    cmtatBalance.toString()
  );

  for (let index = 0n; index < nftBalance; index++) {
    const tokenId = (await nft.tokenOfOwnerByIndex(
      holder,
      index
    )) as bigint;
    const [owner, tokenURI] = await Promise.all([
      nft.ownerOf(tokenId) as Promise<string>,
      nft.tokenURI(tokenId) as Promise<string>,
    ]);
    console.log(
      `${nftSymbol} token ${tokenId}: owner=${owner} tokenURI=${tokenURI}`
    );
    assert.equal(ethers.getAddress(owner), holder);
    assert.ok(tokenURI.length > 0, `token ${tokenId} must have a tokenURI`);
  }

  assert.ok(mtkBalance > 0n, "shared MTK has not been minted to the holder");
  assert.ok(nftBalance > 0n, "shared MNFT has not been minted to the holder");
  assert.ok(
    cmtatBalance > 0n,
    "shared CMTAT has not been minted to the holder"
  );

  if (recipient) {
    const [recipientMtk, recipientCmtat] = await Promise.all([
      erc20.balanceOf(recipient) as Promise<bigint>,
      cmtat.balanceOf(recipient) as Promise<bigint>,
    ]);
    console.log("recipient:", recipient);
    console.log(
      `recipient ${mtkSymbol} balance:`,
      ethers.formatEther(recipientMtk)
    );
    console.log(
      `recipient ${cmtatSymbol} balance (0 decimals):`,
      recipientCmtat.toString()
    );
    assert.ok(
      recipientMtk >= ethers.parseEther("1"),
      "recipient has not received the required 1 MTK"
    );
    assert.ok(
      recipientCmtat >= 10n,
      "recipient has not received the required 10 CMTAT"
    );
  }

  console.log("All available @thomas0903 shared-token assertions passed.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
