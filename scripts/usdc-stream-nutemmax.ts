import { ethers } from "ethers";

const RPC =
  process.env.SEPOLIA_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com";
const PRIVATE_KEY = process.env.PRIVATE_KEY;
const STREAM = process.env.USDC_STREAM_ADDRESS;
const PAYEE = process.env.USDC_STREAM_PAYEE;
const AMOUNT = process.env.USDC_STREAM_AMOUNT || "1";
const DURATION_SECONDS = BigInt(process.env.USDC_STREAM_DURATION_SECONDS || "600");

const USDC = "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238";
const usdcAbi = [
  "function decimals() view returns (uint8)",
  "function balanceOf(address) view returns (uint256)",
  "function allowance(address,address) view returns (uint256)",
  "function approve(address,uint256) returns (bool)",
];
const streamAbi = [
  "function createStream(address,uint256,uint64,uint64) returns (uint256)",
  "function withdraw(uint256)",
  "function cancelStream(uint256)",
  "function nextStreamId() view returns (uint256)",
  "function streams(uint256) view returns (address payer,address payee,uint256 totalAmount,uint256 withdrawnAmount,uint64 startTime,uint64 endTime,uint8 status)",
  "function withdrawableAmount(uint256) view returns (uint256)",
];

function requireEnv(value: string | undefined, name: string) {
  if (!value) throw new Error(`${name} is required`);
  return value;
}

async function main() {
  const command = process.argv[2] || "status";
  const provider = new ethers.JsonRpcProvider(RPC);
  const wallet = PRIVATE_KEY ? new ethers.Wallet(PRIVATE_KEY, provider) : undefined;
  const signerOrProvider = wallet || provider;
  const usdc = new ethers.Contract(USDC, usdcAbi, signerOrProvider);
  const streamAddress = requireEnv(STREAM, "USDC_STREAM_ADDRESS");
  const stream = new ethers.Contract(streamAddress, streamAbi, signerOrProvider);

  if (command === "create") {
    if (!wallet) throw new Error("PRIVATE_KEY is required for create");
    const payee = requireEnv(PAYEE, "USDC_STREAM_PAYEE");
    const amount = ethers.parseUnits(AMOUNT, 6);
    const now = BigInt((await provider.getBlock("latest"))!.timestamp);
    const startTime = now + 60n;
    const endTime = startTime + DURATION_SECONDS;
    const streamId = await stream.nextStreamId();

    const allowance = await usdc.allowance(wallet.address, streamAddress);
    if (allowance < amount) {
      const approveTx = await usdc.approve(streamAddress, amount);
      console.log("approve tx:", approveTx.hash);
      await approveTx.wait();
    }

    const tx = await stream.createStream(payee, amount, startTime, endTime);
    console.log("createStream tx:", tx.hash);
    await tx.wait();
    console.log("stream id:", streamId.toString());
    console.log("start:", startTime.toString());
    console.log("end:", endTime.toString());
    return;
  }

  const streamId = BigInt(process.env.USDC_STREAM_ID || "0");

  if (command === "withdraw") {
    if (!wallet) throw new Error("PRIVATE_KEY is required for withdraw");
    const tx = await stream.withdraw(streamId);
    console.log("withdraw tx:", tx.hash);
    await tx.wait();
  } else if (command === "cancel") {
    if (!wallet) throw new Error("PRIVATE_KEY is required for cancel");
    const tx = await stream.cancelStream(streamId);
    console.log("cancel tx:", tx.hash);
    await tx.wait();
  }

  const record = await stream.streams(streamId);
  const withdrawable = await stream.withdrawableAmount(streamId).catch(() => 0n);
  console.log("stream id:", streamId.toString());
  console.log("payer:", record.payer);
  console.log("payee:", record.payee);
  console.log("total:", ethers.formatUnits(record.totalAmount, 6), "USDC");
  console.log("withdrawn:", ethers.formatUnits(record.withdrawnAmount, 6), "USDC");
  console.log("withdrawable:", ethers.formatUnits(withdrawable, 6), "USDC");
  console.log("status:", Number(record.status) === 0 ? "Active" : "Cancelled");
}

main().catch((error) => {
  console.error(error.shortMessage || error.message || error);
  process.exit(1);
});
