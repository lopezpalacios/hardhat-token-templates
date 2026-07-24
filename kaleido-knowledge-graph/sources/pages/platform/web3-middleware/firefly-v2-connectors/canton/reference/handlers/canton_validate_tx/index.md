---
title: "validateTx"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/handlers/canton_validate_tx
scraped_at: 2026-07-23T15:55:02.547Z
---

# validateTx

Validates a Canton transaction command bundle offline before submission. This stage runs first in both the [direct](../canton_submit_tx/index.md) and [interactive](../../../external-signing/index.md) submission flows, fast-failing the operation if the payload is invalid.

The action performs the following validation checks against the [`TransactionSpec`](../../transactionspec/index.md):

- The `actAs` field must be non-empty
- Every non-empty `actAs` party must be known to current participant node.
- Each command's `templateId` must reference a deployed package
- The participant node is queried to confirm this
- The `createArguments` in each command match the template schema from the DAR metadata,
- The specified `synchronizerId` (if any) is valid and connected to the participant node
- If more than zero `resolvedKeys` are provided, then a resolved key for *all* `actAs` parties must be provided
- The participant node is queried to validate the key fingerprints are active for the parties in the Canton topology

Each check produces a `ValidationStep` with a `pass` or `skip` status. If any check fails, the entire operation transitions to `HARD_FAILURE` — the transaction is never sent to Canton.

Handler: `canton`

Action: `validateTx`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `validateTx` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `validateTx` | Input for the validateTx handler (offline validation of a CantonTx command bundle against DAR metadata). | [`ValidateTxInput`](./index.md#validatetxinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**ValidateTxInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `tx` | The tx command bundle to validate offline against the supplied DAR metadata. | [`TransactionSpec`](./index.md#transactionspec) |
| `resolvedKeys` | Raw resolveMulti responses from the signer handler, keyed by index string. Used for offline validation of signature requirements. | [`SignerMultiResolveItem\[\]`](index.md#signermultiresolveitem) |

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
| `valid` | True when validation succeeded. A failed validation surfaces as HARD_FAILURE rather than `valid=false`. | `bool` |
| `steps` | Ordered checklist of every validation check performed, each with pass/skip status and optional detail. | [`ValidationStep\[\]`](index.md#validationstep) |

**ValidationStep**

| Field Name | Description | Type |
| --- | --- | --- |
| `check` | Identifier of the validation check performed (e.g. actAsProvided, command[0].create.packageDeployed). | `string` |
| `status` | Result of the check: pass (check succeeded) or skip (check not applicable). | `string` |
| `detail` | Optional human-readable detail about the check (e.g. package ID, synchronizer ID, party count). | `string` |

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` | `KA220113` | `Canton client not ready` |
| `Failure stage` | `KA220235` | `Canton transaction must have at least one actAs party` |
| `Failure stage` | `KA220230` | `Canton transaction must contain at least one command` |
| `Failure stage` | `KA220241` | `SynchronizerId <synchronizerId> is not connected to the participant` |
| `Failure stage` | `KA220231` | `Command at index 0: must specify exactly one of CreateCommand or ExerciseCommand` |
| `Failure stage` | `KA220232` | `Command at index 0: missing templateId` |
| `Failure stage` | `KA220236` | `Command at index 0: template <templateId> not found in darMetadata` |
| `Failure stage` | `KA220233` | `Command at index 0: missing contractId for ExerciseCommand` |
| `Failure stage` | `KA220234` | `Command at index 0: missing choice for ExerciseCommand` |
| `Failure stage` | `KA220237` | `Command at index 0: choice <choice> not found in template <templateId>` |
| `Failure stage` | `KA220240` | `Command at index 0: package <packageId> is not deployed on the participant` |
| `Failure stage` | `KA220242` | `Command at index 0: contractId <contractId> not found (not active or not visible to requesting parties)` |
| `Failure stage` | `KA220243` | `Command at index 0: argument validation failed: %!w(string=<details>)` |
| `Failure stage` | `KA220244` | `Command at index 0: failed to check contractId existence: %!w(string=<details>)` |
| `Failure stage` | `KA220245` | `Command at index 0: templateId <templateId> — packageId could not be resolved; provide full PackageId:Module:Entity format or include darMetadata` |
| `Failure stage` | `KA220246` | `ActAs party <party> is not hosted on this participant` |
| `Failure stage` | `KA220247` | `Failed to look up actAs parties on the participant: %!w(string=<details>)` |
