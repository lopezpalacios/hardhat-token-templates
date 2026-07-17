# CMTAT test — Group D: RuleEngine / ERC-1404 validation — evidence (`marmayer`)

Live Sepolia run. Script: [`scripts/cmtat-d-marmayer.ts`](../../scripts/cmtat-d-marmayer.ts)
(`npx hardhat run scripts/cmtat-d-marmayer.ts --network sepolia`).

A minimal `IRuleEngine` whitelist (KYC) mock, wired into a **throwaway**
standalone CMTAT deployed by this script — NOT the shared live CMTAT
`0xb7B7ACFEb7c485143AC289315C8c7D441AF97201`. `setRuleEngine` requires
`DEFAULT_ADMIN_ROLE`, which was deliberately not granted on the shared
contract (see issue comment from lopezpalacios) — this is why the engine is
demonstrated on an own-admin throwaway deploy, as the issue specifies.

- Contract: [`contracts/RuleEngine_marmayer.sol`](../../contracts/RuleEngine_marmayer.sol)
- Implemented against: `cmtat/contracts/interfaces/engine/IRuleEngine.sol`
  (`IRuleEngine is IERC1404Extend, IERC7551Compliance, IERC3643IComplianceContract`)
- Deployer / issuer (owner): `0x97d207FC08176d80b3C9Bb3eA33556449F0A265C`
- Network: Sepolia (chainId `0xaa36a7`)

## Deployed addresses (this run)

| Contract | Address |
|---|---|
| Throwaway CMTATStandalone ("Marmayer Demo Security Token" / MDST) | [`0xC0e7261dC6DBC0Dd410BeE80CeB80d1442133774`](https://sepolia.etherscan.io/address/0xC0e7261dC6DBC0Dd410BeE80CeB80d1442133774) |
| RuleEngine_marmayer | [`0xa5b0374032A37F2e75bf936d9F5C41572448F2A8`](https://sepolia.etherscan.io/address/0xa5b0374032A37F2e75bf936d9F5C41572448F2A8) |

Test accounts used: `allowed` = deployer `0x97d2…A265C` (whitelisted);
`secondAllowed` = `0x97FE8d59F7117BBf94C4f1905841ee81deDd37dF` (whitelisted);
`blocked` = `0x895454601Bb338357C63BcdAC67ca99F9400406B` (never whitelisted).

## Results

| # | Feature / function | What I did | Sepolia tx | Result |
|---|---|---|---|---|
| 1 | Deploy throwaway CMTAT | `CMTATStandalone` deployed, decimals=0, engines disabled | [`0x3e25e7ad…9b326`](https://sepolia.etherscan.io/tx/0x3e25e7ad0059263274f48278077dc8f6eb40e01fff3bbcd1b4fc66e01649b326) | ✓ |
| 2 | Deploy RuleEngine | `RuleEngine_marmayer` deployed, owner = deployer | [`0xc98c045c…ce4574`](https://sepolia.etherscan.io/tx/0xc98c045c99bc8247dd49877f49c65f0ec615a4d19aea3eec66d8e85942ce4574) | ✓ |
| 3 | `setRuleEngine(engine)` | Wired engine into throwaway CMTAT (caller holds `DEFAULT_ADMIN_ROLE` on own deploy) | [`0x43ccf432…6ac350`](https://sepolia.etherscan.io/tx/0x43ccf432c2218f2de224d3b7e1bd61ad503c78f0b9fce295c2bc45a9396ac350) | ✓ |
| 4 | `ruleEngine()` read-back | Read back == engine address deployed in step 2 | n/a (view) | ✓ PASS |
| 5 | `addToWhitelist(allowed)` | Whitelisted the deployer | [`0x76800b59…16d70e70`](https://sepolia.etherscan.io/tx/0x76800b597bb50a82a8c53ff69e8d6afad24599cdc239d45f3c86837116d70e70) | ✓ |
| 6 | `mint(allowed, 100)` | Minted 100 MDST to the now-whitelisted deployer | [`0x5fb634ea…3727ebad`](https://sepolia.etherscan.io/tx/0x5fb634ead4cb752c56d434f1f51c68f9056bdc2fa084e90ee6186ba43727ebad) | ✓ |
| 7 | `detectTransferRestriction(allowed→blocked)` — non-zero for disallowed | Recipient not whitelisted | code = **21** (`CODE_RECIPIENT_NOT_WHITELISTED`) — view call, no tx | ✓ PASS |
| 8 | `addToWhitelist(secondAllowed)` | Whitelisted the second test account | [`0xfeeae3bf…c8652e7b3`](https://sepolia.etherscan.io/tx/0xfeeae3bffc692e6ba511096f81fbd3669eb23f2d3a77edfd4c463a2c8652e7b3) | ✓ |
| 9 | `detectTransferRestriction(allowed→secondAllowed)` — zero for allowed | Both whitelisted | code = **0** — view call, no tx | ✓ PASS |
| 10 | `messageForTransferRestriction(21)` | Human-readable string for the blocked code | `"RuleEngine: recipient is not whitelisted"` — view call, no tx | ✓ PASS |
| 11 | `messageForTransferRestriction(0)` | Human-readable string for the OK code | `"No restriction"` — view call, no tx | ✓ PASS |
| 12 | `canTransfer(allowed→blocked)` | Preview for the blocked pair | `false` — view call, no tx | ✓ PASS |
| 13 | `canTransfer(allowed→secondAllowed)` | Preview for the allowed pair | `true` — view call, no tx | ✓ PASS |
| 14 | `canTransferFrom(spender, allowed→blocked)` | Preview for the blocked pair | `false` — view call, no tx | ✓ PASS |
| 15 | `canTransferFrom(spender, allowed→secondAllowed)` | Preview for the allowed pair | `true` — view call, no tx | ✓ PASS |
| 16 | **Blocked `transfer` reverts once engine wired** | Attempted `transfer(blocked, 1)` | **Never broadcast** — see note below | ✓ PASS (reverted) |
| 17 | **Allowed `transfer` succeeds** | `transfer(secondAllowed, 1)` from the whitelisted deployer | [`0xe0c4cbb8…7ca4e3244b1684`](https://sepolia.etherscan.io/tx/0xe0c4cbb8af25b63a405643e0424e316069fdcff4c30db782f07ca4e3244b1684) | ✓ |

## Note on the "blocked transfer reverts" step (#16)

Ethers.js estimates gas (`eth_estimateGas`) before broadcasting any write
call. That estimate itself executes the transaction against current state,
so when the recipient is not whitelisted the RuleEngine's `transferred(...)`
hook reverts **during estimation** — ethers throws client-side and the
transaction is **never submitted to the network**. Confirmed on-chain: the
deployer's mined transaction count stayed at exactly 7 (nonces 0–6, matching
rows 1,2,3,5,6,8,17 above) — no 8th transaction exists for the blocked
attempt, and no gas was spent on it.

This is the correct, expected behavior for the KYC gate: the restriction is
enforced by the same `ruleEngine.transferred(...)` revert path whether it is
caught at estimation (as here) or lands in a mined-but-reverted transaction
(e.g. if gas estimation is skipped with a manual `gasLimit` override — also
exercised locally in [`test/rule_engine_marmayer.test.ts`](../../test/rule_engine_marmayer.test.ts),
15/15 passing, using Hardhat's `expect(...).to.be.revertedWithCustomError`).

## How CMTAT actually consults the engine on transfer (verified in source)

```
CMTATStandalone.transfer(to,value)                 // 0_CMTATBaseCommon.sol:92
  → _checkTransferred(0, from, to, value)          // :94
  → 1_CMTATBaseRuleEngine._checkTransferred        // 1_CMTATBaseRuleEngine.sol:137
  → ValidationModuleRuleEngine._transferred(...)   // ValidationModuleRuleEngine.sol:128
  → ruleEngine.transferred(from,to,value)          // spender==0 (transfer/mint/burn)
    or ruleEngine.transferred(spender,from,to,value)  // transferFrom
```

The engine blocks purely by **reverting** inside `transferred(...)`. The
token's own `canTransfer`/`canTransferFrom` also delegate to the engine, so a
blocked transfer both previews `false` and reverts on send.

## How to reproduce

```bash
npx hardhat compile
npx hardhat test test/rule_engine_marmayer.test.ts   # 15 passing, local proof
npx hardhat run scripts/cmtat-d-marmayer.ts --network sepolia
```

Requires `.env` with `PRIVATE_KEY` (funded Sepolia wallet) and
`SEPOLIA_RPC_URL`. The script deploys a fresh throwaway CMTAT + RuleEngine
every run, wires them, whitelists two accounts, and exercises every feature
above end-to-end, printing a tx-hash table at the end.

> The shared live CMTAT `0xb7B7ACFEb7c485143AC289315C8c7D441AF97201` is not
> touched by this script — it deploys and uses its own throwaway CMTAT, per
> the issue's scope note.
