import { expect } from "chai";
import { ethers } from "hardhat";

describe("AaveVault_lopezpalacios (Aave lending wrapper)", () => {
  async function deploy() {
    const [owner, stranger] = await ethers.getSigners();
    const usdc = await ethers.deployContract("MockERC20", ["USD Coin", "USDC", 6]);
    const dai = await ethers.deployContract("MockERC20", ["Dai", "DAI", 18]);
    const pool = await ethers.deployContract("MockAavePool");
    await pool.setAccountAsset(await usdc.getAddress());
    const vault = await ethers.deployContract("AaveVault_lopezpalacios", [
      await pool.getAddress(),
      await usdc.getAddress(),
      owner.address,
    ]);

    const M = (n: string, d = 6) => ethers.parseUnits(n, d);
    await usdc.mint(owner.address, M("1000"));
    // seed pool with DAI liquidity to lend out
    await dai.mint(await pool.getAddress(), M("1000", 18));

    return { owner, stranger, usdc, dai, pool, vault, M };
  }

  it("deposits USDC as collateral", async () => {
    const { owner, usdc, pool, vault, M } = await deploy();
    await usdc.approve(await vault.getAddress(), M("500"));
    await vault.deposit(M("500"));
    expect(await pool.supplied(await vault.getAddress(), await usdc.getAddress())).to.equal(M("500"));
    const [collateral] = await vault.accountData();
    expect(collateral).to.equal(M("500"));
  });

  it("borrows against collateral, funds reach owner", async () => {
    const { owner, usdc, dai, vault, M } = await deploy();
    await usdc.approve(await vault.getAddress(), M("500"));
    await vault.deposit(M("500"));
    const before = await dai.balanceOf(owner.address);
    await vault.borrow(await dai.getAddress(), M("100", 18));
    expect(await dai.balanceOf(owner.address)).to.equal(before + M("100", 18));
  });

  it("repays and withdraws", async () => {
    const { owner, usdc, dai, pool, vault, M } = await deploy();
    await usdc.approve(await vault.getAddress(), M("500"));
    await vault.deposit(M("500"));
    await vault.borrow(await dai.getAddress(), M("100", 18));

    await dai.approve(await vault.getAddress(), M("100", 18));
    await vault.repay(await dai.getAddress(), M("100", 18));
    expect(await pool.debt(await vault.getAddress(), await dai.getAddress())).to.equal(0);

    const before = await usdc.balanceOf(owner.address);
    await vault.withdraw(ethers.MaxUint256);
    expect(await usdc.balanceOf(owner.address)).to.equal(before + M("500"));
  });

  it("blocks non-owner from every mutator", async () => {
    const { stranger, dai, vault, M } = await deploy();
    await expect(vault.connect(stranger).deposit(1n)).to.be.revertedWithCustomError(
      vault,
      "OwnableUnauthorizedAccount"
    );
    await expect(
      vault.connect(stranger).borrow(await dai.getAddress(), 1n)
    ).to.be.revertedWithCustomError(vault, "OwnableUnauthorizedAccount");
    await expect(vault.connect(stranger).withdraw(1n)).to.be.revertedWithCustomError(
      vault,
      "OwnableUnauthorizedAccount"
    );
  });
});
