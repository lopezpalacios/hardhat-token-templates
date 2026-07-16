import { expect } from "chai";
import { ethers } from "hardhat";

describe("CMTAT Group B+F thomas0903", () => {
  const ZERO = ethers.ZeroAddress;

  async function deployFixture() {
    const [admin, holder, scratch] = await ethers.getSigners();
    const cmtat = await ethers.deployContract("CMTATStandalone", [
      ZERO,
      admin.address,
      { name: "Thomas CMTAT Experiment", symbol: "TCMTAT", decimalsIrrevocable: 0 },
      {
        tokenId: "THOMAS-ISSUE-27",
        terms: {
          name: "Experiment terms",
          uri: "https://example.invalid/cmtat/issue-27",
          documentHash: ethers.ZeroHash,
        },
        information: "Local-only lifecycle experiment",
      },
      { ruleEngine: ZERO, snapshotEngine: ZERO, documentEngine: ZERO },
    ]);
    const documents = await ethers.deployContract("DocumentEngineThomas0903", [
      admin.address,
    ]);
    return { admin, holder, scratch, cmtat, documents };
  }

  it("pauses transfers, reports ERC-2771 disabled, and resumes transfers", async () => {
    const { admin, holder, scratch, cmtat } = await deployFixture();
    const pauserRole = await cmtat.PAUSER_ROLE();

    expect(await cmtat.getRoleAdmin(pauserRole)).to.equal(ethers.ZeroHash);
    expect(await cmtat.hasRole(pauserRole, admin.address)).to.equal(true);
    expect(await cmtat.trustedForwarder()).to.equal(ZERO);
    expect(await cmtat.isTrustedForwarder(admin.address)).to.equal(false);
    // The immutable equality check returns true for zero, but zero cannot relay a transaction.
    expect(await cmtat.isTrustedForwarder(ZERO)).to.equal(true);

    await cmtat["mint(address,uint256)"](holder.address, 3n);
    await cmtat.pause();
    expect(await cmtat.paused()).to.equal(true);

    await expect(cmtat.connect(holder).transfer(scratch.address, 1n))
      .to.be.revertedWithCustomError(cmtat, "CMTAT_InvalidTransfer")
      .withArgs(holder.address, scratch.address, 1n);

    await cmtat.unpause();
    expect(await cmtat.paused()).to.equal(false);
    await cmtat.connect(holder).transfer(scratch.address, 1n);
    expect(await cmtat.balanceOf(scratch.address)).to.equal(1n);
  });

  it("grants, revokes, and lets the holder renounce MINTER_ROLE", async () => {
    const { admin, scratch, cmtat } = await deployFixture();
    const minterRole = await cmtat.MINTER_ROLE();

    expect(await cmtat.getRoleAdmin(minterRole)).to.equal(ethers.ZeroHash);
    expect(await cmtat.hasRole(minterRole, scratch.address)).to.equal(false);

    await cmtat.grantRole(minterRole, scratch.address);
    expect(await cmtat.hasRole(minterRole, scratch.address)).to.equal(true);
    await cmtat.connect(scratch)["mint(address,uint256)"](scratch.address, 2n);
    expect(await cmtat.balanceOf(scratch.address)).to.equal(2n);

    await cmtat.revokeRole(minterRole, scratch.address);
    expect(await cmtat.hasRole(minterRole, scratch.address)).to.equal(false);
    await expect(
      cmtat.connect(scratch)["mint(address,uint256)"](scratch.address, 1n)
    )
      .to.be.revertedWithCustomError(cmtat, "AccessControlUnauthorizedAccount")
      .withArgs(scratch.address, minterRole);

    await cmtat.grantRole(minterRole, scratch.address);
    await cmtat.connect(scratch).renounceRole(minterRole, scratch.address);
    expect(await cmtat.hasRole(minterRole, scratch.address)).to.equal(false);

    await expect(
      cmtat.connect(admin).renounceRole(minterRole, scratch.address)
    ).to.be.revertedWithCustomError(cmtat, "AccessControlBadConfirmation");
  });

  it("sets a minimal DocumentEngine and exposes ERC-1643 reads through CMTAT", async () => {
    const { admin, cmtat, documents } = await deployFixture();
    const documentRole = await cmtat.DOCUMENT_ROLE();
    const name = "issue-27-test-document";
    const uri = "ipfs://bafkrei-thomas0903-issue-27";
    const documentHash = ethers.keccak256(
      ethers.toUtf8Bytes("CMTAT issue #27 Thomas document experiment")
    );

    expect(await cmtat.getRoleAdmin(documentRole)).to.equal(ethers.ZeroHash);
    expect(await cmtat.hasRole(documentRole, admin.address)).to.equal(true);
    expect(await cmtat.documentEngine()).to.equal(ZERO);

    await cmtat.setDocumentEngine(await documents.getAddress());
    await documents.setDocument({ name, uri, documentHash });

    expect(await cmtat.documentEngine()).to.equal(await documents.getAddress());
    const document = await cmtat.getDocument(name);
    expect(document.uri).to.equal(uri);
    expect(document.documentHash).to.equal(documentHash);
    expect(document.lastModified).to.be.greaterThan(0n);
    expect(await cmtat.getAllDocuments()).to.deep.equal([name]);
  });

  it("deactivates only after pause and cannot be unpaused afterward", async () => {
    const { holder, cmtat } = await deployFixture();

    await expect(cmtat.deactivateContract()).to.be.revertedWithCustomError(
      cmtat,
      "ExpectedPause"
    );

    await cmtat["mint(address,uint256)"](holder.address, 1n);
    await cmtat.pause();
    await cmtat.deactivateContract();
    expect(await cmtat.deactivated()).to.equal(true);
    expect(await cmtat.paused()).to.equal(true);

    await expect(cmtat.unpause()).to.be.revertedWithCustomError(
      cmtat,
      "CMTAT_PauseModule_ContractIsDeactivated"
    );
    await expect(
      cmtat["mint(address,uint256)"](holder.address, 1n)
    ).to.be.revertedWithCustomError(cmtat, "CMTAT_InvalidTransfer");
  });
});
