---
title: "Transaction Assembly Signed"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/btc/reference/transactionassemblysigned
scraped_at: 2026-07-23T16:10:04.459Z
---

# Transaction Assembly Signed

A submittable transaction payload including the serialized transaction, with all the signature scripts and witness data.

Provided alongside fee information and a summary of inputs and outputs.

### Example[​](./index.md#example "Direct link to Example")

```
{    "serialized": "ffeeddccbbaa99887766554433221100",    "txid": "9fb7473529481b62ec9286c67af56810bb08e83511be27f2a9f0171721b0c1d0",    "hash": "5284f82fe8ffa4152bfbd4d861154a282c0516b741cf82405b162100edf07856",    "version": 0,    "size": 192,    "vsize": 192,    "weight": 561,    "locktime": 0,    "vin": [        {            "txid": "33d61a259fd541bea26a10ce971ac9fe4433f6510f7a986328248a88112c5cd9",            "vout": 123,            "value": 0.123456789,            "valueSat": 123456789,            "scriptSig": {                "hex": "aabbccddeeff",                "type": "witness_v0_keyhash",                "address": "bc1q7xa3qtm46m6txy5y0n2n3ad6twk46y9vtzvlhm"            },            "sequence": 4294967293        }    ],    "vout": [        {            "value": 0.123456789,            "valueSat": 123456789,            "n": 0,            "scriptPubKey": {                "hex": "aabbccddeeff",                "address": "bc1q7xa3qtm46m6txy5y0n2n3ad6twk46y9vtzvlhm",                "type": "witness_v0_keyhash"            }        }    ],    "fee": {        "value": 0.00000250,        "valueSat": 250,        "feeRateSatVb": 1.302,        "feeRateBTCKb": 0,        "inputsTotalSat": 10000,        "outputsTotalSat": 9750    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `serialized` | A serialized copy of the prepared transaction (including witness data) | `uint8[]` |
