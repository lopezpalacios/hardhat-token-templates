---
title: "signMulti"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/reference/handlers/signer_sign_multi
scraped_at: 2026-07-23T15:55:57.843Z
---

# signMulti

This action accepts multiple sign operation inputs in order, writing a list of responses to the configured output path. Each sign response uses its own correlation identity so asynchronous completions can be correlated back to the correct sign input when an update is received.

Requests that already finished successfully or failed on a previous evaluation are copied forward unchanged, so the action does not repeat work for terminal items. The overall action outcome combines per-item results with the following precedence:

- any hard failure will move the stage to the failure stage
- fixable or transient errors keep the stage in a retryable state
- if any item is still waiting on the keystore, keep the stage in waiting
- only when every item is complete, move the stage to complete

Handler: `signer`

Action: `signMulti`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `signMulti` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `signMulti` | Input for the `signMulti` action. | [`SignMultiInput`](./index.md#signmultiinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**SignMultiInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `requests` | List of sign requests for each signMulti item. Each entry is processed sequentially within one evaluation, independent of one another. | [`SignHandlerRequest\[\]`](index.md#signhandlerrequest) |
| `signState` | List of per-item states from the prior evaluation, positional index is used to correlate with entry in requests list; complete and error items are carried forward without re-running. | [`MultiSignResponse\[\]`](index.md#multisignresponse) |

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

**MultiSignResponse**

| Field Name | Description | Type |
| --- | --- | --- |
| `requestId` | Identifier to correlate the sign response with the original sign request. | `string` |
| `asyncRequestWaiting` | Reference to the asynchronous request waiting for the sign response. | [`AsyncRequestWaiting`](./index.md#asyncrequestwaiting) |
| `error` | Error of the failed sign request. | `string` |
| `status` | Status of the sign request: complete, pending, or error. | `string` |

**AsyncRequestWaiting**

| Field Name | Description | Type |
| --- | --- | --- |
| `keystoreId` | Identifier of the keystore that the in-flight asynchronous request is for. | [`KID`](../../simpletypes/index.md#kid) |
| `asyncRequestId` | Identifier of the asynchronous keystore request returned while signing or resolving is still pending. | [`KID`](../../simpletypes/index.md#kid) |

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `requestId` | Identifier to correlate the sign response with the original sign request. | `string` |
| `asyncRequestWaiting` | Reference to the asynchronous request waiting for the sign response. | [`AsyncRequestWaiting`](./index.md#asyncrequestwaiting) |
| `error` | Error of the failed sign request. | `string` |
| `status` | Status of the sign request: complete, pending, or error. | `string` |

**AsyncRequestWaiting**

| Field Name | Description | Type |
| --- | --- | --- |
| `keystoreId` | Identifier of the keystore that the in-flight asynchronous request is for. | [`KID`](../../simpletypes/index.md#kid) |
| `asyncRequestId` | Identifier of the asynchronous keystore request returned while signing or resolving is still pending. | [`KID`](../../simpletypes/index.md#kid) |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` | `KA059004` | `Request '<correlationId>' in multiSign action returned an error: <detail>` |
| `Retry` | `KA059111` | `Async sign response returned an error for keystore '<keystore>' async request with ID '<asyncId>': <detail>` |
| `Failure stage` | `KA059111` | `Async sign response returned an error for keystore '<keystore>' async request with ID '<asyncId>': <detail>` |
| `Retry` | `KA059112` | `Async sign response is missing response for keystore '<keystore>' async request with ID '<asyncId>'` |
| `Retry` | `KA059102` | `Async sign response returned an error: <detail>` |
| `Retry` | `KA059103` | `Async sign response is missing update` |
| `Retry` | `KA059104` | `Async sign response update is invalid` |
| `Retry` | `KA059105` | `Async sign response update failed` |
| `Failure stage` | `KA052041` | `Error signing payload with keystore '<keystore>'` |
| `Retry` | `KA052041` | `Error signing payload with keystore '<keystore>'` |
