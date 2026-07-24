---
title: "resolveMulti"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/reference/handlers/signer_resolve_multi
scraped_at: 2026-07-23T15:55:56.385Z
---

# resolveMulti

This action accepts multiple resolve operation inputs in order, writing a list of responses to the configured output path. Each resolve response uses its own correlation identity so asynchronous completions can be correlated back to the correct resolve input when an update is received.

Requests that already finished successfully or failed on a previous evaluation are copied forward unchanged, so the action does not repeat work for terminal items. The overall action outcome combines per-item results with the following precedence:

- any hard failure will move the stage to the failure stage
- fixable or transient errors keep the stage in a retryable state
- if any item is still waiting on the keystore, keep the stage in waiting
- only when every item is complete, move the stage to complete

Handler: `signer`

Action: `resolveMulti`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `resolveMulti` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `resolveMulti` | Input for the `resolveMulti` action. | [`ResolveMultiInput`](./index.md#resolvemultiinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**ResolveMultiInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `lookups` | List of resolve payloads for each resolveMulti item. Each entry is processed sequentially within one evaluation, independent of one another. | [`ResolveKeyRequestPayload\[\]`](index.md#resolvekeyrequestpayload) |
| `resolveState` | List of per-item states from the prior evaluation, positional index is used to correlate with entry in lookup list; complete and error items are carried forward without re-evaluating. | [`MultiResolveResponse\[\]`](index.md#multiresolveresponse) |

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

**MultiResolveResponse**

| Field Name | Description | Type |
| --- | --- | --- |
| `asyncRequestWaiting` | Reference to the asynchronous request waiting for the resolve response. | [`AsyncRequestWaiting`](./index.md#asyncrequestwaiting) |
| `error` | Error of the failed resolve request. | `string` |
| `status` | Status of the resolve request: complete, pending, or error. | `string` |

**AsyncRequestWaiting**

| Field Name | Description | Type |
| --- | --- | --- |
| `keystoreId` | Identifier of the keystore that the in-flight asynchronous request is for. | [`KID`](../../simpletypes/index.md#kid) |
| `asyncRequestId` | Identifier of the asynchronous keystore request returned while signing or resolving is still pending. | [`KID`](../../simpletypes/index.md#kid) |

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `asyncRequestWaiting` | Reference to the asynchronous request waiting for the resolve response. | [`AsyncRequestWaiting`](./index.md#asyncrequestwaiting) |
| `error` | Error of the failed resolve request. | `string` |
| `status` | Status of the resolve request: complete, pending, or error. | `string` |

**AsyncRequestWaiting**

| Field Name | Description | Type |
| --- | --- | --- |
| `keystoreId` | Identifier of the keystore that the in-flight asynchronous request is for. | [`KID`](../../simpletypes/index.md#kid) |
| `asyncRequestId` | Identifier of the asynchronous keystore request returned while signing or resolving is still pending. | [`KID`](../../simpletypes/index.md#kid) |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` | `KA059003` | `Request '<correlationId>' in multiResolve action returned an error: <detail>` |
| `Retry` | `KA059111` | `Async resolve response returned an error for keystore '<keystore>' async request with ID '<asyncId>': <detail>` |
| `Retry` | `KA059112` | `Async resolve response is missing response for keystore '<keystore>' async request with ID '<asyncId>'` |
| `Retry` | `KA059102` | `Async resolve response returned an error: <detail>` |
| `Retry` | `KA059103` | `Async resolve response is missing update` |
| `Retry` | `KA059104` | `Async resolve response update is invalid` |
| `Retry` | `KA059105` | `Async resolve response update failed` |
