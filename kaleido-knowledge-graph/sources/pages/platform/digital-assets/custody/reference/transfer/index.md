---
title: "Transfer"
source: https://docs.kaleido.io/platform/digital-assets/custody/reference/transfer
scraped_at: 2026-07-23T15:53:44.939Z
---

# Transfer

### Example[​](./index.md#example "Direct link to Example")

```
{    "time": "2000-01-01T00:00:00Z",    "from": "0x4cd50206aaf191d164f46a599560086d56fd6e0c",    "to": "0x410ae778de010275487bfc2c5dccb7115722839a",    "amount": {        "integer": "1230000000000000000",        "decimals": 18,        "symbol": "ETH",        "symbolDecimal": "1.23",        "unit": "gwei",        "unitDecimal": "1230000000"    },    "info": {        "extra": "info"    },    "transactionId": "0x9e2c26529f331c59288686f767537f595426b9c6a822a81a7f00ed41d0758760",    "backendId": "000000042271/000000/000000"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `time` | The time of the transfer, as recorded by the backend index / data store | [`FFTime`](../simpletypes/index.md#fftime) |
| `from` | The source address of the transfer, from which the balance will be removed | `string` |
| `to` | The target address of the transfer, to which the balance will be transferred | `string` |
| `amount` | Numeric amount of the transfer | [`ValueFormatted`](../valueformatted/index.md) |
| `info` | Additional info about the transfer from the backend index / data store | [`JSONAny`](../simpletypes/index.md#jsonany) |
| `transactionId` | The blockchain / DLT identifier for the transaction this transfer is associated with (such as the transaction hash) | `string` |
| `backendId` | The identifier for the transfer in the backend index / data store | `string` |
