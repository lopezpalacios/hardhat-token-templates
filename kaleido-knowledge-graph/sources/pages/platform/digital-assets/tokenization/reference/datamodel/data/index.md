---
title: "Data"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/datamodel/data
scraped_at: 2026-07-23T15:53:58.894Z
---

# Data

An item of data, of any form.

Use this construct to model any data that needs to be stored or tracked in the data model.

A common usage is to track the linkage between an on-chain hash of data, and the original data off-chain.

Data can be stored in the scalable data storage system of Hyperledger FireFly, and convenience fields are provided for linkage to a FireFly namespace.

Equally, data can be tracked in this object and stored in separate systems of record outside of the platform.

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "adt:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "name": "data1",    "displayName": "Data` 1",    "description": "My example pinned data",    "info": {        "any": "data"    },    "uri": "firefly://ff1/data?hash=3b249e05bc92bcbc1a4a98d4c9ed990b02894abcf8b86aa4e991535cb74506b9",    "firefly": {        "namespace": "ff1",        "data": "0c84ccf5-f11a-455e-ba62-a5e9c1a3c2fd"    },    "transactionHash": "0xab84ae83e8e9424eafa3fdc900b9d6453b9e172370bf4b99b9c6590d54a26de5",    "parent": {        "type": "asset",        "ref": "ast:vwxyz98765"    },    "role": "metadata",    "labels": {        "label1": "value1",        "label2": "value2"    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../../simpletypes/index.md#fftime) |
| `name` | Name/identifier used for efficient creation and update of the object. Must be unique within the object scope. Must contain only safe characters. Cannot change | `string` |
| `displayName` | Optional display name for the object. Supports any characters, can be changed after creation and does not need to be unique | `string` |
| `description` | Optional description of the object | `string` |
| `info` | Additional JSON info to store. Not indexed. Filter fields should be additionally stored as labels for efficient query | [`JSONAny`](../../simpletypes/index.md#jsonany) |
| `payload` | A JSON data payload stored directly in this data object. Cannot be changed once set. Stored and returned in RFC-8785 JSON Canonicalization Scheme (JCS) serialized form | [`JSONAny`](../../simpletypes/index.md#jsonany) |
| `uri` | The URI by which the data is referenced | `string` |
| `firefly` | The Hyperledger FireFly referenced entry | [`DataFFLinks`](./index.md#datafflinks) |
| `transactionHash` | Optional on-chain transaction reference where the data was pinned | `string` |
| `parent` | Optional parent reference to another item, such as an asset or collection | [`DataParent`](./index.md#dataparent) |
| `role` | The role that this data plays in the context of its parent (examples: metadata, image, documentation) | `string` |
| `payloadHash` | Deterministically generated hash of the payload JSON. Uses SHA256 hashing algorithm of the RFC-8785 JCS serialization | `string` |
| `asset` | The associated asset | [`KIDReference`](../../simpletypes/index.md#kidreference) |
| `labels` | Name+value labels for fast indexed query of additional relationships and values | `Labels` |
| `updateType` | Bulk upsert only. The type of update to make in the case the object already exists (ignore and leave unchanged, cause an error, do a full replace, or do a sparse update) | `"create_only"` `"update_only"` `"create_or_replace"` `"create_or_update"` `"create_or_ignore"` |

## DataFFLinks[​](./index.md#datafflinks "Direct link to DataFFLinks")

| Field Name | Description | Type |
| --- | --- | --- |
| `namespace` | The FireFly namespace | `string` |
| `data` | The FireFly data ID | [`UUID`](../../simpletypes/index.md#uuid) |

## DataParent[​](./index.md#dataparent "Direct link to DataParent")

| Field Name | Description | Type |
| --- | --- | --- |
| `type` | The type of the parent (address/asset/collection/nft/pool/fragment) | `"none"` `"activity"` `"address"` `"asset"` `"collection"` `"fragment"` `"nft"` `"pool"` |
| `ref` | The ID or name of the parent in the asset data model | [`DataModelReference`](./index.md#datamodelreference) |

## DataModelReference[​](./index.md#datamodelreference "Direct link to DataModelReference")

String locator for another object in the data model - may be a name or KID.
