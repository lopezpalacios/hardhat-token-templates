import { DeployFunction } from "hardhat-deploy/types";
import { HardhatRuntimeEnvironment } from "hardhat/types";

/**
 * Deploys ConfidentialToken_marmayer (ERC-7984).
 *
 * The deployer becomes both the initial owner and the recipient of an initial
 * encrypted mint. The clear initial-mint amount is read from env var
 * INITIAL_MINT (default 1_000_000). It is trivially-encrypted on-chain in the
 * constructor via FHE.asEuint64 — the resulting stored balance is a ciphertext
 * handle, not a plaintext number.
 *
 * Localhost:  npx hardhat --network localhost deploy --tags ConfidentialToken
 * Sepolia:    PRIVATE_KEY=0x... SEPOLIA_RPC_URL=https://... \
 *               npx hardhat --network sepolia deploy --tags ConfidentialToken
 */
const func: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  const { deploy } = hre.deployments;

  const initialMint = BigInt(process.env.INITIAL_MINT ?? "1000000");

  const deployed = await deploy("ConfidentialToken_marmayer", {
    from: deployer,
    args: [deployer, initialMint],
    log: true,
  });

  console.log(`ConfidentialToken_marmayer deployed at: ${deployed.address}`);
  console.log(`  initial owner   : ${deployer}`);
  console.log(`  initial mint     : ${initialMint} (encrypted on-chain as euint64)`);
};

export default func;
func.id = "deploy_confidential_token_marmayer";
func.tags = ["ConfidentialToken"];
