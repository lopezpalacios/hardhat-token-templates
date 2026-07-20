# Live technical comparison: confidential (ERC-7984/Zama fhEVM) vs transparent (ERC-20/CMTAT) transfers

**Author:** marmayer · **Network:** Ethereum Sepolia (chainId `11155111`) · **Date:** 2026-07-20

Everything in this document is measured from real, mined Sepolia transactions — not
simulated, not estimated. Every tx hash below is independently verifiable on
[Sepolia Etherscan](https://sepolia.etherscan.io). This is the companion "show your
work" doc to [`zama-confidential-vs-transparent.md`](zama-confidential-vs-transparent.md)
(the conceptual explainer) and [`evidence/marmayer/zama-confidential-token.md`](../evidence/marmayer/zama-confidential-token.md)
(the deliverable checklist).

---

## 0. Test setup

| | |
|---|---|
| Confidential contract | [`ConfidentialToken_marmayer`](https://sepolia.etherscan.io/address/0x9A046F0dfc7a1C8C4d2EDEcb46Df2936f8c7FcFC) — ERC-7984, `euint64` balances |
| Transparent contracts used for baseline | [`CasinoToken`](https://sepolia.etherscan.io/address/0x98aba14E18115B75F9FE23A00B26A2166a89810A) (plain ERC-20), [`CMTATStandalone`](https://sepolia.etherscan.io/address/0xC0e7261dC6DBC0Dd410BeE80CeB80d1442133774) (transparent security token) |
| Sender / holder | `0xcBED6E8a9971baF761992cCC25f664875C1Ead52` |
| Recipient | `0x97d207FC08176d80b3C9Bb3eA33556449F0A265C` |
| Unauthorized third party (negative test) | `0x26bF5574E999FF02433677DDe957cCF2570bd35e` (freshly generated, never granted ACL access to anything) |
| RPC | Alchemy Sepolia |

---

## 1. On-chain footprint — raw transaction data, side by side

### 1.1 A plain ERC-20 transfer

```
tx:        0x42802871c71a87a3b3415daf9a5cd9c588ceb77c67b32a52dec88166b636db7b
to:        0x98aba14E18115B75F9FE23A00B26A2166a89810A   (CasinoToken)
block:     11312937
gasUsed:   51,598
gasPrice:  1.066 gwei
calldata:  0xa9059cbb
           00000000000000000000000097d207fc08176d80b3c9bb3ea33556449f0a265c
           0000000000000000000000000000000000000000000000000de0b6b3a7640000
           (68 bytes total = 4-byte selector + address + uint256 amount, in the clear)
event logs: 1  (Transfer(from, to, value) — value is public)
```

### 1.2 A Zama confidential transfer

```
tx:        0x1f3a765fa36d6aadd390cbd37b5bf5ab894c685f20e91146dcdd2feeb639c281
to:        0x9A046F0dfc7a1C8C4d2EDEcb46Df2936f8c7FcFC   (ConfidentialToken_marmayer)
block:     11312941
gasUsed:   436,104
gasPrice:  1.083 gwei
calldata:  0x2fb74e62
           00000000000000000000000097d207fc08176d80b3c9bb3ea33556449f0a265c
           642d72104b446aa0c33fd33268b1ff3fbbfc4411fa000000000000aa36a70500  <- ciphertext HANDLE (not the amount)
           0000000000000000000000000000000000000000000000000000000000000060
           0000000000000000000000000000000000000000000000000000000000000064
           0101642d72104b446aa0c33fd33268b1ff3fbbfc4411fa000000000000aa36a705009d0560fdbce2661b900c2c2d020b11d48382cb5f71f1b7d6141de286d366b73912b414c4c809fc400dd67d66424c2e180395706ded98ac1e77abc4b608c0f6ae1c
           (260 bytes total = selector + address + ciphertext handle + a 100-byte
            zero-knowledge input proof — the transfer amount "1000" appears NOWHERE
            in this calldata, in the clear or otherwise)
event logs: 15  (ACL grants, handle-update events, coprocessor bookkeeping — vs 1 for a plain transfer)
```

### 1.3 Side-by-side

| | Plain ERC-20 transfer | Zama confidential transfer | Delta |
|---|---|---|---|
| Gas used | 51,598 | 436,104 | **8.5x** |
| Calldata size | 68 bytes | 260 bytes | **3.8x** |
| Event logs emitted | 1 | 15 | **15x** |
| Transfer amount visible in calldata? | Yes, plaintext `uint256` | No — only a 32-byte ciphertext handle + proof | — |
| Cost at 1 gwei (illustrative) | ~0.0000516 ETH | ~0.000436 ETH | — |

A second confidential transfer (different run, same pair, amount 500 instead of 250,000)
landed at **436,096 gas** — i.e. gas cost for a confidential transfer is essentially
**flat regardless of the transfer amount** (250,000 → 461,197 gas; 500 → 436,096 gas;
1,000 → 436,104 gas — the ~25k gas difference on the very first transfer is one-time
ACL-initialization cost for a previously-empty recipient balance, not amount-dependent).
This matches the architecture: the contract never branches on the cleartext value, so
gas cost can't leak information about the transfer size — a property a plain ERC-20
does *not* have (though in practice a plain transfer's gas is also flat; the point here
is that flatness is *load-bearing* for confidentiality in the FHE case — any
value-dependent gas cost would be a side-channel leak).

---

## 2. Timing — phase-by-phase, measured live

A plain transfer has exactly two phases: submit, then wait for a block. A confidential
transfer has **two additional phases that don't exist at all** for a plain token: a
client-side encryption round-trip before you can even submit, and (separately, whenever
you want to read a balance) a decrypt round-trip that replaces what would otherwise be
an instant free call.

### 2.1 Plain CASINO transfer — measured

```
t=0.00s   tx.transfer(recipient, 1e18) called
t=0.34s   tx submitted, hash returned: 0x42802871c71a87a3b3415daf9a5cd9c588ceb77c67b32a52dec88166b636db7b
t=12.57s  tx mined (12.23s waiting for inclusion)
--
TOTAL: 12.57s, of which 12.23s is normal Sepolia block time (not FHE-related at all)
```

### 2.2 Zama confidential transfer — measured, phase by phase

```
t=0.00s    SDK/relayer instance init
t=1.83s    ↳ done (1.83s)
t=1.83s    createEncryptedInput().add64(amount).encrypt()
           — this is where the client builds the ciphertext AND a zero-knowledge
           proof that it's a well-formed encryption bound to (this contract, this
           sender); involves a round-trip to Zama's relayer
t=16.61s   ↳ done (14.78s)                                    <<< NEW PHASE, no plain-token equivalent
t=16.61s   confidentialTransfer(to, handle, proof) submitted
t=17.01s   ↳ tx hash returned (0.40s)
t=25.10s   ↳ tx mined (8.08s waiting for inclusion — normal Sepolia block time)
--
TOTAL (encrypt + submit + mine): 23.26s
  of which 14.78s (64%) is the NEW client-side encryption phase
  of which  8.49s (36%) is submit+mine — same order of magnitude as the plain transfer
```

### 2.3 Reading a balance afterward — measured

```
Plain ERC-20:  balanceOf(addr)  →  instant, free, no signature required (~10-50ms eth_call)

Confidential:
t=0.00s   read confidentialBalanceOf(addr) → ciphertext handle (instant, free — same as above)
t=0.03s   ↳ generate ephemeral keypair + build EIP-712 decrypt-authorization message
t=0.05s   ↳ wallet signs the EIP-712 message (0.02s)
t=4.59s   ↳ relayer + KMS check the ACL, threshold-decrypt, return plaintext (4.54s)  <<< NEW PHASE
--
TOTAL: 4.59s AND a wallet signature, vs ~instant AND no signature for a plain balanceOf
```

### 2.4 Summary

| Phase | Plain ERC-20 | Confidential | Notes |
|---|---|---|---|
| Pre-submit encryption | — (0s) | **14.8s** | Entirely new phase; scales with relayer load, not measured to vary much run-to-run in this test |
| Submit → mined | 12.2s | 8.5s | Both are normal Sepolia block-time variance — **the block itself is not slower because the content is encrypted** |
| Read a balance | ~instant, free | **4.6s + a signature** | Was a free `eth_call`; is now an authenticated async request every single time |

**The headline finding:** block inclusion time is *not* meaningfully different — the
chain doesn't do more work per block just because a transaction touches ciphertexts,
because the heavy FHE computation is handled by Zama's off-chain coprocessor rather
than executed synchronously inside block validation. The real cost is entirely in the
**off-chain round-trips** on either side of the on-chain transaction: ~15s to encrypt
before sending, ~4.5s (plus a signature) every time you want to read a value that used
to be a free instant call.

---

## 3. Ciphertext vs plaintext — raw excerpt

This is the actual proof that the deliverable asked for: "balances are hidden".

```
$ npx hardhat run --network sepolia scripts/confidential-mint-marmayer.ts

confidentialBalanceOf(caller) on-chain handle:
  0x110c9d015b5905d381c4d7feef4b3494eb58ce6906ff0000000000aa36a70500

✅ Stored value is an opaque ciphertext HANDLE, not a plaintext balance:
   - it is a 32-byte handle (64 hex chars)
   - as an integer it is 7711604201449302380546490310429458693517498672256453606221282323369411675392
     — far larger than any uint64 balance (> 2^64 = 18,446,744,073,709,551,616),
     so it cannot be the clear amount. Only user-decrypt reveals the real balance.
```

Compare: a plain CMTAT `balanceOf` for the same kind of query returns the literal
integer balance, e.g. `100` — no interpretation needed, no decryption possible or
required, and no one to ask permission from.

---

## 4. ACL enforcement — the actual privacy guarantee, raw excerpt

The ciphertext handle above is **public** — anyone can call `confidentialBalanceOf`
and get it back, same as `balanceOf` on a plain token. The privacy is entirely in who
is allowed to turn that handle into a number. Two live runs, same handle, different
callers:

```
# The legitimate holder (0xcBED...ad52) decrypting their OWN balance:
$ npx hardhat run --network sepolia scripts/user-decrypt-marmayer.ts

On-chain balance handle (ciphertext): 0x5c8b2700626c65256a8bba1aff1a0453837348d4cbff0000000000aa36a70500
✅ user-decrypt succeeded (ACL grant present for the holder).
   DECRYPTED balance : 750000


# A freshly-generated, never-authorized wallet (0x26bF55...0bd35e) trying to
# decrypt the SAME handle, belonging to someone else:
$ TARGET_ADDRESS=0xcBED6E8a9971baF761992cCC25f664875C1Ead52 \
    npx hardhat run --network sepolia scripts/user-decrypt-unauthorized-marmayer.ts

Target's on-chain handle (publicly readable): 0x5c8b2700626c65256a8bba1aff1a0453837348d4cbff0000000000aa36a70500
✅ EXPECTED: relayer/KMS REJECTED the decrypt — no ACL grant for this caller.
   error: User address 0x26bF5574E999FF02433677DDe957cCF2570bd35e is not authorized
   to user decrypt handle 0x5c8b2700626c65256a8bba1aff1a0453837348d4cbff0000000000aa36a70500!
```

This is the crux of the whole system: **the rejection is enforced by Zama's KMS
server-side**, not by client-side politeness. The unauthorized script had the handle,
had a validly-signed EIP-712 request, had a real (if freshly generated) Ethereum key —
none of that mattered, because the contract never called `FHE.allow()` for that address
on that handle. Compare this to a plain ERC-20/CMTAT `balanceOf`, which has no concept
of "unauthorized" — the number is just public, full stop.

---

## 5. Full worked example: one transfer, both ways, end to end

**Plain (CASINO, ERC-20):**
```
Before: sender=X CASINO, recipient=Y CASINO           (both readable by anyone, free)
tx.transfer(recipient, 1e18)                            <- amount visible in calldata
12.6s later: mined, gas 51,598
After:  sender=X-1 CASINO, recipient=Y+1 CASINO        (both readable by anyone, free)
```

**Confidential (ConfidentialToken_marmayer, ERC-7984):**
```
Before: sender=<ciphertext>, recipient=<ciphertext>     (readable by anyone, but meaningless without a key)
14.8s: encrypt(1000) client-side -> ciphertext handle + 100-byte ZK proof
confidentialTransfer(recipient, handle, proof)           <- amount NEVER appears anywhere
8.5s later: mined, gas 436,104
After:  sender=<new ciphertext>, recipient=<new ciphertext>
        (both still just handles to anyone watching the chain)
4.6s + signature: sender decrypts their own -> 749,000 (only the sender can do this)
4.6s + signature: recipient decrypts their own -> 1,000 (only the recipient can do this)
anyone else, even with the handle: REJECTED
```

---

## 6. What this means in one paragraph

A confidential transfer costs **~8x more gas**, needs **~15 extra seconds of
client-side work before you can send it**, and turns **every balance read from a free
instant call into a signed ~4.5-second request that only works if you're the holder**.
In exchange, the transfer amount and every resulting balance are cryptographically
invisible on a public blockchain to everyone except the parties the contract explicitly
authorizes — verified here not by trusting a description of the architecture, but by
watching an unauthorized wallet get flatly refused by Zama's own KMS when it tried to
read someone else's balance with a technically-valid, correctly-signed request.
