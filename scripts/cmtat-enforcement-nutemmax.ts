import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { Contract, ethers } from "ethers";
import { ethers as hardhatEthers, network } from "hardhat";

const solc = require("solc");

const CMTAT_ADDRESS = "0xb7B7ACFEb7c485143AC289315C8c7D441AF97201";
const SEPOLIA_CHAIN_ID = 11155111n;
const MINT_AMOUNT = 100n;
const PARTIAL_FREEZE_AMOUNT = 60n;
const FORCED_TRANSFER_AMOUNT = 1n;

const CMTAT_ABI = [
  "error AccessControlUnauthorizedAccount(address account, bytes32 neededRole)",
  "error CMTAT_InvalidTransfer(address from, address to, uint256 amount)",
  "error CMTAT_ERC20EnforcementModule_ValueExceedsActiveBalance()",
  "function MINTER_ROLE() view returns (bytes32)",
  "function ENFORCER_ROLE() view returns (bytes32)",
  "function ERC20ENFORCER_ROLE() view returns (bytes32)",
  "function SNAPSHOOTER_ROLE() view returns (bytes32)",
  "function hasRole(bytes32 role, address account) view returns (bool)",
  "function balanceOf(address account) view returns (uint256)",
  "function totalSupply() view returns (uint256)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "function mint(address account, uint256 amount)",
  "function setAddressFrozen(address account, bool freeze)",
  "function batchSetAddressFrozen(address[] accounts, bool[] freezes)",
  "function isFrozen(address account) view returns (bool)",
  "function freezePartialTokens(address account, uint256 amount)",
  "function unfreezePartialTokens(address account, uint256 amount)",
  "function getFrozenTokens(address account) view returns (uint256)",
  "function getActiveBalanceOf(address account) view returns (uint256)",
  "function forcedTransfer(address from, address to, uint256 amount)",
  "function setSnapshotEngine(address snapshotEngine)",
  "function snapshotEngine() view returns (address)",
] as const;

const SNAPSHOT_ABI = [
  "function scheduleSnapshot(uint256 time)",
  "function snapshotInfo(uint256 time, address owner) view returns (uint256 ownerBalance, uint256 totalSupply)",
] as const;

function resolveImport(importPath: string) {
  const candidates = [
    path.join(process.cwd(), importPath),
    path.join(process.cwd(), "node_modules", importPath),
    path.join(process.cwd(), "node_modules/cmtat/contracts/mocks", importPath),
    path.join(process.cwd(), "node_modules/cmtat/contracts/mocks", path.normalize(importPath)),
    path.join(process.cwd(), "node_modules/cmtat/contracts/mocks/library/snapshot", importPath),
  ];
  const found = candidates.find(existsSync);
  if (found) return { contents: readFileSync(found, "utf8") };

  return { error: `Import not found: ${importPath}` };
}

function compileSnapshotEngineMock() {
  const sourcePath = "node_modules/cmtat/contracts/mocks/SnapshotEngineMock.sol";
  const input = {
    language: "Solidity",
    sources: {
      [sourcePath]: {
        content: readFileSync(path.join(process.cwd(), sourcePath), "utf8"),
      },
    },
    settings: {
      optimizer: { enabled: true, runs: 200 },
      outputSelection: { "*": { "*": ["abi", "evm.bytecode.object"] } },
    },
  };
  const output = JSON.parse(solc.compile(JSON.stringify(input), { import: resolveImport }));
  const errors = output.errors?.filter((error: { severity: string }) => error.severity === "error") ?? [];
  assert.deepEqual(errors, [], `SnapshotEngineMock compile errors: ${JSON.stringify(errors, null, 2)}`);
  const contract = output.contracts[sourcePath].SnapshotEngineMock;
  return { abi: contract.abi, bytecode: `0x${contract.evm.bytecode.object}` };
}

type Row = {
  feature: string;
  action: string;
  tx: string;
  result: string;
};

const rows: Row[] = [];

function log(feature: string, action: string, tx: string, result = "✓") {
  rows.push({ feature, action, tx, result });
  console.log(`${feature}: ${result} ${tx ? tx : ""}`);
}

async function send(label: string, txPromise: Promise<ethers.TransactionResponse>) {
  const tx = await txPromise;
  console.log(`${label} tx: ${tx.hash}`);
  const receipt = await tx.wait();
  assert(receipt, `${label}: missing receipt`);
  assert.equal(receipt.status, 1, `${label}: failed`);
  return receipt;
}

async function expectRevert(label: string, action: () => Promise<unknown>) {
  try {
    await action();
  } catch {
    log(label, "captured expected revert with staticCall", "staticCall", "✓ expected revert");
    return;
  }
  assert.fail(`${label}: expected revert did not happen`);
}

async function waitUntil(timestamp: bigint) {
  while (true) {
    const block = await hardhatEthers.provider.getBlock("latest");
    assert(block, "latest block unavailable");
    if (BigInt(block.timestamp) >= timestamp) return;
    await new Promise((resolve) => setTimeout(resolve, 6_000));
  }
}

async function main() {
  assert.equal(network.name, "sepolia", "Run with --network sepolia");
  const [deployer] = await hardhatEthers.getSigners();
  const provider = hardhatEthers.provider;
  const chainId = (await provider.getNetwork()).chainId;
  assert.equal(chainId, SEPOLIA_CHAIN_ID, "Not Sepolia");

  const cmtat = new Contract(CMTAT_ADDRESS, CMTAT_ABI, deployer);
  const deployerAddress = await deployer.getAddress();
  const holder = hardhatEthers.Wallet.createRandom().connect(provider);
  const batchOne = hardhatEthers.Wallet.createRandom().address;
  const batchTwo = hardhatEthers.Wallet.createRandom().address;
  const forcedRecipient = hardhatEthers.Wallet.createRandom().address;

  console.log(`Deployer: ${deployerAddress}`);
  console.log(`Frozen holder: ${holder.address}`);
  console.log(`Forced transfer request: from=${holder.address} to=${forcedRecipient} amount=${FORCED_TRANSFER_AMOUNT}`);

  for (const roleName of ["MINTER_ROLE", "ENFORCER_ROLE", "ERC20ENFORCER_ROLE", "SNAPSHOOTER_ROLE"] as const) {
    const role: string = await cmtat[roleName]();
    assert.equal(await cmtat.hasRole(role, deployerAddress), true, `Missing ${roleName}`);
    log("hasRole", `${roleName} granted to ${deployerAddress}`, "read");
  }

  let receipt = await send("mint deployer", cmtat.mint(deployerAddress, MINT_AMOUNT));
  log("mint(address,uint256)", `minted ${MINT_AMOUNT} to deployer`, receipt.hash);

  receipt = await send("mint frozen holder", cmtat.mint(holder.address, 2n));
  log("mint(address,uint256)", `minted 2 to second test address ${holder.address}`, receipt.hash);

  receipt = await send("setAddressFrozen true", cmtat.setAddressFrozen(holder.address, true));
  assert.equal(await cmtat.isFrozen(holder.address), true);
  log("setAddressFrozen(addr,true)", `froze ${holder.address}; isFrozen == true`, receipt.hash);

  await expectRevert("transfer(to frozen)", () => cmtat.transfer.staticCall(holder.address, 1n));
  const holderCmtat = cmtat.connect(holder) as Contract;
  await expectRevert("transfer(from frozen)", () => holderCmtat.transfer.staticCall(deployerAddress, 1n));

  receipt = await send("setAddressFrozen false", cmtat.setAddressFrozen(holder.address, false));
  assert.equal(await cmtat.isFrozen(holder.address), false);
  log("setAddressFrozen(addr,false)", `unfroze ${holder.address}; isFrozen == false`, receipt.hash);

  receipt = await send(
    "batchSetAddressFrozen true",
    cmtat.batchSetAddressFrozen([batchOne, batchTwo], [true, true]),
  );
  assert.equal(await cmtat.isFrozen(batchOne), true);
  assert.equal(await cmtat.isFrozen(batchTwo), true);
  log("batchSetAddressFrozen([...],[...])", `froze ${batchOne} and ${batchTwo}`, receipt.hash);

  receipt = await send(
    "batchSetAddressFrozen false",
    cmtat.batchSetAddressFrozen([batchOne, batchTwo], [false, false]),
  );
  assert.equal(await cmtat.isFrozen(batchOne), false);
  assert.equal(await cmtat.isFrozen(batchTwo), false);
  log("batchSetAddressFrozen([...],[...])", "unfroze batch test addresses", receipt.hash);

  const frozenBefore: bigint = await cmtat.getFrozenTokens(deployerAddress);
  receipt = await send("freezePartialTokens", cmtat.freezePartialTokens(deployerAddress, PARTIAL_FREEZE_AMOUNT));
  const balanceAfterFreeze: bigint = await cmtat.balanceOf(deployerAddress);
  const frozenAfter: bigint = await cmtat.getFrozenTokens(deployerAddress);
  const activeAfter: bigint = await cmtat.getActiveBalanceOf(deployerAddress);
  assert.equal(frozenAfter, frozenBefore + PARTIAL_FREEZE_AMOUNT);
  assert.equal(activeAfter, balanceAfterFreeze - frozenAfter);
  log(
    "freezePartialTokens(addr,amount)",
    `frozen=${frozenAfter}; active=${activeAfter}`,
    receipt.hash,
  );

  await expectRevert("transfer exceeding active balance", () =>
    cmtat.transfer.staticCall(batchOne, activeAfter + 1n),
  );

  receipt = await send("unfreezePartialTokens", cmtat.unfreezePartialTokens(deployerAddress, PARTIAL_FREEZE_AMOUNT));
  assert.equal(await cmtat.getFrozenTokens(deployerAddress), frozenBefore);
  log("unfreezePartialTokens(addr,amount)", `released ${PARTIAL_FREEZE_AMOUNT}`, receipt.hash);

  const snapshotArtifact = compileSnapshotEngineMock();
  const SnapshotEngine = new ethers.ContractFactory(snapshotArtifact.abi, snapshotArtifact.bytecode, deployer);
  const snapshotEngine = await SnapshotEngine.deploy(CMTAT_ADDRESS, deployerAddress);
  await snapshotEngine.waitForDeployment();
  const snapshotAddress = await snapshotEngine.getAddress();
  const deployTx = snapshotEngine.deploymentTransaction();
  assert(deployTx, "SnapshotEngine deployment tx missing");
  log("SnapshotEngineMock deployment", `deployed at ${snapshotAddress}`, deployTx.hash);

  receipt = await send("setSnapshotEngine", cmtat.setSnapshotEngine(snapshotAddress));
  assert.equal((await cmtat.snapshotEngine()).toLowerCase(), snapshotAddress.toLowerCase());
  log("setSnapshotEngine + snapshotEngine", `wired ${snapshotAddress}`, receipt.hash);

  const latest = await provider.getBlock("latest");
  assert(latest, "latest block unavailable");
  const snapshotTime = BigInt(latest.timestamp + 120);
  const snapshot = new Contract(snapshotAddress, SNAPSHOT_ABI, deployer);
  await snapshot.scheduleSnapshot.staticCall(snapshotTime);
  receipt = await send("scheduleSnapshot", snapshot.scheduleSnapshot(snapshotTime));
  log("scheduleSnapshot(time)", `scheduled snapshot at ${snapshotTime}`, receipt.hash);

  await waitUntil(snapshotTime);
  receipt = await send("snapshot trigger transfer", cmtat.transfer(batchOne, 1n));
  const [ownerBalance, snapshotSupply] = await snapshot.snapshotInfo(snapshotTime, deployerAddress);
  assert(ownerBalance > 0n, "snapshot owner balance should be nonzero");
  assert(snapshotSupply > 0n, "snapshot total supply should be nonzero");
  log(
    "snapshotInfo(time,deployer)",
    `after trigger tx, ownerBalance=${ownerBalance}; totalSupply=${snapshotSupply}`,
    receipt.hash,
  );

  log(
    "forcedTransfer(from,to,amount)",
    `DEFAULT_ADMIN_ROLE needed; ask Jesus to execute forcedTransfer(${holder.address}, ${forcedRecipient}, ${FORCED_TRANSFER_AMOUNT})`,
    "pending admin tx",
    "pending",
  );

  console.log("\n| Function | What I did | Tx hash | Result |");
  console.log("|---|---|---|---|");
  for (const row of rows) {
    console.log(`| ${row.feature} | ${row.action} | ${row.tx} | ${row.result} |`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
