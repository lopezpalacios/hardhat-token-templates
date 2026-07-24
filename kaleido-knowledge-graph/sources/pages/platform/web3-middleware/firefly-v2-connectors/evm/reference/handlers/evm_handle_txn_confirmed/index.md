---
title: "handleTxnConfirmed"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/reference/handlers/evm_handle_txn_confirmed
scraped_at: 2026-07-23T15:55:20.988Z
---

# handleTxnConfirmed

This action reconciles confirmation state for every tracked submitted transaction hash.

It completes when a hash reaches the configured confirmation depth with a successful receipt, or transitions to the configured timeout stage for resubmission when confirmation progress stalls beyond the resubmission timeout.

By default, the full chain block confirmations starting from the block containing the transaction, to the required number of confirmations, is analyzed by the action and returned into the transaction for audit.

This means the transaction remains under the control of this action, collecting more confirmations in the state, until the transaction is confirmed and can move to the next stage.

Alternatively a lighter weight check can be performed to compare just the head block number, with the block containing the receipt. This lighter weight check reduces the information available on the transaction state.

Handler: `evm`

Action: `handleTxnConfirmed`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Config profile[​](./index.md#config-profile "Direct link to Config profile")

| Field Name | Description | Type |
| --- | --- | --- |
| `count` | The number of confirmation blocks that must be mined in addition to the block a transaction is mined in before considering a transaction final | `uint64` |
| `resubmission` | Configuration for resubmission of transactions | [`ResubmissionConfig`](./index.md#resubmissionconfig) |

**ResubmissionConfig**

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Whether to enable resubmission | `bool` |
| `timeout` | The maximum duration to wait for new transaction confirmations before attempting automatic resubmission. If no additional confirmations are observed within this period, a new transaction submission will be triggered. Leave unset to disable automatic resubmission based on confirmation inactivity. | `FFDuration` |

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `handleTxnConfirmed` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `handleTxnConfirmed` | Input for the handleTxnConfirmed action. | [`HandleTxnConfirmedInput`](./index.md#handletxnconfirmedinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**HandleTxnConfirmedInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `abi` | ABI entries used to decode transaction events and errors. | [`Entry\[\]`](index.md#entry) |
| `outputFormat` | JSON serialization format applied to decoded ABI values. | `JSONFormatOptions` |
| `omitSolidityDef` | When true, the solidity-style event signature is omitted from decoded event output. | `bool` |
| `confirmations` | Tracked confirmations and receipt metadata for submitted transaction hashes. | [`ConfirmationResult`](./index.md#confirmationresult) |
| `timeoutStage` | Workflow stage to enter when confirmation progress does not advance within the configured window. | `string` |
| `latestSubmissionOutput` | Result of the most recent submission attempt, including timestamps used for resubmission policy. | [`SubmitTxOutput`](./index.md#submittxoutput) |
| `latestSubmittedTxHash` | Deprecated: The last submitted transaction hash. Use `latestSubmissionOutput` instead. | `string` |

**Entry**

| Field Name | Description | Type |
| --- | --- | --- |
| `type` | The type of the ABI entry: 'event', 'error', 'function', 'constructor', 'receive', or 'fallback' | `EntryType` |
| `name` | The name of the ABI entry | `string` |
| `payable` | Functions only: Superseded by stateMutability pure/view | `bool` |
| `constant` | Functions only: Superseded by stateMutability payable/nonpayable | `bool` |
| `anonymous` | If the event is anonymous then the signature of the event does not take up a topic slot | `bool` |
| `stateMutability` | The state mutability of the function: 'pure', 'view', 'nonpayable' (the default) and 'payable' | `StateMutability` |
| `inputs` | Array of ABI parameter definitions | [`Parameter\[\]`](index.md#parameter) |
| `outputs` | Array of ABI parameter definitions | [`Parameter\[\]`](index.md#parameter) |

**Parameter**

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | The name of the parameter | `string` |
| `type` | The type of the parameter per the ABI specification | `string` |
| `internalType` | Used by the solc compiler to include additional details - importantly the struct name for tuples | `string` |
| `components` | An array of components, if the parameter is a tuple | [`Parameter\[\]`](index.md#parameter) |
| `indexed` | Whether this parameter uses one of the topics, or is in the data area | `bool` |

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

**SubmitTxOutput**

| Field Name | Description | Type |
| --- | --- | --- |
| `txHash` | Transaction hash recorded after a successful submission. | `uint8[]` |
| `lastErrorHandlingTime` | Time associated with the last submission error handling cycle, if any. | [`FFTime`](../../simpletypes/index.md#fftime) |
| `lastSubmissionTime` | Time of the last successful transaction submission to the node. | [`FFTime`](../../simpletypes/index.md#fftime) |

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

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Failure stage` | `KA160154` | `Transaction failed: Status: <txnStatus>, Gas used: <txnGasUsed>` |
| `Failure stage` | `KA160155` | `Transaction failed: Status: <txnStatus>, Gas used: <txnGasUsed>, Revert reason: <revertReason>` |
| `Retry` | `KA160118` | `Invalid config profile` |
