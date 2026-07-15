import "dotenv/config";
import { readFileSync } from "node:fs";
import {
  Contract,
  JsonRpcProvider,
  Wallet,
  getAddress,
} from "ethers";
import type { MerkleArtifact } from "./merkle-usdc-thomas0903";

const AirdropAbi = [
  "function token() view returns (address)",
  "function merkleRoot() view returns (bytes32)",
  "function totalAllocation() view returns (uint256)",
  "function isClaimed(uint256) view returns (bool)",
  "function claim(uint256,address,uint256,bytes32[])",
];
const Erc20Abi = [
  "function balanceOf(address) view returns (uint256)",
  "function transfer(address,uint256) returns (bool)",
];

async function main(): Promise<void> {
  const address = getAddress(
    process.argv[2] ?? "0x251Ffd6B7BB23604480750Fa13c5e57BA4de3EbE"
  );
  const artifact = JSON.parse(
    readFileSync(
      process.env.USDC_CLAIMS_ARTIFACT ??
        "scripts/data/usdc-claims-thomas0903.proofs.json",
      "utf8"
    )
  ) as MerkleArtifact;
  const rpcUrl = process.env.SEPOLIA_RPC_URL;
  const privateKey = process.env.PRIVATE_KEY;
  if (!rpcUrl) throw new Error("SEPOLIA_RPC_URL is required");
  if (!privateKey) throw new Error("PRIVATE_KEY is required");

  const provider = new JsonRpcProvider(rpcUrl);
  const signer = new Wallet(privateKey, provider);
  const airdrop = new Contract(address, AirdropAbi, signer);
  const tokenAddress = getAddress(await airdrop.token());
  const expectedToken = getAddress(artifact.token);
  if (tokenAddress !== expectedToken) {
    throw new Error(`airdrop token mismatch: ${tokenAddress}`);
  }
  if ((await airdrop.merkleRoot()) !== artifact.root) {
    throw new Error("airdrop Merkle root does not match the committed artifact");
  }

  const totalAllocation = BigInt(artifact.totalAllocation);
  const token = new Contract(tokenAddress, Erc20Abi, signer);
  const contractBalanceBefore = BigInt(await token.balanceOf(address));
  if (contractBalanceBefore < totalAllocation) {
    const fundingAmount = totalAllocation - contractBalanceBefore;
    const fundingTx = await token.getFunction("transfer")(address, fundingAmount);
    const fundingReceipt = await fundingTx.wait();
    console.log(
      JSON.stringify({
        type: "funding",
        hash: fundingReceipt?.hash ?? fundingTx.hash,
        amount: fundingAmount.toString(),
        amountUsdc: Number(fundingAmount) / 1_000_000,
      })
    );
  }

  for (const claim of artifact.claims) {
    if (await airdrop.isClaimed(claim.index)) {
      console.log(JSON.stringify({ type: "claim", index: claim.index, skipped: true }));
      continue;
    }

    const claimFunction = airdrop.getFunction("claim");
    await claimFunction.staticCall(
      claim.index,
      claim.account,
      claim.amount,
      claim.proof
    );
    const claimTx = await claimFunction(
      claim.index,
      claim.account,
      claim.amount,
      claim.proof
    );
    const claimReceipt = await claimTx.wait();
    console.log(
      JSON.stringify({
        type: "claim",
        index: claim.index,
        account: claim.account,
        amount: claim.amount,
        amountUsdc: claim.amountUsdc,
        hash: claimReceipt?.hash ?? claimTx.hash,
      })
    );
  }

  console.log(
    JSON.stringify({
      type: "complete",
      signer: signer.address,
      airdrop: address,
      token: tokenAddress,
      totalAllocation: totalAllocation.toString(),
      contractBalanceAfter: (await token.balanceOf(address)).toString(),
    })
  );
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
