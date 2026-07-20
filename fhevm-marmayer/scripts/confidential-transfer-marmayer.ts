/**
 * confidential-transfer-marmayer.ts — ONE confidential transfer between two addresses (live Sepolia).
 *
 * The transfer amount is encrypted CLIENT-SIDE with the Zama relayer SDK (never sent in the clear),
 * then submitted as an external ciphertext + zero-knowledge input proof to ERC-7984's
 * confidentialTransfer(to, externalEuint64, inputProof). The amount is hidden even from an observer
 * of the transaction calldata (only the ciphertext handle + proof appear on-chain).
 *
 * Run:
 *   PRIVATE_KEY=0x...            # the SENDER / current holder (funded)
 *   SEPOLIA_RPC_URL=https://...
 *   TOKEN_ADDRESS=0x...
 *   RECIPIENT_ADDRESS=0x...      # the counterparty receiving the encrypted amount
 *   TRANSFER_AMOUNT=250000       # clear amount to encrypt & send (default 250000)
 *     npx hardhat run --network sepolia scripts/confidential-transfer-marmayer.ts
 */
import { ethers } from "hardhat";
import hre from "hardhat";
import { makeRelayerInstance, requireEnv, resolveTokenAddress } from "./_shared-marmayer";

async function main() {
  const tokenAddress = await resolveTokenAddress(hre);
  const recipient = requireEnv("RECIPIENT_ADDRESS");
  const amount = BigInt(process.env.TRANSFER_AMOUNT ?? "250000");

  const [sender] = await ethers.getSigners();
  const token = await ethers.getContractAt("ConfidentialToken_marmayer", tokenAddress, sender);

  console.log(`ConfidentialToken_marmayer : ${tokenAddress}`);
  console.log(`Sender (holder)            : ${sender.address}`);
  console.log(`Recipient                  : ${recipient}`);
  console.log(`Transfer amount (clear, encrypted before send): ${amount}`);

  console.log(`\nBalances BEFORE (ciphertext handles):`);
  console.log(`  sender    : ${await token.confidentialBalanceOf(sender.address)}`);
  console.log(`  recipient : ${await token.confidentialBalanceOf(recipient)}`);

  // 1. Encrypt the amount client-side, bound to (contract, sender). Produces a handle + input proof.
  const instance = await makeRelayerInstance();
  const input = instance.createEncryptedInput(tokenAddress, sender.address);
  input.add64(amount);
  const enc = await input.encrypt();
  console.log(`\nEncrypted input built. handle=${ethers.hexlify(enc.handles[0])}`);
  console.log(`inputProof length: ${enc.inputProof.length} bytes`);

  // 2. Submit the confidential transfer (external ciphertext overload).
  const tx = await token["confidentialTransfer(address,bytes32,bytes)"](
    recipient,
    enc.handles[0],
    enc.inputProof,
  );
  console.log(`\nconfidentialTransfer tx: ${tx.hash} (waiting…)`);
  const receipt = await tx.wait();
  console.log(`  mined in block ${receipt?.blockNumber}, status=${receipt?.status}, gasUsed=${receipt?.gasUsed}`);

  console.log(`\nBalances AFTER (still ciphertext — decrypt with user-decrypt-marmayer.ts):`);
  console.log(`  sender    : ${await token.confidentialBalanceOf(sender.address)}`);
  console.log(`  recipient : ${await token.confidentialBalanceOf(recipient)}`);
  console.log(`\n✅ Confidential transfer complete. Record tx hash ${tx.hash} in the evidence file.`);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
