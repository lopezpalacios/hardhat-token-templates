---
title: "sign"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/reference/handlers/signer_sign
scraped_at: 2026-07-23T15:55:57.114Z
---

# sign

This action processes a signing request using an earlier resolved key.

When the backing keystore can process the request synchronously, the action completes with the formatted signature.

When the keystore signs asynchronously, the action creates an in-flight asynchronous sign request, returns a waiting outcome, and includes references so the workflow can poll or wait for completion. Those completions are applied via the update handlers that consume workflow events. Correlation for a single sign is derived from the transaction, workflow, and stage so inbound results can be matched securely to this invocation.

Certain signing errors can be classified as non-retryable hard failures when optional error matchers are configured on the handler.

Handler: `signer`

Action: `sign`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `sign` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `sign` | Input for the `sign` action. | [`SignHandlerRequest`](./index.md#signhandlerrequest) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**SignHandlerRequest**

| Field Name | Description | Type |
| --- | --- | --- |
| `requestId` | Identifier to correlate the sign request with a subsequent sign response. | `string` |
| `keyIdentifier` | The unique identifier of the key to use for signing. Returned by the Resolve operation. Required | [`KID`](../../simpletypes/index.md#kid) |
| `format` | Format of the input message and the output signature, separated using ':'. Example: digest:raw. Required | `SigningFormat` |
| `encoding` | Encoding of the payload for the signing request and response, Optional, defaults to base64 encoding | `SigningEncoding` |
| `algorithm` | The signing algorithm to use. Must be compatible with the key spec. Example: ecdsa_256. Required | `SigningAlgorithm` |
| `payload` | The payload to use when creating a digital signature, appropriate to the specified signing format. Required | `string` |
| `metadata` | Additional metadata that is passed to the signing implementation associated with the signing request. Any processing of this metadata is keystore dependent. Optional | `` |

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `requestId` | Identifier to correlate the sign response with the original sign request. | `string` |
| `asyncRequestWaiting` | Reference to the asynchronous request waiting for the sign response. | [`AsyncRequestWaiting`](./index.md#asyncrequestwaiting) |

**AsyncRequestWaiting**

| Field Name | Description | Type |
| --- | --- | --- |
| `keystoreId` | Identifier of the keystore that the in-flight asynchronous request is for. | [`KID`](../../simpletypes/index.md#kid) |
| `asyncRequestId` | Identifier of the asynchronous keystore request returned while signing or resolving is still pending. | [`KID`](../../simpletypes/index.md#kid) |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` | `KA059111` | `Async sign response returned an error for keystore '<keystore>' async request with ID '<asyncId>': <detail>` |
| `Failure stage` | `KA059111` | `Async sign response returned an error for keystore '<keystore>' async request with ID '<asyncId>': <detail>` |
| `Retry` | `KA059112` | `Async sign response is missing response for keystore '<keystore>' async request with ID '<asyncId>'` |
| `Retry` | `KA059102` | `Async sign response returned an error: <detail>` |
| `Retry` | `KA059103` | `Async sign response is missing update` |
| `Retry` | `KA059104` | `Async sign response update is invalid` |
| `Retry` | `KA059105` | `Async sign response update failed` |
| `Failure stage` | `KA052041` | `Error signing payload with keystore '<keystore>'` |
| `Retry` | `KA052041` | `Error signing payload with keystore '<keystore>'` |
