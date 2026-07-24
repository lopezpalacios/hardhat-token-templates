---
title: "Omnibus Pool"
source: https://docs.kaleido.io/platform/digital-assets/custody/reference/omnibuspool
scraped_at: 2026-07-23T15:53:40.757Z
---

# Omnibus Pool

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "wop:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "omnibusId": "wow:abcde12345",    "assetId": "was:abcde12345",    "name": "pool1",    "description": "Pool 1",    "color": "#abcdef",    "iconId": "wic:abcde12345",    "labels": {        "label1": "value1"    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../simpletypes/index.md#fftime) |
| `omnibusId` | The ID of the omnibus wallet that contains this pool | [`KID`](../simpletypes/index.md#kid) |
| `assetId` | ID of the primary asset definition for the omnibus pool, which is used to match the account for all wallets added to the pool | [`KID`](../simpletypes/index.md#kid) |
| `name` | The name of the omnibus pool | `string` |
| `description` | The description of the omnibus pool | `string` |
| `color` | A HTML color to associate with the omnibus pool - randomly allocated if not supplied | `string` |
| `iconId` | The id of the icon associated with the omnibus pool, if one has been uploaded | [`KID`](../simpletypes/index.md#kid) |
| `labels` | Additional information about the object in key/value form, which are indexed for fast query | `` |
