/**
 * Live Sepolia demo for UsdcEscrow_sejmasijaric.
 *
 * Uses a macOS Keychain entry instead of a plaintext private key.
 *
 * Required environment variables:
 *   ESCROW_ADDRESS, USDC_ADDRESS, SELLER_ADDRESS, ARBITER_ADDRESS
 * Optional:
 *   EXPECTED_BUYER_ADDRESS, KEYCHAIN_SERVICE, ESCROW_AMOUNT_USDC
 */
import { execFileSync } from "child_process";
import { ethers } from "ethers";
import "dotenv/config";

const PUBLIC_SEPOLIA_RPC = "https://ethereum-sepolia-rpc.publicnode.com";

async function main() {
  const escrowAddress = process.env.ESCROW_ADDRESS;
  const usdcAddress = process.env.USDC_ADDRESS;
  const sellerAddress = process.env.SELLER_ADDRESS;
  const arbiterAddress = process.env.ARBITER_ADDRESS;
  if (!escrowAddress || !usdcAddress || !sellerAddress || !arbiterAddress) {
    throw new Error(
      "Set ESCROW_ADDRESS, USDC_ADDRESS, SELLER_ADDRESS, and ARBITER_ADDRESS"
    );
  }

  const configuredRpc = process.env.SEPOLIA_RPC_URL || "";
  const rpc = configuredRpc.includes("YOUR_KEY") ? PUBLIC_SEPOLIA_RPC : configuredRpc || PUBLIC_SEPOLIA_RPC;
  const provider = new ethers.JsonRpcProvider(rpc);
  const keychainService = process.env.KEYCHAIN_SERVICE || "eth-deployer-sejmasijaric";
  const privateKey = execFileSync(
    "security",
    ["find-generic-password", "-s", keychainService, "-w"],
    { encoding: "utf8" }
  ).trim();
  const buyer = new ethers.Wallet(privateKey, provider);
  const expectedBuyer = process.env.EXPECTED_BUYER_ADDRESS;
  if (expectedBuyer && buyer.address.toLowerCase() !== expectedBuyer.toLowerCase()) {
    throw new Error(`Wrong Keychain signer: expected ${expectedBuyer}, got ${buyer.address}`);
  }

  const amount = ethers.parseUnits(process.env.ESCROW_AMOUNT_USDC || "1", 6);
  const usdc = new ethers.Contract(
    usdcAddress,
    [
      "function approve(address spender,uint256 amount) returns (bool)",
      "function balanceOf(address account) view returns (uint256)",
    ],
    buyer
  );
  const escrow = new ethers.Contract(
    escrowAddress,
    [
      "function nextEscrowId() view returns (uint256)",
      "function deposit(address seller,address arbiter,uint256 amount,uint256 deadline) returns (uint256)",
      "function release(uint256 escrowId)",
      "function escrows(uint256 escrowId) view returns (address buyer,address seller,address arbiter,uint256 amount,uint256 deadline,uint8 status)",
    ],
    buyer
  );
  const latestBlock = await provider.getBlock("latest");
  if (!latestBlock) throw new Error("Could not read latest Sepolia block");
  const deadline = latestBlock.timestamp + 3600;
  const escrowId = await escrow.nextEscrowId();

  const buyerBalance = await usdc.balanceOf(buyer.address);
  if (buyerBalance < amount) {
    throw new Error(`Insufficient USDC: have ${buyerBalance}, need ${amount}`);
  }
  console.log("buyer:", buyer.address);
  console.log("seller:", sellerAddress);
  console.log("arbiter:", arbiterAddress);
  console.log("buyer USDC before:", ethers.formatUnits(buyerBalance, 6));

  const approveTx = await usdc.approve(escrowAddress, amount);
  await approveTx.wait();
  console.log("approve tx:", approveTx.hash);

  const depositTx = await escrow.deposit(sellerAddress, arbiterAddress, amount, deadline);
  await depositTx.wait();
  console.log("deposit tx:", depositTx.hash);
  console.log("escrow id:", escrowId.toString());

  const releaseTx = await escrow.release(escrowId);
  await releaseTx.wait();
  console.log("release tx:", releaseTx.hash);
  const record = await escrow.escrows(escrowId);
  console.log("final escrow status (Released = 1):", record.status.toString());
  console.log("seller USDC after:", ethers.formatUnits(await usdc.balanceOf(sellerAddress), 6));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
