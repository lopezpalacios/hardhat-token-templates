/**
 * Proves that @thomas0903 cannot call owner-only mint on the shared ERC-20.
 * Uses eth_call via staticCall, so no transaction is broadcast and no gas is spent.
 *
 * Usage:
 *   PRIVATE_KEY=$(security find-generic-password -s eth-deployer -w) \
 *     npx ts-node scripts/negative-test-thomas0903.ts
 */
import { ethers } from "ethers";

const RPC =
  process.env.SEPOLIA_RPC_URL ||
  "https://ethereum-sepolia-rpc.publicnode.com";
const ERC20 = "0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58";

const abi = [
  "function owner() view returns (address)",
  "function mint(address,uint256)",
  "error OwnableUnauthorizedAccount(address account)",
];

type RevertError = {
  data?: string;
  info?: { error?: { data?: string } };
};

async function main() {
  const privateKey = process.env.PRIVATE_KEY;
  if (!privateKey) {
    throw new Error("PRIVATE_KEY must be injected at runtime");
  }

  const provider = new ethers.JsonRpcProvider(RPC);
  const signer = new ethers.Wallet(privateKey, provider);
  const token = new ethers.Contract(ERC20, abi, signer);
  const owner = ethers.getAddress((await token.owner()) as string);

  if (owner === signer.address) {
    throw new Error("negative test signer unexpectedly owns the shared ERC-20");
  }

  try {
    await token.mint.staticCall(signer.address, 1n);
  } catch (error) {
    const revert = error as RevertError;
    const data = revert.data || revert.info?.error?.data;
    const parsed = data ? token.interface.parseError(data) : null;

    if (parsed?.name !== "OwnableUnauthorizedAccount") {
      throw error;
    }

    console.log("Expected revert captured (read-only staticCall):");
    console.log(`contract: ${ERC20}`);
    console.log(`owner: ${owner}`);
    console.log(`caller: ${signer.address}`);
    console.log(`error: ${parsed.name}(${parsed.args[0]})`);
    return;
  }

  throw new Error("restricted mint unexpectedly succeeded");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
