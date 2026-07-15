import { expect } from "chai";
import { ethers } from "hardhat";
import {
  buildMerkleArtifact,
  type ClaimInput,
} from "../scripts/merkle-usdc-thomas0903";

const ONE_USDC = ethers.parseUnits("1", 6);

describe("UsdcMerkleAirdrop (Thomas)", () => {
  async function deploy(entries?: ClaimInput[]) {
    const [deployer, friend, relayer, third] = await ethers.getSigners();
    const claimEntries = entries ?? [
      { account: deployer.address, amount: "1" },
      { account: friend.address, amount: "1" },
    ];
    const artifact = buildMerkleArtifact(claimEntries);
    const usdc = await ethers.deployContract("MockUsdcThomas0903");
    const airdrop = await ethers.deployContract("UsdcMerkleAirdrop", [
      usdc.target,
      artifact.root,
      artifact.totalAllocation,
    ]);
    await usdc.mint(airdrop.target, artifact.totalAllocation);
    return { airdrop, artifact, usdc, deployer, friend, relayer, third };
  }

  it("stores the root and fixed six-decimal allocation", async () => {
    const { airdrop, artifact } = await deploy();

    expect(await airdrop.merkleRoot()).to.equal(artifact.root);
    expect(await airdrop.totalAllocation()).to.equal(2n * ONE_USDC);
    expect(await airdrop.claimedAmount()).to.equal(0n);
    expect(await airdrop.isClaimed(0)).to.equal(false);
  });

  it("lets any relayer claim for two different recipients", async () => {
    const { airdrop, artifact, usdc, relayer, deployer, friend } = await deploy();
    const first = artifact.claims[0];
    const second = artifact.claims[1];

    await expect(
      airdrop
        .connect(relayer)
        .claim(first.index, first.account, first.amount, first.proof)
    )
      .to.emit(airdrop, "Claimed")
      .withArgs(first.index, deployer.address, ONE_USDC);
    await expect(
      airdrop
        .connect(relayer)
        .claim(second.index, second.account, second.amount, second.proof)
    )
      .to.emit(airdrop, "Claimed")
      .withArgs(second.index, friend.address, ONE_USDC);

    expect(await usdc.balanceOf(deployer.address)).to.equal(ONE_USDC);
    expect(await usdc.balanceOf(friend.address)).to.equal(ONE_USDC);
    expect(await airdrop.claimedAmount()).to.equal(2n * ONE_USDC);
    expect(await airdrop.isClaimed(first.index)).to.equal(true);
    expect(await airdrop.isClaimed(second.index)).to.equal(true);
  });

  it("rejects a proof for a different leaf", async () => {
    const { airdrop, artifact } = await deploy();
    const first = artifact.claims[0];
    const second = artifact.claims[1];

    await expect(
      airdrop.claim(first.index, first.account, first.amount, second.proof)
    ).to.be.revertedWithCustomError(airdrop, "InvalidProof");
  });

  it("rejects a double claim for the same index", async () => {
    const { airdrop, artifact } = await deploy();
    const first = artifact.claims[0];

    await airdrop.claim(first.index, first.account, first.amount, first.proof);
    await expect(
      airdrop.claim(first.index, first.account, first.amount, first.proof)
    )
      .to.be.revertedWithCustomError(airdrop, "AlreadyClaimed")
      .withArgs(first.index);
  });

  it("rejects claims that exceed the immutable total allocation", async () => {
    const { artifact, usdc, deployer, friend } = await deploy();
    const restricted = await ethers.deployContract("UsdcMerkleAirdrop", [
      usdc.target,
      artifact.root,
      ONE_USDC,
    ]);
    await usdc.mint(restricted.target, 2n * ONE_USDC);

    const first = artifact.claims[0];
    const second = artifact.claims[1];
    await restricted.claim(first.index, first.account, first.amount, first.proof);
    await expect(
      restricted.claim(second.index, second.account, second.amount, second.proof)
    )
      .to.be.revertedWithCustomError(restricted, "OverAllocation")
      .withArgs(ONE_USDC, ONE_USDC, ONE_USDC);

    expect(await usdc.balanceOf(deployer.address)).to.equal(ONE_USDC);
    expect(await usdc.balanceOf(friend.address)).to.equal(0n);
  });

  it("builds proofs for an odd-sized future recipient list", async () => {
    const [relayer, first, second, third, fourth, fifth] =
      await ethers.getSigners();
    const entries = [
      { account: first.address, amount: "0.10" },
      { account: second.address, amount: "0.20" },
      { account: third.address, amount: "0.30" },
      { account: fourth.address, amount: "0.15" },
      { account: fifth.address, amount: "0.25" },
    ];
    const { airdrop, artifact, usdc } = await deploy(entries);

    expect(artifact.claims).to.have.length(5);
    expect(artifact.totalAllocation).to.equal(ONE_USDC.toString());
    expect(artifact.claims.every((claim) => claim.proof.length > 0)).to.equal(
      true
    );

    for (const claim of artifact.claims) {
      await airdrop
        .connect(relayer)
        .claim(claim.index, claim.account, claim.amount, claim.proof);
    }
    for (const [recipient, amount] of [
      [first, "0.10"],
      [second, "0.20"],
      [third, "0.30"],
      [fourth, "0.15"],
      [fifth, "0.25"],
    ] as const) {
      expect(await usdc.balanceOf(recipient.address)).to.equal(
        ethers.parseUnits(amount, 6)
      );
    }
  });
});
