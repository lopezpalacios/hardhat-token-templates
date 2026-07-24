---
title: "prepareTx"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/handlers/canton_prepare_tx
scraped_at: 2026-07-23T15:55:01.044Z
---

# prepareTx

Prepares a Canton transaction for external signing via the `InteractiveSubmissionService.PrepareSubmission` gRPC call. This is the first submission stage in the [interactive signing flow](../../../external-signing/index.md) — it runs after [`validateTx`](../canton_validate_tx/index.md) has passed and the signer handler has resolved all key URIs.

The action takes the [`TransactionSpec`](../../transactionspec/index.md) (the `tx` command bundle including `actAs`, `commands`, and optional `disclosedContracts`) and the `resolveMulti` responses from the signer handler, which contains the public key fingerprints and KMS `keyIdentifier` strings.

The WFE-generated transaction ID (`req.TransactionID`) is stamped as the `CommandId` field on the `PrepareSubmissionRequest` protobuf. The interactive submission API does not expose a `WorkflowId` field at prepare time, so `CommandId` carries the correlation ID instead. When the `GetUpdates` stream returns the completed transaction, the event source's topic fallback chain (`workflowId` → `commandId` → `updateId` → `offset`) picks up this `CommandId` and builds the matching `canton.txcomplete.<commandId>` topic, allowing [`executeTx`](../canton_execute_tx/index.md) to correlate the completion.

It builds the protobuf command, calls `PrepareSubmission` on the Canton participant, and returns the opaque `preparedTransaction` blob plus a `selectedKeys` array. Each entry in `selectedKeys` carries the pre-computed signing parameters for one actAs party key: `signingAlgorithm`, `signingFormat`, and `payload`. For ECDSA signatures (using the `secp256r1`, `secp256k1` curves) the payload is `SHA-256(PreparedTransactionHash)` because Canton verifies with `SHA256withECDSA`; for EdDSA signatures (using the `Ed25519` curve) it is the raw transaction hash.

The `selectedKeys` are passed to the signer handler for batch signing, after which [`executeTx`](../canton_execute_tx/index.md) submits the signed transaction.

Handler: `canton`

Action: `prepareTx`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `prepareTx` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `prepareTx` | Input for the prepareTx handler (interactive PrepareSubmission for external signing, including resolved-key collation). | [`PrepareTxInput`](./index.md#preparetxinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**PrepareTxInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `tx` | The tx command bundle to send to Canton's PrepareSubmission endpoint for external signing. | [`TransactionSpec`](./index.md#transactionspec) |
| `resolvedKeys` | Raw resolveMulti responses from the signer handler, keyed by index string. The action collates them into PrepareTxOutput.resolvedKeys without an intermediate collect stage. | [`SignerMultiResolveItem\[\]`](index.md#signermultiresolveitem) |

**TransactionSpec**

| Field Name | Description | Type |
| --- | --- | --- |
| `actAs` | Set of parties on whose behalf the command should be executed. If ledger API authorization is enabled, then the authorization metadata must authorize the sender of the request to act on behalf of each of the given parties. For submitTx every party must be locally hosted; for prepareTx parties may be external. | `string[]` |
| `readAs` | Set of parties on whose behalf (in addition to all parties listed in actAs) contracts can be retrieved. This affects Daml operations such as fetch, fetchByKey, lookupByKey, exercise, and exerciseByKey. A command can only use contracts that are visible to at least one of the parties in actAs or readAs. | `string[]` |
| `synchronizerId` | Must be a valid synchronizer id. When set, pins the bundle to a specific Canton synchronizer rather than the default. If unset and the participant is connected to multiple synchronizers, the request will error out. | `string` |
| `disclosedContracts` | Additional contracts used to resolve contract & contract key lookups. Required for cross-participant visibility (e.g. CIP-56 workflows where wallets exercise choices on registry-owned contracts). | [`DisclosedContractInput\[\]`](index.md#disclosedcontractinput) |
| `metadata` | Operation-level metadata accompanying the transaction (DAR metadata, and future extensions like registry context). | [`Metadata`](./index.md#metadata) |
| `commands` | Individual elements of this atomic command. Must be non-empty. The ordered list of create / exercise commands to send to Canton. | [`CommandSpec\[\]`](index.md#commandspec) |

**DisclosedContractInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `templateId` | The template id of the disclosed contract (package-id reference format). If provided, used to validate the template id of the contract serialized in the createdEventBlob. | `string` |
| `contractId` | The contract id of the disclosed contract. If provided, used to validate the contract id of the contract serialized in the createdEventBlob. | `string` |
| `createdEventBlob` | Opaque byte string (base64-encoded) containing the complete payload required by the Daml engine to reconstruct a contract not known to the receiving participant. | `string` |
| `synchronizerId` | The ID of the synchronizer where the contract is currently assigned. | `string` |

**Metadata**

| Field Name | Description | Type |
| --- | --- | --- |
| `darMetadata` | Full DAR metadata covering every command in this bundle (packageId, packageName, templates, dataTypes). Used to type-check create arguments and resolve choice metadata. | [`DARMetadata`](./index.md#darmetadata) |

**DARMetadata**

| Field Name | Description | Type |
| --- | --- | --- |
| `packageId` | Package identifier for the Daml package. | `string` |
| `packageName` | Human-readable package name. | `string` |
| `packageVersion` | Package version from the Daml-LF metadata (e.g. 0.0.1). | `string` |
| `sdkVersion` | Daml SDK version used to compile the package. | `string` |
| `templates` | Map of template metadata keyed by fully-qualified template identifier. | `map[string]`[`TemplateInfo`](./index.md#templateinfo) |
| `dataTypes` | Map of Daml data type metadata keyed by fully-qualified type name. | `map[string]`[`DataTypeInfo`](./index.md#datatypeinfo) |

**TemplateInfo**

| Field Name | Description | Type |
| --- | --- | --- |
| `packageId` | Package identifier that declares the template. | `string` |
| `moduleName` | Daml module declaring the template. | `string` |
| `entityName` | Name of the template within its module. | `string` |
| `fields` | The template field schema (field name and decoded type information). | [`FieldInfo\[\]`](index.md#fieldinfo) |
| `key` | Optional key field metadata for a keyed Daml template. | [`FieldInfo`](./index.md#fieldinfo) |
| `choices` | Map of choice metadata keyed by choice name. | `map[string]`[`ChoiceInfo`](./index.md#choiceinfo) |
| `signatories` | List of signatory parties declared on the template. | `string[]` |
| `observers` | List of observer parties declared on the template. | `string[]` |

**FieldInfo**

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | Name of the record field. | `string` |
| `type` | Human-readable Daml type (e.g. Party, Int, Text). | `string` |
| `isOptional` | Whether the field is optional. | `bool` |
| `isEnum` | Whether the field represents an enum value. | `bool` |
| `keyType` | Key type for GenMap/TextMap fields (default Text). | `string` |
| `valueType` | Value type for GenMap/TextMap fields. | `string` |

**ChoiceInfo**

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | The Daml choice name. | `string` |
| `argumentType` | The decoded type of the choice argument record. | [`DAMLType`](./index.md#damltype) |
| `returnType` | The decoded type returned by the choice, if any. | [`DAMLType`](./index.md#damltype) |
| `consuming` | Whether exercising the choice archives the contract. | `bool` |
| `interfaceRef` | Optional interface reference; when present the choice is exercised via this interface. | [`InterfaceRef`](./index.md#interfaceref) |

**DAMLType**

| Field Name | Description | Type |
| --- | --- | --- |
| `kind` | Kind of Daml type: primitive, record, variant, list, optional, or contractid. | `string` |
| `name` | Type name (e.g. Party, Int, MyRecord). | `string` |
| `fields` | Field metadata for record types. | [`FieldInfo\[\]`](index.md#fieldinfo) |
| `variants` | Variant constructors for variant types. | [`VariantInfo\[\]`](index.md#variantinfo) |
| `elementType` | Element type for list or optional types. | [`DAMLType`](./index.md#damltype) |
| `template` | Template name for ContractId types. | `string` |

**VariantInfo**

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | Variant constructor name. | `string` |
| `type` | Daml type of the variant constructor value. | [`DAMLType`](./index.md#damltype) |

**InterfaceRef**

| Field Name | Description | Type |
| --- | --- | --- |
| `packageId` | Package identifier of the Daml interface. | `string` |
| `moduleName` | Daml module declaring the interface. | `string` |
| `entityName` | Entity name of the interface within its module. | `string` |

**DataTypeInfo**

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | Name of the data type. | `string` |
| `moduleName` | Daml module declaring the data type. | `string` |
| `kind` | Kind of data type: record, enum, or variant. | `string` |
| `fields` | Field metadata for record types. | [`FieldInfo\[\]`](index.md#fieldinfo) |
| `variants` | Variant constructor names for untyped enum types. | `string[]` |
| `variantConstructors` | Typed constructor metadata for Daml variant types. | [`VariantConstructorInfo\[\]`](index.md#variantconstructorinfo) |

**FieldInfo**

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | Name of the record field. | `string` |
| `type` | Human-readable Daml type (e.g. Party, Int, Text). | `string` |
| `isOptional` | Whether the field is optional. | `bool` |
| `isEnum` | Whether the field represents an enum value. | `bool` |
| `keyType` | Key type for GenMap/TextMap fields (default Text). | `string` |
| `valueType` | Value type for GenMap/TextMap fields. | `string` |

**VariantConstructorInfo**

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | Constructor name (e.g. AV_ContractId). | `string` |
| `type` | Value type for the constructor (e.g. ContractId). | `string` |

**CommandSpec**

| Field Name | Description | Type |
| --- | --- | --- |
| `CreateCommand` | Populated when this entry creates a new contract. Mutually exclusive with ExerciseCommand. | [`CreateCommand`](./index.md#createcommand) |
| `ExerciseCommand` | Populated when this entry exercises a choice on an existing contract. Mutually exclusive with CreateCommand. | [`ExerciseCommand`](./index.md#exercisecommand) |

**CreateCommand**

| Field Name | Description | Type |
| --- | --- | --- |
| `templateId` | The template of contract the client wants to create. Both package-name and package-id reference identifier formats are supported (e.g. `PackageId:ModuleName:EntityName`). | `string` |
| `createArguments` | The arguments required for creating a contract from this template, as a JSON object matching the template schema. | `` |

**ExerciseCommand**

| Field Name | Description | Type |
| --- | --- | --- |
| `templateId` | The template or interface of the contract the client wants to exercise. Both package-name and package-id reference identifier formats are supported. To exercise a choice on an interface, specify the interface identifier. | `string` |
| `contractId` | The ID of the contract the client wants to exercise upon. | `string` |
| `choice` | The name of the choice the client wants to exercise. | `string` |
| `choiceArgument` | The argument for this choice, as a JSON object matching the choice argument schema. | `` |

**SignerMultiResolveItem**

| Field Name | Description | Type |
| --- | --- | --- |
| `keyIdentifier` | Key identifier returned by the signer handler's resolveMulti action, used to request signing. | `string` |
| `keySpec` | Key specification (e.g. `ed25519`, `ec-p256`) returned by the signer, used to pick the signing algorithm. | `string` |
| `publicKey` | Base64-encoded public key material returned by the signer handler. | `string` |
| `publicIdentifiers` | Additional public identifiers associated with the resolved key (e.g. Canton fingerprints). | `[]` |
| `status` | Resolution status for this item (e.g. `resolved`, `error`). | `string` |
| `error` | Error message when key resolution for this item failed. | `string` |

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `preparedTransaction` | Base64-encoded opaque `PreparedTransaction` blob returned by the participant. Pass back verbatim to executeTx. | `string` |
| `hashingSchemeVersion` | Canton hashing scheme version that produced the hash. Must be echoed to executeTx. | `int64` |
| `commandId` | Command identifier associated with the prepared transaction (generated when not supplied by the caller). | `string` |
| `selectedKeys` | Selected keys for every actAs party, matched by canton_fingerprint from the signer handler's raw resolveMulti responses. | [`SelectedKeyInfo\[\]`](index.md#selectedkeyinfo) |
| `signingRequests` | Signer-compatible signing requests pre-built from the selected keys and prepared transaction hash. Passed directly to the signer handler's signMulti action. | [`RemoteSignRequestPayload\[\]`](index.md#remotesignrequestpayload) |

**SelectedKeyInfo**

| Field Name | Description | Type |
| --- | --- | --- |
| `party` | The party the selected key belongs to. | `string` |
| `fingerprint` | The party's namespace fingerprint, matched from actAs parties. | `string` |
| `keyIdentifier` | The key identifier returned by the signer handler's resolveMulti action. | `string` |
| `keySpec` | The key specification (e.g. `ed25519`), used to pick the matching algorithm at sign time. | `string` |

**RemoteSignRequestPayload**

| Field Name | Description | Type |
| --- | --- | --- |
| `keyIdentifier` | The unique identifier of the key to use for signing. Returned by the Resolve operation. Required | `string` |
| `format` | Format of the input message and the output signature, separated using ':'. Example: digest:raw. Required | `SigningFormat` |
| `encoding` | Encoding of the payload for the signing request and response, Optional, defaults to base64 encoding | `SigningEncoding` |
| `algorithm` | The signing algorithm to use. Must be compatible with the key spec. Example: ecdsa_256. Required | `SigningAlgorithm` |
| `payload` | The payload to use when creating a digital signature, appropriate to the specified signing format. Required | `string` |
| `metadata` | Additional metadata that is passed to the signing implementation associated with the signing request. Any processing of this metadata is keystore dependent. Optional | `` |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` | `KA220113` | `Canton client not ready` |
| `Failure stage` | `KA220251` | `prepareTx: resolvedKeys is empty` |
| `Failure stage` | `KA223301` | `no resolved key with canton_fingerprint matching actAs party "<party>" (fingerprint "<fingerprint>")` |
| `Failure stage` | `KA220250` | `Failed to build commands: %!w(MISSING)` |
| `Failure stage` | `KA220203` | `Failed to convert disclosed contracts: %!w(MISSING)` |
| `Failure stage` | `KA220170` | `InteractiveSubmission.PrepareSubmission failed: %!w(MISSING)` |
| `Failure stage` | `KA220171` | `Failed to marshal PreparedTransaction: %!w(MISSING)` |
| `Failure stage` | `KA223207` | `unsupported key spec "<keySpec>" for key[0] (supported: ed25519, secp256r1, secp256k1)` |
