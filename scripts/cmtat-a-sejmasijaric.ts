import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  Contract,
  ethers,
  JsonRpcProvider,
  JsonRpcSigner,
  NonceManager,
  TransactionReceipt,
  TransactionResponse,
  Wallet,
} from "ethers";

const CMTAT_ADDRESS = "0xb7B7ACFEb7c485143AC289315C8c7D441AF97201";
const RPC_URL =
  process.env.CMTAT_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com";
const KEYCHAIN_SERVICE = "eth-deployer-sejmasijaric";
const CMTAT_ADMIN = "0x664644392ecd16D81c8af69D548c7870D4436930";
const TEST_ISIN = "CH0000000007";
const TEST_NAME = "CMTAT Group A Test";
const TEST_SYMBOL = "CMTA-A";

const RECIPIENT_ONE = ethers.getAddress(
  "0x000000000000000000000000000000000000dead",
);
const RECIPIENT_TWO = ethers.getAddress(
  "0x000000000000000000000000000000000000beef",
);
const UNAUTHORIZED_CALLER = ethers.getAddress(
  "0x0000000000000000000000000000000000000001",
);

const CMTAT_ABI = [
  "error AccessControlUnauthorizedAccount(address account, bytes32 neededRole)",
  "function MINTER_ROLE() view returns (bytes32)",
  "function BURNER_ROLE() view returns (bytes32)",
  "function BURNER_FROM_ROLE() view returns (bytes32)",
  "function EXTRA_INFORMATION_ROLE() view returns (bytes32)",
  "function DEFAULT_ADMIN_ROLE() view returns (bytes32)",
  "function hasRole(bytes32 role, address account) view returns (bool)",
  "function grantRole(bytes32 role, address account)",
  "function paused() view returns (bool)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address account) view returns (uint256)",
  "function allowance(address owner, address spender) view returns (uint256)",
  "function approve(address spender, uint256 amount) returns (bool)",
  "function mint(address account, uint256 amount)",
  "function batchMint(address[] accounts, uint256[] amounts)",
  "function burn(address account, uint256 amount, bytes data)",
  "function batchBurn(address[] accounts, uint256[] amounts, bytes data)",
  "function burnFrom(address account, uint256 amount)",
  "function burnAndMint(address from, address to, uint256 amountToBurn, uint256 amountToMint, bytes data)",
  "function batchTransfer(address[] recipients, uint256[] amounts) returns (bool)",
  "function batchBalanceOf(address[] accounts) view returns (uint256[] balances, uint256 totalSupply_)",
  "function tokenId() view returns (string)",
  "function setTokenId(string tokenId_)",
  "function name() view returns (string)",
  "function setName(string name_)",
  "function symbol() view returns (string)",
  "function setSymbol(string symbol_)",
  "function version() view returns (string)",
] as const;

type EvidenceRow = {
  feature: string;
  function: string;
  txHashes: string[];
  result: string;
};

function loadDeployerKey(): string {
  return execFileSync(
    "security",
    ["find-generic-password", "-s", KEYCHAIN_SERVICE, "-w"],
    { encoding: "utf8" },
  ).trim();
}

async function confirmTransaction(
  label: string,
  transactionPromise: Promise<TransactionResponse>,
): Promise<TransactionReceipt> {
  const transaction = await transactionPromise;
  console.log(`${label} tx: ${transaction.hash}`);

  const receipt = await transaction.wait();
  assert(receipt, `${label} transaction was not mined`);
  assert.equal(receipt.status, 1, `${label} transaction failed`);
  return receipt;
}

function revertData(error: unknown): string {
  const candidate = error as {
    data?: unknown;
    error?: { data?: unknown };
    info?: { error?: { data?: unknown } };
  };
  const data =
    candidate.data ?? candidate.error?.data ?? candidate.info?.error?.data;

  if (typeof data !== "string") {
    throw new Error("Expected revert data was not returned");
  }
  return data;
}

async function assertUnauthorizedRoleRevert(
  provider: JsonRpcProvider,
  contract: Contract,
  functionSignature: string,
  args: readonly unknown[],
  expectedRole: string,
): Promise<string> {
  const data = contract.interface.encodeFunctionData(functionSignature, args);

  try {
    await provider.call({
      from: UNAUTHORIZED_CALLER,
      to: CMTAT_ADDRESS,
      data,
    });
    assert.fail(`${functionSignature} unexpectedly succeeded`);
  } catch (error) {
    const decoded = contract.interface.parseError(revertData(error));
    assert(decoded, `Could not decode ${functionSignature} revert`);
    assert.equal(decoded.name, "AccessControlUnauthorizedAccount");
    assert.equal(
      decoded.args[0].toLowerCase(),
      UNAUTHORIZED_CALLER.toLowerCase(),
    );
    assert.equal(decoded.args[1].toLowerCase(), expectedRole.toLowerCase());

    const result = `${decoded.name}(${decoded.args[0]}, ${decoded.args[1]})`;
    console.log(`${functionSignature} expected revert: ${result}`);
    return result;
  }
}

async function runLiveMetadata(
  provider: JsonRpcProvider,
  deployer: Wallet,
  cmtat: Contract,
) {
  assert.equal((await provider.getNetwork()).chainId, 11155111n, "Not Sepolia");
  const extraInformationRole: string = await cmtat.EXTRA_INFORMATION_ROLE();
  assert.equal(
    await cmtat.hasRole(extraInformationRole, deployer.address),
    true,
    `${deployer.address} is missing EXTRA_INFORMATION_ROLE`,
  );

  const originalTokenId: string = await cmtat.tokenId();
  const setReceipt = await confirmTransaction(
    "setTokenId",
    cmtat.setTokenId(TEST_ISIN),
  );
  assert.equal(await cmtat.tokenId(), TEST_ISIN);

  const restoreReceipt = await confirmTransaction(
    "restore tokenId",
    cmtat.setTokenId(originalTokenId),
  );
  assert.equal(await cmtat.tokenId(), originalTokenId);

  const contractVersion: string = await cmtat.version();
  assert.equal(contractVersion, "3.0.0");
  console.log(
    JSON.stringify(
      {
        mode: "live metadata",
        deployer: deployer.address,
        setTokenId: setReceipt.hash,
        restoreTokenId: restoreReceipt.hash,
        testIsin: TEST_ISIN,
        restoredTokenId: originalTokenId,
        version: contractVersion,
      },
      null,
      2,
    ),
  );
}

async function runForkMetadata(
  provider: JsonRpcProvider,
  deployer: Wallet,
  cmtat: Contract,
) {
  assert.equal(
    (await provider.getNetwork()).chainId,
    31337n,
    "Metadata fork mode requires a local Hardhat fork",
  );
  const defaultAdminRole: string = await cmtat.DEFAULT_ADMIN_ROLE();
  assert.equal(await cmtat.hasRole(defaultAdminRole, CMTAT_ADMIN), true);
  assert.equal(await cmtat.hasRole(defaultAdminRole, deployer.address), false);

  await provider.send("hardhat_impersonateAccount", [CMTAT_ADMIN]);
  await provider.send("hardhat_setBalance", [CMTAT_ADMIN, "0x56BC75E2D63100000"]);
  const adminSigner = new JsonRpcSigner(provider, CMTAT_ADMIN);
  const adminContract = cmtat.connect(adminSigner) as Contract;
  const grantReceipt = await confirmTransaction(
    "fork grant DEFAULT_ADMIN_ROLE",
    adminContract.grantRole(defaultAdminRole, deployer.address),
  );
  assert.equal(await cmtat.hasRole(defaultAdminRole, deployer.address), true);
  const forkCmtat = cmtat.connect(new NonceManager(deployer)) as Contract;

  const originalName: string = await cmtat.name();
  const originalSymbol: string = await cmtat.symbol();
  const setNameReceipt = await confirmTransaction(
    "fork setName",
    forkCmtat.setName(TEST_NAME),
  );
  assert.equal(await cmtat.name(), TEST_NAME);
  const setSymbolReceipt = await confirmTransaction(
    "fork setSymbol",
    forkCmtat.setSymbol(TEST_SYMBOL),
  );
  assert.equal(await cmtat.symbol(), TEST_SYMBOL);

  const restoreNameReceipt = await confirmTransaction(
    "fork restore name",
    forkCmtat.setName(originalName),
  );
  const restoreSymbolReceipt = await confirmTransaction(
    "fork restore symbol",
    forkCmtat.setSymbol(originalSymbol),
  );
  assert.equal(await cmtat.name(), originalName);
  assert.equal(await cmtat.symbol(), originalSymbol);
  await provider.send("hardhat_stopImpersonatingAccount", [CMTAT_ADMIN]);

  console.log(
    JSON.stringify(
      {
        mode: "local Sepolia fork metadata",
        deployer: deployer.address,
        grantDefaultAdminRole: grantReceipt.hash,
        setName: setNameReceipt.hash,
        setSymbol: setSymbolReceipt.hash,
        restoreName: restoreNameReceipt.hash,
        restoreSymbol: restoreSymbolReceipt.hash,
        restoredName: originalName,
        restoredSymbol: originalSymbol,
      },
      null,
      2,
    ),
  );
}

async function main() {
  const provider = new JsonRpcProvider(RPC_URL);
  const deployer = new Wallet(loadDeployerKey(), provider);
  const cmtat = new Contract(CMTAT_ADDRESS, CMTAT_ABI, deployer);
  const evidence: EvidenceRow[] = [];

  console.log(`CMTAT: ${CMTAT_ADDRESS}`);
  console.log(`deployer: ${deployer.address}`);
  console.log(`chainId: ${(await provider.getNetwork()).chainId}`);

  if (process.argv.includes("--metadata-live")) {
    await runLiveMetadata(provider, deployer, cmtat);
    return;
  }
  if (process.argv.includes("--metadata-fork")) {
    await runForkMetadata(provider, deployer, cmtat);
    return;
  }

  assert.equal((await provider.getNetwork()).chainId, 11155111n, "Not Sepolia");
  assert.equal(await cmtat.paused(), false, "CMTAT is paused");
  assert.equal(await cmtat.decimals(), 0n, "CMTAT decimals must be zero");

  const minterRole: string = await cmtat.MINTER_ROLE();
  const burnerRole: string = await cmtat.BURNER_ROLE();
  const burnerFromRole: string = await cmtat.BURNER_FROM_ROLE();
  const requiredRoles = [
    ["MINTER_ROLE", minterRole],
    ["BURNER_ROLE", burnerRole],
    ["BURNER_FROM_ROLE", burnerFromRole],
  ] as const;

  for (const [name, role] of requiredRoles) {
    const granted = await cmtat.hasRole(role, deployer.address);
    console.log(`${name}: ${granted}`);
    assert.equal(granted, true, `${deployer.address} is missing ${name}`);
  }

  assert.equal(await cmtat.hasRole(minterRole, UNAUTHORIZED_CALLER), false);
  assert.equal(await cmtat.hasRole(burnerRole, UNAUTHORIZED_CALLER), false);

  let supplyBefore: bigint = await cmtat.totalSupply();
  let balanceBefore: bigint = await cmtat.balanceOf(deployer.address);
  const mintReceipt = await confirmTransaction(
    "mint",
    cmtat["mint(address,uint256)"](deployer.address, 100n),
  );
  assert.equal(await cmtat.balanceOf(deployer.address), balanceBefore + 100n);
  assert.equal(await cmtat.totalSupply(), supplyBefore + 100n);
  evidence.push({
    feature: "mint",
    function: "mint(address,uint256)",
    txHashes: [mintReceipt.hash],
    result: "deployer balance +100; total supply +100",
  });

  supplyBefore = await cmtat.totalSupply();
  const recipientOneBefore: bigint = await cmtat.balanceOf(RECIPIENT_ONE);
  const recipientTwoBefore: bigint = await cmtat.balanceOf(RECIPIENT_TWO);
  const batchMintReceipt = await confirmTransaction(
    "batchMint",
    cmtat.batchMint([RECIPIENT_ONE, RECIPIENT_TWO], [11n, 13n]),
  );
  assert.equal(await cmtat.balanceOf(RECIPIENT_ONE), recipientOneBefore + 11n);
  assert.equal(await cmtat.balanceOf(RECIPIENT_TWO), recipientTwoBefore + 13n);
  assert.equal(await cmtat.totalSupply(), supplyBefore + 24n);
  evidence.push({
    feature: "batchMint",
    function: "batchMint(address[],uint256[])",
    txHashes: [batchMintReceipt.hash],
    result: "two recipients received 11 and 13 in one transaction",
  });

  supplyBefore = await cmtat.totalSupply();
  balanceBefore = await cmtat.balanceOf(deployer.address);
  const burnReceipt = await confirmTransaction(
    "burn",
    cmtat["burn(address,uint256,bytes)"](
      deployer.address,
      7n,
      ethers.toUtf8Bytes("group-a:burn"),
    ),
  );
  assert.equal(await cmtat.balanceOf(deployer.address), balanceBefore - 7n);
  assert.equal(await cmtat.totalSupply(), supplyBefore - 7n);
  evidence.push({
    feature: "burn",
    function: "burn(address,uint256,bytes)",
    txHashes: [burnReceipt.hash],
    result: "deployer balance -7; total supply -7",
  });

  supplyBefore = await cmtat.totalSupply();
  const batchBurnOneBefore: bigint = await cmtat.balanceOf(RECIPIENT_ONE);
  const batchBurnTwoBefore: bigint = await cmtat.balanceOf(RECIPIENT_TWO);
  const batchBurnReceipt = await confirmTransaction(
    "batchBurn",
    cmtat["batchBurn(address[],uint256[],bytes)"](
      [RECIPIENT_ONE, RECIPIENT_TWO],
      [3n, 4n],
      ethers.toUtf8Bytes("group-a:batch-burn"),
    ),
  );
  assert.equal(await cmtat.balanceOf(RECIPIENT_ONE), batchBurnOneBefore - 3n);
  assert.equal(await cmtat.balanceOf(RECIPIENT_TWO), batchBurnTwoBefore - 4n);
  assert.equal(await cmtat.totalSupply(), supplyBefore - 7n);
  evidence.push({
    feature: "batchBurn",
    function: "batchBurn(address[],uint256[],bytes)",
    txHashes: [batchBurnReceipt.hash],
    result: "burned 3 and 4 from two accounts in one transaction",
  });

  const approveReceipt = await confirmTransaction(
    "approve for burnFrom",
    cmtat.approve(deployer.address, 5n),
  );
  assert.equal(await cmtat.allowance(deployer.address, deployer.address), 5n);
  supplyBefore = await cmtat.totalSupply();
  balanceBefore = await cmtat.balanceOf(deployer.address);
  const burnFromReceipt = await confirmTransaction(
    "burnFrom",
    cmtat.burnFrom(deployer.address, 5n),
  );
  assert.equal(await cmtat.allowance(deployer.address, deployer.address), 0n);
  assert.equal(await cmtat.balanceOf(deployer.address), balanceBefore - 5n);
  assert.equal(await cmtat.totalSupply(), supplyBefore - 5n);
  evidence.push({
    feature: "burnFrom",
    function: "approve(address,uint256) + burnFrom(address,uint256)",
    txHashes: [approveReceipt.hash, burnFromReceipt.hash],
    result: "allowance set to 5, consumed to 0, and 5 tokens burned",
  });

  supplyBefore = await cmtat.totalSupply();
  balanceBefore = await cmtat.balanceOf(deployer.address);
  const reissueRecipientBefore: bigint = await cmtat.balanceOf(RECIPIENT_ONE);
  const burnAndMintReceipt = await confirmTransaction(
    "burnAndMint",
    cmtat.burnAndMint(
      deployer.address,
      RECIPIENT_ONE,
      6n,
      8n,
      ethers.toUtf8Bytes("group-a:reissuance"),
    ),
  );
  assert.equal(await cmtat.balanceOf(deployer.address), balanceBefore - 6n);
  assert.equal(
    await cmtat.balanceOf(RECIPIENT_ONE),
    reissueRecipientBefore + 8n,
  );
  assert.equal(await cmtat.totalSupply(), supplyBefore + 2n);
  evidence.push({
    feature: "burnAndMint",
    function: "burnAndMint(address,address,uint256,uint256,bytes)",
    txHashes: [burnAndMintReceipt.hash],
    result: "atomically burned 6, minted 8, and increased supply by 2",
  });

  supplyBefore = await cmtat.totalSupply();
  balanceBefore = await cmtat.balanceOf(deployer.address);
  const transferOneBefore: bigint = await cmtat.balanceOf(RECIPIENT_ONE);
  const transferTwoBefore: bigint = await cmtat.balanceOf(RECIPIENT_TWO);
  const batchTransferReceipt = await confirmTransaction(
    "batchTransfer",
    cmtat.batchTransfer([RECIPIENT_ONE, RECIPIENT_TWO], [2n, 3n]),
  );
  assert.equal(await cmtat.balanceOf(deployer.address), balanceBefore - 5n);
  assert.equal(await cmtat.balanceOf(RECIPIENT_ONE), transferOneBefore + 2n);
  assert.equal(await cmtat.balanceOf(RECIPIENT_TWO), transferTwoBefore + 3n);
  assert.equal(await cmtat.totalSupply(), supplyBefore);
  evidence.push({
    feature: "batchTransfer",
    function: "batchTransfer(address[],uint256[])",
    txHashes: [batchTransferReceipt.hash],
    result: "two recipients received 2 and 3 in one transaction",
  });

  const accounts = [deployer.address, RECIPIENT_ONE, RECIPIENT_TWO];
  const [batchBalances, batchSupply] = await cmtat.batchBalanceOf(accounts);
  const individualBalances = await Promise.all(
    accounts.map((account) => cmtat.balanceOf(account)),
  );
  assert.deepEqual([...batchBalances], individualBalances);
  assert.equal(batchSupply, await cmtat.totalSupply());
  evidence.push({
    feature: "batchBalanceOf",
    function: "batchBalanceOf(address[])",
    txHashes: [],
    result: `balances ${batchBalances.join(", ")} and supply ${batchSupply} matched individual views`,
  });

  const mintRevert = await assertUnauthorizedRoleRevert(
    provider,
    cmtat,
    "mint(address,uint256)",
    [UNAUTHORIZED_CALLER, 1n],
    minterRole,
  );
  evidence.push({
    feature: "unauthorized mint revert",
    function: "mint(address,uint256)",
    txHashes: [],
    result: mintRevert,
  });

  const burnRevert = await assertUnauthorizedRoleRevert(
    provider,
    cmtat,
    "burn(address,uint256,bytes)",
    [deployer.address, 1n, "0x"],
    burnerRole,
  );
  evidence.push({
    feature: "unauthorized burn revert",
    function: "burn(address,uint256,bytes)",
    txHashes: [],
    result: burnRevert,
  });

  console.log("\nEVIDENCE_JSON");
  console.log(
    JSON.stringify(
      {
        contract: CMTAT_ADDRESS,
        deployer: deployer.address,
        recipients: [RECIPIENT_ONE, RECIPIENT_TWO],
        rows: evidence,
      },
      null,
      2,
    ),
  );
  console.log("\nAll Group A CMTAT feature assertions passed.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
