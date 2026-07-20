/**
 * Shared helpers for the ConfidentialToken_marmayer live-Sepolia evidence scripts.
 *
 * These scripts are meant to be run with the funded deployer wallet via:
 *   PRIVATE_KEY=0x... SEPOLIA_RPC_URL=https://... TOKEN_ADDRESS=0x... \
 *     npx hardhat run --network sepolia scripts/<name>-marmayer.ts
 *
 * No secrets are hardcoded — everything comes from process.env.
 */
import { createInstance, SepoliaConfig, type FhevmInstance } from "@zama-fhe/relayer-sdk/node";
import type { HardhatRuntimeEnvironment } from "hardhat/types";

export function requireEnv(name: string): string {
  const v = process.env[name];
  if (!v) {
    throw new Error(
      `Missing required env var ${name}. See evidence/marmayer/zama-confidential-token.md ` +
        `("How to run live on Sepolia") for the full command.`,
    );
  }
  return v;
}

/** Resolve the deployed token address from TOKEN_ADDRESS, or hardhat-deploy artifacts. */
export async function resolveTokenAddress(hre: HardhatRuntimeEnvironment): Promise<string> {
  if (process.env.TOKEN_ADDRESS) return process.env.TOKEN_ADDRESS;
  try {
    const dep = await hre.deployments.get("ConfidentialToken_marmayer");
    return dep.address;
  } catch {
    throw new Error("Set TOKEN_ADDRESS=0x... (or run `hardhat deploy` first so the artifact exists).");
  }
}

/** Create a Zama relayer-SDK instance wired to Sepolia + the caller's RPC. */
export async function makeRelayerInstance(): Promise<FhevmInstance> {
  const rpc = requireEnv("SEPOLIA_RPC_URL");
  return createInstance({ ...SepoliaConfig, network: rpc });
}

export function short(hex: string): string {
  return hex.length > 20 ? `${hex.slice(0, 10)}…${hex.slice(-8)}` : hex;
}
