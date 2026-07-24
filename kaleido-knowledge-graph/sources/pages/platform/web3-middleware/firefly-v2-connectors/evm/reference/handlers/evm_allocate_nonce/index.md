---
title: "allocateNonce"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/reference/handlers/evm_allocate_nonce
scraped_at: 2026-07-23T16:10:37.723Z
---

# allocateNonce

This action allocates a nonce to the current transaction.

The allocate nonce action provides the base tool for allocating nonces to transactions in the workflow engine. When combined with the state management of the workflow, and the sequenced execution of transactions within a subflow, it ensures reliable in-order submission to the blockchain.

- If a nonce is provided directly, that nonce is assigned to the transaction - this is an exception case for manual resolution of nonce gaps
- If no other transactions are in-flight on the same sequence (signing key) `eth_getTransactionCount` is used to determine the next nonce
- If other transactions are in-flight, then a combination of the allocation policy, and the result of the reducer function, are used to determine the right action
- The logic handles when many transactions arrive at once for assignment

> It is important that all transactions submitted to the same chain, with the same key, are assigned a nonce within a subflow when running under the same sequence (so on the same executor)

This has the effect that transactions are assigned a nonce deterministically in the order they arrive into the workflow engine, and do not overtake each other. It efficiently assigns nonces many transactions ahead of assembly into blocks.

Handler: `evm`

Action: `allocateNonce`

Invocation mode: `BATCH` - Requests are grouped by action and evaluated in submission order as batches. Invocations with in the same action are executed within the context of the batch.

### Config profile[​](./index.md#config-profile "Direct link to Config profile")

| Field Name | Description | Type |
| --- | --- | --- |
| `previousTxnsCondition` | Controls what state previous transactions from the same signing address and same chainID must be in before assigning a nonce to the current transaction. Options: requireNonce (require all previous transactions to have nonce assigned - default), requireCompleted (require all previous transactions to have been completed), requireSigned (require all previous transactions to have been signed), requireSubmitted (require all previous transactions to have been submitted). | `AssignNonceRequirePreviousTxns` |

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `allocateNonce` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `allocateNonce` | Input for the allocateNonce action. | [`AllocateNonceInput`](./index.md#allocatenonceinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**AllocateNonceInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `address` | Ethereum address to allocate the nonce for. | `Address0xHex` |
| `nonce` | When set, use this nonce instead of automatic nonce allocation. | `HexUint64` |

### Reducer input[​](./index.md#reducer-input "Direct link to Reducer input")

| Field Name | Description | Type |
| --- | --- | --- |
| `firstInQueue` | If true, the current transaction is the first in the queue, which also means that all of the transactions with earlier nonces are confirmed and no longer in-flight. | `bool` |
| `missing` | A list of transaction IDs that were missing nonce allocation before the current transaction. | `string[]` |
| `lastAllocated` | Deprecated: use `highestAllocated` instead. The highest allocated nonce recorded in the reducer memory for this address. | `HexUint64` |
| `highestAllocated` | The highest allocated nonce recorded in the reducer memory for this address. | `HexUint64` |
| `previousTxnsSigned` | If true, all of the transactions with earlier nonces have been signed. | `bool` |
| `previousTxnsSubmitted` | If true, all of the transactions with earlier nonces have been submitted on the chain. | `bool` |

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `nonce` | Account nonce allocated for the address. | `HexUint64` |

### Extra state updates[​](./index.md#extra-state-updates "Direct link to Extra state updates")

Besides writing output to `outputPath`, this action may append extra [`PatchOp`](../../../../../workflowengine/reference/stateupdate/index.md#patchop) operations. Patches with location **reducer** apply to the [queue reducer](../../../../../workflowengine/subflows/index.md#queue-reducers) state. Omitted location defaults to **workflow** transaction state.

| Location | Op | Path | Type | Description |
| --- | --- | --- | --- | --- |
| `reducer` | `add` | `/evmNonce` | `uint64` | Deprecated: use /highestAllocated instead. When a nonce is assigned, sets highest allocated nonce for the address. |
| `reducer` | `add` | `/highestAllocated` | `uint64` | When a nonce is assigned, sets highest allocated nonce for the address. |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` | `KA160110` | `Address is missing from input` |
| `Retry` | `KA160111` | `A queueReducer must be configured for the 'nonceAllocation' step that produces 'firstInQueue'/'highestAllocated'. Received: <reducer>` |
| `Retry` | `KA160117` | `Waiting for previous transactions of address '<address>' on nonce allocation` |
| `Retry` | `KA160118` | `Invalid config profile` |
| `Retry` | `KA160112` | `Failed to get transaction count for address '<address>'` |
