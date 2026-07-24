---
title: "Value Formatted"
source: https://docs.kaleido.io/platform/digital-assets/custody/reference/valueformatted
scraped_at: 2026-07-23T15:53:45.641Z
---

# Value Formatted

### Example[​](./index.md#example "Direct link to Example")

```
{    "integer": "1230000000000000000",    "decimals": 18,    "symbol": "ETH",    "symbolDecimal": "1.23",    "unit": "gwei",    "unitDecimal": "1230000000"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `integer` | The original integer value in fix-point arithmetic as stored in the blockchain / DLT ledger | `Int256` |
| `decimals` | The number of decimal places for the whole units of the currency using fixed-point arithmetic. 18 for example means each whole unit of currency is 1000000000000000000 as a fixed point integer | `int` |
| `symbol` | The symbol for the asset | `string` |
| `symbolDecimal` | The value as a decimal, in the whole units of the asset as represented directly by the symbol | `string` |
| `unit` | If smaller units for the asset have been defined, then the smallest unit larger than the value will be chosen for display purposes | `string` |
| `unitDecimal` | The decimal value in the chosen unit | `string` |
| `lostPrecision` | If true then the supplied decimal input had too many fractional digits for the precision of the asset with the supplied unit | `bool` |
