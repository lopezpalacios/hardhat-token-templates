# CMTAT RuleEngine — KYC / whitelist gate (`_marmayer`)

A minimal on-chain compliance gate for a CMTAT v3 security token. It implements
CMTAT's `IRuleEngine` interface and enforces a single rule: **both parties of a
transfer must be on an issuer-managed whitelist** (a stand-in for a KYC
allowlist). This is the "minimal `IRuleEngine` mock that whitelists addresses"
option the issue explicitly allows — it does **not** pull in CMTA's full
[RuleEngine](https://github.com/CMTA/RuleEngine) repo.

## Files

| File | Purpose |
| --- | --- |
| `contracts/RuleEngine_marmayer.sol` | The whitelist `IRuleEngine` (Ownable). |
| `ignition/modules/RuleEngine_marmayer.ts` | Deploys the engine standalone. |
| `ignition/modules/CmtatRuleEngineDemo_marmayer.ts` | Deploys a throwaway CMTAT + the engine and wires them with `setRuleEngine`. |
| `test/rule_engine_marmayer.test.ts` | Full unit + integration coverage. |
| `evidence/marmayer/cmtat-rule-engine.md` | Per-feature evidence table. |

## The exact CMTAT v3 interface implemented

`RuleEngine_marmayer` inherits
`cmtat/contracts/interfaces/engine/IRuleEngine.sol`, which is:

```
IRuleEngine is IERC1404Extend, IERC7551Compliance, IERC3643IComplianceContract
```

That flattens to the following functions the engine implements against:

| Function | Source interface | Role |
| --- | --- | --- |
| `detectTransferRestriction(from,to,value) → uint8` | `IERC1404` | ERC-1404 restriction code (0 = OK). |
| `messageForTransferRestriction(uint8) → string` | `IERC1404` | Human-readable reason. |
| `detectTransferRestrictionFrom(spender,from,to,value) → uint8` | `IERC1404Extend` | Restriction code for the `transferFrom` path. |
| `canTransfer(from,to,value) → bool` | `IERC3643ComplianceRead` | Read-only preview. |
| `canTransferFrom(spender,from,to,value) → bool` | `IERC7551Compliance` | Read-only preview for `transferFrom`. |
| `transferred(from,to,value)` | `IERC3643IComplianceContract` | State hook; **reverts to block**. |
| `transferred(spender,from,to,value)` | `IRuleEngine` | State hook for `transferFrom`; **reverts to block**. |

## How CMTAT invokes the engine on a transfer

Traced through the installed `cmtat` package (v3.0.0):

```
CMTATStandalone.transfer(to, value)                      // 0_CMTATBaseCommon.sol:92
  → _checkTransferred(address(0), from, to, value)       // 0_CMTATBaseCommon.sol:94
  → (override) 1_CMTATBaseRuleEngine._checkTransferred    // 1_CMTATBaseRuleEngine.sol:137
  → ValidationModuleRuleEngine._transferred(...)          // ValidationModuleRuleEngine.sol:128
  → ruleEngine.transferred(from, to, value)              // spender == 0  (direct transfer/mint/burn)
    or ruleEngine.transferred(spender, from, to, value)  // transferFrom path
```

`transferFrom` follows the same path with `spender = msg.sender`
(`0_CMTATBaseCommon.sol:111`). Mint routes through
`_mintOverride → _checkTransferred(address(0), address(0), account, value)` and
burn through `_checkTransferred(address(0), account, address(0), value)`.

Because the token calls the engine's `transferred(...)` inside `_update`, the
engine only has to **revert** to block a transfer — no extra plumbing on the
token side. The read-only `canTransfer` / `canTransferFrom` on the token
(`ValidationModuleRuleEngine.sol:51-70`) also delegate to the engine, so a
blocked transfer both previews as `false` and reverts when actually sent.

> Note on `address(0)` legs: `detectTransferRestriction` skips the whitelist
> check on any leg equal to `address(0)`, so **minting to** and **burning from**
> a whitelisted holder are not blocked by the counterpart being the zero
> address. A holder must still be whitelisted to receive a mint.

## Restriction codes

CMTAT reserves codes `1-12` (`IERC1404Extend.REJECTED_CODE_BASE`), so this
engine uses `20+`:

| Code | Constant | Message |
| --- | --- | --- |
| `0` | `CODE_TRANSFER_OK` | `No restriction` |
| `20` | `CODE_SENDER_NOT_WHITELISTED` | `RuleEngine: sender is not whitelisted` |
| `21` | `CODE_RECIPIENT_NOT_WHITELISTED` | `RuleEngine: recipient is not whitelisted` |
| `22` | `CODE_SPENDER_NOT_WHITELISTED` | `RuleEngine: spender is not whitelisted` |

## Whitelist administration (issuer only, `Ownable`)

- `addToWhitelist(address)` / `removeFromWhitelist(address)`
- `batchSetWhitelist(address[] accounts, bool status)`
- `isWhitelisted(address) → bool`

All mutators are `onlyOwner` (revert `OwnableUnauthorizedAccount`). Whitelisting
`address(0)` reverts `RuleEngine_ZeroAddress`; an empty batch reverts
`RuleEngine_InvalidBatch`.

## Run it locally

```bash
npx hardhat compile
npx hardhat test test/rule_engine_marmayer.test.ts
# deploy engine + throwaway CMTAT + wire them on the in-process network:
npx hardhat ignition deploy ignition/modules/CmtatRuleEngineDemo_marmayer.ts
```

## Run it live on Sepolia (with your own wallet)

Set `PRIVATE_KEY`, `SEPOLIA_RPC_URL`, `ETHERSCAN_API_KEY` in `.env`, then:

```bash
# 1. Deploy just the engine (issuer defaults to your deployer address):
npx hardhat ignition deploy ignition/modules/RuleEngine_marmayer.ts --network sepolia --verify

# 2a. Wire it into a THROWAWAY CMTAT you control, plus the engine, in one shot:
npx hardhat ignition deploy ignition/modules/CmtatRuleEngineDemo_marmayer.ts --network sepolia --verify
```

Then, from a script or console, exercise it (the deployer must have
`DEFAULT_ADMIN_ROLE` on the CMTAT — the demo module deploys the token with the
deployer as admin):

```js
await ruleEngine.addToWhitelist(alice);      // KYC alice
await cmtat.setRuleEngine(ruleEngine.target); // if not using the demo module
await cmtat["mint(address,uint256)"](alice, 100n);
await cmtat.canTransfer(alice, bob, 10n);     // false — bob not whitelisted
// cmtat.transfer(bob, 10n)  -> reverts RuleEngine_TransferNotAllowed
await ruleEngine.addToWhitelist(bob);
await cmtat.transfer(bob, 10n);               // succeeds
```

> The shared live CMTAT at `0xb7B7ACFEb7c485143AC289315C8c7D441AF97201` is **not**
> touched by this work — the demo deploys its own throwaway CMTAT.
