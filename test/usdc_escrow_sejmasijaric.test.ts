import { expect } from "chai";
import { ethers } from "hardhat";
import { time } from "@nomicfoundation/hardhat-network-helpers";

describe("UsdcEscrow_sejmasijaric", () => {
  const USDC = (amount: string) => ethers.parseUnits(amount, 6);

  async function deployFixture() {
    const [buyer, seller, arbiter, outsider] = await ethers.getSigners();
    const usdc = await ethers.deployContract("MockUsdc_sejmasijaric");
    const escrow = await ethers.deployContract("UsdcEscrow_sejmasijaric", [
      await usdc.getAddress(),
    ]);
    await usdc.mint(buyer.address, USDC("40"));

    return { buyer, seller, arbiter, outsider, usdc, escrow };
  }

  async function depositOneUsdc() {
    const fixture = await deployFixture();
    const { buyer, seller, arbiter, usdc, escrow } = fixture;
    const amount = USDC("1");
    const deadline = (await time.latest()) + 3600;
    await usdc.connect(buyer).approve(await escrow.getAddress(), amount);
    await escrow.connect(buyer).deposit(seller.address, arbiter.address, amount, deadline);

    return { ...fixture, amount, deadline, escrowId: 0n };
  }

  it("pulls approved six-decimal USDC and records the escrow", async () => {
    const { buyer, seller, arbiter, usdc, escrow } = await deployFixture();
    const amount = USDC("1");
    const deadline = (await time.latest()) + 3600;
    await usdc.connect(buyer).approve(await escrow.getAddress(), amount);

    await expect(escrow.connect(buyer).deposit(seller.address, arbiter.address, amount, deadline))
      .to.emit(escrow, "Deposited")
      .withArgs(0n, buyer.address, seller.address, arbiter.address, amount, deadline);

    expect(await usdc.balanceOf(await escrow.getAddress())).to.equal(amount);
    expect(await escrow.nextEscrowId()).to.equal(1n);
    expect(await escrow.escrows(0n)).to.deep.equal([
      buyer.address,
      seller.address,
      arbiter.address,
      amount,
      deadline,
      0n,
    ]);
  });

  it("lets the buyer release funds to the seller", async () => {
    const { buyer, seller, usdc, escrow, amount, escrowId } = await depositOneUsdc();

    await expect(escrow.connect(buyer).release(escrowId))
      .to.emit(escrow, "Released")
      .withArgs(escrowId, buyer.address, seller.address, amount);

    expect(await usdc.balanceOf(seller.address)).to.equal(amount);
    expect((await escrow.escrows(escrowId)).status).to.equal(1n);
  });

  it("lets the arbiter release funds to the seller", async () => {
    const { seller, arbiter, usdc, escrow, amount, escrowId } = await depositOneUsdc();
    await escrow.connect(arbiter).release(escrowId);
    expect(await usdc.balanceOf(seller.address)).to.equal(amount);
  });

  it("lets the buyer refund after the deadline", async () => {
    const { buyer, usdc, escrow, amount, deadline, escrowId } = await depositOneUsdc();
    await time.increaseTo(deadline);

    await expect(escrow.connect(buyer).refund(escrowId))
      .to.emit(escrow, "Refunded")
      .withArgs(escrowId, buyer.address, amount);

    expect(await usdc.balanceOf(buyer.address)).to.equal(USDC("40"));
    expect((await escrow.escrows(escrowId)).status).to.equal(2n);
  });

  it("reverts a deposit without sufficient approval", async () => {
    const { seller, arbiter, usdc, escrow } = await deployFixture();
    const deadline = (await time.latest()) + 3600;
    await expect(
      escrow.deposit(seller.address, arbiter.address, USDC("1"), deadline)
    ).to.be.revertedWithCustomError(usdc, "ERC20InsufficientAllowance");
  });

  it("reverts release by an unrelated caller", async () => {
    const { outsider, escrow, escrowId } = await depositOneUsdc();
    await expect(escrow.connect(outsider).release(escrowId))
      .to.be.revertedWithCustomError(escrow, "UnauthorizedRelease")
      .withArgs(outsider.address);
  });

  it("reverts refund by anyone other than the buyer", async () => {
    const { seller, escrow, deadline, escrowId } = await depositOneUsdc();
    await time.increaseTo(deadline);
    await expect(escrow.connect(seller).refund(escrowId))
      .to.be.revertedWithCustomError(escrow, "UnauthorizedRefund")
      .withArgs(seller.address);
  });

  it("reverts a refund before the deadline", async () => {
    const { buyer, escrow, deadline, escrowId } = await depositOneUsdc();
    await expect(escrow.connect(buyer).refund(escrowId))
      .to.be.revertedWithCustomError(escrow, "RefundTooEarly");
  });

  it("reverts a second finalization", async () => {
    const { buyer, arbiter, escrow, deadline, escrowId } = await depositOneUsdc();
    await escrow.connect(arbiter).release(escrowId);
    await expect(escrow.connect(buyer).release(escrowId))
      .to.be.revertedWithCustomError(escrow, "EscrowNotActive")
      .withArgs(escrowId);
    await time.increaseTo(deadline);
    await expect(escrow.connect(buyer).refund(escrowId))
      .to.be.revertedWithCustomError(escrow, "EscrowNotActive")
      .withArgs(escrowId);
  });

  it("rejects zero addresses, zero amount, and expired deadlines", async () => {
    const { seller, arbiter, escrow } = await deployFixture();
    const deadline = (await time.latest()) + 3600;

    await expect(
      ethers.deployContract("UsdcEscrow_sejmasijaric", [ethers.ZeroAddress])
    ).to.be.revertedWithCustomError(escrow, "ZeroAddress");
    await expect(
      escrow.deposit(ethers.ZeroAddress, arbiter.address, USDC("1"), deadline)
    ).to.be.revertedWithCustomError(escrow, "ZeroAddress");
    await expect(
      escrow.deposit(seller.address, ethers.ZeroAddress, USDC("1"), deadline)
    ).to.be.revertedWithCustomError(escrow, "ZeroAddress");
    await expect(
      escrow.deposit(seller.address, arbiter.address, 0n, deadline)
    ).to.be.revertedWithCustomError(escrow, "ZeroAmount");

    const now = await time.latest();
    await expect(
      escrow.deposit(seller.address, arbiter.address, USDC("1"), now)
    ).to.be.revertedWithCustomError(escrow, "InvalidDeadline");
  });

  it("reverts operations for an unknown escrow id", async () => {
    const { escrow } = await deployFixture();
    await expect(escrow.release(99n))
      .to.be.revertedWithCustomError(escrow, "EscrowNotActive")
      .withArgs(99n);
    await expect(escrow.refund(99n))
      .to.be.revertedWithCustomError(escrow, "EscrowNotActive")
      .withArgs(99n);
  });
});
