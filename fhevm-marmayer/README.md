# fhevm-marmayer — Confidential Token (ERC-7984) sub-project

An **isolated, self-contained** Hardhat + TypeScript sub-project implementing a
confidential (FHE-encrypted-balance) token with Zama's fhEVM. It was **cloned from the
official [`zama-ai/fhevm-hardhat-template`](https://github.com/zama-ai/fhevm-hardhat-template)**
and adapted — rather than bolting FHE onto the parent repo's Hardhat config.

> **Why isolated?** fhEVM needs the `@fhevm/hardhat-plugin` in `hardhat.config.ts` plus a
> stack of FHE-specific deps. Adding those to the parent repo would break its "own-files-only"
> scope rule and risk its CI. This folder has its **own** `package.json`, lockfile, and config,
> and the parent repo's `hardhat compile` / `test` / Slither never descend into it.

## What's here

| Path | What |
|---|---|
| `contracts/ConfidentialToken_marmayer.sol` | ERC-7984 token; encrypted `euint64` balances; constructor encrypted-mint + owner-gated `mint`. |
| `contracts/FHECounter.sol` | Untouched template reference contract (kept for parity). |
| `deploy/01_deploy_confidential_token.ts` | hardhat-deploy script (Sepolia / localhost). |
| `test/confidential-token-marmayer.test.ts` | **Mock-coprocessor** tests: encrypted mint, confidential transfer, ciphertext-handle assertion, ACL enforcement. |
| `scripts/confidential-mint-marmayer.ts` | Live: read balance handle, prove it's ciphertext, optional owner-mint. |
| `scripts/confidential-transfer-marmayer.ts` | Live: SDK-encrypt an amount → ONE confidential transfer between two addresses. |
| `scripts/user-decrypt-marmayer.ts` | Live: relayer-SDK user-decrypt of the caller's own balance (keypair → EIP-712 → sign → `userDecrypt`). |
| `tasks/ConfidentialToken.ts` | Convenience Hardhat tasks (`task:ct-address`, `task:ct-balance`). |

## Pinned versions (verified against installed packages)

- `@fhevm/solidity` `0.11.1`, `@fhevm/hardhat-plugin` `0.4.2`, `@fhevm/mock-utils` `0.4.2`
- `@openzeppelin/confidential-contracts` **`0.5.1`** (ERC-7984; peer `@openzeppelin/contracts` `5.6.1`)
- `@zama-fhe/relayer-sdk` `0.4.1` — Solidity `0.8.27`, EVM `cancun`

## Run the mock-mode tests (no network, no secrets)

```bash
cd fhevm-marmayer
npm install
npx hardhat test          # 10 passing, 1 pending (Sepolia-only suite auto-skips)
```

The confidential-token suite alone:

```bash
npx hardhat test test/confidential-token-marmayer.test.ts   # 7 passing
```

## Run live on Sepolia (needs a funded wallet + RPC)

```bash
cp .env.example .env      # fill in PRIVATE_KEY + SEPOLIA_RPC_URL (never commit .env)

# 1. deploy (encrypted mint happens in the constructor)
PRIVATE_KEY=0x... SEPOLIA_RPC_URL=https://... INITIAL_MINT=1000000 \
  npx hardhat --network sepolia deploy --tags ConfidentialToken

# 2. verify the mint is ciphertext on-chain
PRIVATE_KEY=0x... SEPOLIA_RPC_URL=https://... TOKEN_ADDRESS=0x... \
  npx hardhat run --network sepolia scripts/confidential-mint-marmayer.ts

# 3. ONE confidential transfer between two addresses
PRIVATE_KEY=0x... SEPOLIA_RPC_URL=https://... TOKEN_ADDRESS=0x... \
  RECIPIENT_ADDRESS=0x... TRANSFER_AMOUNT=250000 \
  npx hardhat run --network sepolia scripts/confidential-transfer-marmayer.ts

# 4. user-decrypt the caller's own balance (proves only the holder can read it)
PRIVATE_KEY=0x... SEPOLIA_RPC_URL=https://... TOKEN_ADDRESS=0x... \
  npx hardhat run --network sepolia scripts/user-decrypt-marmayer.ts
```

See `../docs/zama-confidential-vs-transparent.md` for the FHE model + tradeoffs, and
`../evidence/marmayer/zama-confidential-token.md` for the evidence template.
