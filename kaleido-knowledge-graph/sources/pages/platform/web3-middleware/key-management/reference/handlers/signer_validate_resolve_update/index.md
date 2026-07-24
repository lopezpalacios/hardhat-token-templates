---
title: "validateResolveUpdate"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/reference/handlers/signer_validate_resolve_update
scraped_at: 2026-07-23T15:55:57.113Z
---

# validateResolveUpdate

This action handles the inbound asynchronous resolve response payload after offline processing, validates it, and commits the result to the key manager’s state. Incoming workflow events are inspected one at a time until a valid one is found.

The resolve response payload request identifier must match the value configured for the original request.

The action processes and validates the resolve response payload according to the payload processing settings. It then performs a further resolve using the original request payload so the stage output matches what a synchronous resolve would return. Invalid, mismatched, or absent events leave the stage in waiting.

Handler: `signer`

Action: `validateResolveUpdate`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `validateResolveUpdate` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `validateResolveUpdate` | Input for the `validateResolveUpdate` action. | [`ValidateResolveUpdate`](./index.md#validateresolveupdate) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**ValidateResolveUpdate**

| Field Name | Description | Type |
| --- | --- | --- |
| `requestId` | Identifier of the resolve request to correlate with the update. | `string` |
| `lookup` | A lookup string that identifies the key to find or create. Required | `string` |
| `requiredPublicIdentifiers` | Public identifiers to resolve or generate for the public key. Optional | `PublicIdentifierType[]` |
| `returnPublicKey` | If true, and a key is resolved or created, the response will include a DER-encoded X.509 public key, also known as SubjectPublicKeyInfo (SPKI). Optional, defaults to false | `bool` |
| `generatePublicIdentifiers` | If true, the system will attempt to generate any requiredPublicIdentifiers that are missing. Else it will fail if any requested requiredPublicIdentifiers do not exist. Optional, defaults to false | `bool` |
| `keySpec` | The expected key specification of the resolved key, expressed as a combination of the type of cryptography and the curve. The request will fail if a key of the wrong spec exists. Optional | `KeySpec` |
| `autoKeyCreation` | If true, a new key-mapping will be created if one does not already exist, which might result in a new key being created in the backing key storage. Optional, defaults to false | `bool` |
| `path` | Additional structured information for key creation. Optional | [`KeyPathPart\[\]`](index.md#keypathpart) |
| `attributes` | The attributes of the key for key creation. Optional | `` |
| `resolveRequests` | A list of resolve requests. | [`ResolveKeyRequestPayload\[\]`](index.md#resolvekeyrequestpayload) |
| `keyId` | KeyID of the resolve request. | [`KID`](../../simpletypes/index.md#kid) |
| `unsigned` | If true, the update payload will be processed directly, rather than decrypting (if encrypted) and verifying the payload signature. | `bool` |

**KeyPathPart**

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | The name of path segment. | `string` |
| `index` | Index of the path segment. | `uint64` |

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

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `keyIdentifier` | The unique identifier of the resolved key | [`KID`](../../simpletypes/index.md#kid) |
| `keySpec` | The key specification of the resolved key | `KeySpec` |
| `publicKey` | The DER-encoded X.509 public key, also known as SubjectPublicKeyInfo (SPKI) of the resolved key | `string` |
| `publicIdentifiers` | The resolved public identifier information for the key | [`PublicIdentifier\[\]`](index.md#publicidentifier) |

**PublicIdentifier**

| Field Name | Description | Type |
| --- | --- | --- |
| `type` | The type of the public identifier | `PublicIdentifierType` |
| `value` | The value of the public identifier | `string` |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` | `KA059111` | `Async resolve response returned an error for keystore '<keystore>' async request with ID '<asyncId>': <detail>` |
| `Retry` | `KA059112` | `Async resolve response is missing response for keystore '<keystore>' async request with ID '<asyncId>'` |
| `Retry` | `KA059102` | `Async resolve response returned an error: <detail>` |
| `Retry` | `KA059103` | `Async resolve response is missing update` |
| `Retry` | `KA059104` | `Async resolve response update is invalid` |
| `Retry` | `KA059105` | `Async resolve response update failed` |
