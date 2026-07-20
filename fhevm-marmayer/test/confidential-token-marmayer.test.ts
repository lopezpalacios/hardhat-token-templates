import { HardhatEthersSigner } from "@nomicfoundation/hardhat-ethers/signers";
import { ethers, fhevm } from "hardhat";
import { ConfidentialToken_marmayer, ConfidentialToken_marmayer__factory } from "../types";
import { expect } from "chai";
import { FhevmType } from "@fhevm/hardhat-plugin";

type Signers = {
  deployer: HardhatEthersSigner;
  alice: HardhatEthersSigner;
  bob: HardhatEthersSigner;
};

const INITIAL_MINT = 1_000_000n;

async function deployFixture(owner: HardhatEthersSigner) {
  const factory = (await ethers.getContractFactory(
    "ConfidentialToken_marmayer",
  )) as ConfidentialToken_marmayer__factory;
  // owner receives the initial encrypted mint and becomes the contract owner
  const token = (await factory.connect(owner).deploy(owner.address, INITIAL_MINT)) as ConfidentialToken_marmayer;
  const tokenAddress = await token.getAddress();
  return { token, tokenAddress };
}

describe("ConfidentialToken_marmayer (ERC-7984, mock coprocessor)", function () {
  let signers: Signers;
  let token: ConfidentialToken_marmayer;
  let tokenAddress: string;

  before(async function () {
    const s = await ethers.getSigners();
    signers = { deployer: s[0], alice: s[1], bob: s[2] };
  });

  beforeEach(async function () {
    // These tests exercise the fhEVM mock coprocessor that ships with @fhevm/hardhat-plugin.
    // They cannot run against a live network (Sepolia) — skip there.
    if (!fhevm.isMock) {
      console.warn("This suite requires the fhEVM mock coprocessor; skipping.");
      this.skip();
    }
    // deployer is the owner + initial mint recipient
    ({ token, tokenAddress } = await deployFixture(signers.deployer));
  });

  it("metadata is set from the ERC-7984 constructor", async function () {
    expect(await token.name()).to.eq("Confidential Token");
    expect(await token.symbol()).to.eq("cTOKEN");
  });

  it("encrypted mint: owner holds a ciphertext balance that decrypts to the minted amount", async function () {
    const handle = await token.confidentialBalanceOf(signers.deployer.address);

    // The on-chain value is an opaque ciphertext handle, NOT the plaintext amount.
    expect(handle).to.not.eq(ethers.ZeroHash);

    const clear = await fhevm.userDecryptEuint(FhevmType.euint64, handle, tokenAddress, signers.deployer);
    expect(clear).to.eq(INITIAL_MINT);
  });

  it("on-chain storage is a ciphertext HANDLE, not the plaintext balance", async function () {
    const handle = await token.confidentialBalanceOf(signers.deployer.address);

    // A euint64 handle is a 32-byte value. If balances were stored in the clear, this slot
    // would equal the numeric amount. Assert it does NOT — it is an opaque handle.
    expect(handle).to.be.a("string");
    expect(handle).to.match(/^0x[0-9a-fA-F]{64}$/);

    const handleAsBigInt = BigInt(handle);
    expect(handleAsBigInt).to.not.eq(INITIAL_MINT);
    // A trivially-encrypted handle also must not be a small number that happens to equal
    // the plaintext; assert it is far larger than any plausible plaintext balance.
    expect(handleAsBigInt > 2n ** 64n).to.eq(true);
  });

  it("a third party CANNOT decrypt the owner's balance (ACL enforced)", async function () {
    const handle = await token.confidentialBalanceOf(signers.deployer.address);
    // bob has no ACL grant over the deployer's balance handle → user-decrypt must reject.
    let rejected = false;
    try {
      await fhevm.userDecryptEuint(FhevmType.euint64, handle, tokenAddress, signers.bob);
    } catch {
      rejected = true;
    }
    expect(rejected, "bob should not be able to decrypt the owner's balance").to.eq(true);
  });

  it("confidential transfer moves an encrypted amount between two addresses", async function () {
    const transferAmount = 250_000n;

    // Client-side: encrypt the transfer amount as an external euint64 bound to (token, sender).
    const enc = await fhevm
      .createEncryptedInput(tokenAddress, signers.deployer.address)
      .add64(transferAmount)
      .encrypt();

    // Deployer (holder) transfers the encrypted amount to alice.
    const tx = await token
      .connect(signers.deployer)
      ["confidentialTransfer(address,bytes32,bytes)"](signers.alice.address, enc.handles[0], enc.inputProof);
    await tx.wait();

    // Both balances are still ciphertext on-chain; decrypt each with its holder's ACL.
    const deployerHandle = await token.confidentialBalanceOf(signers.deployer.address);
    const aliceHandle = await token.confidentialBalanceOf(signers.alice.address);

    const deployerClear = await fhevm.userDecryptEuint(
      FhevmType.euint64,
      deployerHandle,
      tokenAddress,
      signers.deployer,
    );
    const aliceClear = await fhevm.userDecryptEuint(FhevmType.euint64, aliceHandle, tokenAddress, signers.alice);

    expect(deployerClear).to.eq(INITIAL_MINT - transferAmount);
    expect(aliceClear).to.eq(transferAmount);
  });

  it("owner-gated mint credits an encrypted balance to a new holder", async function () {
    const mintAmount = 500n;
    const tx = await token.connect(signers.deployer).mint(signers.bob.address, mintAmount);
    await tx.wait();

    const bobHandle = await token.confidentialBalanceOf(signers.bob.address);
    const bobClear = await fhevm.userDecryptEuint(FhevmType.euint64, bobHandle, tokenAddress, signers.bob);
    expect(bobClear).to.eq(mintAmount);
  });

  it("non-owner cannot call the owner-gated mint", async function () {
    await expect(token.connect(signers.alice).mint(signers.alice.address, 1n)).to.be.revertedWithCustomError(
      token,
      "OwnableUnauthorizedAccount",
    );
  });
});
