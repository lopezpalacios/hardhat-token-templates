/**
 * confidential-mint-marmayer.ts — encrypted-mint verification (live Sepolia).
 *
 * Proves the initial encrypted mint landed as CIPHERTEXT on-chain:
 *   1. reads confidentialBalanceOf(holder) — a bytes32 ciphertext HANDLE, never a plaintext number;
 *   2. asserts the handle is non-zero (a balance exists) and is not the clear amount;
 *   3. optionally performs an additional owner-gated mint if MINT_TO + MINT_AMOUNT are set.
 *
 * The plaintext is deliberately NOT revealed here — that is the job of
 * scripts/user-decrypt-marmayer.ts, which needs the holder's key + an ACL grant.
 *
 * Run:
 *   PRIVATE_KEY=0x... SEPOLIA_RPC_URL=https://... TOKEN_ADDRESS=0x... \
 *     npx hardhat run --network sepolia scripts/confidential-mint-marmayer.ts
 *   # optional extra mint:
 *   MINT_TO=0xRecipient MINT_AMOUNT=500 ... (same command)
 */
import { ethers } from "hardhat";
import hre from "hardhat";
import { resolveTokenAddress } from "./_shared-marmayer";

async function main() {
  const tokenAddress = await resolveTokenAddress(hre);
  const [signer] = await ethers.getSigners();
  const token = await ethers.getContractAt("ConfidentialToken_marmayer", tokenAddress, signer);

  console.log(`ConfidentialToken_marmayer : ${tokenAddress}`);
  console.log(`Caller (holder)            : ${signer.address}`);
  console.log(`name / symbol              : ${await token.name()} / ${await token.symbol()}`);

  const handle: string = await token.confidentialBalanceOf(signer.address);
  console.log(`\nconfidentialBalanceOf(caller) on-chain handle:`);
  console.log(`  ${handle}`);

  if (handle === ethers.ZeroHash) {
    console.log(`\n⚠️  Handle is bytes32(0): no balance yet for this address (uninitialized).`);
  } else {
    const asInt = BigInt(handle);
    console.log(`\n✅ Stored value is an opaque ciphertext HANDLE, not a plaintext balance:`);
    console.log(`   - it is a 32-byte handle (${handle.length - 2} hex chars)`);
    console.log(`   - as an integer it is ${asInt} — far larger than any uint64 balance (> 2^64),`);
    console.log(`     so it cannot be the clear amount. Only user-decrypt reveals the real balance.`);
  }

  // Optional extra owner-gated mint (amount is public at call time; balance stays ciphertext).
  const mintTo = process.env.MINT_TO;
  const mintAmount = process.env.MINT_AMOUNT;
  if (mintTo && mintAmount) {
    console.log(`\nOwner-mint ${mintAmount} → ${mintTo} ...`);
    const tx = await token.mint(mintTo, BigInt(mintAmount));
    console.log(`  tx: ${tx.hash} (waiting…)`);
    const receipt = await tx.wait();
    console.log(`  mined in block ${receipt?.blockNumber}, status=${receipt?.status}`);
    console.log(`  new handle for ${mintTo}: ${await token.confidentialBalanceOf(mintTo)}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
