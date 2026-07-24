---
title: "Nonce management"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/nonce-management
scraped_at: 2026-07-23T15:55:14.124Z
---

# Nonce management

In EVM-based networks, each transaction originating from a given Externally Owned Account (EOA) must include a nonce, defined as a strictly increasing sequence number. For a given EOA:

- Nonces must be unique
- Nonces must be sequential
- Execution is strictly ordered by nonce

Failure to satisfy these constraints results in transaction rejection, indefinite pending state, or pipeline blockage.

The EVM connector provides a deterministic nonce allocation mechanism using workflow engine [sequence](../../../workflowengine/subflows/index.md#sequenced-subflows), ensuring correctness under concurrent transaction submission.

## Definitions[​](./index.md#definitions "Direct link to Definitions")

| Term | Definition |
| --- | --- |
| Sequence | A unique (chainId, fromAddress) pair |
| Nonce | Sequentially increasing integer assigned per sequence |
| Allocated nonce | A nonce assigned by the connector but not yet confirmed on-chain |
| Next on-chain nonce | The next expected nonce as observed from the blockchain (`eth_getTransactionCount` ) |

## Sequence model[​](./index.md#sequence-model "Direct link to Sequence model")

Transactions are grouped into sequences based on their `sequenceMap` value. For EVM transactions, this is:

```
chainId:fromAddress
```

For example: `1:0xABC123...` groups all transactions from address `0xABC123...` on Ethereum mainnet (chain ID 1).

All transactions in the same sequence are processed in order, ensuring correct nonce assignment.

### Initialization[​](./index.md#initialization "Direct link to Initialization")

On startup, the connector initializes each sequence using `eth_getTransactionCount(address, "pending")`.

This value defines the next available nonce, inclusive of pending transactions in the mempool.

### Allocation[​](./index.md#allocation "Direct link to Allocation")

The submission flow's `assign-nonce` stage uses a reduced sequence queue to:

1. **Track allocated nonces** — Maintains the last allocated nonce for each sequence
2. **Allocate the next nonce** — Assigns a nonce equal to the highest previously allocated nonce + 1
3. **Handle concurrency** — Ensures each in-flight transaction gets a unique nonce

Once the system assigns a nonce to a transaction, it becomes **immutable** and cannot be changed.

Nonce allocation represents a forward commitment. Once assigned, a nonce must eventually be consumed on-chain.

Allocation timing is controlled by `previousTxnsCondition` in the [Nonce Assignment](../reference/assignnonceconfig/index.md) configuration profile.

#### Conditions[​](./index.md#conditions "Direct link to Conditions")

**`requireNonce`** (default) — Allocate as soon as previous transactions have nonces assigned.

- Highest throughput — signing happens in parallel
- Higher gap risk — if signing fails, you have a gap to fill
- Best for: High-volume systems with reliable signing infrastructure

**`requireSigned`** — Allocate only after previous transactions are signed.

- Good throughput — multiple transactions can be in flight
- Reduced gap risk — signing failures won't create gaps
- Best for: Most production use cases

**`requireSubmitted`** — Allocate only after previous transactions are submitted to the node.

- Reduced mempool gaps — previous transactions are sent before the next gets a nonce
- Lower throughput — must wait for submission
- Submission doesn't guarantee acceptance — node may still reject
- Best for: Systems preferring sequential submission order

**`requireCompleted`** — Allocate only after previous transactions are confirmed on-chain.

- Zero gap risk — fully sequential processing
- Lowest throughput — one transaction at a time per address
- Best for: Critical transactions where gaps are unacceptable

## Transaction failures[​](./index.md#transaction-failures "Direct link to Transaction failures")

- **Pre-allocation failure**

If a transaction fails during validation or any stage **before** `assign-nonce`, no nonce is allocated. The transaction simply fails without affecting the nonce sequence.
- **Post-allocation, pre-submission failure**

Once a nonce is allocated in the `assign-nonce` stage, it is **committed** to that transaction. If the transaction subsequently fails (during signing, gas estimation, or any stage before submission), it can create a nonce gap. See [Nonce gaps](./index.md#nonce-gaps) for the details.
- **Pending transaction stalling**

If a transaction is submitted but not mined (e.g., gas price too low, network issue), the connector's resubmission logic runs:

1. Confirmation tracking detects that the transaction is not progressing.
2. The flow recalculates gas price (potentially higher via auto-increment).
3. A replacement transaction is submitted with the **same nonce** but a higher gas price.

> **External interference**

> This condition is unsupported and must be avoided. The transaction can remain stuck in this loop if the nonce has already been spent on-chain. For example, when the same signing key is used for blockchain transactions outside the workflow engine. In that case, the pending transaction loses its ordering relative to subsequent transactions. Manual intervention (e.g., deletion and resubmission) is required to resolve the situation.
- **On-chain failure**

If a transaction is submitted but fails on-chain (e.g., reverts, out of gas), the nonce is consumed. This is normal blockchain behavior—the next transaction uses the next sequential nonce as expected. No gap occurs.

## Nonce gaps[​](./index.md#nonce-gaps "Direct link to Nonce gaps")

Nonce gaps occur when none of the allocated nonces of existing transactions matches the next on-chain nonce (as reflected in the mempool). This usually happens after unsuccessful submission following nonce allocation:

- A transaction is allocated a nonce, then fails during signing, gas estimation, or any stage before on-chain submission.
- Subsequent transactions have already been allocated higher nonces and have been submitted to the chain.

Therefore, the failed transaction's nonce was never seen on-chain, creating a gap. Transactions with higher nonces remain pending. The network will not process out-of-order transactions

### Gap resolution[​](./index.md#gap-resolution "Direct link to Gap resolution")

To resolve a gap of size `N`, submit `N` transactions with the missing nonces.

The recommended method to consume a nonce is a zero-value native currency transfer to the same address (`to` equals `from`). This method uses minimal gas (21,000 for a simple transfer) and has no side effects beyond advancing the nonce.

**Steps:**

1. Query the blockchain for the next on-chain nonce (`eth_getTransactionCount`).
2. Identify allocated nonce range of the managed transactions.
3. Determine missing nonces.
4. Submit zero-value transfers using the missing nonces.

Example payload:

```
{  "input": {    "gas": "0x5208",    "key": "0xYourAddress",    "to": "0xYourAddress",    "value": "0x0",    "nonce": "0xMissingNonce"  }}
```

## Best practices[​](./index.md#best-practices "Direct link to Best practices")

- **Enforce single nonce authority**

Only one system should manage nonce allocation per EOA on the same chain. Do not share signing keys across independent systems, as this can lead to inconsistent nonce state and transaction conflicts.
- **Treat allocation as irreversible**

After a nonce is assigned, it must be either submitted, or explicitly replaced or filled.
- **Avoid nonce reassignment**

Do not attempt to:

- Reorder transactions after allocation
- Reuse or shift previously assigned nonces

Such practices lead to undefined behavior and may introduce racing condition or double-spend conditions.
- **Use managed nonce assignments**

Rely on the connector’s automatic nonce management and use idempotency keys to ensure idempotent submission. Manually specifying a nonce should be reserved for failure recovery scenarios only.
