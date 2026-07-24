---
title: "Balance Change"
source: https://docs.kaleido.io/platform/digital-assets/custody/reference/balancechange
scraped_at: 2026-07-23T15:53:40.008Z
---

# Balance Change

### Example[​](./index.md#example "Direct link to Example")

```
{    "time": "2000-01-01T00:00:00Z",    "account": "0x410ae778de010275487bfc2c5dccb7115722839a",    "amount": {        "integer": "1230000000000000000",        "decimals": 18,        "symbol": "ETH",        "symbolDecimal": "1.23",        "unit": "gwei",        "unitDecimal": "1230000000"    },    "balanceBefore": null,    "balanceAfter": null,    "info": {        "extra": "info"    },    "backendId": "000000042271/000000/000000"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `time` | The time of the balance change, as recorded by the backend index / data store | [`FFTime`](../simpletypes/index.md#fftime) |
| `account` | The blockchain / DLT identifier for the account that changed | `string` |
| `amount` | The numeric amount of the change to make to the balance | [`ValueFormatted`](../valueformatted/index.md) |
| `balanceBefore` | The balance before the change | [`ValueFormatted`](../valueformatted/index.md) |
| `balanceAfter` | The balance after the change | [`ValueFormatted`](../valueformatted/index.md) |
| `info` | Additional info about the balance change from the backend index / data store | [`JSONAny`](../simpletypes/index.md#jsonany) |
| `backendId` | The identifier for the balance change in the backend index / data store | `string` |
