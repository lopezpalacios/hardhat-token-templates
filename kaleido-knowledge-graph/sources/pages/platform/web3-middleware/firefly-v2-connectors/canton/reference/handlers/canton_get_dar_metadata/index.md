---
title: "getDARMetadata"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/handlers/canton_get_dar_metadata
scraped_at: 2026-07-23T16:10:19.807Z
---

# getDARMetadata

Fetches a DAR from the Canton node by its main package ID and returns the parsed template and data type metadata. This is a synchronous operation that requires the Admin API to be configured.

The action calls `PackageService.GetDar` to retrieve the DAR binary, then parses it to extract `packageId`, `packageName`, `sdkVersion`, a map of `TemplateInfo` (template fields, choices, signatories, observers, key), and a map of `DataTypeInfo` (records, enums, variants). This is useful for inspecting DARs that have already been uploaded to the participant without needing the original file.

Handler: `canton`

Action: `getDARMetadata`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `getDARMetadata` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `getDARMetadata` | Input for the getDARMetadata handler (fetches a DAR from the node and extracts its metadata). | [`GetDARMetadataInput`](./index.md#getdarmetadatainput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**GetDARMetadataInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `packageId` | Main package ID of a DAR already uploaded to the node. The DAR will be fetched via Admin API and parsed. | `string` |

### Output[​](./index.md#output "Direct link to Output")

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

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Failure stage` | `KA220104` | `packageId is required` |
| `Failure stage` | `KA220103` | `Admin API client not configured` |
| `Failure stage` | `KA220109` | `GetDar failed: %!w(MISSING)` |
| `Failure stage` | `KA220110` | `GetDar returned no payload for package %!s(MISSING)` |
| `Failure stage` | `KA220102` | `Failed to parse DAR: %!w(MISSING)` |
