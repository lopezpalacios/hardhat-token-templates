---
title: "recordTxPayload"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/handlers/canton_record_tx_payload
scraped_at: 2026-07-23T16:10:21.691Z
---

# recordTxPayload

Records the Canton transaction details and registers the `canton.txcomplete.<transactionId>` trigger before any gRPC submission call. The output — containing the WFE transaction ID and the full Canton transaction spec (actAs, commands, synchronizerId, disclosedContracts, metadata) — is persisted to the WFE state database and is always visible in the UI.

The trigger topic is `canton.txcomplete.<transactionId>`, matching the topic that the event source builds from the `WorkflowId` (direct flow) or `CommandId` (interactive flow) stamped on the Canton Ledger API calls by the submission actions. When the completion event arrives, [`handleTxnConfirmed`](../canton_handle_txn_confirmed/index.md) processes it and writes the on-ledger outcome back into the transaction state.

Handler: `canton`

Action: `recordTxPayload`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `recordTxPayload` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `recordTxPayload` | CantonConnectorInput.recordTxPayload | [`RecordTxPayloadInput`](./index.md#recordtxpayloadinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**RecordTxPayloadInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `tx` | RecordTxPayloadInput.tx | [`TransactionSpec`](./index.md#transactionspec) |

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

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `txId` | RecordTxPayloadOutput.txId | `string` |
| `tx` | RecordTxPayloadOutput.tx | [`TransactionSpec`](./index.md#transactionspec) |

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

### Trigger registrations[​](./index.md#trigger-registrations "Direct link to Trigger registrations")

This action may register [`Trigger`](../../../../../workflowengine/flowmodel/index.md#triggered-re-evaluation), so the workflow engine correlates stream events to this transaction and schedules re-evaluation. See [Event streams](../../../../../workflowengine/event-streams/index.md) (correlation processor) for more details.

| Topic | Ephemeral | Description |
| --- | --- | --- |
| `canton.txcomplete.<transactionId>` | false | Registers a trigger on the `canton.txcomplete.<transactionId>` topic so the event matcher is listening for the completion event before any gRPC submission call. |
