---
title: "Omnibus Pool Account"
source: https://docs.kaleido.io/platform/digital-assets/custody/reference/omnibuspoolaccount
scraped_at: 2026-07-23T15:53:42.506Z
---

# Omnibus Pool Account

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "woa:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "omnibusId": null,    "poolId": "wop:abcde12345",    "walletId": "wal:abcde12345",    "accountId": "wac:abcde12345",    "identifier": null,    "labels": {        "label1": "value1"    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../simpletypes/index.md#fftime) |
| `omnibusId` | The ID of the omnibus wallet that contains this pool account | [`KID`](../simpletypes/index.md#kid) |
| `poolId` | The ID of the omnibus pool that contains this pool account | [`KID`](../simpletypes/index.md#kid) |
| `walletId` | The ID of the wallet bound to this pool account | [`KID`](../simpletypes/index.md#kid) |
| `accountId` | The ID of the resolved account for the combination of wallet and asset | [`KID`](../simpletypes/index.md#kid) |
| `identifier` | The identifier used for this pool account in the backend | `string` |
| `labels` | Additional information about the object in key/value form, which are indexed for fast query | `` |
