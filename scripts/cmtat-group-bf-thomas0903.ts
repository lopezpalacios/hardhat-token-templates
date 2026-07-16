import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import type { BaseContract, Interface, TransactionReceipt, Wallet } from "ethers";
import { ethers, network } from "hardhat";

const SHARED_CMTAT = "0xb7B7ACFEb7c485143AC289315C8c7D441AF97201";
const EXPECTED_DEPLOYER = "0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36";
const SEPOLIA_CHAIN_ID = 11155111n;
const LIVE_ACK = "issue-27-shared-sepolia";
const DOCUMENT_NAME = "cmtat-issue-27-thomas0903";
const DOCUMENT_URI = "https://example.invalid/cmtat/issue-27/thomas0903";
const DOCUMENT_HASH = ethers.keccak256(
  ethers.toUtf8Bytes("CMTAT issue #27 Thomas DocumentEngine experiment")
);

const MINTER_ROLE = ethers.id("MINTER_ROLE");
const PAUSER_ROLE = ethers.id("PAUSER_ROLE");
const DOCUMENT_ROLE = ethers.id("DOCUMENT_ROLE");
const DEFAULT_ADMIN_ROLE = ethers.ZeroHash;

const liveAbi = [
  "function paused() view returns (bool)",
  "function deactivated() view returns (bool)",
  "function trustedForwarder() view returns (address)",
  "function isTrustedForwarder(address) view returns (bool)",
  "function documentEngine() view returns (address)",
  "function getDocument(string) view returns (tuple(string uri,bytes32 documentHash,uint256 lastModified))",
  "function getAllDocuments() view returns (string[])",
  "function hasRole(bytes32,address) view returns (bool)",
  "function getRoleAdmin(bytes32) view returns (bytes32)",
  "function grantRole(bytes32,address)",
  "function revokeRole(bytes32,address)",
  "function renounceRole(bytes32,address)",
  "function balanceOf(address) view returns (uint256)",
  "function totalSupply() view returns (uint256)",
  "function pause()",
  "function unpause()",
  "function transfer(address,uint256) returns (bool)",
  "function mint(address,uint256)",
  "function setDocumentEngine(address)",
  "error AccessControlUnauthorizedAccount(address account,bytes32 neededRole)",
  "error CMTAT_InvalidTransfer(address from,address to,uint256 amount)",
];

type RevertLike = {
  data?: string;
  shortMessage?: string;
  message?: string;
  info?: { error?: { data?: string } };
};

type TxRecord = {
  label: string;
  hash: string;
  blockNumber: number;
};

const transactions: TxRecord[] = [];
const expectedReverts: string[] = [];
const deployedAddresses: Record<string, string> = {};

function keychainWallet(
  service: string,
  account: string
): Wallet {
  if (process.platform !== "darwin") {
    throw new Error(
      "Keychain-backed signer requires macOS (security CLI). On Linux, inject PRIVATE_KEY or adapt this helper to pass/secret-tool."
    );
  }

  let privateKey: string;
  try {
    privateKey = execFileSync(
      "security",
      ["find-generic-password", "-s", service, "-a", account, "-w"],
      { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }
    ).trim();
  } catch (error) {
    throw new Error(
      `Failed to read Keychain key (${service}/${account}) via 'security': ${error instanceof Error ? error.message : String(error)}`
    );
  }

  return new ethers.Wallet(privateKey, ethers.provider);
}

async function record(
  label: string,
  tx: { hash: string; wait: () => Promise<TransactionReceipt | null> }
) {
  const receipt = await tx.wait();
  assert(receipt, `${label}: transaction receipt missing`);
  assert.equal(receipt.status, 1, `${label}: transaction failed`);
  transactions.push({ label, hash: tx.hash, blockNumber: receipt.blockNumber });
  console.log(`${label}: ${tx.hash} (block ${receipt.blockNumber})`);
}

async function expectRevert(
  label: string,
  action: () => Promise<unknown>,
  contractInterface?: Interface,
  expectedName?: string
) {
  try {
    await action();
  } catch (caught) {
    const error = caught as RevertLike;
    const data = error.data ?? error.info?.error?.data;
    let parsed: ReturnType<Interface["parseError"]> | null = null;
    if (data && contractInterface) {
      try {
        parsed = contractInterface.parseError(data);
      } catch {
        parsed = null;
      }
    }
    const observed = parsed?.name ?? error.shortMessage ?? error.message ?? "unknown revert";
    if (expectedName) assert.equal(parsed?.name, expectedName, `${label}: wrong revert`);
    expectedReverts.push(result);
    console.log(`expected revert — ${result}`);
    return;
  }
  assert.fail(`${label}: call unexpectedly succeeded`);
}

async function recordDeployment(label: string, contract: BaseContract) {
  await contract.waitForDeployment();
  const tx = contract.deploymentTransaction();
  assert(tx, `${label}: deployment transaction missing`);
  await record(label, tx);
  const address = await contract.getAddress();
  deployedAddresses[label] = address;
  console.log(`${label} address: ${address}`);
}

async function runLocal() {
  const [admin, holder, scratch] = await ethers.getSigners();
  const cmtat = await ethers.deployContract("CMTATStandalone", [
    ethers.ZeroAddress,
    admin.address,
    { name: "Thomas CMTAT Experiment", symbol: "TCMTAT", decimalsIrrevocable: 0 },
    {
      tokenId: "THOMAS-ISSUE-27",
      terms: {
        name: "Experiment terms",
        uri: DOCUMENT_URI,
        documentHash: DOCUMENT_HASH,
      },
      information: "Local-only lifecycle and deactivation experiment",
    },
    {
      ruleEngine: ethers.ZeroAddress,
      snapshotEngine: ethers.ZeroAddress,
      documentEngine: ethers.ZeroAddress,
    },
  ]);
  await recordDeployment("deploy local CMTAT", cmtat);

  const documents = await ethers.deployContract("DocumentEngineThomas0903", [
    admin.address,
  ]);
  await recordDeployment("deploy local DocumentEngine", documents);

  assert.equal(await cmtat.getRoleAdmin(MINTER_ROLE), DEFAULT_ADMIN_ROLE);
  assert.equal(await cmtat.getRoleAdmin(PAUSER_ROLE), DEFAULT_ADMIN_ROLE);
  assert.equal(await cmtat.getRoleAdmin(DOCUMENT_ROLE), DEFAULT_ADMIN_ROLE);
  assert.equal(await cmtat.hasRole(DEFAULT_ADMIN_ROLE, admin.address), true);
  assert.equal(await cmtat.trustedForwarder(), ethers.ZeroAddress);
  assert.equal(await cmtat.isTrustedForwarder(admin.address), false);
  assert.equal(await cmtat.isTrustedForwarder(ethers.ZeroAddress), true);

  await cmtat.grantRole.staticCall(MINTER_ROLE, scratch.address);
  await record("grant scratch MINTER_ROLE", await cmtat.grantRole(MINTER_ROLE, scratch.address));
  assert.equal(await cmtat.hasRole(MINTER_ROLE, scratch.address), true);
  await cmtat.connect(scratch)["mint(address,uint256)"].staticCall(scratch.address, 2n);
  await record(
    "scratch mint 2",
    await cmtat.connect(scratch)["mint(address,uint256)"](scratch.address, 2n)
  );
  await record("revoke scratch MINTER_ROLE", await cmtat.revokeRole(MINTER_ROLE, scratch.address));
  assert.equal(await cmtat.hasRole(MINTER_ROLE, scratch.address), false);
  await expectRevert(
    "unauthorized scratch mint after revoke",
    () => cmtat.connect(scratch)["mint(address,uint256)"].staticCall(scratch.address, 1n),
    cmtat.interface,
    "AccessControlUnauthorizedAccount"
  );
  await record("regrant scratch MINTER_ROLE", await cmtat.grantRole(MINTER_ROLE, scratch.address));
  await record(
    "scratch renounce MINTER_ROLE",
    await cmtat.connect(scratch).renounceRole(MINTER_ROLE, scratch.address)
  );
  assert.equal(await cmtat.hasRole(MINTER_ROLE, scratch.address), false);

  await record("mint holder transfer balance", await cmtat["mint(address,uint256)"](holder.address, 3n));
  await cmtat.pause.staticCall();
  await record("pause local CMTAT", await cmtat.pause());
  assert.equal(await cmtat.paused(), true);
  await expectRevert(
    "transfer while paused",
    () => cmtat.connect(holder).transfer.staticCall(scratch.address, 1n),
    cmtat.interface,
    "CMTAT_InvalidTransfer"
  );
  await record("unpause local CMTAT", await cmtat.unpause());
  assert.equal(await cmtat.paused(), false);
  await cmtat.connect(holder).transfer.staticCall(scratch.address, 1n);
  await record("transfer after unpause", await cmtat.connect(holder).transfer(scratch.address, 1n));

  await cmtat.setDocumentEngine.staticCall(await documents.getAddress());
  await record("set local DocumentEngine", await cmtat.setDocumentEngine(await documents.getAddress()));
  await record(
    "register local test document",
    await documents.setDocument({
      name: DOCUMENT_NAME,
      uri: DOCUMENT_URI,
      documentHash: DOCUMENT_HASH,
    })
  );
  const document = await cmtat.getDocument(DOCUMENT_NAME);
  assert.equal(document.uri, DOCUMENT_URI);
  assert.equal(document.documentHash, DOCUMENT_HASH);
  assert(document.lastModified > 0n);
  assert.deepEqual(Array.from(await cmtat.getAllDocuments()), [DOCUMENT_NAME]);

  await expectRevert(
    "deactivate before pause",
    () => cmtat.deactivateContract.staticCall(),
    cmtat.interface,
    "ExpectedPause"
  );
  await record("pause before local deactivation", await cmtat.pause());
  await cmtat.deactivateContract.staticCall();
  await record("deactivate local CMTAT", await cmtat.deactivateContract());
  assert.equal(await cmtat.deactivated(), true);
  assert.equal(await cmtat.paused(), true);
  await expectRevert(
    "unpause after irreversible deactivation",
    () => cmtat.unpause.staticCall(),
    cmtat.interface,
    "CMTAT_PauseModule_ContractIsDeactivated"
  );

  console.log("Local final state: deactivated=true, paused=true (irreversible standalone lifecycle).");
}

async function runLive() {
  assert.equal(
    process.env.CMTAT_LIVE_WRITE_ACK,
    LIVE_ACK,
    `Set CMTAT_LIVE_WRITE_ACK=${LIVE_ACK} only after issue #27 roles are verified`
  );

  const chainId = (await ethers.provider.getNetwork()).chainId;
  assert.equal(chainId, SEPOLIA_CHAIN_ID, "live mode requires Sepolia");
  assert.equal(
    ethers.getAddress(process.env.CMTAT_SHARED_ADDRESS ?? SHARED_CMTAT),
    SHARED_CMTAT,
    "live mode is locked to the shared issue #27 CMTAT"
  );

  const deployer = keychainWallet(
    process.env.CMTAT_DEPLOYER_KEYCHAIN_SERVICE ?? "eth-deployer",
    process.env.CMTAT_DEPLOYER_KEYCHAIN_ACCOUNT ?? "deployer"
  );
  const scratch = keychainWallet(
    process.env.CMTAT_SCRATCH_KEYCHAIN_SERVICE ?? "eth-deployer",
    process.env.CMTAT_SCRATCH_KEYCHAIN_ACCOUNT ?? "cmtat-issue-27-scratch-thomas0903"
  );
  assert.equal(ethers.getAddress(deployer.address), EXPECTED_DEPLOYER);
  assert.notEqual(scratch.address, deployer.address, "scratch signer must be separate");

  const code = await ethers.provider.getCode(SHARED_CMTAT);
  assert.notEqual(code, "0x", "shared CMTAT has no bytecode");
  const cmtat = new ethers.Contract(SHARED_CMTAT, liveAbi, deployer);

  const roleChecks = {
    DEFAULT_ADMIN_ROLE: await cmtat.hasRole(DEFAULT_ADMIN_ROLE, deployer.address),
    MINTER_ROLE: await cmtat.hasRole(MINTER_ROLE, deployer.address),
    PAUSER_ROLE: await cmtat.hasRole(PAUSER_ROLE, deployer.address),
    DOCUMENT_ROLE: await cmtat.hasRole(DOCUMENT_ROLE, deployer.address),
  };
  console.log("Live role preflight:", roleChecks);
  assert.equal(await cmtat.deactivated(), false, "shared CMTAT is deactivated");
  assert.equal(await cmtat.trustedForwarder(), ethers.ZeroAddress);
  assert.equal(await cmtat.isTrustedForwarder(deployer.address), false);
  assert.equal(await cmtat.isTrustedForwarder(ethers.ZeroAddress), true);
  for (const role of [MINTER_ROLE, PAUSER_ROLE, DOCUMENT_ROLE]) {
    assert.equal(await cmtat.getRoleAdmin(role), DEFAULT_ADMIN_ROLE);
  }

  const requiredSharedRoles = {
    MINTER_ROLE: roleChecks.MINTER_ROLE,
    PAUSER_ROLE: roleChecks.PAUSER_ROLE,
    DOCUMENT_ROLE: roleChecks.DOCUMENT_ROLE,
  };
  const missingRoles = Object.entries(requiredSharedRoles)
    .filter(([, present]) => !present)
    .map(([role]) => role);
  assert.deepEqual(
    missingRoles,
    [],
    `No live writes sent. Required roles missing: ${missingRoles.join(", ")}`
  );
  assert.equal(await cmtat.documentEngine(), ethers.ZeroAddress, "shared DocumentEngine changed; review before overwrite");
  assert.equal(await cmtat.paused(), false, "shared CMTAT already paused; review before continuing");
  assert.equal(
    roleChecks.DEFAULT_ADMIN_ROLE,
    false,
    "shared admin role must remain with the maintainer"
  );

  const minimumScratchGas = ethers.parseEther("0.002");
  const scratchGas = await ethers.provider.getBalance(scratch.address);
  if (scratchGas < minimumScratchGas) {
    await record(
      "fund scratch signer gas",
      await deployer.sendTransaction({ to: scratch.address, value: minimumScratchGas - scratchGas })
    );
  }

  await cmtat.pause.staticCall();
  await record("pause shared CMTAT", await cmtat.pause());
  assert.equal(await cmtat.paused(), true);
  try {
    await expectRevert(
      "shared transfer while paused",
      () => cmtat.transfer.staticCall(scratch.address, 1n),
      cmtat.interface,
      "CMTAT_InvalidTransfer"
    );
  } finally {
    if (await cmtat.paused()) {
      await record("unpause shared CMTAT", await cmtat.unpause());
    }
  }
  await cmtat.transfer.staticCall(scratch.address, 1n);
  await record("shared transfer after unpause", await cmtat.transfer(scratch.address, 1n));

  const factory = await ethers.getContractFactory("DocumentEngineThomas0903", deployer);
  const documents = await factory.deploy(deployer.address);
  await recordDeployment("deploy Sepolia DocumentEngine", documents);
  await cmtat.setDocumentEngine.staticCall(await documents.getAddress());
  await record("set shared DocumentEngine", await cmtat.setDocumentEngine(await documents.getAddress()));
  await record(
    "register shared test document",
    await documents.setDocument({
      name: DOCUMENT_NAME,
      uri: DOCUMENT_URI,
      documentHash: DOCUMENT_HASH,
    })
  );
  const document = await cmtat.getDocument(DOCUMENT_NAME);
  assert.equal(document.uri, DOCUMENT_URI);
  assert.equal(document.documentHash, DOCUMENT_HASH);
  assert(document.lastModified > 0n);
  assert((await cmtat.getAllDocuments()).includes(DOCUMENT_NAME));

  const throwawayFactory = await ethers.getContractFactory("CMTATStandalone", deployer);
  const throwaway = await throwawayFactory.deploy(
    ethers.ZeroAddress,
    deployer.address,
    {
      name: "Thomas Issue 27 Throwaway",
      symbol: "T27",
      decimalsIrrevocable: 0,
    },
    {
      tokenId: "THOMAS-ISSUE-27-THROWAWAY",
      terms: {
        name: "Throwaway experiment terms",
        uri: DOCUMENT_URI,
        documentHash: DOCUMENT_HASH,
      },
      information: "Sepolia role lifecycle and irreversible deactivation experiment",
    },
    {
      ruleEngine: ethers.ZeroAddress,
      snapshotEngine: ethers.ZeroAddress,
      documentEngine: ethers.ZeroAddress,
    }
  );
  await recordDeployment("deploy Sepolia throwaway CMTAT", throwaway);
  assert.notEqual(await throwaway.getAddress(), SHARED_CMTAT);
  assert.equal(await throwaway.hasRole(DEFAULT_ADMIN_ROLE, deployer.address), true);
  const scratchThrowaway = throwaway.connect(scratch);

  await throwaway.grantRole.staticCall(MINTER_ROLE, scratch.address);
  await record(
    "grant scratch MINTER_ROLE on throwaway",
    await throwaway.grantRole(MINTER_ROLE, scratch.address)
  );
  assert.equal(await throwaway.hasRole(MINTER_ROLE, scratch.address), true);
  await scratchThrowaway["mint(address,uint256)"].staticCall(scratch.address, 2n);
  await record(
    "scratch mint 2 on throwaway",
    await scratchThrowaway["mint(address,uint256)"](scratch.address, 2n)
  );
  await record(
    "revoke scratch MINTER_ROLE on throwaway",
    await throwaway.revokeRole(MINTER_ROLE, scratch.address)
  );
  await expectRevert(
    "unauthorized scratch mint after throwaway revoke",
    () => scratchThrowaway["mint(address,uint256)"].staticCall(scratch.address, 1n),
    throwaway.interface,
    "AccessControlUnauthorizedAccount"
  );
  await record(
    "regrant scratch MINTER_ROLE on throwaway",
    await throwaway.grantRole(MINTER_ROLE, scratch.address)
  );
  await record(
    "scratch renounce MINTER_ROLE on throwaway",
    await scratchThrowaway.renounceRole(MINTER_ROLE, scratch.address)
  );
  assert.equal(await throwaway.hasRole(MINTER_ROLE, scratch.address), false);

  await throwaway.pause.staticCall();
  await record("pause throwaway before deactivation", await throwaway.pause());
  await throwaway.deactivateContract.staticCall();
  await record("deactivate throwaway CMTAT", await throwaway.deactivateContract());
  assert.equal(await throwaway.deactivated(), true);
  assert.equal(await throwaway.paused(), true);
  await expectRevert(
    "unpause throwaway after irreversible deactivation",
    () => throwaway.unpause.staticCall(),
    throwaway.interface,
    "CMTAT_PauseModule_ContractIsDeactivated"
  );

  assert.equal(await cmtat.paused(), false);
  assert.equal(await cmtat.deactivated(), false);
  console.log("Shared final state: paused=false, deactivated=false.");
  console.log("Throwaway final state: paused=true, deactivated=true, scratch MINTER_ROLE=false.");
}

async function main() {
  const mode = process.env.CMTAT_EXPERIMENT_MODE ?? "local";
  console.log(`CMTAT Group B+F mode=${mode} network=${network.name}`);
  if (mode === "local") {
    await runLocal();
  } else if (mode === "live") {
    await runLive();
  } else {
    throw new Error(`Unknown CMTAT_EXPERIMENT_MODE: ${mode}`);
  }

  console.log("RESULT_JSON");
  console.log(
    JSON.stringify(
      {
        mode,
        sharedContract: mode === "live" ? SHARED_CMTAT : null,
        deployedAddresses,
        transactions,
        expectedReverts,
      },
      null,
      2
    )
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
