---
title: "resolve"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/reference/handlers/signer_resolve
scraped_at: 2026-07-23T15:55:55.568Z
---

# resolve

This action looks up an existing or creates a new key mapping from a lookup string: one-of an existing public identifier, an existing identifier, or a URI for the key. The key manager performs the resolve against the keystore.

When the backing keystore can process the request synchronously, the action completes with the resolved key handle, optional public key material, and any requested public identifiers.

When the keystore resolves asynchronously, the action creates an in-flight asynchronous resolve request, returns a waiting outcome, and includes references so the workflow can poll or wait for completion. Those completions are applied via the update handlers that consume workflow events. Correlation for a single resolve is derived from the transaction, workflow, and stage so inbound results can be matched securely to this invocation.

Handler: `signer`

Action: `resolve`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `resolve` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `resolve` | Input for the `resolve` action. | [`ResolveKeyRequestPayload`](./index.md#resolvekeyrequestpayload) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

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
| `asyncRequestWaiting` | Reference to the asynchronous request waiting for the resolve response. | [`AsyncRequestWaiting`](./index.md#asyncrequestwaiting) |

**AsyncRequestWaiting**

| Field Name | Description | Type |
| --- | --- | --- |
| `keystoreId` | Identifier of the keystore that the in-flight asynchronous request is for. | [`KID`](../../simpletypes/index.md#kid) |
| `asyncRequestId` | Identifier of the asynchronous keystore request returned while signing or resolving is still pending. | [`KID`](../../simpletypes/index.md#kid) |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` | `KA053029` | `The 'lookup' field is required and cannot be empty` |
| `Retry` | `KA053026` | `Required public identifier types must be provided when using public identifier as the lookup string` |
| `Retry` | `KA057016` | `Public identifier with one of the required types '<requiredTypes>' and value '<value>' not found` |
| `Retry` | `KA059111` | `Async resolve response returned an error for keystore '<keystore>' async request with ID '<asyncId>': <detail>` |
| `Retry` | `KA059112` | `Async resolve response is missing response for keystore '<keystore>' async request with ID '<asyncId>'` |
| `Retry` | `KA059102` | `Async resolve response returned an error: <detail>` |
| `Retry` | `KA059103` | `Async resolve response is missing update` |
| `Retry` | `KA059104` | `Async resolve response update is invalid` |
| `Retry` | `KA059105` | `Async resolve response update failed` |
