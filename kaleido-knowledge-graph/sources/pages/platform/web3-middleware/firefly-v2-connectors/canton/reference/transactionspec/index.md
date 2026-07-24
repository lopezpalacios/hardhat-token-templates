---
title: "Transaction Spec"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/transactionspec
scraped_at: 2026-07-23T15:55:05.136Z
---

# Transaction Spec

`TransactionSpec` is the shared "tx" envelope embedded in every Canton submission action ([`validateTx`](../handlers/canton_validate_tx/index.md), [`submitTx`](../handlers/canton_submit_tx/index.md), and [`prepareTx`](../handlers/canton_prepare_tx/index.md)). It mirrors Canton's native v2 `Commands` shape: a flat `actAs` / `readAs` / `synchronizerId` envelope, the `darMetadata` used to type-check command arguments, optional `disclosedContracts` for cross-participant visibility, and the ordered list of `Create` or `Exercise` commands. Keeping the same struct shape across all three submission paths means a workflow can route the same payload through `submitTx` (locally hosted parties) or `prepareTx` + `executeTx` (external signing) without re-shaping the input.

### Example[​](./index.md#example "Direct link to Example")

```
{    "actAs": [        "alice::1220abc123def4567890deadbeefcafef00dbabe1234567890abcdef123456789"    ],    "readAs": [        "bob::1220cdef1234567890abcdef1234567890deadbeef1234567890cafebabe987654"    ],    "synchronizerId": "global-domain::1220beef1234567890cafebabe1234567890abcdef1234567890deadbeef1234",    "disclosedContracts": [        {            "templateId": "1220deadbeef1234567890cafebabe1234567890abcdef1234567890deadbeefabcd:Iou:Iou",            "contractId": "00fedcba9876543210fedcba9876543210fedcba9876543210fedcba9876543210",            "createdEventBlob": "CgwIARIIY29udHJhY3QSCAoGEgRJb3VpGgQIAxoEaXNzdWVy...",            "synchronizerId": "global-domain::1220beef1234567890cafebabe1234567890abcdef1234567890deadbeef1234"        }    ],    "metadata": {        "darMetadata": {            "packageId": "1220deadbeef1234567890cafebabe1234567890abcdef1234567890deadbeefabcd",            "packageName": "iou-model"        }    },    "commands": [        {            "ExerciseCommand": {                "templateId": "1220deadbeef1234567890cafebabe1234567890abcdef1234567890deadbeefabcd:Iou:Iou",                "contractId": "00abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",                "choice": "Iou_Transfer",                "choiceArgument": {                    "newOwner": "bob::1220cdef1234567890abcdef1234567890deadbeef1234567890cafebabe987654"                }            }        }    ]}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `actAs` | Set of parties on whose behalf the command should be executed. If ledger API authorization is enabled, then the authorization metadata must authorize the sender of the request to act on behalf of each of the given parties. For submitTx every party must be locally hosted; for prepareTx parties may be external. | `string[]` |
| `readAs` | Set of parties on whose behalf (in addition to all parties listed in actAs) contracts can be retrieved. This affects Daml operations such as fetch, fetchByKey, lookupByKey, exercise, and exerciseByKey. A command can only use contracts that are visible to at least one of the parties in actAs or readAs. | `string[]` |
| `synchronizerId` | Must be a valid synchronizer id. When set, pins the bundle to a specific Canton synchronizer rather than the default. If unset and the participant is connected to multiple synchronizers, the request will error out. | `string` |
| `disclosedContracts` | Additional contracts used to resolve contract & contract key lookups. Required for cross-participant visibility (e.g. CIP-56 workflows where wallets exercise choices on registry-owned contracts). | [`DisclosedContractInput\[\]`](index.md#disclosedcontractinput) |
| `metadata` | Operation-level metadata accompanying the transaction (DAR metadata, and future extensions like registry context). | [`Metadata`](./index.md#metadata) |
| `commands` | Individual elements of this atomic command. Must be non-empty. The ordered list of create / exercise commands to send to Canton. | [`CommandSpec\[\]`](index.md#commandspec) |

## DisclosedContractInput[​](./index.md#disclosedcontractinput "Direct link to DisclosedContractInput")

| Field Name | Description | Type |
| --- | --- | --- |
| `templateId` | The template id of the disclosed contract (package-id reference format). If provided, used to validate the template id of the contract serialized in the createdEventBlob. | `string` |
| `contractId` | The contract id of the disclosed contract. If provided, used to validate the contract id of the contract serialized in the createdEventBlob. | `string` |
| `createdEventBlob` | Opaque byte string (base64-encoded) containing the complete payload required by the Daml engine to reconstruct a contract not known to the receiving participant. | `string` |
| `synchronizerId` | The ID of the synchronizer where the contract is currently assigned. | `string` |

## Metadata[​](./index.md#metadata "Direct link to Metadata")

| Field Name | Description | Type |
| --- | --- | --- |
| `darMetadata` | Full DAR metadata covering every command in this bundle (packageId, packageName, templates, dataTypes). Used to type-check create arguments and resolve choice metadata. | [`DARMetadata`](./index.md#darmetadata) |

## DARMetadata[​](./index.md#darmetadata "Direct link to DARMetadata")

| Field Name | Description | Type |
| --- | --- | --- |
| `packageId` | Package identifier for the Daml package. | `string` |
| `packageName` | Human-readable package name. | `string` |
| `packageVersion` | Package version from the Daml-LF metadata (e.g. 0.0.1). | `string` |
| `sdkVersion` | Daml SDK version used to compile the package. | `string` |
| `templates` | Map of template metadata keyed by fully-qualified template identifier. | `map[string]`[`TemplateInfo`](../templateinfo/index.md) |
| `dataTypes` | Map of Daml data type metadata keyed by fully-qualified type name. | `map[string]`[`DataTypeInfo`](./index.md#datatypeinfo) |

## DataTypeInfo[​](./index.md#datatypeinfo "Direct link to DataTypeInfo")

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | Name of the data type. | `string` |
| `moduleName` | Daml module declaring the data type. | `string` |
| `kind` | Kind of data type: record, enum, or variant. | `string` |
| `fields` | Field metadata for record types. | [`FieldInfo\[\]`](index.md#fieldinfo) |
| `variants` | Variant constructor names for untyped enum types. | `string[]` |
| `variantConstructors` | Typed constructor metadata for Daml variant types. | [`VariantConstructorInfo\[\]`](../variantconstructorinfo/index.md) |

## FieldInfo[​](./index.md#fieldinfo "Direct link to FieldInfo")

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | Name of the record field. | `string` |
| `type` | Human-readable Daml type (e.g. Party, Int, Text). | `string` |
| `isOptional` | Whether the field is optional. | `bool` |
| `isEnum` | Whether the field represents an enum value. | `bool` |
| `keyType` | Key type for GenMap/TextMap fields (default Text). | `string` |
| `valueType` | Value type for GenMap/TextMap fields. | `string` |

## CommandSpec[​](./index.md#commandspec "Direct link to CommandSpec")

| Field Name | Description | Type |
| --- | --- | --- |
| `CreateCommand` | Populated when this entry creates a new contract. Mutually exclusive with ExerciseCommand. | [`CreateCommand`](./index.md#createcommand) |
| `ExerciseCommand` | Populated when this entry exercises a choice on an existing contract. Mutually exclusive with CreateCommand. | [`ExerciseCommand`](./index.md#exercisecommand) |

## CreateCommand[​](./index.md#createcommand "Direct link to CreateCommand")

| Field Name | Description | Type |
| --- | --- | --- |
| `templateId` | The template of contract the client wants to create. Both package-name and package-id reference identifier formats are supported (e.g. `PackageId:ModuleName:EntityName`). | `string` |
| `createArguments` | The arguments required for creating a contract from this template, as a JSON object matching the template schema. | `` |

## ExerciseCommand[​](./index.md#exercisecommand "Direct link to ExerciseCommand")

| Field Name | Description | Type |
| --- | --- | --- |
| `templateId` | The template or interface of the contract the client wants to exercise. Both package-name and package-id reference identifier formats are supported. To exercise a choice on an interface, specify the interface identifier. | `string` |
| `contractId` | The ID of the contract the client wants to exercise upon. | `string` |
| `choice` | The name of the choice the client wants to exercise. | `string` |
| `choiceArgument` | The argument for this choice, as a JSON object matching the choice argument schema. | `` |
