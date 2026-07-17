import { ethers } from "hardhat";

/**
 * Group D — CMTAT RuleEngine / ERC-1404 validation, live on Sepolia.
 *
 * Deploys a throwaway CMTATStandalone + RuleEngine_marmayer (own deploy,
 * deployer is DEFAULT_ADMIN), wires setRuleEngine, whitelists one of two
 * test accounts, then exercises every feature from the issue against real
 * chain state: detectTransferRestriction, messageForTransferRestriction,
 * canTransfer/canTransferFrom, and an actual blocked-then-allowed transfer.
 *
 * Run: npx hardhat run scripts/cmtat-d-marmayer.ts --network sepolia
 */

type Row = { feature: string; action: string; tx: string; result: string };
const rows: Row[] = [];

function log(feature: string, action: string, tx: string, result: string) {
  rows.push({ feature, action, tx, result });
  console.log(`[${result}] ${feature} — ${action}${tx ? ` (${tx})` : ""}`);
}

async function main() {
  const [deployer] = await ethers.getSigners();
  const allowed = deployer.address; // whitelisted holder
  // A second, never-whitelisted address to prove the block path.
  const blocked = ethers.Wallet.createRandom().connect(ethers.provider).address;

  console.log("Deployer / admin:", deployer.address);
  console.log("Whitelisted (allowed) account:", allowed);
  console.log("Never-whitelisted (blocked) account:", blocked);

  // ---- 1. Deploy throwaway CMTATStandalone ----
  const ZERO = ethers.ZeroAddress;
  const ZERO_HASH = ethers.ZeroHash;

  const CMTAT = await ethers.getContractFactory("CMTATStandalone");
  const cmtat = await CMTAT.deploy(
    ZERO, // forwarder
    deployer.address, // admin
    { name: "Marmayer Demo Security Token", symbol: "MDST", decimalsIrrevocable: 0 },
    {
      tokenId: "",
      terms: { name: "", uri: "", documentHash: ZERO_HASH },
      information: "",
    },
    { ruleEngine: ZERO, snapshotEngine: ZERO, documentEngine: ZERO }
  );
  await cmtat.waitForDeployment();
  const cmtatAddr = await cmtat.getAddress();
  const deployTx = cmtat.deploymentTransaction();
  log("Deploy CMTAT", `throwaway CMTATStandalone at ${cmtatAddr}`, deployTx!.hash, "OK");

  // ---- 2. Deploy RuleEngine_marmayer ----
  const RuleEngine = await ethers.getContractFactory("RuleEngine_marmayer");
  const engine = await RuleEngine.deploy(deployer.address);
  await engine.waitForDeployment();
  const engineAddr = await engine.getAddress();
  const engineDeployTx = engine.deploymentTransaction();
  log("Deploy RuleEngine", `RuleEngine_marmayer at ${engineAddr}`, engineDeployTx!.hash, "OK");

  // ---- 3. setRuleEngine + read back ----
  const setTx = await (cmtat as any).setRuleEngine(engineAddr);
  const setRc = await setTx.wait();
  log("setRuleEngine(engine)", "wire engine into CMTAT (requires DEFAULT_ADMIN_ROLE)", setRc.hash, "OK");

  const readBack: string = await (cmtat as any).ruleEngine();
  log(
    "ruleEngine()",
    `read back = ${readBack}`,
    "",
    readBack.toLowerCase() === engineAddr.toLowerCase() ? "PASS" : "FAIL"
  );

  // ---- 4. Mint to the (soon-to-be) allowed account, so a real transfer can be attempted ----
  // Engine is already wired; mint's `from == address(0)` leg bypasses the sender check,
  // and `to` must be whitelisted for mint to succeed. Whitelist `allowed` first.
  const wlTx = await (engine as any).addToWhitelist(allowed);
  const wlRc = await wlTx.wait();
  log("addToWhitelist(allowed)", `whitelist ${allowed}`, wlRc.hash, "OK");

  const mintTx = await (cmtat as any).mint(allowed, ethers.parseUnits("100", 0));
  const mintRc = await mintTx.wait();
  log("mint(allowed, 100)", `mint 100 MDST to whitelisted ${allowed}`, mintRc.hash, "OK");

  // ---- 5. detectTransferRestriction — blocked (recipient not whitelisted) ----
  const codeBlocked: bigint = await (engine as any).detectTransferRestriction(
    allowed,
    blocked,
    1
  );
  log(
    "detectTransferRestriction(allowed→blocked)",
    `code = ${codeBlocked}`,
    "",
    codeBlocked !== 0n ? "PASS (non-zero)" : "FAIL (expected non-zero)"
  );

  // ---- 6. detectTransferRestriction — allowed (both whitelisted) ----
  // Whitelist a second account so we can prove the zero-code / true path too.
  const secondAllowed = ethers.Wallet.createRandom().connect(ethers.provider).address;
  const wl2Tx = await (engine as any).addToWhitelist(secondAllowed);
  const wl2Rc = await wl2Tx.wait();
  log("addToWhitelist(secondAllowed)", `whitelist ${secondAllowed}`, wl2Rc.hash, "OK");

  const codeOk: bigint = await (engine as any).detectTransferRestriction(
    allowed,
    secondAllowed,
    1
  );
  log(
    "detectTransferRestriction(allowed→secondAllowed)",
    `code = ${codeOk}`,
    "",
    codeOk === 0n ? "PASS (zero)" : "FAIL (expected zero)"
  );

  // ---- 7. messageForTransferRestriction ----
  const msgBlocked: string = await (engine as any).messageForTransferRestriction(codeBlocked);
  log("messageForTransferRestriction(code)", `"${msgBlocked}"`, "", "PASS");

  const msgOk: string = await (engine as any).messageForTransferRestriction(codeOk);
  log("messageForTransferRestriction(0)", `"${msgOk}"`, "", msgOk === "No restriction" ? "PASS" : "FAIL");

  // ---- 8. canTransfer / canTransferFrom ----
  const canBlocked: boolean = await (cmtat as any).canTransfer(allowed, blocked, 1);
  log("canTransfer(allowed→blocked)", `= ${canBlocked}`, "", canBlocked === false ? "PASS (false)" : "FAIL");

  const canOk: boolean = await (cmtat as any).canTransfer(allowed, secondAllowed, 1);
  log("canTransfer(allowed→secondAllowed)", `= ${canOk}`, "", canOk === true ? "PASS (true)" : "FAIL");

  const canFromBlocked: boolean = await (cmtat as any).canTransferFrom(
    deployer.address,
    allowed,
    blocked,
    1
  );
  log(
    "canTransferFrom(spender, allowed→blocked)",
    `= ${canFromBlocked}`,
    "",
    canFromBlocked === false ? "PASS (false)" : "FAIL"
  );

  const canFromOk: boolean = await (cmtat as any).canTransferFrom(
    deployer.address,
    allowed,
    secondAllowed,
    1
  );
  log(
    "canTransferFrom(spender, allowed→secondAllowed)",
    `= ${canFromOk}`,
    "",
    canFromOk === true ? "PASS (true)" : "FAIL"
  );

  // ---- 9. A blocked transfer actually reverts on-chain ----
  let blockedReverted = false;
  let blockedTxHash = "";
  try {
    const tx = await (cmtat as any).transfer(blocked, 1);
    const rc = await tx.wait();
    blockedTxHash = rc.hash;
  } catch (err: any) {
    blockedReverted = true;
    blockedTxHash = err?.receipt?.hash ?? err?.transactionHash ?? "(reverted, no receipt)";
  }
  log(
    "transfer(allowed→blocked, 1) [expected revert]",
    "attempt transfer to non-whitelisted recipient",
    blockedTxHash,
    blockedReverted ? "PASS (reverted)" : "FAIL (did not revert)"
  );

  // ---- 10. An allowed transfer succeeds ----
  const okTx = await (cmtat as any).transfer(secondAllowed, 1);
  const okRc = await okTx.wait();
  log("transfer(allowed→secondAllowed, 1)", "whitelisted-to-whitelisted transfer", okRc.hash, "PASS (succeeded)");

  // ---- Summary ----
  console.log("\n=== Summary ===");
  console.log(`CMTAT (throwaway):  ${cmtatAddr}`);
  console.log(`RuleEngine:         ${engineAddr}`);
  console.log("\n| Feature | Action | Tx | Result |");
  console.log("|---|---|---|---|");
  for (const r of rows) {
    console.log(`| ${r.feature} | ${r.action} | ${r.tx || "—"} | ${r.result} |`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
