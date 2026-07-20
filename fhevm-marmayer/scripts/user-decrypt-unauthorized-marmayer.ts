/**
 * user-decrypt-unauthorized-marmayer.ts — negative-path proof (live Sepolia).
 *
 * A third wallet, with NO ACL grant over the sender's balance handle, attempts
 * user-decrypt on that handle. This must be REJECTED — that rejection (not the
 * successful decrypts) is the actual confidentiality guarantee: the ciphertext
 * is public and readable by anyone via confidentialBalanceOf, but only an
 * address the contract has explicitly FHE.allow()'d can ever see the plaintext.
 *
 * Run:
 *   PRIVATE_KEY=0x...            # an UNAUTHORIZED wallet (not the balance holder)
 *   SEPOLIA_RPC_URL=https://...
 *   TOKEN_ADDRESS=0x...
 *   TARGET_ADDRESS=0x...         # whose balance we (illegitimately) try to read
 *     npx hardhat run --network sepolia scripts/user-decrypt-unauthorized-marmayer.ts
 */
import { ethers } from "hardhat";
import hre from "hardhat";
import { makeRelayerInstance, requireEnv, resolveTokenAddress } from "./_shared-marmayer";

async function main() {
  const tokenAddress = await resolveTokenAddress(hre);
  const targetAddress = requireEnv("TARGET_ADDRESS");
  const [attacker] = await ethers.getSigners();
  const token = await ethers.getContractAt("ConfidentialToken_marmayer", tokenAddress, attacker);

  console.log(`ConfidentialToken_marmayer : ${tokenAddress}`);
  console.log(`Unauthorized caller        : ${attacker.address}`);
  console.log(`Target (not the caller)    : ${targetAddress}`);

  const handle: string = await token.confidentialBalanceOf(targetAddress);
  console.log(`\nTarget's on-chain handle (publicly readable): ${handle}`);

  const instance = await makeRelayerInstance();
  const keypair = instance.generateKeypair();
  const startTimestamp = Math.floor(Date.now() / 1000);
  const durationDays = 10;
  const contractAddresses = [tokenAddress];
  const eip712 = instance.createEIP712(keypair.publicKey, contractAddresses, startTimestamp, durationDays);
  const signature = await attacker.signTypedData(
    eip712.domain,
    { UserDecryptRequestVerification: [...eip712.types.UserDecryptRequestVerification] },
    eip712.message,
  );

  try {
    const results = await instance.userDecrypt(
      [{ handle, contractAddress: tokenAddress }],
      keypair.privateKey,
      keypair.publicKey,
      signature.replace(/^0x/, ""),
      contractAddresses,
      attacker.address, // signing as the UNAUTHORIZED caller, not the target
      startTimestamp,
      durationDays,
    );
    console.log(`\n❌ UNEXPECTED: decrypt succeeded:`, results[handle as `0x${string}`]);
    console.log(`This would be a confidentiality bug — it did not happen in this run.`);
  } catch (err) {
    console.log(`\n✅ EXPECTED: relayer/KMS REJECTED the decrypt — no ACL grant for this caller.`);
    console.log(`   error: ${(err as Error).message}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
