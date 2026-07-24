---
title: "prepareAsyncResolve"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/reference/handlers/signer_prepare_async_resolve
scraped_at: 2026-07-23T16:10:58.891Z
---

# prepareAsyncResolve

This action builds and makes available an outbound async resolve request payload that can be processed offline.

When the backing keystore can process the request synchronously, the action completes with the resolved key handle, optional public key material, and any requested public identifiers.

When the keystore resolves asynchronously, the action builds an outbound resolve request payload according to the payload processing settings. Resolve response updates are applied via update handlers that consume workflow events.

The request identifier defaults to the transaction identifier when omitted. A flag records whether the payload was already generated in a prior evaluation so that it isn't rebuilt.

Handler: `signer`

Action: `prepareAsyncResolve`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `prepareAsyncResolve` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `prepareAsyncResolve` | Input for the `prepareAsyncResolve` action. | [`PrepareAsyncResolve`](./index.md#prepareasyncresolve) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**PrepareAsyncResolve**

| Field Name | Description | Type |
| --- | --- | --- |
| `request` | The resolve request payload that is to be processed by a keystore. | [`ResolveKeyRequestPayload`](./index.md#resolvekeyrequestpayload) |
| `requestId` | Identifier to correlate the resolve request with a subsequent resolve response. | `string` |
| `settings` | Payload processing settings for the resolve request payload that will be generated. | [`PayloadSettings`](./index.md#payloadsettings) |
| `payloadBuilt` | Whether the async resolve payload was already built for this evaluation. | `bool` |
| `transitionMode` | Workflow transition behaviour after preparing the async resolve payload, one of 'wait' or 'continue'. | `HandlerTransitionMode` |
| `topicPrefix` | Prefix for the reply topic carrying the asynchronous resolve response. | `string` |

**ResolveKeyRequestPayload**

| Field Name | Description | Type |
| --- | --- | --- |
| `lookup` | A lookup string that identifies the key to find or create. Required | `string` |
| `requiredPublicIdentifiers` | Public identifiers to resolve or generate for the public key. Optional | `PublicIdentifierType[]` |
| `returnPublicKey` | If true, and a key is resolved or created, the response will include a DER-encoded X.509 public key, also known as SubjectPublicKeyInfo (SPKI). Optional, defaults to false | `bool` |
| `generatePublicIdentifiers` | If true, the system will attempt to generate any requiredPublicIdentifiers that are missing. Else it will fail if any requested requiredPublicIdentifiers do not exist. Optional, defaults to false | `bool` |
| `keySpec` | The expected key specification of the resolved key, expressed as a combination of the type of cryptography and the curve. The request will fail if a key of the wrong spec exists. Optional | `KeySpec` |
| `autoKeyCreation` | If true, a new key-mapping will be created if one does not already exist, which might result in a new key being created in the backing key storage. Optional, defaults to false | `bool` |
| `path` | Additional structured information for key creation. Optional | [`KeyPathPart\[\]`](index.md#keypathpart) |
| `attributes` | The attributes of the key for key creation. Optional | `` |

**KeyPathPart**

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | The name of path segment. | `string` |
| `index` | Index of the path segment. | `uint64` |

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
| `keyId` | Identifier for the key that is pending and is waiting to be resolved. | [`KID`](../../simpletypes/index.md#kid) |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` | `KA053029` | `The 'lookup' field is required and cannot be empty` |
| `Retry` | `KA053026` | `Required public identifier types must be provided when using public identifier as the lookup string` |
| `Retry` | `KA057016` | `Public identifier with one of the required types '<requiredTypes>' and value '<value>' not found` |
| `Retry` | `KA059001` | `Invalid transitionMode '<mode>'` |
| `Retry` | `KA059002` | `Async resolve response discarded due to requestId mismatch: received='<received>' expectedPrefix='<expectedPrefix>'` |
| `Retry` | `KA059111` | `Async resolve response returned an error for keystore '<keystore>' async request with ID '<asyncId>': <detail>` |
| `Retry` | `KA059112` | `Async resolve response is missing response for keystore '<keystore>' async request with ID '<asyncId>'` |
| `Retry` | `KA059102` | `Async resolve response returned an error: <detail>` |
| `Retry` | `KA059103` | `Async resolve response is missing update` |
| `Retry` | `KA059104` | `Async resolve response update is invalid` |
| `Retry` | `KA059105` | `Async resolve response update failed` |
