import { ethers } from "hardhat";

const DEPLOYER = "0xcBED6E8a9971baF761992cCC25f664875C1Ead52";
const COLLABORATOR = "0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36";

async function main() {
  const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);
  let passed = 0;
  let failed = 0;

  function assert(label: string, actual: unknown, expected: unknown) {
    if (String(actual) === String(expected)) {
      console.log(`  ✔ ${label}: ${actual}`);
      passed++;
    } else {
      console.log(`  ✘ ${label}: expected ${expected}, got ${actual}`);
      failed++;
    }
  }

  // --- ERC-20 (MTK) ---
  console.log("\nERC-20 (MTK) 0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58");
  const erc20 = new ethers.Contract(
    "0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58",
    ["function balanceOf(address) view returns (uint256)"],
    provider
  );
  const mtkBal = await erc20.balanceOf(DEPLOYER);
  assert("deployer MTK balance >= 9", mtkBal >= ethers.parseEther("9"), true);

  // --- NFT ---
  console.log("\nNFT (MNFT) 0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E");
  const nft = new ethers.Contract(
    "0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E",
    [
      "function ownerOf(uint256) view returns (address)",
      "function tokenURI(uint256) view returns (string)",
    ],
    provider
  );
  const owner3 = await nft.ownerOf(3);
  assert("NFT #3 owner is deployer", owner3, DEPLOYER);
  const uri3 = await nft.tokenURI(3);
  assert("NFT #3 has tokenURI", uri3.length > 0, true);

  // --- CMTAT ---
  console.log("\nCMTAT 0xb7B7ACFEb7c485143AC289315C8c7D441AF97201");
  const cmtat = new ethers.Contract(
    "0xb7B7ACFEb7c485143AC289315C8c7D441AF97201",
    ["function balanceOf(address) view returns (uint256)"],
    provider
  );
  const cmtatBal = await cmtat.balanceOf(DEPLOYER);
  assert("deployer CMTAT balance >= 90", cmtatBal >= 90n, true);

  const cmtatCollab = await cmtat.balanceOf(COLLABORATOR);
  assert("collaborator received CMTAT", cmtatCollab >= 10n, true);

  // --- Summary ---
  console.log(`\n${passed} passed, ${failed} failed`);
  if (failed > 0) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
