---
title: "executeTx"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/handlers/canton_execute_tx
scraped_at: 2026-07-23T16:10:18.871Z
---

# executeTx

Submits an externally-signed prepared transaction to Canton via the `InteractiveSubmissionService.ExecuteSubmission` gRPC call. This is the final submission stage in the [interactive signing flow](../../../external-signing/index.md) — it runs after [`prepareTx`](../canton_prepare_tx/index.md) has produced the `preparedTransaction` blob and the signer handler has signed the `payload`.

The action takes the opaque `preparedTransaction` blob, its `hashingSchemeVersion`, and all collected signatures (one per `actAs` party), then zips them with the `resolvedKeys` to build the `signedBy` fingerprint map that Canton expects. On success it returns the `submissionId` and `commandId`. The completion event correlates via the `CommandId` that [`prepareTx`](../canton_prepare_tx/index.md) stamped with the same WFE transaction ID during the prepare step, matching the trigger that [`recordTxPayload`](../canton_record_tx_payload/index.md) registered before this action was invoked.

If the `tx` object included [`disclosedContracts`](../../transactionspec/index.md#disclosedcontractinput), those contracts were already baked into the prepared transaction during the `prepareTx` step and are submitted as part of the execution call.

Handler: `canton`

Action: `executeTx`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `executeTx` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `executeTx` | Input for the executeTx handler (submits an externally-signed prepared transaction via InteractiveSubmissionService). | [`ExecuteTxInput`](./index.md#executetxinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**ExecuteTxInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `selectedKeys` | Selected keys produced by prepareTx; used to map signer handler responses back to the `signedBy` fingerprint expected by Canton. | [`SelectedKeyInfo\[\]`](index.md#selectedkeyinfo) |
| `signResponses` | Raw signMulti responses from the signer handler, keyed by index string. The action zips these with resolvedKeys before submission. | [`SignerMultiSignItem\[\]`](index.md#signermultisignitem) |
| `prepared` | Reference back to the prepared-transaction fields produced by prepareTx (the prepared blob plus its hashing-scheme version). | [`ExecuteTxPreparedRef`](./index.md#executetxpreparedref) |

**SelectedKeyInfo**

| Field Name | Description | Type |
| --- | --- | --- |
| `party` | The party the selected key belongs to. | `string` |
| `fingerprint` | The party's namespace fingerprint, matched from actAs parties. | `string` |
| `keyIdentifier` | The key identifier returned by the signer handler's resolveMulti action. | `string` |
| `keySpec` | The key specification (e.g. `ed25519`), used to pick the matching algorithm at sign time. | `string` |

**SignerMultiSignItem**

| Field Name | Description | Type |
| --- | --- | --- |
| `requestId` | Request identifier correlating this sign response to the original sign request. | `string` |
| `signature` | Base64-encoded signature bytes produced by the signer handler for this key. | `string` |
| `status` | Signing status for this item (e.g. `signed`, `error`). | `string` |
| `error` | Error message when signing for this item failed. | `string` |

**ExecuteTxPreparedRef**

| Field Name | Description | Type |
| --- | --- | --- |
| `preparedTransaction` | The opaque `PreparedTransaction` blob returned by prepareTx. | `string` |
| `hashingSchemeVersion` | Hashing scheme version that produced the prepared-transaction hash. | `int64` |

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `submissionId` | Canton submission identifier assigned by the participant. | `string` |
| `commandId` | Command identifier associated with the submission (echoed from the prepared transaction). | `string` |
| `submittedAt` | Timestamp (RFC 3339) at which the connector dispatched the execution call. | `string` |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` | `KA220113` | `Canton client not ready` |
| `Failure stage` | `KA220260` | `executeTx: failed to apply signatures: %!w(MISSING)` |
| `Failure stage` | `KA220174` | `Failed to decode preparedTransaction from base64: %!w(MISSING)` |
| `Failure stage` | `KA220175` | `Failed to unmarshal PreparedTransaction: %!w(MISSING)` |
| `Failure stage` | `KA220177` | `InteractiveSubmission.ExecuteSubmission failed: %!w(MISSING)` |
