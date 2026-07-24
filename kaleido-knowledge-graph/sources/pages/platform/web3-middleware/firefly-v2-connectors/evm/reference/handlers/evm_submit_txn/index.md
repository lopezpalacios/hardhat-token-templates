---
title: "submitTxn"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/reference/handlers/evm_submit_txn
scraped_at: 2026-07-23T15:55:22.011Z
---

# submitTxn

This action serializes the signed transaction and submits it to the connected JSON-RPC endpoint via `eth_sendRawTransaction`.

Before submission, it reconstructs the transaction hash from the transaction fields and signature, and verifies that this hash already exists in the provided confirmation-tracking state. This ensures that submission is only performed for transactions that have been previously registered, keeping confirmation and resubmission logic consistent.

If a prior attempt recorded a last submission timestamp and the confirmation state defines a next eligible submission time, the action may return in a waiting state without issuing another RPC call. This enforces the configured resubmission interval and prevents unnecessary RPC pressure.

On RPC errors, several common cases are handled explicitly. Errors such as "already known" and "nonce too low" may be treated as successful submission on the initial attempt (for example, retries over long period of time due to network issue). However, repeated occurrences are treated as retryable failures.

Upon successful submission, the action returns the submission timestamp, which is used in subsequent resubmission and confirmation checks.

Handler: `evm`

Action: `submitTxn`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Config profile[​](./index.md#config-profile "Direct link to Config profile")

| Field Name | Description | Type |
| --- | --- | --- |
| `errorTypeMatchers` | A map of submission error type to matcher configurations. Valid keys are gas_price_error, gas_limit_error, and signature_error. | `map[string]`[`ErrorTypeMatcherConfig`](./index.md#errortypematcherconfig) |

**ErrorTypeMatcherConfig**

| Field Name | Description | Type |
| --- | --- | --- |
| `containsIgnoreCase` | Patterns to match against submission error messages (case-insensitive). If any pattern matches, the error is classified as this error type. | `string[]` |
| `minInterval` | Minimum interval between directing to the handling stage of this error type. Defaults to 2 minutes. | `FFDuration` |

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `submitTxn` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `submitTxn` | Input for the submitTxn action. | [`SubmitTxnInput`](./index.md#submittxninput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**SubmitTxnInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `confirmations` | Tracked confirmations and receipt metadata for submitted transaction hashes. | [`ConfirmationResult`](./index.md#confirmationresult) |
| `txType` | Transaction type: original, eip155, or eip1559. |  |
| `signatureRSV` | 65-byte secp256k1 signature (r, s, v) of the transaction to be submitted. | `uint8[]` |
| `txHash` | Optional expected transaction hash for sanity checks before submission; must match the hash derived from the transaction fields and signature. | `uint8[]` |
| `latestSubmissionOutput` | Result of the most recent submission attempt, including timestamps used for throttling resubmission. | [`SubmitTxOutput`](./index.md#submittxoutput) |
| `errorStageMap` | Maps classified submission error types to workflow stages for error handling transitions. | `` |
| `from` | The from address (not encoded into the transaction directly, but used on this structure on input) | `uint8[]` |
| `nonce` | Number used once (nonce) that specifies the sequence of this transaction in all transactions sent to the chain from this signing address | [`HexInteger`](./index.md#hexinteger) |
| `gasPrice` | The price per unit offered for the gas used when executing this transaction, if submitting to a chain that requires gas fees (in wei of the native chain token) | [`HexInteger`](./index.md#hexinteger) |
| `maxPriorityFeePerGas` | Part of the EIP-1559 extension to transaction pricing. The amount provided to the miner of the block per unit of gas, in addition to the base fee (which is burned when the block is mined) | [`HexInteger`](./index.md#hexinteger) |
| `maxFeePerGas` | Part of the EIP-1559 extension to transaction pricing. The total amount you are willing to pay per unit of gas used by your contract, which is the total of the baseFeePerGas (determined by the chain at execution time) and the maxPriorityFeePerGas | [`HexInteger`](./index.md#hexinteger) |
| `gas` | The gas limit for execution of your transaction. Must be provided regardless of whether you paying a fee for the gas | [`HexInteger`](./index.md#hexinteger) |
| `to` | The target address of the transaction. Omitted for contract deployments | `Address0xHex` |
| `value` | An optional amount of native token to transfer along with the transaction (in wei) | [`HexInteger`](./index.md#hexinteger) |
| `data` | The encoded and signed transaction payload | `uint8[]` |
| `lastErrorHandlingTime` | Deprecated: Time associated with the last submission error handling cycle. Use `latestSubmissionOutput` instead. | [`FFTime`](../../simpletypes/index.md#fftime) |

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

**HexInteger**

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `txHash` | Transaction hash recorded after a successful submission. | `uint8[]` |
| `lastErrorHandlingTime` | Time associated with the last submission error handling cycle, if any. | [`FFTime`](../../simpletypes/index.md#fftime) |
| `lastSubmissionTime` | Time of the last successful transaction submission to the node. | [`FFTime`](../../simpletypes/index.md#fftime) |

### Extra state updates[​](./index.md#extra-state-updates "Direct link to Extra state updates")

Besides writing output to `outputPath`, this action may append extra [`PatchOp`](../../../../../workflowengine/reference/stateupdate/index.md#patchop) operations. Patches with location **reducer** apply to the [queue reducer](../../../../../workflowengine/subflows/index.md#queue-reducers) state. Omitted location defaults to **workflow** transaction state.

| Location | Op | Path | Type | Description |
| --- | --- | --- | --- | --- |
| `reducer` | `add` | `/submitted` | `bool` | After successful `eth_sendRawTransaction` and the returned hash matches the prepared transaction hash. |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Failure stage` | `KA160158` | `Transaction nonce is missing at submission time` |
| `Failure stage` | `KA160159` | `Transaction 'from' field is not valid JSON for an address string: <from>` |
| `Retry` | `KA160126` | `Transaction hash <txnHash> was not recorded for submission, fix the flow to pass in the confirmation result for the submission` |
| `Retry` | `KA160113` | `Transaction hash of payload for submission txHash=<derivedHash> mismatch to supplied validation txHash=<expectedHash>` |
| `Retry` | `KA160118` | `Invalid config profile` |
| `Retry` | `KA160156` | `Transaction is already in the mempool, awaiting confirmation with hash: <txnHash>` |
| `Retry` | `KA160157` | `Transaction from address <from> with nonce <nonceHex> (0) is already mined, awaiting confirmation with hash: <txnHash>` |
