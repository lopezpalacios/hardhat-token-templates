---
title: "Collection"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/datamodel/collection
scraped_at: 2026-07-23T15:53:58.414Z
---

# Collection

A collection is an optional grouping of [assets](../asset/index.md).

Collections are commonly used with Assets in the Data Model that have a one-to-one mapping to a singular, unique object on-chain, such as an NFT. In these cases, Collections represent a useful tool for categorization and grouping of these Assets.

Note that the name of an asset must be globally unique, regardless of whether it is contained in a collection. This is to allow other objects that are children of assets to be created efficiently referring to the asset by name, without needing to also refer to the collection.

> If you need a more flexible grouping construct for multi-dimensional grouping of assets, then consider using Labels instead, or as well as collections.

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "aco:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "name": "collection1",    "displayName": "Collection 1",    "description": "My example collection",    "info": {        "any": "data"    },    "labels": {        "label1": "value1",        "label2": "value2"    }}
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
| `labels` | Name+value labels for fast indexed query of additional relationships and values | `Labels` |
| `updateType` | Bulk upsert only. The type of update to make in the case the object already exists (ignore and leave unchanged, cause an error, do a full replace, or do a sparse update) | `"create_only"` `"update_only"` `"create_or_replace"` `"create_or_update"` `"create_or_ignore"` |
