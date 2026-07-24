---
title: "Account"
source: https://docs.kaleido.io/platform/digital-assets/custody/reference/account
scraped_at: 2026-07-23T15:53:39.258Z
---

# Account

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "wac:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "identifier": "0x9139c13430af95340bfa4873888ed87c8e23edfe",    "walletId": "wal:abcde12345",    "assetId": "was:abcde12345"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../simpletypes/index.md#fftime) |
| `identifier` | The identifier used for this account in the backend. A string, which is not required to be one of the listed asset identifiers and does not have a type. Generated via a template on the asset, or set to the primary identifier of the asset for single key wallets | `string` |
| `walletId` | The ID of the wallet for the account | [`KID`](../simpletypes/index.md#kid) |
| `assetId` | The ID of the asset for the account | [`KID`](../simpletypes/index.md#kid) |
