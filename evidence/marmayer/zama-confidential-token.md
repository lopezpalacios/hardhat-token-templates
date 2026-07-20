# Evidence — Confidential Token (ERC-7984 / Zama fhEVM) (marmayer)

**Status:** Live on Sepolia — deploy, encrypted mint, one confidential transfer, and
user-decrypt of both sides (plus a negative-path unauthorized-decrypt check) all run
successfully with a funded wallet. Local mock-coprocessor suite is also green (7/7).

- Contract: [`fhevm-marmayer/contracts/ConfidentialToken_marmayer.sol`](../../fhevm-marmayer/contracts/ConfidentialToken_marmayer.sol)
- Isolated sub-project: [`fhevm-marmayer/`](../../fhevm-marmayer) (own `package.json`/config/lockfile; invisible to root CI)
- Comparison doc: [`docs/zama-confidential-vs-transparent.md`](../../docs/zama-confidential-vs-transparent.md)
- Base: cloned from `zama-ai/fhevm-hardhat-template` and adapted (per the issue's admin nudge).

## Verified toolchain / API (checked against installed package source)

| Thing | Value | How confirmed |
|---|---|---|
| ERC-7984 constructor | `constructor(string name_, string symbol_, string contractURI_)` — **3-arg, no owner** | read `node_modules/@openzeppelin/confidential-contracts/token/ERC7984/ERC7984.sol:57` |
| Mint API | `_mint(address to, euint64 amount) internal returns (euint64)` — takes an **already-encrypted** handle | ERC7984.sol:233 |
| Transfer API (used) | `confidentialTransfer(address to, externalEuint64 encryptedAmount, bytes inputProof)` → ABI sig `confidentialTransfer(address,bytes32,bytes)` | ERC7984.sol:112 |
| Balance read | `confidentialBalanceOf(address) → euint64` (a `bytes32` ciphertext handle) | ERC7984.sol:94 |
| ACL grant | `_update` runs `FHE.allow(handle, to)` / `FHE.allow(handle, from)` → holder can decrypt, third party cannot | ERC7984.sol:290–321 |
| Config base | `ZamaEthereumConfig` (`@fhevm/solidity/config/ZamaConfig.sol`) | matches template's FHECounter |
| Encrypted-input trivial mint | `FHE.asEuint64(uint64)` | `@fhevm/solidity/lib/FHE.sol:8614` |

**Pinned versions (installed):** `@openzeppelin/confidential-contracts` **0.5.1** (plan doc said
0.3.1 — drift), `@openzeppelin/contracts` 5.6.1, `@fhevm/solidity` 0.11.1,
`@fhevm/hardhat-plugin` 0.4.2, `@zama-fhe/relayer-sdk` 0.4.1. Solidity 0.8.27, EVM cancun.

## Local mock-coprocessor proof (network-free, reproducible now)

Command:

```bash
cd fhevm-marmayer && npm install && npx hardhat test
# → 10 passing, 1 pending (the Sepolia-only FHECounter suite auto-skips)
# confidential-token suite alone: npx hardhat test test/confidential-token-marmayer.test.ts → 7 passing
```

The 7-test confidential suite asserts: metadata; **encrypted mint** decrypts to the minted
amount; the on-chain value is a **ciphertext handle, not plaintext**; a **third party cannot
decrypt**; a **confidential transfer** moves an encrypted amount between two addresses;
owner-gated mint; non-owner mint reverts.

### Captured ciphertext-vs-plaintext proof (from a mock run)

Deploy mints `1_000_000` (encrypted) to the deployer, then a confidential transfer of `250_000`
deployer → alice:

```
confidentialBalanceOf(deployer) handle : 0x7ceaa55788148f353460f852e70a6ec911096404d5ff0000000000007a690500
  same handle as integer               : 56501376585476683892366704953959455688892763991139624029273361047022320813312
  → > 2^64, so it CANNOT be the plaintext balance; it is an opaque ciphertext handle.

confidential transfer (deployer→alice, 250000) status = 1
  encrypted-input handle sent          : 0xeac43c679366c4c7f08f73d914c11a2624f1c638ee000000000000007a690500
  inputProof length                    : 100 bytes

AFTER transfer, user-decrypt (each holder, via ACL grant):
  deployer balance handle 0x7706…0500  → DECRYPTED 750000
  alice    balance handle              → DECRYPTED 250000
```

The handles are opaque 32-byte values on-chain; only the ACL-granted holder recovers the
plaintext (`750000` / `250000`). A non-holder's `userDecrypt` is rejected (asserted in the suite).

## Live Sepolia run

Contract: [`0x9A046F0dfc7a1C8C4d2EDEcb46Df2936f8c7FcFC`](https://sepolia.etherscan.io/address/0x9A046F0dfc7a1C8C4d2EDEcb46Df2936f8c7FcFC)
("Confidential Token" / cTOKEN). Deployer / initial holder:
`0xcBED6E8a9971baF761992cCC25f664875C1Ead52`. Recipient:
`0x97d207FC08176d80b3C9Bb3eA33556449F0A265C`.

| # | Action | Function | Tx / result | Result |
|---|---|---|---|---|
| 1 | Deploy + encrypted mint | constructor `_mint(owner, FHE.asEuint64(1_000_000))` | [`0x8c083223…14e0fc24`](https://sepolia.etherscan.io/tx/0x8c08322336613d4745aa15b3e7b2cfd8cf63a26ec29d01e1a334fce714e0fc24) | contract at `0x9A046F0d…F8c7FcFC`, 2,333,367 gas |
| 2 | Verify mint is ciphertext | `confidentialBalanceOf(owner)` | n/a (view) | handle `0x110c9d01…aa36a70500` — as an integer, `7.71×10⁷⁵`, far beyond any `uint64` (max `1.8×10¹⁹`); cannot be the plaintext |
| 3 | Confidential transfer (250,000) | `confidentialTransfer(to, externalEuint64, inputProof)` | [`0x823e5c18…0ee6dddb2`](https://sepolia.etherscan.io/tx/0x823e5c18aba7804fef4b9cf8f8a4fb0fb1876eddb06f88d8b5026ca0ee6dddb2) | status=1, 461,197 gas; both handles changed, amount never appears on-chain |
| 4 | User-decrypt — sender | relayer-SDK `userDecrypt` (signed by `0xcBED…ad52`) | n/a (off-chain, ACL-gated) | **DECRYPTED balance = 750,000** (= 1,000,000 − 250,000 ✓) |
| 5 | User-decrypt — recipient | relayer-SDK `userDecrypt` (signed by `0x97d2…A265C`) | n/a (off-chain, ACL-gated) | **DECRYPTED balance = 250,000** ✓ matches the transfer |
| 6 | User-decrypt — **unauthorized third party** | relayer-SDK `userDecrypt` (signed by a fresh, un-granted wallet `0x26bF55…0bd35e`) | n/a (off-chain) | **REJECTED**: `"User address 0x26bF55...bd35e is not authorized to user decrypt handle 0x5c8b2700...0500!"` |

Row 6 is the actual confidentiality proof: the ciphertext handle itself is public (anyone can
read `confidentialBalanceOf`), but the *plaintext* is only ever released to an address the
contract has explicitly `FHE.allow()`'d — enforced by the relayer/KMS, not just client-side
convention. Script: `scripts/user-decrypt-unauthorized-marmayer.ts`.

### Ciphertext-vs-plaintext side by side (the deliverable's core proof)

```
on-chain (public, anyone can read):
  confidentialBalanceOf(0xcBED…ad52) = 0x5c8b2700626c65256a8bba1aff1a0453837348d4cbff0000000000aa36a70500
    as integer: 41,872,264,...(76 digits)... — not a plausible token balance, an opaque handle

off-chain (private, ACL-gated user-decrypt):
  same handle, decrypted by 0xcBED…ad52 (the holder) → 750000
  same handle, decrypted by 0x26bF55…0bd35e (unauthorized) → REJECTED by the relayer/KMS
```

## How to run live on Sepolia

Needs a funded Sepolia wallet + RPC. From `fhevm-marmayer/` (`cp .env.example .env`, never commit `.env`):

```bash
# 1. deploy (encrypted mint in constructor)
PRIVATE_KEY=0x... SEPOLIA_RPC_URL=https://... INITIAL_MINT=1000000 \
  npx hardhat --network sepolia deploy --tags ConfidentialToken

# 2. prove the mint is ciphertext on-chain (reads the handle)
PRIVATE_KEY=0x... SEPOLIA_RPC_URL=https://... TOKEN_ADDRESS=0x... \
  npx hardhat run --network sepolia scripts/confidential-mint-marmayer.ts

# 3. ONE confidential transfer between two addresses (amount encrypted client-side)
PRIVATE_KEY=0x... SEPOLIA_RPC_URL=https://... TOKEN_ADDRESS=0x... \
  RECIPIENT_ADDRESS=0x... TRANSFER_AMOUNT=250000 \
  npx hardhat run --network sepolia scripts/confidential-transfer-marmayer.ts

# 4. user-decrypt the caller's own balance (only the holder can)
PRIVATE_KEY=0x... SEPOLIA_RPC_URL=https://... TOKEN_ADDRESS=0x... \
  npx hardhat run --network sepolia scripts/user-decrypt-marmayer.ts

# 5. negative-path proof: an unauthorized wallet's userDecrypt is rejected
PRIVATE_KEY=0x...unauthorized_wallet... SEPOLIA_RPC_URL=https://... TOKEN_ADDRESS=0x... \
  TARGET_ADDRESS=0x...the_holder_you_are_not... \
  npx hardhat run --network sepolia scripts/user-decrypt-unauthorized-marmayer.ts
```

Each script prints the tx hash / handle / decrypted value to paste into the table above.
Step 5's wallet needs no funding — `userDecrypt` is an off-chain relayer call, no gas spent.

> Scope note: this work lives entirely in the isolated `fhevm-marmayer/` sub-project (its own
> deps + lockfile + Hardhat config). The root repo's `hardhat.config.ts`, `package.json`,
> `package-lock.json`, and `.github/workflows/*` are untouched, so root CI is unaffected — the
> deliberate trade is that the FHE contract has no automated root-CI coverage (compensated by the
> mock tests above + this Sepolia evidence).
