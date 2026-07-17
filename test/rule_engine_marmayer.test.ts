import { expect } from "chai";
import { ethers } from "hardhat";

const ZERO = ethers.ZeroAddress;
const ZERO_HASH =
  "0x0000000000000000000000000000000000000000000000000000000000000000";

// Restriction codes exposed by RuleEngine_marmayer.
const CODE_OK = 0n;
const CODE_SENDER = 20n;
const CODE_RECIPIENT = 21n;
const CODE_SPENDER = 22n;

describe("RuleEngine_marmayer (CMTAT KYC/whitelist gate)", () => {
  async function deployEngine() {
    const [owner, alice, bob, carol] = await ethers.getSigners();
    const engine = await ethers.deployContract("RuleEngine_marmayer", [
      owner.address,
    ]);
    return { engine, owner, alice, bob, carol };
  }

  // Deploys a THROWAWAY standalone CMTAT (never the shared live token) with the
  // deployer as admin (admin holds every role in CMTAT v3).
  async function deployCmtat(admin: string) {
    return ethers.deployContract("CMTATStandalone", [
      ZERO, // forwarder
      admin, // admin (DEFAULT_ADMIN_ROLE => all roles)
      { name: "Marmayer Demo Token", symbol: "MDST", decimalsIrrevocable: 0 },
      {
        tokenId: "",
        terms: { name: "", uri: "", documentHash: ZERO_HASH },
        information: "",
      },
      { ruleEngine: ZERO, snapshotEngine: ZERO, documentEngine: ZERO },
    ]);
  }

  /* ============ Whitelist administration ============ */

  describe("whitelist administration", () => {
    it("owner can add and remove addresses; isWhitelisted reflects state", async () => {
      const { engine, alice } = await deployEngine();

      expect(await engine.isWhitelisted(alice.address)).to.equal(false);

      await expect(engine.addToWhitelist(alice.address))
        .to.emit(engine, "WhitelistUpdated")
        .withArgs(alice.address, true);
      expect(await engine.isWhitelisted(alice.address)).to.equal(true);

      await expect(engine.removeFromWhitelist(alice.address))
        .to.emit(engine, "WhitelistUpdated")
        .withArgs(alice.address, false);
      expect(await engine.isWhitelisted(alice.address)).to.equal(false);
    });

    it("owner can batch add and batch remove", async () => {
      const { engine, alice, bob, carol } = await deployEngine();

      await engine.batchSetWhitelist(
        [alice.address, bob.address, carol.address],
        true
      );
      expect(await engine.isWhitelisted(alice.address)).to.equal(true);
      expect(await engine.isWhitelisted(bob.address)).to.equal(true);
      expect(await engine.isWhitelisted(carol.address)).to.equal(true);

      await engine.batchSetWhitelist([alice.address, bob.address], false);
      expect(await engine.isWhitelisted(alice.address)).to.equal(false);
      expect(await engine.isWhitelisted(bob.address)).to.equal(false);
      expect(await engine.isWhitelisted(carol.address)).to.equal(true);
    });

    it("rejects whitelisting the zero address and empty batches", async () => {
      const { engine } = await deployEngine();

      await expect(
        engine.addToWhitelist(ZERO)
      ).to.be.revertedWithCustomError(engine, "RuleEngine_ZeroAddress");

      await expect(
        engine.batchSetWhitelist([], true)
      ).to.be.revertedWithCustomError(engine, "RuleEngine_InvalidBatch");
    });

    it("blocks non-owner from managing the whitelist (access control)", async () => {
      const { engine, alice, bob } = await deployEngine();

      await expect(
        engine.connect(alice).addToWhitelist(bob.address)
      ).to.be.revertedWithCustomError(engine, "OwnableUnauthorizedAccount");

      await expect(
        engine.connect(alice).removeFromWhitelist(bob.address)
      ).to.be.revertedWithCustomError(engine, "OwnableUnauthorizedAccount");

      await expect(
        engine.connect(alice).batchSetWhitelist([bob.address], true)
      ).to.be.revertedWithCustomError(engine, "OwnableUnauthorizedAccount");
    });
  });

  /* ============ detectTransferRestriction / message ============ */

  describe("detectTransferRestriction & messages", () => {
    it("returns non-zero for a disallowed transfer, zero for an allowed one", async () => {
      const { engine, alice, bob } = await deployEngine();

      // Neither whitelisted -> sender blocked first.
      expect(
        await engine.detectTransferRestriction(alice.address, bob.address, 1n)
      ).to.equal(CODE_SENDER);

      // Sender whitelisted, recipient not -> recipient code.
      await engine.addToWhitelist(alice.address);
      expect(
        await engine.detectTransferRestriction(alice.address, bob.address, 1n)
      ).to.equal(CODE_RECIPIENT);

      // Both whitelisted -> OK (zero).
      await engine.addToWhitelist(bob.address);
      expect(
        await engine.detectTransferRestriction(alice.address, bob.address, 1n)
      ).to.equal(CODE_OK);
    });

    it("bypasses the whitelist check on the zero-address leg (mint/burn)", async () => {
      const { engine, alice } = await deployEngine();
      await engine.addToWhitelist(alice.address);

      // mint: from == 0, to whitelisted -> OK
      expect(
        await engine.detectTransferRestriction(ZERO, alice.address, 5n)
      ).to.equal(CODE_OK);
      // burn: to == 0, from whitelisted -> OK
      expect(
        await engine.detectTransferRestriction(alice.address, ZERO, 5n)
      ).to.equal(CODE_OK);
    });

    it("detectTransferRestrictionFrom flags a non-whitelisted spender", async () => {
      const { engine, alice, bob, carol } = await deployEngine();
      await engine.batchSetWhitelist([alice.address, bob.address], true);

      // carol (spender) not whitelisted -> spender code
      expect(
        await engine.detectTransferRestrictionFrom(
          carol.address,
          alice.address,
          bob.address,
          1n
        )
      ).to.equal(CODE_SPENDER);

      // carol whitelisted -> OK
      await engine.addToWhitelist(carol.address);
      expect(
        await engine.detectTransferRestrictionFrom(
          carol.address,
          alice.address,
          bob.address,
          1n
        )
      ).to.equal(CODE_OK);
    });

    it("messageForTransferRestriction returns the human-readable string", async () => {
      const { engine } = await deployEngine();

      expect(await engine.messageForTransferRestriction(CODE_OK)).to.equal(
        "No restriction"
      );
      expect(await engine.messageForTransferRestriction(CODE_SENDER)).to.equal(
        "RuleEngine: sender is not whitelisted"
      );
      expect(
        await engine.messageForTransferRestriction(CODE_RECIPIENT)
      ).to.equal("RuleEngine: recipient is not whitelisted");
      expect(
        await engine.messageForTransferRestriction(CODE_SPENDER)
      ).to.equal("RuleEngine: spender is not whitelisted");
      expect(await engine.messageForTransferRestriction(99)).to.equal(
        "RuleEngine: unknown restriction code"
      );
    });
  });

  /* ============ canTransfer / canTransferFrom ============ */

  describe("canTransfer / canTransferFrom", () => {
    it("canTransfer is false when blocked, true when allowed", async () => {
      const { engine, alice, bob } = await deployEngine();

      expect(await engine.canTransfer(alice.address, bob.address, 1n)).to.equal(
        false
      );

      await engine.batchSetWhitelist([alice.address, bob.address], true);
      expect(await engine.canTransfer(alice.address, bob.address, 1n)).to.equal(
        true
      );
    });

    it("canTransferFrom is false when blocked, true when allowed", async () => {
      const { engine, alice, bob, carol } = await deployEngine();

      expect(
        await engine.canTransferFrom(
          carol.address,
          alice.address,
          bob.address,
          1n
        )
      ).to.equal(false);

      await engine.batchSetWhitelist(
        [alice.address, bob.address, carol.address],
        true
      );
      expect(
        await engine.canTransferFrom(
          carol.address,
          alice.address,
          bob.address,
          1n
        )
      ).to.equal(true);
    });
  });

  /* ============ transferred() state hook ============ */

  describe("transferred() hook (called by the token)", () => {
    it("reverts when blocked and passes when allowed (both overloads)", async () => {
      const { engine, alice, bob } = await deployEngine();

      // 3-arg overload (direct transfer path)
      await expect(
        engine["transferred(address,address,uint256)"](
          alice.address,
          bob.address,
          1n
        )
      ).to.be.revertedWithCustomError(engine, "RuleEngine_TransferNotAllowed");

      // 4-arg overload (transferFrom path)
      await expect(
        engine["transferred(address,address,address,uint256)"](
          alice.address,
          alice.address,
          bob.address,
          1n
        )
      ).to.be.revertedWithCustomError(engine, "RuleEngine_TransferNotAllowed");

      await engine.batchSetWhitelist([alice.address, bob.address], true);

      // Now both should NOT revert (static call returns without error).
      await engine["transferred(address,address,uint256)"](
        alice.address,
        bob.address,
        1n
      );
      await engine["transferred(address,address,address,uint256)"](
        alice.address,
        alice.address,
        bob.address,
        1n
      );
    });
  });

  /* ============ CMTAT integration ============ */

  describe("CMTAT integration (throwaway standalone token)", () => {
    it("setRuleEngine wires the engine and ruleEngine() reads it back", async () => {
      const { engine, owner } = await deployEngine();
      const cmtat = await deployCmtat(owner.address);

      expect(await cmtat.ruleEngine()).to.equal(ZERO);

      await cmtat.setRuleEngine(await engine.getAddress());
      expect(await cmtat.ruleEngine()).to.equal(await engine.getAddress());
    });

    it("only the admin (DEFAULT_ADMIN_ROLE) can setRuleEngine", async () => {
      const { engine, owner, alice } = await deployEngine();
      const cmtat = await deployCmtat(owner.address);

      await expect(
        cmtat.connect(alice).setRuleEngine(await engine.getAddress())
      ).to.be.reverted; // AccessControlUnauthorizedAccount
    });

    it("a blocked transfer REVERTS once the engine is wired; allowed transfer succeeds", async () => {
      const { engine, owner, alice, bob } = await deployEngine();
      const cmtat = await deployCmtat(owner.address);
      const mint = cmtat.getFunction("mint(address,uint256)");

      // Whitelist alice so she can receive the initial mint, then wire engine.
      await engine.addToWhitelist(alice.address);
      await cmtat.setRuleEngine(await engine.getAddress());

      // Mint 100 to alice (from == 0 leg bypassed, alice whitelisted).
      await mint(alice.address, 100n);
      expect(await cmtat.balanceOf(alice.address)).to.equal(100n);

      // bob NOT whitelisted -> the token previews false and the transfer reverts.
      expect(await cmtat.canTransfer(alice.address, bob.address, 10n)).to.equal(
        false
      );
      await expect(
        cmtat.connect(alice).transfer(bob.address, 10n)
      ).to.be.revertedWithCustomError(engine, "RuleEngine_TransferNotAllowed");

      // Whitelist bob -> now allowed and the transfer succeeds.
      await engine.addToWhitelist(bob.address);
      expect(await cmtat.canTransfer(alice.address, bob.address, 10n)).to.equal(
        true
      );
      await cmtat.connect(alice).transfer(bob.address, 10n);

      expect(await cmtat.balanceOf(alice.address)).to.equal(90n);
      expect(await cmtat.balanceOf(bob.address)).to.equal(10n);
    });

    it("re-blocks transfers after removing a holder from the whitelist", async () => {
      const { engine, owner, alice, bob } = await deployEngine();
      const cmtat = await deployCmtat(owner.address);
      const mint = cmtat.getFunction("mint(address,uint256)");

      await engine.batchSetWhitelist([alice.address, bob.address], true);
      await cmtat.setRuleEngine(await engine.getAddress());
      await mint(alice.address, 100n);

      await cmtat.connect(alice).transfer(bob.address, 10n);
      expect(await cmtat.balanceOf(bob.address)).to.equal(10n);

      // Revoke bob's KYC -> further transfers to bob revert.
      await engine.removeFromWhitelist(bob.address);
      await expect(
        cmtat.connect(alice).transfer(bob.address, 10n)
      ).to.be.revertedWithCustomError(engine, "RuleEngine_TransferNotAllowed");
    });
  });
});
