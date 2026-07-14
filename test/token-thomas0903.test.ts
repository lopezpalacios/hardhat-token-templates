import { expect } from "chai";
import { ethers } from "hardhat";

describe("TokenThomas0903", () => {
  const initialSupply = ethers.parseEther("1000000");
  const cap = ethers.parseEther("10000000");

  async function deploy() {
    const [owner, alice] = await ethers.getSigners();
    const token = await ethers.deployContract("TokenThomas0903", [
      "Thomas Capped Token",
      "TCT",
      initialSupply,
      cap,
      owner.address,
    ]);
    return { token, owner, alice };
  }

  it("deploys with the configured owner, initial supply, and permanent cap", async () => {
    const { token, owner } = await deploy();

    expect(await token.name()).to.equal("Thomas Capped Token");
    expect(await token.symbol()).to.equal("TCT");
    expect(await token.owner()).to.equal(owner.address);
    expect(await token.totalSupply()).to.equal(initialSupply);
    expect(await token.balanceOf(owner.address)).to.equal(initialSupply);
    expect(await token.cap()).to.equal(cap);
  });

  it("lets the owner mint within the cap and holders burn", async () => {
    const { token, alice } = await deploy();
    const amount = ethers.parseEther("25");

    await token.mint(alice.address, amount);
    expect(await token.balanceOf(alice.address)).to.equal(amount);

    await token
      .connect(alice)
      .getFunction("burn")(ethers.parseEther("5"));
    expect(await token.balanceOf(alice.address)).to.equal(
      ethers.parseEther("20")
    );
  });

  it("rejects minting by non-owners", async () => {
    const { token, alice } = await deploy();

    await expect(
      token.connect(alice).getFunction("mint")(alice.address, 1n)
    ).to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount");
  });

  it("rejects initial supply or later minting above the cap", async () => {
    const { token, owner } = await deploy();

    await expect(
      token.mint(owner.address, cap - initialSupply + 1n)
    ).to.be.revertedWithCustomError(token, "ERC20ExceededCap");

    await expect(
      ethers.deployContract("TokenThomas0903", [
        "Invalid Token",
        "BAD",
        cap + 1n,
        cap,
        owner.address,
      ])
    ).to.be.revertedWithCustomError(token, "ERC20ExceededCap");
  });
});
