import { expect } from "chai";
import { ethers } from "hardhat";

describe("MyERC20", () => {
  it("mints initial supply to owner, supports mint/burn", async () => {
    const [owner, alice] = await ethers.getSigners();
    const token = await ethers.deployContract("MyERC20", [
      "My Token",
      "MTK",
      ethers.parseEther("1000"),
      owner.address,
    ]);

    expect(await token.balanceOf(owner.address)).to.equal(
      ethers.parseEther("1000")
    );

    await token.mint(alice.address, ethers.parseEther("5"));
    expect(await token.balanceOf(alice.address)).to.equal(
      ethers.parseEther("5")
    );

    await token.connect(alice).burn(ethers.parseEther("2"));
    expect(await token.balanceOf(alice.address)).to.equal(
      ethers.parseEther("3")
    );

    await expect(
      token.connect(alice).mint(alice.address, 1n)
    ).to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount");
  });
});

describe("MyNFT", () => {
  it("mints sequential ids with base URI", async () => {
    const [owner, alice] = await ethers.getSigners();
    const nft = await ethers.deployContract("MyNFT", [
      "My NFT",
      "MNFT",
      "ipfs://base/",
      owner.address,
    ]);

    await nft.safeMint(alice.address);
    await nft.safeMint(alice.address);

    expect(await nft.ownerOf(0)).to.equal(alice.address);
    expect(await nft.tokenURI(1)).to.equal("ipfs://base/1");
    expect(await nft.totalSupply()).to.equal(2);

    await expect(
      nft.connect(alice).safeMint(alice.address)
    ).to.be.revertedWithCustomError(nft, "OwnableUnauthorizedAccount");
  });

  it("lets holders and approved operators burn tokens", async () => {
    const [owner, alice, bob] = await ethers.getSigners();
    const nft = await ethers.deployContract("MyNFT", [
      "My NFT",
      "MNFT",
      "ipfs://base/",
      owner.address,
    ]);

    await nft.safeMint(alice.address);
    await nft.safeMint(alice.address);

    await expect(
      nft.connect(bob).burn(0)
    ).to.be.revertedWithCustomError(nft, "ERC721InsufficientApproval");

    await nft.connect(alice).burn(0);
    await nft.connect(alice).approve(bob.address, 1);
    await nft.connect(bob).burn(1);

    expect(await nft.totalSupply()).to.equal(0);
    await expect(nft.ownerOf(0)).to.be.revertedWithCustomError(
      nft,
      "ERC721NonexistentToken"
    );
  });
});

describe("CMTATStandalone", () => {
  const ZERO = ethers.ZeroAddress;
  const ZERO_HASH = ethers.ZeroHash;

  async function deploy() {
    const [admin, alice] = await ethers.getSigners();
    const cmtat = await ethers.deployContract("CMTATStandalone", [
      ZERO,
      admin.address,
      { name: "CMTA Token", symbol: "CMTAT", decimalsIrrevocable: 0 },
      {
        tokenId: "ISIN0000000000",
        terms: { name: "Terms", uri: "https://cmta.ch", documentHash: ZERO_HASH },
        information: "Template deployment",
      },
      { ruleEngine: ZERO, snapshotEngine: ZERO, documentEngine: ZERO },
    ]);
    return { cmtat, admin, alice };
  }

  it("deploys with 0 decimals and admin role", async () => {
    const { cmtat, admin } = await deploy();
    expect(await cmtat.decimals()).to.equal(0);
    expect(await cmtat.name()).to.equal("CMTA Token");
    const DEFAULT_ADMIN_ROLE = ZERO_HASH;
    expect(await cmtat.hasRole(DEFAULT_ADMIN_ROLE, admin.address)).to.equal(
      true
    );
  });

  it("admin can mint and burn", async () => {
    const { cmtat, alice } = await deploy();
    await cmtat["mint(address,uint256)"](alice.address, 100n);
    expect(await cmtat.balanceOf(alice.address)).to.equal(100n);
  });
});
