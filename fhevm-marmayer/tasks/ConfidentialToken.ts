import { FhevmType } from "@fhevm/hardhat-plugin";
import { task } from "hardhat/config";
import type { TaskArguments } from "hardhat/types";

/**
 * Convenience Hardhat tasks for ConfidentialToken_marmayer (ERC-7984).
 *
 * These mirror the template's FHECounter tasks and work on both --network localhost
 * and --network sepolia. For the standalone, relayer-SDK-driven evidence flow see
 * scripts/confidential-{mint,transfer}-marmayer.ts and scripts/user-decrypt-marmayer.ts.
 *
 *   npx hardhat --network localhost deploy --tags ConfidentialToken
 *   npx hardhat --network localhost task:ct-address
 *   npx hardhat --network localhost task:ct-balance
 */

task("task:ct-address", "Prints the ConfidentialToken_marmayer address").setAction(async function (
  _args: TaskArguments,
  hre,
) {
  const dep = await hre.deployments.get("ConfidentialToken_marmayer");
  console.log("ConfidentialToken_marmayer address is " + dep.address);
});

/**
 * Reads confidentialBalanceOf(caller) — an opaque ciphertext handle — then user-decrypts it
 * (only works because ERC7984 granted the holder an ACL allowance over the handle).
 *
 *   npx hardhat --network localhost task:ct-balance
 *   npx hardhat --network sepolia   task:ct-balance --account 0xYourAddr
 */
task("task:ct-balance", "Reads + user-decrypts a ConfidentialToken balance")
  .addOptionalParam("address", "Optionally specify the token contract address")
  .addOptionalParam("account", "Account whose balance to decrypt (defaults to signer[0])")
  .setAction(async function (taskArguments: TaskArguments, hre) {
    const { ethers, deployments, fhevm } = hre;

    await fhevm.initializeCLIApi();

    const dep = taskArguments.address
      ? { address: taskArguments.address }
      : await deployments.get("ConfidentialToken_marmayer");
    console.log(`ConfidentialToken_marmayer: ${dep.address}`);

    const signers = await ethers.getSigners();
    const holder = signers[0];
    const account: string = taskArguments.account ?? holder.address;

    const token = await ethers.getContractAt("ConfidentialToken_marmayer", dep.address);

    const encryptedBalance = await token.confidentialBalanceOf(account);
    console.log(`Encrypted balance handle (on-chain ciphertext): ${encryptedBalance}`);

    if (encryptedBalance === ethers.ZeroHash) {
      console.log("clear balance   : 0 (uninitialized)");
      return;
    }

    const clear = await fhevm.userDecryptEuint(FhevmType.euint64, encryptedBalance, dep.address, holder);
    console.log(`Clear balance (only decryptable by the holder): ${clear}`);
  });
