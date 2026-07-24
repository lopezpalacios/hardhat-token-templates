---
title: "monitor"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/btc/reference/handlers/btc_monitor
scraped_at: 2026-07-23T16:10:02.612Z
---

# monitor

The monitor stage performs active re-evaluation of the transaction at regular intervals, and detects situations that require action.

Example situations are:

- The transaction has reached the required level of confirmations for a submitted TXID
- This means the transaction is confirmed, and the flow can complete
- A *stale* threshold of time has been reached, and we should check the gas price and mempool
- The transaction is directed to a stage to re-price, and re-submit the transaction
- This might result in an Replaced By Fee (RBF) transaction
- This might simply confirm the transaction is in the blockchain and awaiting confirmation

Handler: `btc`

Action: `monitor`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Config profile[​](./index.md#config-profile "Direct link to Config profile")

| Field Name | Description | Type |
| --- | --- | --- |
| `requiredConfirmations` | Required number of confirmations | `uint64` |
| `staleTimeout` | Time interval before recalculating the gas fee rate and resubmitting the transaction to the mempool | `FFDuration` |
| `monitoringInterval` | Interval on which to monitor each transaction for situations to action | `FFDuration` |

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `monitor` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `monitor` | Input for the monitor action | [`MonitorInput`](./index.md#monitorinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**MonitorInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `monitorState` | The full state as last output by the monitor action. Important to wire this back to the full output from the last time the monitor ran | [`MonitorState`](./index.md#monitorstate) |
| `txid` | The last TXID to be submitted, as output from the recordTxPayload action. Note this is not guaranteed to be the TXID that is mined in RBF scenarios | `HexBytes32` |
| `txidList` | List of all TXIDs that have previously been submitted, as maintained by the recordTxPayload action. Any one of these might become the final TXID, so the monitor checks them all | `HexBytes32[]` |
| `feeRateTime` | The last time we calculated a new transaction fee - map from the feeRateTime output of the calculateFeeRate action | [`FFTime`](../../simpletypes/index.md#fftime) |
| `submitTime` | The last time we submitted a transaction - map from the submitTime output of the submitTxPayload action | [`FFTime`](../../simpletypes/index.md#fftime) |
| `staleStage` | The stage to route to when the transaction is detected as stale and needs to be re-priced, and re-submitted | `string` |
| `error` | Pass the /error from the state in, to allow monitoring of the mempool return from submitTxPayload | `string` |
| `errorCode` | Pass the /errorCode from the state in, to allow analysis of the mempool error code from submitTxPayload | `string` |
| `errorData` | Pass the /errorData from the state in, to allow detailed data extraction by the monitor of an error from submitTxPayload | [`JSONAny`](../../simpletypes/index.md#jsonany) |

**MonitorState**

| Field Name | Description | Type |
| --- | --- | --- |
| `confirmationChains` | A map of confirmation chains by TXID - where only one will have a confirmation chain at any given time | `ConfirmationMap` |
| `staleTime` | The time the transaction was last marked stale, to determine when the transaction reaches stale again and needs to be passed back around the fee calculation, sign and submission loop | [`FFTime`](../../simpletypes/index.md#fftime) |
| `confirmed` | When the transaction has reached the required number of confirmations, this will contain details of the confirmed transaction | [`TxSummaryWithBlock`](./index.md#txsummarywithblock) |

**TxSummaryWithBlock**

| Field Name | Description | Type |
| --- | --- | --- |
| `txid` | Transaction hash (without witness data) | `HexBytes32` |
| `hash` | Transaction hash (with witness data; differs from txid for segwit) | `HexBytes32` |
| `version` | Transaction version number | `int32` |
| `size` | Serialized transaction size in bytes | `int` |
| `vsize` | Virtual transaction size as defined in BIP-141 (weight / 4, rounded up) | `int` |
| `weight` | Transaction weight as defined in BIP-141 | `int` |
| `locktime` | Transaction lock time (0 equates to always spendable; less than 500000000 equates to block height; greater than or equal to 500000000 equates to Unix timestamp) | `uint32` |
| `vin` | List of transaction inputs | [`TxSummaryVIn\[\]`](index.md#txsummaryvin) |
| `vout` | List of transaction outputs | [`TxSummaryVOut\[\]`](index.md#txsummaryvout) |
| `blockhash` | Hash of the block that includes this transaction (absent if unconfirmed) | `HexBytes32` |
| `blocktime` | Block timestamp in seconds since Unix epoch (absent if unconfirmed) | `int64` |

**TxSummaryVIn**

| Field Name | Description | Type |
| --- | --- | --- |
| `txid` | Hash of the output being spent | `HexBytes32` |
| `vout` | Output index within the previous transaction - only available for transactions during assembly when the input values are known | `uint32` |
| `value` | Value of the input being spent in BTC - only available for transactions during assembly when the input values are known | `Number` |
| `valueSat` | Value of the input being spent in satoshis - only present when calculated during assembly | `int64` |
| `scriptSig` | Unlocking script | [`TxSummaryScriptSig`](./index.md#txsummaryscriptsig) |
| `txinwitness` | SegWit witness stack items, each item hex-encoded (absent for non-SegWit inputs) | `HexBytes[]` |
| `sequence` | Input sequence number; values less than or equal to 0xFFFFFFFD (4294967293) opt in to Replaceable By Fee (RBF) | `uint32` |

**TxSummaryScriptSig**

| Field Name | Description | Type |
| --- | --- | --- |
| `hex` | Raw script bytes | `uint8[]` |
| `type` | Script type - only available for transactions during assembly when the input scriptPubKey is known |  |
| `address` | Address associated with the input - only available for transactions during assembly when the input scriptPubKey is known | `string` |

**TxSummaryVOut**

| Field Name | Description | Type |
| --- | --- | --- |
| `value` | Output value in BTC | `Number` |
| `valueSat` | Output value in satoshis - only present when calculated during assembly | `int64` |
| `n` | Output index (zero-based) | `int` |
| `scriptPubKey` | Locking script | [`TxSummaryScriptPubKey`](./index.md#txsummaryscriptpubkey) |
| `redeemScript` | Redeem script for script-hash outputs - only available for transactions during assembly when the redeemScript is known | `uint8[]` |

**TxSummaryScriptPubKey**

| Field Name | Description | Type |
| --- | --- | --- |
| `hex` | Raw script bytes | `uint8[]` |
| `address` | Associated address for standard single-address scripts | `string` |
| `type` | Script type (e.g. pubkeyhash, scripthash, witness_v0_keyhash, witness_v1_taproot, nulldata, nonstandard) |  |

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `confirmationChains` | A map of confirmation chains by TXID - where only one will have a confirmation chain at any given time | `ConfirmationMap` |
| `staleTime` | The time the transaction was last marked stale, to determine when the transaction reaches stale again and needs to be passed back around the fee calculation, sign and submission loop | [`FFTime`](../../simpletypes/index.md#fftime) |
| `confirmed` | When the transaction has reached the required number of confirmations, this will contain details of the confirmed transaction | [`TxSummaryWithBlock`](./index.md#txsummarywithblock) |

**TxSummaryWithBlock**

| Field Name | Description | Type |
| --- | --- | --- |
| `txid` | Transaction hash (without witness data) | `HexBytes32` |
| `hash` | Transaction hash (with witness data; differs from txid for segwit) | `HexBytes32` |
| `version` | Transaction version number | `int32` |
| `size` | Serialized transaction size in bytes | `int` |
| `vsize` | Virtual transaction size as defined in BIP-141 (weight / 4, rounded up) | `int` |
| `weight` | Transaction weight as defined in BIP-141 | `int` |
| `locktime` | Transaction lock time (0 equates to always spendable; less than 500000000 equates to block height; greater than or equal to 500000000 equates to Unix timestamp) | `uint32` |
| `vin` | List of transaction inputs | [`TxSummaryVIn\[\]`](index.md#txsummaryvin) |
| `vout` | List of transaction outputs | [`TxSummaryVOut\[\]`](index.md#txsummaryvout) |
| `blockhash` | Hash of the block that includes this transaction (absent if unconfirmed) | `HexBytes32` |
| `blocktime` | Block timestamp in seconds since Unix epoch (absent if unconfirmed) | `int64` |

**TxSummaryVIn**

| Field Name | Description | Type |
| --- | --- | --- |
| `txid` | Hash of the output being spent | `HexBytes32` |
| `vout` | Output index within the previous transaction - only available for transactions during assembly when the input values are known | `uint32` |
| `value` | Value of the input being spent in BTC - only available for transactions during assembly when the input values are known | `Number` |
| `valueSat` | Value of the input being spent in satoshis - only present when calculated during assembly | `int64` |
| `scriptSig` | Unlocking script | [`TxSummaryScriptSig`](./index.md#txsummaryscriptsig) |
| `txinwitness` | SegWit witness stack items, each item hex-encoded (absent for non-SegWit inputs) | `HexBytes[]` |
| `sequence` | Input sequence number; values less than or equal to 0xFFFFFFFD (4294967293) opt in to Replaceable By Fee (RBF) | `uint32` |

**TxSummaryScriptSig**

| Field Name | Description | Type |
| --- | --- | --- |
| `hex` | Raw script bytes | `uint8[]` |
| `type` | Script type - only available for transactions during assembly when the input scriptPubKey is known |  |
| `address` | Address associated with the input - only available for transactions during assembly when the input scriptPubKey is known | `string` |

**TxSummaryVOut**

| Field Name | Description | Type |
| --- | --- | --- |
| `value` | Output value in BTC | `Number` |
| `valueSat` | Output value in satoshis - only present when calculated during assembly | `int64` |
| `n` | Output index (zero-based) | `int` |
| `scriptPubKey` | Locking script | [`TxSummaryScriptPubKey`](./index.md#txsummaryscriptpubkey) |
| `redeemScript` | Redeem script for script-hash outputs - only available for transactions during assembly when the redeemScript is known | `uint8[]` |

**TxSummaryScriptPubKey**

| Field Name | Description | Type |
| --- | --- | --- |
| `hex` | Raw script bytes | `uint8[]` |
| `address` | Associated address for standard single-address scripts | `string` |
| `type` | Script type (e.g. pubkeyhash, scripthash, witness_v0_keyhash, witness_v1_taproot, nulldata, nonstandard) |  |

### Extra state updates[​](./index.md#extra-state-updates "Direct link to Extra state updates")

Besides writing output to `outputPath`, this action may append extra [`PatchOp`](../../../../../workflowengine/reference/stateupdate/index.md#patchop) operations. Patches with location **reducer** apply to the [queue reducer](../../../../../workflowengine/subflows/index.md#queue-reducers) state. Omitted location defaults to **workflow** transaction state.

| Location | Op | Path | Type | Description |
| --- | --- | --- | --- | --- |
| `workflow` | `remove` | `/error` | `-` | When the monitor condition matches and `error` was set on input. |
| `workflow` | `remove` | `/errorCode` | `-` | When the monitor condition matches and `errorCode` was set on input. |
| `workflow` | `remove` | `/errorData` | `-` | When the monitor condition matches and `errorData` was set on input. |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` | `KA210500` | `Invalid config profile` |
