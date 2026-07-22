# CarbonForge — Curriculum Gap Analysis

Lesson-by-lesson audit of the 6-chapter / 60-step course against the core principles a
smart-contract developer should know. The arc closely follows CryptoZombies (correctly
credited), which means it inherits CryptoZombies' **2018-era gaps** — several things that
are now standard Solidity are missing or outdated.

## What's covered well

| Chapter | Principles taught |
|---|---|
| 1 — Carbon Factory | state vars, `uint`, math, `struct`, arrays, functions, private/public, `keccak256`, typecasting, return values, events, `memory` |
| 2 — Ownership | `mapping`, `msg.sender`, `require`, inheritance (`Ownable`), imports/interfaces, storage vs memory, `if`, transfers |
| 3 — Advanced | immutability, `modifier`, gas, struct packing, `time` units, `view`, storage cost, memory arrays |
| 4 — Payments | `payable`, withdrawals, double-count guard, pseudo-random, refunds, registry |
| 5 — ERC-721 | tokens, ERC-721 interface, multiple inheritance, `balanceOf`/`ownerOf`, `transferFrom`, overflow, comments |
| 6 — Frontend | Web3.js, event listeners, contract calls, MetaMask, rendering |

## Missing / outdated principles (the gaps)

### 🔴 Critical — security & correctness

1. **Reentrancy & Checks-Effects-Interactions (CEI).** Chapter 4 handles ETH (`payable`, withdrawals, refunds) but never teaches the #1 smart-contract vulnerability. A carbon-retirement + withdrawal flow is the *perfect* place to show a reentrancy attack and the CEI / `nonReentrant` fix. **Add a step.**
2. **Custom errors + `revert` + `assert`.** Only `require` is taught. Since Solidity 0.8.4, `error Foo()` + `revert Foo()` is the gas-cheaper, standard pattern. **Add to Ch2/Ch3.**
3. **`SafeMath` is obsolete (Ch5 Step 8).** Solidity ≥0.8 has built-in overflow/underflow checks — teaching SafeMath as necessary is *wrong for modern Solidity*. Fix: reframe as "0.8 checks by default; use `unchecked{}` to opt out for gas." **Content correction, not just a gap.**

### 🟠 Important — core language

4. **`constructor`** — no dedicated step. Ownership is inherited but students never write a constructor explicitly. **Add to Ch2.**
5. **`external` / `internal` visibility** — only `private`/`public` taught. The full set of four (and when `external` saves gas) is fundamental. **Add to Ch1/Ch3.**
6. **`enum`** — a core value type, entirely absent. Natural fit: carbon credit *status* (Issued / Transferred / Retired). **Add to Ch1.**
7. **`pure` functions** — Ch3 teaches `view` but not `pure`. **Add alongside view.**
8. **`receive()` / `fallback()`** — Ch4 makes the contract `payable` but never covers how a contract receives plain ETH. **Add to Ch4.**

### 🟡 Conceptual — the course is NFT-only

9. **ERC-20 / fungible tokens.** The course tokenizes carbon credits *only* as ERC-721 NFTs. But carbon credits are usually **fungible** (tonnes of CO₂e) — ERC-20 (or ERC-1155 for batches) is arguably the *more correct* model. Missing the entire fungible-token concept is a real gap for this domain. **Add a chapter or steps contrasting fungible vs non-fungible carbon.**
10. **Approvals (`approve` / `setApprovalForAll` / `allowance`).** `transferFrom` is shown but the approval mechanism that makes it work isn't explicit. **Add to Ch5.**

### 🟢 Professional practice (CryptoZombies skips these; a *graded* course shouldn't)

11. **Testing** — no lesson on writing unit tests (Hardhat/Foundry). For a course that grades code, teaching how to test it is essential.
12. **Deployment** — Ch6 builds a frontend but never deploys the contract to a testnet. Students should deploy to Sepolia.
13. **NatSpec** (`@notice`, `@param`) — Ch5 covers commenting generically; NatSpec is the professional standard and powers docs/tooling.
14. **`indexed` event parameters** — events are taught but not indexing for off-chain filtering (which Ch6's event listeners actually need).

## Recommended additions (priority order)

1. **Ch4.5 — Security: Reentrancy & CEI** (critical, and the course already handles money)
2. **Fix Ch5.8** — modern overflow (0.8 built-in + `unchecked`) instead of SafeMath
3. **Ch1/2 — enum, constructor, custom errors, external/internal, pure** (small, high-value language steps)
4. **New chapter — Fungible carbon (ERC-20/1155)**: the domain-correct token model
5. **Ch7 — Testing & Deployment** (Foundry/Hardhat tests + deploy to Sepolia) — turns it from "write code" into "ship code"

## How the course could be improved (beyond gaps)

- **Solidity version currency:** ensure every lesson targets `^0.8.x` and the `must_not_match` checks forbid deprecated patterns (`now`, `var`, `throw`, `suicide`, `constant` for functions).
- **Real compilation on top of regex:** the regex checker is fast but can't catch logic errors. Add an optional `solc`/Foundry compile-and-test gate in CI for the final step of each chapter, so a passing grade means "actually compiles," not just "matches patterns."
- **Anti-cheese `must_not_match`:** several `check.json` only assert `must_match`, so a student can paste keywords in comments and pass. Add `must_not_match` for commented-out code and require `min_lines` everywhere.
- **Carbon-domain depth:** vintages, additionality, double-counting across registries, retirement certificates, MRV (measurement/reporting/verification) — lean into what makes carbon different from zombies.
- **Capstone:** a final graded project deploying a complete carbon-credit contract (fungible + retirement + registry) to Sepolia, verified on Etherscan.
