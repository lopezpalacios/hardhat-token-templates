---
title: "handleTxnConfirmed"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/handlers/canton_handle_txn_confirmed
scraped_at: 2026-07-23T15:55:00.079Z
---

# handleTxnConfirmed

Writes completion details back into the workflow engine's transaction state. This is the final stage in both the [direct](../canton_submit_tx/index.md) and [interactive](../../../external-signing/index.md) submission flows. Canton has deterministic finality, so this is a one-shot handler: once the completion event arrives, the transaction is confirmed — no polling, no resubmission, no confirmation counting.

The handler does not perform its own correlation or query the ledger. By the time it is invoked, the event has already been matched to this transaction by the connector's event source topic mechanism: [`submitTx`](../canton_submit_tx/index.md) stamps the WFE transaction ID as `WorkflowId` (direct flow) and [`prepareTx`](../canton_prepare_tx/index.md) stamps it as `CommandId` (interactive flow) on the Canton Ledger API calls. The `GetUpdates` stream returns these fields, and the event source builds a `canton.txcomplete.<id>` topic that matches the trigger registered by [`recordTxPayload`](../canton_record_tx_payload/index.md) before the submission step.

When the matched completion event arrives, the action extracts the `updateId`, `completionOffset`, `contractId` (the newly created or exercised contract), `effectiveAt` record time, and the observation timestamp. These fields are written to the transaction state so the caller can correlate the submission with its on-ledger outcome.

Handler: `canton`

Action: `handleTxnConfirmed`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `handleTxnConfirmed` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `handleTxnConfirmed` | Input for the handleTxnConfirmed event handler (canton-completion stage). The action reads its data from the inbound event rather than this struct. | [`HandleTxnConfirmedInput`](./index.md#handletxnconfirmedinput) |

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

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `completedAt` | Timestamp (RFC 3339) at which the connector observed the update and wrote completion details back into transaction state. | `string` |
| `events` | All completion events received in this confirmation cycle. | [`HandleTxnConfirmedEventOutput\[\]`](index.md#handletxnconfirmedeventoutput) |

**HandleTxnConfirmedEventOutput**

| Field Name | Description | Type |
| --- | --- | --- |
| `updateId` | Canton update identifier observed on the GetUpdates stream. | `string` |
| `completionOffset` | Ledger offset at which the update was observed. | `string` |
| `contractId` | Contract identifier associated with the completed submission (newly created or exercised). | `string` |
| `effectiveAt` | Record time (RFC 3339) at which the update was committed. | `string` |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Failure stage` | `KA220140` | `No completion event received` |
| `Failure stage` | `KA220141` | `Failed to parse completion event data: %!w(MISSING)` |
