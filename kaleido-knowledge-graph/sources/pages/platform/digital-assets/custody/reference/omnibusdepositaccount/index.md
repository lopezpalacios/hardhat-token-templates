---
title: "Omnibus Deposit Account"
source: https://docs.kaleido.io/platform/digital-assets/custody/reference/omnibusdepositaccount
scraped_at: 2026-07-23T15:53:43.228Z
---

# Omnibus Deposit Account

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "wod:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "omnibusId": "wow:abcde12345",    "virtualAccountId": "wov:abcde12345",    "assetId": "was:abcde12345",    "walletId": "wal:abcde12345",    "accountId": "wac:abcde12345",    "identifier": null,    "name": "deposit1",    "description": "Deposit 1",    "labels": {        "label1": "value1"    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../simpletypes/index.md#fftime) |
| `omnibusId` | The ID of the omnibus wallet that contains this deposit account | [`KID`](../simpletypes/index.md#kid) |
| `virtualAccountId` | The ID of the virtual account that this deposit account is to be swept into | [`KID`](../simpletypes/index.md#kid) |
| `assetId` | ID of the asset associated with the deposit account | [`KID`](../simpletypes/index.md#kid) |
| `walletId` | The ID of the wallet bound to this deposit account | [`KID`](../simpletypes/index.md#kid) |
| `accountId` | The ID of the resolved account for the combination of wallet and asset | [`KID`](../simpletypes/index.md#kid) |
| `identifier` | The identifier used for this deposit account in the backend | `string` |
| `name` | The name of the omnibus deposit account | `string` |
| `description` | The description of the omnibus deposit account | `string` |
| `labels` | Additional information about the object in key/value form, which are indexed for fast query | `` |
