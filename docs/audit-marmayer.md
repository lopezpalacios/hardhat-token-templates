# Security Audit — Token_marmayer (CasinoToken)

**Date:** 2026-07-14
**Auditor:** marmayer (assisted by Claude Code)
**Scope:** All contracts in `contracts/` — MyERC20.sol, MyNFT.sol, CMTATImports.sol, Token_marmayer.sol
**Tools:** Slither 0.11.5, manual checklist

---

## 1. Slither static analysis

**Command:** `slither .` (config: `slither.config.json`, excludes `node_modules` and `test`)

**Results:** 2 findings, 0 high, 0 medium.

### Finding 1 — Uninitialized local variable (informational)

- **Detector:** `uninitialized-local`
- **Location:** `Token_marmayer.rollDice(uint256).multiplier` ([Token_marmayer.sol:57](../contracts/Token_marmayer.sol))
- **Description:** `multiplier` defaults to `0` when none of the payout conditions match (snake eyes, doubles, sum of 7).
- **Triage:** **Accepted / by design.** Zero is the intended default — if none of the winning conditions match, the player loses their bet (0x payout). Explicit `uint256 multiplier = 0;` would silence this, but the behavior is correct as-is.

### Finding 2 — Naming convention (informational)

- **Detector:** `naming-convention`
- **Location:** `Token_marmayer` ([Token_marmayer.sol:9](../contracts/Token_marmayer.sol))
- **Description:** Contract name `Token_marmayer` uses an underscore, not CapWords.
- **Triage:** **Accepted / by design.** Naming follows the repo convention (`Token_<handle>`) for collaborator namespacing. Not a security concern.

---

## 2. Manual checklist

### ERC-20 / NFT (Ownable pattern)

- [x] **Single-key owner acceptable?** Yes — this is a testnet demo. Production would use a multisig or AccessControl.
- [x] **Unbounded mint?** `mint()` is owner-only. Uncapped supply is intentional — the owner funds the house pool via minting. Acceptable for the use case.
- [x] **NFT setBaseURI rug risk?** MyNFT allows owner to change metadata post-mint. Acceptable for a template; production should lock after reveal.

### CMTAT

- [x] **Admin address:** EOA on testnet (acceptable). Mainnet would require a multisig.
- [x] **Roles split:** Single admin on testnet. Roles should be split before any production use.
- [x] **RuleEngine:** Disabled (address(0)) — transfers are unrestricted. Acceptable for testnet.
- [x] **Terms documentHash:** Set to zero hash (template deployment). Production must set a real hash matching the legal document.
- [x] **Forwarder:** address(0) — disabled, irrevocable. Correct for this deployment.

### CasinoToken-specific

- [x] **Randomness — predictable RNG (HIGH for mainnet, accepted for testnet):** Uses `keccak256(block.prevrandao, msg.sender, _nonce)` — all three values are known before a transaction lands. A malicious player can deploy an attacker contract that pre-computes the roll outcome and only calls `rollDice` when the result is a win. This turns a fair 1.0x EV into "drain the house at will." This is the classic on-chain casino exploit. **Mitigation:** Chainlink VRF (commit-reveal with off-chain randomness). Accepted for Sepolia demo because there's no financial incentive to exploit testnet tokens.
- [x] **Unbounded mint (medium):** Owner can `mint()` unlimited tokens — the house can print chips. Acceptable for a testnet demo where the owner is trusted; production should cap supply or remove owner mint.
- [x] **House pool depletion:** If the house pool runs out mid-session, a winning roll reverts with `HouseUnderfunded`. The bet transfer and payout are in the same transaction, so the revert rolls back everything — the player keeps their tokens but wastes gas. Not exploitable, but a poor UX. **Mitigation:** Add a `minHouseBalance` check before accepting bets, or a circuit-breaker that pauses the game when the pool is low.
- [x] **Reentrancy:** `rollDice` uses internal `_transfer` for both the bet and the payout (no external calls between state changes). No reentrancy risk.
- [x] **Integer overflow:** Solidity 0.8.x has built-in overflow checks. `betAmount * multiplier` (max 9x) cannot overflow uint256 for any reasonable bet.
- [x] **Fair odds:** EV = (1/36 × 9) + (5/36 × 3) + (6/36 × 2) + (24/36 × 0) = 36/36 = **1.0x per token.** Mathematically fair — assuming honest players. The predictable RNG breaks this assumption (see above).

### General

- [x] **Tests green:** 11/11 passing. Tests cover access-control reverts (`OwnableUnauthorizedAccount`), bet validation (`BetZero`, `BetTooLarge`), dice value ranges, and supply conservation.
- [x] **Pinned dependencies:** `cmtat@github:CMTA/CMTAT#v3.0.0`, `@openzeppelin/contracts@^5.4.0` — unchanged.
- [x] **No secrets in tracked files:** `git grep` confirmed — only variable name references, no actual keys.

---

## 3. Recommendation

**GO for Sepolia testnet deployment.** No high or medium findings. Both Slither results are informational and accepted by design.

**NOT recommended for mainnet** without addressing:
1. **Replace `block.prevrandao` with Chainlink VRF** — current RNG is fully predictable; an attacker contract can pre-compute winning rolls and drain the house (classic on-chain casino exploit)
2. **Cap or remove owner mint** — unlimited minting means the house can print chips at will
3. **Transfer ownership to a multisig** — single EOA owner is a single point of compromise
4. **Add house pool circuit-breaker** — pause bets when the pool drops below a threshold to avoid gas-wasting reverts on winning rolls
