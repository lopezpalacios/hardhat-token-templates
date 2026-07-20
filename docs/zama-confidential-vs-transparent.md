# Confidential (ERC-7984 / Zama fhEVM) vs Transparent (ERC-20 / CMTAT) tokens

**Author:** marmayer · **Companion code:** [`fhevm-marmayer/`](../fhevm-marmayer) (isolated fhEVM sub-project) · **Evidence:** [`evidence/marmayer/zama-confidential-token.md`](../evidence/marmayer/zama-confidential-token.md)

This repo's transparent tokens (`MyERC20`, the Swiss-law `CMTATStandalone`) publish every
balance and transfer amount in the clear — anyone who can read the chain can reconstruct the
full cap table. `ConfidentialToken_marmayer` is the privacy counterpart: balances and transfer
amounts live on-chain as **fully-homomorphic-encryption (FHE) ciphertext**, yet the token is
still transferable and composable. This doc explains how that works, what it costs, and where
it matters for securities.

---

## 1. How FHE / fhEVM actually works here

### Encrypted types are handles, not values
Solidity FHE types — `euint64`, `euint32`, `ebool`, `externalEuint64`, … — are **not** the
encrypted number itself. On-chain each is a **32-byte handle**: an opaque pointer/commitment to
a ciphertext that lives in the coprocessor's off-chain store. `confidentialBalanceOf(addr)`
returns a `bytes32` handle; it is deliberately *not* a `uint`. In our mock tests the handle
reads back as a value `> 2^64`, so it provably cannot be the plaintext balance (see
`test/confidential-token-marmayer.test.ts`, "on-chain storage is a ciphertext HANDLE").

### The four moving parts (Zama Protocol, live on Sepolia)
- **Host chain (Ethereum Sepolia).** Runs the Solidity contract. Stores only handles + an ACL.
  It never sees plaintext.
- **Coprocessor.** Performs the homomorphic arithmetic (`FHE.add`, `FHE.sub`, `FHE.select`, …)
  on ciphertexts off-chain and commits the resulting handles back. This is what lets an
  encrypted balance be debited/credited without ever decrypting it.
- **Relayer.** The HTTP entry point the client SDK talks to: it accepts encrypted **inputs**
  (with zero-knowledge proofs of well-formedness) and brokers **decryption** requests.
- **KMS (Key Management Service).** Holds the FHE/threshold keys and performs the actual
  decryption/re-encryption under a threshold protocol, so no single party holds the plaintext.

`ConfidentialToken_marmayer` binds to these system contracts by inheriting `ZamaEthereumConfig`
(`@fhevm/solidity/config/ZamaConfig.sol`). Under the Hardhat **mock coprocessor**
(`@fhevm/hardhat-plugin`) those same calls run locally and synchronously, which is how the
contract is fully validated without a live network.

### Encrypted inputs: proof-carrying ciphertext
A client never sends a plaintext amount. It calls the SDK
`createEncryptedInput(contract, sender).add64(amount).encrypt()`, which returns
`{ handles, inputProof }`. The proof is a zero-knowledge proof that the ciphertext is a
well-formed encryption bound to *that* contract and *that* sender — this prevents replaying or
forging someone else's ciphertext. On-chain, `FHE.fromExternal(externalEuint64, inputProof)`
validates the proof and yields a usable `euint64`. Our `confidentialTransfer(to, amount, proof)`
path (ERC-7984) does exactly this.

### ACL: who is allowed to decrypt
Every handle has an on-chain **Access Control List**. A ciphertext is only decryptable by an
address the contract has explicitly `FHE.allow(handle, addr)`-ed (plus `FHE.allowThis` for the
contract itself, so it can keep computing on the value). OpenZeppelin's ERC-7984 grants these in
`_update` on every mint/transfer: the sender and receiver each get an ACL grant over their *new*
balance handle (`ERC7984.sol` `_update`: `FHE.allow(ptr, from)` / `FHE.allow(ptr, to)`), and the
transient transfer amount is granted to the relevant parties. **Consequence: a holder can
decrypt their own balance; a third party cannot.** That asymmetry is the entire privacy claim,
and the tests assert both directions (holder decrypts to the right number; a non-holder's
`userDecrypt` is rejected).

### User-decryption round-trip
To read a balance a holder runs the SDK flow: `generateKeypair()` → `createEIP712(pubKey,
[token], start, days)` → wallet `signTypedData(...)` (primary type
`UserDecryptRequestVerification`) → `instance.userDecrypt([{handle, contract}], …)`. The KMS
checks the ACL, re-encrypts the plaintext to the ephemeral public key, and the SDK decrypts it
locally. The plaintext is never revealed to the relayer or put on-chain. (Implemented in
`scripts/user-decrypt-marmayer.ts`; the mock analogue is `fhevm.userDecryptEuint(...)` in tests.)

### Still composable
Because arithmetic happens homomorphically, encrypted balances behave like normal token state:
`_update` runs `FHE.select(...)`-guarded add/sub (via `FHESafeMath`) so an over-spend silently
transfers 0 instead of reverting on a hidden value. Other contracts can hold, receive
(`IERC7984Receiver` callback overloads), and move the token without ever seeing amounts — the
composability that a naive "just encrypt off-chain" scheme loses.

---

## 2. Gas & latency tradeoffs vs a plain ERC-20 / CMTAT transfer

| Dimension | Transparent ERC-20 / CMTAT | Confidential ERC-7984 (fhEVM) |
|---|---|---|
| Balance storage | one `uint256` SSTORE | a `bytes32` handle + ACL entries |
| Transfer arithmetic | native EVM `sub`/`add` (a few gas) | symbolic FHE ops (`FHE.sub`/`add`/`select`) recorded on host, executed by the coprocessor — **orders of magnitude more expensive** per operation, plus per-handle ACL writes |
| Reading a balance | `balanceOf` — a free `eth_call`, instant | read handle (instant) **+** an async user-decrypt round-trip through relayer + KMS (**network latency, ~seconds**, and it's interactive: keypair + EIP-712 signature) |
| Input to a transfer | plain `uint256` in calldata | encrypted input **+ ZK input proof** (larger calldata, client-side proving cost) |
| Reverts on bad amount | `require`/custom error reverts | amount is hidden, so ERC-7984 uses branchless `FHESafeMath` (transfers 0) rather than reverting on a secret |
| Public analytics | trivial (indexers, `balanceOf`) | **impossible** without an ACL grant — no public `balanceOf` for explorers |

**Concretely:** a confidential transfer costs materially more gas than an ERC-20 transfer (extra
FHE opcodes + ACL bookkeeping on the host, with the heavy compute offloaded to the coprocessor),
and *reading* a confidential balance is no longer a free instantaneous call — it is an
authenticated, asynchronous decryption request. You trade cheap, instant, public reads for
privacy. For a payments-grade or securities-grade token where confidentiality is the point, that
trade is the feature, not the bug.

---

## 3. Where confidentiality matters for securities

The parent repo's **CMTAT** is a Swiss-law security token that *deliberately* exposes balances:
regulatory auditability is a feature — an auditor, issuer, or regulator can read the full holder
register straight off the chain. That transparency is exactly wrong for several real securities
workflows, where the *same* on-chain settlement is wanted **without** broadcasting positions to
competitors, counterparties, or the public:

- **Private cap tables.** A company's shareholder register (who owns how much) is commercially
  sensitive. On a transparent token every holding is public; on ERC-7984 each holder's stake is
  an encrypted balance only they (and, via ACL grants, an authorized auditor) can decrypt. You
  keep on-chain settlement finality without publishing the cap table to the world.
- **Dark-pool / block transfers.** Large trades must not reveal their **size** before (or even
  after) execution, or the market front-runs them. A confidential transfer hides the amount in
  the calldata and in the resulting balances — a dark pool can settle a block on-chain while the
  size stays private to the counterparties.
- **Salary / payroll tokens.** Paying employees on-chain with a transparent token leaks every
  salary to anyone watching the address. Encrypted amounts let payroll settle on-chain while each
  employee's compensation stays private.

**Contrast with CMTAT:** CMTAT bakes compliance into a *transparent* model — the `RuleEngine`
gates transfers (KYC/allowlist) and everyone, including regulators, can see balances. ERC-7984
inverts the visibility default: balances are private by construction, and disclosure becomes an
explicit, per-party ACL grant. Compliance is still achievable (grant a regulator/auditor ACL
access to the handles they're entitled to; combine with an allowlist), but the base case is
privacy rather than publicity.

### When to pick which
- **Transparent (ERC-20 / CMTAT):** public/regulated instruments where open auditability is
  desired, cheap instant reads matter, and there's nothing to hide (or disclosure is mandated).
- **Confidential (ERC-7984):** cap tables, dark-pool/block settlement, payroll, and any asset
  where balances or trade sizes are commercially sensitive — accepting higher gas and an
  interactive decrypt round-trip in exchange for on-chain privacy with selective disclosure.

---

## 4. What the companion code proves

`fhevm-marmayer/` deploys a real ERC-7984 `ConfidentialToken_marmayer`, mints an **encrypted**
initial supply in the constructor (`_mint(owner, FHE.asEuint64(amount))`), and exercises a
confidential transfer + user-decrypt. The mock-mode test suite
(`npx hardhat test`, 7 passing for the confidential token) asserts: the minted balance is a
ciphertext handle (not the plaintext), the holder can user-decrypt it to the correct number, a
third party **cannot**, and a confidential transfer moves an encrypted amount between two
addresses with both resulting balances still encrypted.

This was then run live on Sepolia (contract
[`0x9A046F0dfc7a1C8C4d2EDEcb46Df2936f8c7FcFC`](https://sepolia.etherscan.io/address/0x9A046F0dfc7a1C8C4d2EDEcb46Df2936f8c7FcFC)):
an encrypted mint of 1,000,000, a confidential transfer of 250,000 to a second address, and
user-decrypt confirming 750,000 / 250,000 on each side — plus a negative-path check where an
unrelated wallet's `userDecrypt` on the same handle was **rejected by the relayer/KMS**, which is
the actual proof that confidentiality is enforced server-side, not just by client convention.
Full tx hashes and the rejection message: [`evidence/marmayer/zama-confidential-token.md`](../evidence/marmayer/zama-confidential-token.md).
