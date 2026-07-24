---
title: "Request"
source: https://docs.kaleido.io/platform/digital-assets/custody/reference/request
scraped_at: 2026-07-23T15:53:43.246Z
---

# Request

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "wrq:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "walletId": "wal:abcde12345",    "assetId": "was:abcde12345",    "idempotencyKey": "business-tx-1",    "operation": "transfer",    "input": {        "amount": "1230000000000000000",        "from": "0x4cd50206aaf191d164f46a599560086d56fd6e0c",        "to": "0x410ae778de010275487bfc2c5dccb7115722839a"    },    "backend": "firefly-1",    "backendId": "1fd2a1d0-a278-4025-836b-d0981ad91718",    "from": "0x4cd50206aaf191d164f46a599560086d56fd6e0c",    "to": "0x410ae778de010275487bfc2c5dccb7115722839a",    "amount": {        "integer": "1230000000000000000",        "decimals": 18,        "symbol": "ETH",        "symbolDecimal": "1.23",        "unit": "gwei",        "unitDecimal": "1230000000"    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../simpletypes/index.md#fftime) |
| `walletId` | The ID of the wallet this request is acting with the authority of | [`KID`](../simpletypes/index.md#kid) |
| `assetId` | The ID of the asset this request is acting on | [`KID`](../simpletypes/index.md#kid) |
| `idempotencyKey` | A optional unique business identifier for this request, allowing idempotent submission through to the backend so the request is not duplicated when retrying after error/timeout | `string` |
| `operation` | The operation configured on the asset this this request will invoke | `string` |
| `input` | The input data, which must conform to the schema of the chosen operation on the asset | [`JSONAny`](../simpletypes/index.md#jsonany) |
| `backend` | The name of the backend configuration that services this request | `string` |
| `backendId` | The unique ID assigned to the request in the backend | `string` |
| `from` | The source account associated with this request, which might be the signing wallet or another account if the authority was delegated (only mapped if the request operation has a 'from') | `string` |
| `to` | The target account associated with this request (only mapped if the request operation has a 'to') | `string` |
| `amount` | The amount associated with this request (only mapped the request operation has an 'amount' or 'value') | [`ValueFormatted`](../valueformatted/index.md) |
| `status` | The current status of the request | `string` |
| `statusError` | If status could not be queried, then this contains the error that occurred attempting to obtain the status | `string` |
| `requester` | The identity of the requester, if available - such as the user that submitted the request | `string` |
| `requesterName` | The name of the requester, if available - such as the user's full name or email | `string` |
