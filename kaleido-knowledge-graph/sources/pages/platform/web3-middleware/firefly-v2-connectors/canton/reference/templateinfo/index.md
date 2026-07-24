---
title: "Template Info"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/templateinfo
scraped_at: 2026-07-23T15:55:05.879Z
---

# Template Info

Template-level metadata extracted from a DAR file, describing the template's package, module, fields, key, choices, signatories, and observers.

### Example[​](./index.md#example "Direct link to Example")

```
{    "packageId": "1220deadbeef1234567890cafebabe1234567890abcdef1234567890deadbeefabcd",    "moduleName": "Iou",    "entityName": "Iou",    "fields": [        {            "name": "issuer",            "type": "Party",            "isOptional": false,            "isEnum": false        },        {            "name": "owner",            "type": "Party",            "isOptional": false,            "isEnum": false        },        {            "name": "currency",            "type": "Text",            "isOptional": false,            "isEnum": false        },        {            "name": "amount",            "type": "Numeric",            "isOptional": false,            "isEnum": false        }    ],    "key": {        "name": "issuer",        "type": "Party",        "isOptional": false,        "isEnum": false    },    "choices": {        "Iou_Transfer": {            "name": "Iou_Transfer",            "argumentType": {                "kind": "record",                "name": ""            },            "returnType": {                "kind": "contractid",                "name": ""            },            "consuming": true,            "interfaceRef": {                "packageId": "1220facefeed1234567890abcdef1234567890deadbeef1234567890face1234abcd",                "moduleName": "Splice.Api.Token.HoldingV1",                "entityName": "Holding"            }        }    },    "signatories": [        "issuer"    ],    "observers": [        "owner"    ]}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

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

## FieldInfo[​](./index.md#fieldinfo "Direct link to FieldInfo")

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | Name of the record field. | `string` |
| `type` | Human-readable Daml type (e.g. Party, Int, Text). | `string` |
| `isOptional` | Whether the field is optional. | `bool` |
| `isEnum` | Whether the field represents an enum value. | `bool` |
| `keyType` | Key type for GenMap/TextMap fields (default Text). | `string` |
| `valueType` | Value type for GenMap/TextMap fields. | `string` |

## ChoiceInfo[​](./index.md#choiceinfo "Direct link to ChoiceInfo")

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | The Daml choice name. | `string` |
| `argumentType` | The decoded type of the choice argument record. | [`DAMLType`](./index.md#damltype) |
| `returnType` | The decoded type returned by the choice, if any. | [`DAMLType`](./index.md#damltype) |
| `consuming` | Whether exercising the choice archives the contract. | `bool` |
| `interfaceRef` | Optional interface reference; when present the choice is exercised via this interface. | [`InterfaceRef`](./index.md#interfaceref) |

## DAMLType[​](./index.md#damltype "Direct link to DAMLType")

| Field Name | Description | Type |
| --- | --- | --- |
| `kind` | Kind of Daml type: primitive, record, variant, list, optional, or contractid. | `string` |
| `name` | Type name (e.g. Party, Int, MyRecord). | `string` |
| `fields` | Field metadata for record types. | [`FieldInfo\[\]`](index.md#fieldinfo) |
| `variants` | Variant constructors for variant types. | [`VariantInfo\[\]`](index.md#variantinfo) |
| `elementType` | Element type for list or optional types. | [`DAMLType`](./index.md#damltype) |
| `template` | Template name for ContractId types. | `string` |

## VariantInfo[​](./index.md#variantinfo "Direct link to VariantInfo")

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | Variant constructor name. | `string` |
| `type` | Daml type of the variant constructor value. | [`DAMLType`](./index.md#damltype) |

## InterfaceRef[​](./index.md#interfaceref "Direct link to InterfaceRef")

| Field Name | Description | Type |
| --- | --- | --- |
| `packageId` | Package identifier of the Daml interface. | `string` |
| `moduleName` | Daml module declaring the interface. | `string` |
| `entityName` | Entity name of the interface within its module. | `string` |
