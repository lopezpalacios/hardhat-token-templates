# Evidence — Sepolia interactions & CasinoToken deployment (2026-07-14)

Deployer: `0xcBED6E8a9971baF761992cCC25f664875C1Ead52`
MetaMask wallet: `0xE05A72a49D39285B503E92768c55Cab865c52b49`

---

## Step 2 — Shared contract interactions

All interactions target the shared Sepolia deployments listed in the README. Transactions were executed via ethers.js scripts using the deployer private key and the Alchemy Sepolia RPC endpoint.

### How it works (ethers.js)

Each interaction follows the same pattern:

1. **Connect** to Sepolia via an RPC provider (Alchemy endpoint) and create a signer from the deployer's private key.
2. **Attach to the contract** by passing its on-chain address and the function signatures (ABI) to `ethers.Contract`. This gives a JavaScript object whose methods map 1:1 to Solidity functions.
3. **Call write functions** (`mint`, `transfer`) which broadcast a signed transaction to Sepolia and cost gas. Call **read functions** (`balanceOf`, `ownerOf`) which are free queries — no transaction, no gas.
4. **Wait for confirmation** with `tx.wait()`, which resolves once the transaction is mined into a block and returns the receipt (including the tx hash).

### ERC-20 (MTK) — `0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58`

- Received 10 MTK from admin (Jesus)
- Transferred 1 MTK to collaborator (`0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36`)

| Action | Tx |
|---|---|
| Transfer 1 MTK to collaborator | [`0x8c9db744...`](https://sepolia.etherscan.io/tx/0x8c9db7447679514ffbc1516569e182fa3210e8f648d1f153c99d2f9915b13068) |

### NFT (MNFT) — `0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E`

- Token #3 minted to deployer by admin
- Verified on-chain: `ownerOf(3)` = `0xcBED6E8a9971baF761992cCC25f664875C1Ead52`
- `tokenURI(3)` = `ipfs://REPLACE_ME/3`

### CMTAT — `0xb7B7ACFEb7c485143AC289315C8c7D441AF97201`

- Granted `MINTER_ROLE` by admin
- Minted 100 CMTAT to self (0 decimals — 1 token = 1 share per Swiss-law spec)
- Transferred 10 CMTAT to collaborator (`0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36`)

| Action | Tx |
|---|---|
| Mint 100 CMTAT to self | [`0xe3a00305...`](https://sepolia.etherscan.io/tx/0xe3a00305bb65f263d5ff69d4986456009ee8a8e0aa8acd2e2087a8cff2c0f507) |
| Transfer 10 CMTAT to collaborator | [`0x90c0adbb...`](https://sepolia.etherscan.io/tx/0x90c0adbb75fa9bb1237c6d64b853d34e7dbb01c3b35a602daa671a41f2a38504) |

### Negative test — access control revert

Called `mint()` on the ERC-20 contract (owned by admin, not our deployer). Transaction reverted with `OwnableUnauthorizedAccount` — confirming that only the contract owner can mint, and our deployer correctly cannot.

### On-chain verification script

Run: `npx hardhat run scripts/verify-mints-marmayer.ts`

```
ERC-20 (MTK) 0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58
  ✔ deployer MTK balance >= 9: true

NFT (MNFT) 0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E
  ✔ NFT #3 owner is deployer: 0xcBED6E8a9971baF761992cCC25f664875C1Ead52
  ✔ NFT #3 has tokenURI: true

CMTAT 0xb7B7ACFEb7c485143AC289315C8c7D441AF97201
  ✔ deployer CMTAT balance >= 90: true
  ✔ collaborator received CMTAT: true

5 passed, 0 failed
```

---

## Step 3 & 4 — CasinoToken deployment

**Contract:** `Token_marmayer.sol` — an ERC-20 with a built-in fair on-chain dice game.

| Detail | Value |
|---|---|
| Address | [`0x98aba14E18115B75F9FE23A00B26A2166a89810A`](https://sepolia.etherscan.io/address/0x98aba14E18115B75F9FE23A00B26A2166a89810A#code) |
| Name / Symbol | Casino Token / CASINO |
| Initial supply | 1,000,000 CASINO (18 decimals) |
| Source verified | Yes — [Etherscan code tab](https://sepolia.etherscan.io/address/0x98aba14E18115B75F9FE23A00B26A2166a89810A#code) |

**The twist:** Players call `rollDice(betAmount)` to gamble tokens. Two dice roll on-chain — snake eyes pays 9x, other doubles 3x, sum of 7 pays 2x, anything else loses the bet. The odds are mathematically fair (EV = 1.0x per token, zero house edge). A house pool funded by the owner pays out wins; lost bets go into the pool.

**Interactive UI:** https://claude.ai/code/artifact/e74fc6ee-65b9-4e78-8e69-dbf6072acdfe

---

## Step 5 — Audit

Full audit report: [`docs/audit-marmayer.md`](../docs/audit-marmayer.md)

- **Slither:** 2 findings, both informational (uninitialized local = by design, naming convention = repo convention). 0 high, 0 medium.
- **Manual checklist:** All items pass.
- **Key known vulnerability:** Randomness uses `block.prevrandao` — predictable, exploitable by an attacker contract that pre-computes winning rolls. Acceptable for testnet; production requires Chainlink VRF.
- **Verdict:** GO for Sepolia testnet. NOT recommended for mainnet without VRF, supply cap, and multisig ownership.
