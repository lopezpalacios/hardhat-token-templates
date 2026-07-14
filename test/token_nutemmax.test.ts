import { expect } from "chai";
import { ethers } from "hardhat";

describe("Token_nutemmax (fee ERC-20)", () => {
  const INITIAL_SUPPLY = ethers.parseEther("1000");

  async function deploy(feeBps = 100) {
    const [owner, treasury, alice, bob] = await ethers.getSigners();
    const token = await ethers.deployContract("Token_nutemmax", [
      "Nutemmax Fee Token",
      "NMAX",
      INITIAL_SUPPLY,
      owner.address,
      treasury.address,
      feeBps,
    ]);

    return { token, owner, treasury, alice, bob };
  }

  it("sets initial supply, treasury, and fee", async () => {
    const { token, owner, treasury } = await deploy();

    expect(await token.balanceOf(owner.address)).to.equal(INITIAL_SUPPLY);
    expect(await token.treasury()).to.equal(treasury.address);
    expect(await token.feeBps()).to.equal(100);
  });

  it("charges transfer fee to treasury", async () => {
    const { token, owner, treasury, alice } = await deploy();

    await token.transfer(alice.address, ethers.parseEther("100"));

    expect(await token.balanceOf(alice.address)).to.equal(
      ethers.parseEther("99")
    );
    expect(await token.balanceOf(treasury.address)).to.equal(
      ethers.parseEther("1")
    );
    expect(await token.balanceOf(owner.address)).to.equal(
      ethers.parseEther("900")
    );
  });

  it("owner can mint and update fee controls", async () => {
    const { token, treasury, alice, bob } = await deploy();

    await token.mint(alice.address, ethers.parseEther("10"));
    expect(await token.balanceOf(alice.address)).to.equal(ethers.parseEther("10"));

    await token.setFeeBps(250);
    expect(await token.feeBps()).to.equal(250);

    await token.setTreasury(bob.address);
    expect(await token.treasury()).to.equal(bob.address);

    await token.connect(alice).transfer(treasury.address, ethers.parseEther("4"));
    expect(await token.balanceOf(bob.address)).to.equal(ethers.parseEther("0.1"));
  });

  it("blocks non-owner privileged calls", async () => {
    const { token, alice } = await deploy();

    await expect(
      token.connect(alice).mint(alice.address, 1n)
    ).to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount");

    await expect(
      token.connect(alice).setFeeBps(200)
    ).to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount");

    await expect(
      token.connect(alice).setTreasury(alice.address)
    ).to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount");
  });

  it("rejects unsafe fee configuration", async () => {
    const { token, owner } = await deploy();

    await expect(
      ethers.deployContract("Token_nutemmax", [
        "Nutemmax Fee Token",
        "NMAX",
        INITIAL_SUPPLY,
        owner.address,
        owner.address,
        501,
      ])
    ).to.be.revertedWithCustomError(token, "FeeTooHigh");

    await expect(token.setFeeBps(501)).to.be.revertedWithCustomError(
      token,
      "FeeTooHigh"
    );

    await expect(token.setTreasury(ethers.ZeroAddress)).to.be.revertedWithCustomError(
      token,
      "ZeroTreasury"
    );
  });
});
