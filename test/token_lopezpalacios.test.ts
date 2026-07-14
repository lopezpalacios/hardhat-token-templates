import { expect } from "chai";
import { ethers } from "hardhat";

describe("Token_lopezpalacios (capped ERC-20)", () => {
  const CAP = ethers.parseEther("1000");
  const INIT = ethers.parseEther("100");

  async function deploy() {
    const [owner, alice] = await ethers.getSigners();
    const token = await ethers.deployContract("Token_lopezpalacios", [
      "Capped Token",
      "CAPT",
      CAP,
      INIT,
      owner.address,
    ]);
    return { token, owner, alice };
  }

  it("sets cap and initial supply", async () => {
    const { token, owner } = await deploy();
    expect(await token.cap()).to.equal(CAP);
    expect(await token.totalSupply()).to.equal(INIT);
    expect(await token.balanceOf(owner.address)).to.equal(INIT);
  });

  it("owner mints up to the cap", async () => {
    const { token, alice } = await deploy();
    await token.mint(alice.address, CAP - INIT);
    expect(await token.totalSupply()).to.equal(CAP);
  });

  it("reverts minting past the cap", async () => {
    const { token, alice } = await deploy();
    await expect(
      token.mint(alice.address, CAP - INIT + 1n)
    ).to.be.revertedWithCustomError(token, "ERC20ExceededCap");
  });

  it("burn frees only the burned amount of cap headroom", async () => {
    const { token, owner, alice } = await deploy();
    await token.mint(alice.address, CAP - INIT); // now at cap
    await token
      .connect(alice)
      .getFunction("burn")(ethers.parseEther("10"));
    // totalSupply dropped, but cap is checked against totalSupply at mint:
    // minting the burned amount back is allowed (headroom == burned amount)
    await token.mint(owner.address, ethers.parseEther("10"));
    await expect(
      token.mint(owner.address, 1n)
    ).to.be.revertedWithCustomError(token, "ERC20ExceededCap");
  });

  it("blocks non-owner mint", async () => {
    const { token, alice } = await deploy();
    await expect(
      token.connect(alice).getFunction("mint")(alice.address, 1n)
    ).to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount");
  });
});
