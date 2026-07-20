/**
 * user-decrypt-marmayer.ts — prove only the holder can read their own encrypted balance (live Sepolia).
 *
 * Full Zama relayer-SDK user-decryption flow:
 *   1. read confidentialBalanceOf(caller) — an on-chain ciphertext handle;
 *   2. generate an ephemeral keypair;
 *   3. build an EIP-712 UserDecryptRequestVerification message and sign it with the caller's wallet;
 *   4. call instance.userDecrypt(...) — the relayer + KMS check the ACL grant and return the plaintext
 *      re-encrypted to the ephemeral public key, which the SDK decrypts locally.
 *
 * This only succeeds because ERC-7984 granted the caller an ACL allowance over their balance handle
 * (in _update on mint/transfer). A third party, lacking that grant, gets a rejection — that is the
 * privacy proof: the ciphertext is public, but the plaintext is not.
 *
 * Run:
 *   PRIVATE_KEY=0x...            # the balance HOLDER (only they can decrypt their own balance)
 *   SEPOLIA_RPC_URL=https://...
 *   TOKEN_ADDRESS=0x...
 *     npx hardhat run --network sepolia scripts/user-decrypt-marmayer.ts
 */
import { ethers } from "hardhat";
import hre from "hardhat";
import { makeRelayerInstance, resolveTokenAddress } from "./_shared-marmayer";

async function main() {
  const tokenAddress = await resolveTokenAddress(hre);
  const [holder] = await ethers.getSigners();
  const token = await ethers.getContractAt("ConfidentialToken_marmayer", tokenAddress, holder);

  console.log(`ConfidentialToken_marmayer : ${tokenAddress}`);
  console.log(`Holder (caller)            : ${holder.address}`);

  // 1. Read the on-chain ciphertext handle.
  const handle: string = await token.confidentialBalanceOf(holder.address);
  console.log(`\nOn-chain balance handle (ciphertext): ${handle}`);
  if (handle === ethers.ZeroHash) {
    console.log("Balance handle is bytes32(0) — nothing to decrypt for this address.");
    return;
  }

  const instance = await makeRelayerInstance();

  // 2. Ephemeral keypair for this decryption session.
  const keypair = instance.generateKeypair();

  // 3. EIP-712 authorization, signed by the holder's wallet.
  const startTimestamp = Math.floor(Date.now() / 1000);
  const durationDays = 10;
  const contractAddresses = [tokenAddress];
  const eip712 = instance.createEIP712(keypair.publicKey, contractAddresses, startTimestamp, durationDays);

  const signature = await holder.signTypedData(
    eip712.domain,
    { UserDecryptRequestVerification: [...eip712.types.UserDecryptRequestVerification] },
    eip712.message,
  );

  // 4. Ask the relayer/KMS to user-decrypt (ACL-gated).
  const results = await instance.userDecrypt(
    [{ handle, contractAddress: tokenAddress }],
    keypair.privateKey,
    keypair.publicKey,
    signature.replace(/^0x/, ""),
    contractAddresses,
    holder.address,
    startTimestamp,
    durationDays,
  );

  const clear = results[handle as `0x${string}`];
  console.log(`\n✅ user-decrypt succeeded (ACL grant present for the holder).`);
  console.log(`   ciphertext handle : ${handle}`);
  console.log(`   DECRYPTED balance : ${clear}`);
  console.log(`\nA third party without an ACL grant over this handle would get a rejection here —`);
  console.log(`that asymmetry is the confidentiality guarantee.`);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
