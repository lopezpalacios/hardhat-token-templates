---
title: "handleSignUpdate"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/reference/handlers/signer_handle_sign_update
scraped_at: 2026-07-23T16:10:57.969Z
---

# handleSignUpdate

This action handles workflow events that carry asynchronous sign response updates. Events are processed, optionally matched to a specific index when the stage input contains a list of sign requests, then validated.

Sign response updates must belong to the same transaction and workflow as the running stage. The action applies the same post-processing to the response signature as is done for a synchronous sign, in order to match the output encoding specified in the original request. Errors can surface as retryable failures or hard failures when failure matchers apply. When processing batched sign events, the action may signal the workflow to re-evaluate the stage rather than completing immediately, depending on the process result of the events.

Handler: `signer`

Action: `handleSignUpdate`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `handleSignUpdate` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `handleSignUpdate` | Input for the `handleSignUpdate` action. | [`HandleSignUpdate`](./index.md#handlesignupdate) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**HandleSignUpdate**

| Field Name | Description | Type |
| --- | --- | --- |
| `requestId` | Identifier to correlate the sign request with a subsequent sign response. | `string` |
| `keyIdentifier` | The unique identifier of the key to use for signing. Returned by the Resolve operation. Required | [`KID`](../../simpletypes/index.md#kid) |
| `format` | Format of the input message and the output signature, separated using ':'. Example: digest:raw. Required | `SigningFormat` |
| `encoding` | Encoding of the payload for the signing request and response, Optional, defaults to base64 encoding | `SigningEncoding` |
| `algorithm` | The signing algorithm to use. Must be compatible with the key spec. Example: ecdsa_256. Required | `SigningAlgorithm` |
| `payload` | The payload to use when creating a digital signature, appropriate to the specified signing format. Required | `string` |
| `metadata` | Additional metadata that is passed to the signing implementation associated with the signing request. Any processing of this metadata is keystore dependent. Optional | `` |
| `signRequests` | A list of sign requests. | [`SignHandlerRequest\[\]`](index.md#signhandlerrequest) |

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
| `signature` | The digital signature of the provided payload, encoded according to the specified encoding parameter | `string` |
| `error` | Error of the sign response. | `string` |
| `responseError` | Error propagated from the signing implementation, if any. | `string` |
| `requestId` | ID of the sign request. | `string` |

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
