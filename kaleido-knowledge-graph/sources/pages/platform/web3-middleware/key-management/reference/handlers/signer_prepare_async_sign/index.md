---
title: "prepareAsyncSign"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/reference/handlers/signer_prepare_async_sign
scraped_at: 2026-07-23T16:10:59.816Z
---

# prepareAsyncSign

This action builds and makes available an outbound async sign request payload that can be processed offline.

When the backing keystore can process the request synchronously, the action completes with the formatted signature.

When the keystore signs asynchronously, the action builds an outbound sign request payload according to the payload processing settings. Sign response updates are applied via update handlers that consume workflow events.

The request identifier defaults to the transaction identifier when omitted. A flag records whether the payload was already generated in a prior evaluation so that it isn't rebuilt.

Handler: `signer`

Action: `prepareAsyncSign`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `prepareAsyncSign` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `prepareAsyncSign` | Input for the `prepareAsyncSign` action. | [`PrepareAsyncSign`](./index.md#prepareasyncsign) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**PrepareAsyncSign**

| Field Name | Description | Type |
| --- | --- | --- |
| `request` | Payload of the sign request. | [`SignRequestPayload`](./index.md#signrequestpayload) |
| `requestId` | Identifier to correlate the resolve request with a subsequent resolve response. | `string` |
| `settings` | Payload processing settings for the resolve request payload that will be generated. | [`PayloadSettings`](./index.md#payloadsettings) |
| `payloadBuilt` | Whether the async resolve payload was already built for this evaluation. | `bool` |
| `transitionMode` | Workflow transition behaviour after preparing the async resolve payload, one of 'wait' or 'continue'. | `HandlerTransitionMode` |
| `topicPrefix` | Prefix for the reply topic carrying the asynchronous resolve response. | `string` |

**SignRequestPayload**

| Field Name | Description | Type |
| --- | --- | --- |
| `keyIdentifier` | The unique identifier of the key to use for signing. Returned by the Resolve operation. Required | [`KID`](../../simpletypes/index.md#kid) |
| `format` | Format of the input message and the output signature, separated using ':'. Example: digest:raw. Required | `SigningFormat` |
| `encoding` | Encoding of the payload for the signing request and response, Optional, defaults to base64 encoding | `SigningEncoding` |
| `algorithm` | The signing algorithm to use. Must be compatible with the key spec. Example: ecdsa_256. Required | `SigningAlgorithm` |
| `payload` | The payload to use when creating a digital signature, appropriate to the specified signing format. Required | `string` |
| `metadata` | Additional metadata that is passed to the signing implementation associated with the signing request. Any processing of this metadata is keystore dependent. Optional | `` |

**PayloadSettings**

| Field Name | Description | Type |
| --- | --- | --- |
| `format` | Format of payload to generate. | `string` |
| `serializationMode` | Serialization mode for JSON. | `string` |
| `contentEncryptionAlgorithm` | Content encryption algorithm. | `string` |
| `localKeyId` | Local key to use for signing the tamper-proof payload. | `string` |

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `payload` | Payload of the async request. | `string` |
| `topic` | Topic to send the result back to. | `string` |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` | `KA059001` | `Invalid transitionMode '<mode>'` |
| `Retry` | `KA059002` | `Async sign response discarded due to requestId mismatch: received='<received>' expectedPrefix='<expectedPrefix>'` |
| `Retry` | `KA059111` | `Async sign response returned an error for keystore '<keystore>' async request with ID '<asyncId>': <detail>` |
| `Failure stage` | `KA059111` | `Async sign response returned an error for keystore '<keystore>' async request with ID '<asyncId>': <detail>` |
| `Retry` | `KA059112` | `Async sign response is missing response for keystore '<keystore>' async request with ID '<asyncId>'` |
| `Retry` | `KA059102` | `Async sign response returned an error: <detail>` |
| `Retry` | `KA059103` | `Async sign response is missing update` |
| `Retry` | `KA059104` | `Async sign response update is invalid` |
| `Retry` | `KA059105` | `Async sign response update failed` |
| `Failure stage` | `KA052041` | `Error signing payload with keystore '<keystore>'` |
| `Retry` | `KA052041` | `Error signing payload with keystore '<keystore>'` |
