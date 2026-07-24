---
title: "recordTxnHash"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/reference/handlers/evm_record_txn_hash
scraped_at: 2026-07-23T15:55:21.019Z
---

# recordTxnHash

This action assembles the full serialized transaction by combining the supplied signature back with the transaction parameters that were used to generate the signing payload.

It calculates the transaction hash without submitting the transaction to the chain.

This allows the transaction hash to be recorded into the state of the transaction *before* it is first submitted to the mempool of the blockchain.

> This prevents a situation where an Ethereum transaction can be submitted to the blockchain without the workflow transaction monitoring for confirmations.

Handler: `evm`

Action: `recordTxnHash`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `recordTxnHash` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `recordTxnHash` | Input for the recordTxnHash action. | [`RecordTxnHashInput`](./index.md#recordtxnhashinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**RecordTxnHashInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `from` | The from address (not encoded into the transaction directly, but used on this structure on input) | `uint8[]` |
| `nonce` | Number used once (nonce) that specifies the sequence of this transaction in all transactions sent to the chain from this signing address | [`HexInteger`](./index.md#hexinteger) |
| `gasPrice` | The price per unit offered for the gas used when executing this transaction, if submitting to a chain that requires gas fees (in wei of the native chain token) | [`HexInteger`](./index.md#hexinteger) |
| `maxPriorityFeePerGas` | Part of the EIP-1559 extension to transaction pricing. The amount provided to the miner of the block per unit of gas, in addition to the base fee (which is burned when the block is mined) | [`HexInteger`](./index.md#hexinteger) |
| `maxFeePerGas` | Part of the EIP-1559 extension to transaction pricing. The total amount you are willing to pay per unit of gas used by your contract, which is the total of the baseFeePerGas (determined by the chain at execution time) and the maxPriorityFeePerGas | [`HexInteger`](./index.md#hexinteger) |
| `gas` | The gas limit for execution of your transaction. Must be provided regardless of whether you paying a fee for the gas | [`HexInteger`](./index.md#hexinteger) |
| `to` | The target address of the transaction. Omitted for contract deployments | `Address0xHex` |
| `value` | An optional amount of native token to transfer along with the transaction (in wei) | [`HexInteger`](./index.md#hexinteger) |
| `data` | The encoded and signed transaction payload | `uint8[]` |
| `txType` | Transaction type: original, eip155, or eip1559. |  |
| `signatureRSV` | 65-byte secp256k1 signature (r, s, v) of the transaction to be recorded. | `uint8[]` |
| `confirmations` | Confirmation results to update after recording the transaction hash. | [`ConfirmationResult`](./index.md#confirmationresult) |

**HexInteger**

**ConfirmationResult**

| Field Name | Description | Type |
| --- | --- | --- |
| `trackedConfirmations` | Per-hash map of confirmation updates from the block listener. | ```map[string]``ConfirmationUpdateResult``` |
| `confirmedTxHash` | Transaction hash that has reached the required confirmation depth. | `string` |
| `txReceipt` | Latest execution receipt observed for the tracked transaction. | [`EnrichedReceipt`](./index.md#enrichedreceipt) |
| `lastActivityTime` | Last time a change was observed in confirmation state. | [`FFTime`](../../simpletypes/index.md#fftime) |
| `nextSubmissionTime` | Earliest time a follow-up submission may be attempted according to resubmission policy. | [`FFTime`](../../simpletypes/index.md#fftime) |

**EnrichedReceipt**

| Field Name | Description | Type |
| --- | --- | --- |
| `decodedEvents` | ABI-decoded events from the transaction logs, serialized as JSON objects. | `RawMessage[]` |

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `trackedConfirmations` | Per-hash map of confirmation updates from the block listener. | ```map[string]``ConfirmationUpdateResult``` |
| `confirmedTxHash` | Transaction hash that has reached the required confirmation depth. | `string` |
| `txReceipt` | Latest execution receipt observed for the tracked transaction. | [`EnrichedReceipt`](./index.md#enrichedreceipt) |
| `lastActivityTime` | Last time a change was observed in confirmation state. | [`FFTime`](../../simpletypes/index.md#fftime) |
| `nextSubmissionTime` | Earliest time a follow-up submission may be attempted according to resubmission policy. | [`FFTime`](../../simpletypes/index.md#fftime) |

**EnrichedReceipt**

| Field Name | Description | Type |
| --- | --- | --- |
| `decodedEvents` | ABI-decoded events from the transaction logs, serialized as JSON objects. | `RawMessage[]` |

### Extra state updates[​](./index.md#extra-state-updates "Direct link to Extra state updates")

Besides writing output to `outputPath`, this action may append extra [`PatchOp`](../../../../../workflowengine/reference/stateupdate/index.md#patchop) operations. Patches with location **reducer** apply to the [queue reducer](../../../../../workflowengine/subflows/index.md#queue-reducers) state. Omitted location defaults to **workflow** transaction state.

| Location | Op | Path | Type | Description |
| --- | --- | --- | --- | --- |
| `reducer` | `add` | `/signed` | `bool` | After the transaction hash is recorded, marks the transaction as signed. |

### Trigger registrations[​](./index.md#trigger-registrations "Direct link to Trigger registrations")

This action may register [`Trigger`](../../../../../workflowengine/flowmodel/index.md#triggered-re-evaluation), so the workflow engine correlates stream events to this transaction and schedules re-evaluation. See [Event streams](../../../../../workflowengine/event-streams/index.md) (correlation processor) for more details.

| Topic | Ephemeral | Description |
| --- | --- | --- |
| `evm.<chainId>.blocks` | true | When the hash is recorded, registers an ephemeral trigger so new block events schedule re-evaluation to refresh tracked confirmations. |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` | `KA160132` | `Invalid transaction` |
| `Retry` | `KA160107` | `Unsupported EVM transaction type '<txnType>'` |
| `Retry` | `KA160151` | `Input contains a combination of EIP-1559 and legacy gas price fields` |
| `Retry` | `KA160127` | `Missing gas price for building transaction payload` |
| `Retry` | `KA160148` | `Transaction format '<format>' does not allow gas fields: <gasFields>` |
| `Retry` | `KA160149` | `Transaction format '<format>' requires gas fields: <gasFields>` |
| `Retry` | `KA160150` | `Unsupported build transaction format '<format>'` |
| `Retry` | `KA160133` | `Failed to obtain the chain ID` |
