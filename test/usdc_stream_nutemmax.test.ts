import { expect } from "chai";
import { ethers } from "hardhat";
import { time } from "@nomicfoundation/hardhat-network-helpers";

describe("UsdcStream_nutemmax", () => {
  const USDC = (amount: string) => ethers.parseUnits(amount, 6);

  async function deployFixture() {
    const [payer, payee, outsider] = await ethers.getSigners();
    const usdc = await ethers.deployContract("MockUsdc_nutemmax");
    const stream = await ethers.deployContract("UsdcStream_nutemmax", [
      await usdc.getAddress(),
    ]);
    await usdc.mint(payer.address, USDC("100"));
    return { payer, payee, outsider, usdc, stream };
  }

  async function createTenUsdcStream() {
    const fixture = await deployFixture();
    const { payer, payee, usdc, stream } = fixture;
    const totalAmount = USDC("10");
    const startTime = BigInt((await time.latest()) + 60);
    const endTime = startTime + 600n;

    await usdc.connect(payer).approve(await stream.getAddress(), totalAmount);
    await stream.connect(payer).createStream(payee.address, totalAmount, startTime, endTime);

    return { ...fixture, streamId: 0n, totalAmount, startTime, endTime };
  }

  it("escrows USDC and records a new stream", async () => {
    const { payer, payee, usdc, stream } = await deployFixture();
    const totalAmount = USDC("10");
    const startTime = BigInt((await time.latest()) + 60);
    const endTime = startTime + 600n;

    await usdc.connect(payer).approve(await stream.getAddress(), totalAmount);

    await expect(stream.connect(payer).createStream(payee.address, totalAmount, startTime, endTime))
      .to.emit(stream, "StreamCreated")
      .withArgs(0n, payer.address, payee.address, totalAmount, startTime, endTime);

    expect(await usdc.balanceOf(await stream.getAddress())).to.equal(totalAmount);
    expect(await stream.nextStreamId()).to.equal(1n);
    expect(await stream.streams(0n)).to.deep.equal([
      payer.address,
      payee.address,
      totalAmount,
      0n,
      startTime,
      endTime,
      0n,
    ]);
  });

  it("lets the payee withdraw vested USDC over time", async () => {
    const { payee, usdc, stream, streamId, startTime } = await createTenUsdcStream();

    await time.setNextBlockTimestamp(startTime + 300n);
    await expect(stream.connect(payee).withdraw(streamId))
      .to.emit(stream, "Withdrawn")
      .withArgs(streamId, payee.address, USDC("5"));

    expect(await usdc.balanceOf(payee.address)).to.equal(USDC("5"));
    expect((await stream.streams(streamId)).withdrawnAmount).to.equal(USDC("5"));
  });

  it("lets the payee withdraw the remaining amount after the stream ends", async () => {
    const { payee, usdc, stream, streamId, startTime, endTime } = await createTenUsdcStream();

    await time.increaseTo(startTime + 300n);
    await stream.connect(payee).withdraw(streamId);
    await time.increaseTo(endTime);
    await stream.connect(payee).withdraw(streamId);

    expect(await usdc.balanceOf(payee.address)).to.equal(USDC("10"));
    expect(await usdc.balanceOf(await stream.getAddress())).to.equal(0n);
  });

  it("cancels by splitting vested funds to payee and unvested funds to payer", async () => {
    const { payer, payee, usdc, stream, streamId, startTime } = await createTenUsdcStream();
    const payerBalanceAfterCreate = await usdc.balanceOf(payer.address);

    await time.setNextBlockTimestamp(startTime + 300n);
    await expect(stream.connect(payer).cancelStream(streamId))
      .to.emit(stream, "Cancelled")
      .withArgs(streamId, payer.address, USDC("5"), USDC("5"));

    expect(await usdc.balanceOf(payee.address)).to.equal(USDC("5"));
    expect(await usdc.balanceOf(payer.address)).to.equal(payerBalanceAfterCreate + USDC("5"));
    expect(await usdc.balanceOf(await stream.getAddress())).to.equal(0n);
    expect((await stream.streams(streamId)).status).to.equal(1n);
  });

  it("reverts before any amount is vested", async () => {
    const { payee, stream, streamId } = await createTenUsdcStream();
    await expect(stream.connect(payee).withdraw(streamId))
      .to.be.revertedWithCustomError(stream, "NothingToWithdraw")
      .withArgs(streamId);
  });

  it("reverts withdraw by a non-payee", async () => {
    const { outsider, stream, streamId, startTime } = await createTenUsdcStream();
    await time.increaseTo(startTime + 300n);
    await expect(stream.connect(outsider).withdraw(streamId))
      .to.be.revertedWithCustomError(stream, "UnauthorizedWithdraw")
      .withArgs(outsider.address);
  });

  it("reverts cancel by a stranger", async () => {
    const { outsider, stream, streamId } = await createTenUsdcStream();
    await expect(stream.connect(outsider).cancelStream(streamId))
      .to.be.revertedWithCustomError(stream, "UnauthorizedCancel")
      .withArgs(outsider.address);
  });

  it("rejects invalid stream creation inputs", async () => {
    const { payer, payee, usdc, stream } = await deployFixture();
    const startTime = BigInt((await time.latest()) + 60);
    const endTime = startTime + 600n;
    await usdc.connect(payer).approve(await stream.getAddress(), USDC("10"));

    await expect(ethers.deployContract("UsdcStream_nutemmax", [ethers.ZeroAddress]))
      .to.be.revertedWithCustomError(stream, "ZeroAddress");
    await expect(stream.connect(payer).createStream(ethers.ZeroAddress, USDC("10"), startTime, endTime))
      .to.be.revertedWithCustomError(stream, "ZeroAddress");
    await expect(stream.connect(payer).createStream(payee.address, 0n, startTime, endTime))
      .to.be.revertedWithCustomError(stream, "ZeroAmount");
    await expect(stream.connect(payer).createStream(payee.address, USDC("10"), startTime, startTime))
      .to.be.revertedWithCustomError(stream, "InvalidTimeRange");
    await expect(stream.connect(payer).createStream(payee.address, USDC("10"), BigInt(await time.latest()), endTime))
      .to.be.revertedWithCustomError(stream, "InvalidTimeRange");
  });

  it("reverts operations for an unknown or cancelled stream", async () => {
    const { payer, payee, stream, streamId } = await createTenUsdcStream();

    await expect(stream.connect(payee).withdraw(99n))
      .to.be.revertedWithCustomError(stream, "StreamNotActive")
      .withArgs(99n);
    await stream.connect(payer).cancelStream(streamId);
    await expect(stream.connect(payee).withdraw(streamId))
      .to.be.revertedWithCustomError(stream, "StreamNotActive")
      .withArgs(streamId);
  });
});
