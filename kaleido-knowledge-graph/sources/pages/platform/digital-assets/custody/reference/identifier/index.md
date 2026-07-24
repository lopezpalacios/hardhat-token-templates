---
title: "Identifier"
source: https://docs.kaleido.io/platform/digital-assets/custody/reference/identifier
scraped_at: 2026-07-23T15:53:39.248Z
---

# Identifier

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "wid:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "type": "eth_address",    "identifier": "0x9139c13430af95340bfa4873888ed87c8e23edfe",    "walletId": "wal:abcde12345",    "keyId": null,    "keyURI": null}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../simpletypes/index.md#fftime) |
| `type` | The type of the identifier | `string` |
| `identifier` | The identifier | `string` |
| `walletId` | The ID of the wallet for the identifier | [`KID`](../simpletypes/index.md#kid) |
| `keyId` | The ID of the wallet key associated with this identifier, if applicable | [`KID`](../simpletypes/index.md#kid) |
| `keyURI` | The URI of the wallet key associated with this identifier, if applicable | `string` |
