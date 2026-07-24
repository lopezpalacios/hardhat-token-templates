---
title: "submitTxPayload"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/btc/reference/handlers/btc_submit_tx_payload
scraped_at: 2026-07-23T15:54:52.872Z
---

# submitTxPayload

Attempts to submit the raw transaction to the mempool.

Usually you will add an `errorMap` to this action, to pass errors that indicate a duplicate transaction directly to the `monitor` action.

For example:

```
"errorMap": [        { "codeRegex": "^(-25|-26|-27)$", "handling": "transition", "stage": "monitor" }    ]
```

Handler: `btc`

Action: `submitTxPayload`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `submitTxPayload` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `submitTxPayload` | Input for the submitTxPayload action | [`SubmitTxPayloadInput`](./index.md#submittxpayloadinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**SubmitTxPayloadInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `txid` | The expected TXID for the transaction, for comparison with the TXID calculated server-side by the RPC endpoint | `HexBytes32` |
| `rawTransaction` | The raw transaction bytes in hex - as output by the recordTxPayload action | `uint8[]` |
| `expectedFeeRateSatVb` | The fee rate expected for the transaction - output by the recordTxPayload action. Used to pass a limit to the RPC endpoint protecting against miscalculation | `Number` |

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `txid` | The TXID that was submitted | `HexBytes32` |
| `submitTime` | The time of the successful submission | [`FFTime`](../../simpletypes/index.md#fftime) |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` | `KA210613` | `Must supply expectedFeeRateSatVb to allow the mempool to protect against over-fee` |
| `Retry` | `KA210614` | `Transaction ID '<returnedTxid>' returned by the mempool on submission does not match expected txid '<expectedTxid>'` |
