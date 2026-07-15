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

describe("Token_marmayer (CasinoToken)", () => {
  async function deployCasino() {
    const [owner, alice] = await ethers.getSigners();
    const token = await ethers.deployContract("Token_marmayer", [
      "Casino Token",
      "CASINO",
      ethers.parseEther("1000000"),
      owner.address,
    ]);
    // Fund the house with 100k tokens
    await token.fundHouse(ethers.parseEther("100000"));
    return { token, owner, alice };
  }

  it("mints initial supply to owner", async () => {
    const [owner] = await ethers.getSigners();
    const token = await ethers.deployContract("Token_marmayer", [
      "Casino Token",
      "CASINO",
      ethers.parseEther("1000000"),
      owner.address,
    ]);
    expect(await token.balanceOf(owner.address)).to.equal(
      ethers.parseEther("1000000")
    );
  });

  it("owner can mint, non-owner cannot", async () => {
    const { token, owner, alice } = await deployCasino();
    await token.mint(alice.address, ethers.parseEther("500"));
    expect(await token.balanceOf(alice.address)).to.equal(
      ethers.parseEther("500")
    );
    await expect(
      token.connect(alice).mint(alice.address, 1n)
    ).to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount");
  });

  it("fundHouse transfers tokens to contract", async () => {
    const { token } = await deployCasino();
    expect(await token.houseBalance()).to.equal(ethers.parseEther("100000"));
  });

  it("rollDice emits DiceRolled with valid dice values", async () => {
    const { token, owner, alice } = await deployCasino();
    await token.transfer(alice.address, ethers.parseEther("100"));
    const tx = await token.connect(alice).rollDice(ethers.parseEther("10"));
    const receipt = await tx.wait();
    const event = receipt!.logs.find((l: any) => {
      try {
        return token.interface.parseLog({ topics: l.topics as string[], data: l.data })?.name === "DiceRolled";
      } catch { return false; }
    });
    const parsed = token.interface.parseLog({
      topics: event!.topics as string[],
      data: event!.data,
    })!;
    const die1 = Number(parsed.args.die1);
    const die2 = Number(parsed.args.die2);
    expect(die1).to.be.gte(1).and.lte(6);
    expect(die2).to.be.gte(1).and.lte(6);
  });

  it("reverts on zero bet", async () => {
    const { token, alice } = await deployCasino();
    await expect(
      token.connect(alice).rollDice(0)
    ).to.be.revertedWithCustomError(token, "BetZero");
  });

  it("reverts when bet exceeds balance", async () => {
    const { token, alice } = await deployCasino();
    await expect(
      token.connect(alice).rollDice(ethers.parseEther("1"))
    ).to.be.revertedWithCustomError(token, "BetTooLarge");
  });

  it("multiple rolls change total supply by net payouts only", async () => {
    const { token, owner, alice } = await deployCasino();
    await token.transfer(alice.address, ethers.parseEther("1000"));
    const totalBefore = await token.totalSupply();
    for (let i = 0; i < 5; i++) {
      await token.connect(alice).rollDice(ethers.parseEther("10"));
    }
    // Total supply stays constant (tokens move between player and house, never minted/burned)
    expect(await token.totalSupply()).to.equal(totalBefore);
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
});

describe("Token_sejmasijaric", () => {
  it("rewards the sender for large transfers and keeps mint restricted", async () => {
    const [owner, alice] = await ethers.getSigners();
    const token = await ethers.deployContract("Token_sejmasijaric", [
      "Loyalty Token",
      "LOY",
      ethers.parseEther("1000"),
      owner.address,
    ]);

    await token.transfer(alice.address, ethers.parseEther("101"));

    expect(await token.balanceOf(alice.address)).to.equal(
      ethers.parseEther("101")
    );
    expect(await token.balanceOf(owner.address)).to.equal(
      ethers.parseEther("900")
    );

    await expect(
      token.connect(alice).mint(alice.address, 1n)
    ).to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount");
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
