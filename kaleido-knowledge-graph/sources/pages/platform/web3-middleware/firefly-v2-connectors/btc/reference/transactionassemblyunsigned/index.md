---
title: "Transaction Assembly Unsigned"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/btc/reference/transactionassemblyunsigned
scraped_at: 2026-07-23T15:54:53.652Z
---

# Transaction Assembly Unsigned

The structure that is built when assembling a transaction before signatures have been applied.

Contains the fee information that allows an iteration cycle on coin selection and fee calculation, to determine the best fee rate.

Also contains any calculated signature payloads with references back to the `availableKeys` that were passed in for the inputs.

### Example[​](./index.md#example "Direct link to Example")

```
{    "signatureRequests": [        {            "requestId": "0.p2wpkh.bc1q7xa3qtm46m6txy5y0n2n3ad6twk46y9vtzvlhm",            "keyIdentifier": "kld:///keystore/hd1/key/key0",            "format": "digest_to_rs",            "encoding": "hex_0x",            "algorithm": "ecdsa_256",            "payload": "0xf76e52259fb0d268d9fa971d6d34acba1193105d307bd8a028c7fcf5e078f7a8"        }    ],    "txid": "9fb7473529481b62ec9286c67af56810bb08e83511be27f2a9f0171721b0c1d0",    "hash": "5284f82fe8ffa4152bfbd4d861154a282c0516b741cf82405b162100edf07856",    "version": 0,    "size": 192,    "vsize": 192,    "weight": 561,    "locktime": 0,    "vin": [        {            "txid": "33d61a259fd541bea26a10ce971ac9fe4433f6510f7a986328248a88112c5cd9",            "vout": 123,            "value": 0.123456789,            "valueSat": 123456789,            "scriptSig": {                "hex": "aabbccddeeff",                "type": "witness_v0_keyhash",                "address": "bc1q7xa3qtm46m6txy5y0n2n3ad6twk46y9vtzvlhm"            },            "sequence": 4294967293        }    ],    "vout": [        {            "value": 0.123456789,            "valueSat": 123456789,            "n": 0,            "scriptPubKey": {                "hex": "aabbccddeeff",                "address": "bc1q7xa3qtm46m6txy5y0n2n3ad6twk46y9vtzvlhm",                "type": "witness_v0_keyhash"            }        }    ]}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `signatureRequests` | List of signing requests to pass to the Kaleido KMS for signing in order to build the final transaction payload | [`SignatureRequest\[\]`](index.md#signaturerequest) |
| `txid` | Transaction hash (without witness data) | `HexBytes32` |
| `hash` | Transaction hash (with witness data; differs from txid for segwit) | `HexBytes32` |
| `version` | Transaction version number | `int32` |
| `size` | Serialized transaction size in bytes | `int` |
| `vsize` | Virtual transaction size as defined in BIP-141 (weight / 4, rounded up) | `int` |
| `weight` | Transaction weight as defined in BIP-141 | `int` |
| `locktime` | Transaction lock time (0 equates to always spendable; less than 500000000 equates to block height; greater than or equal to 500000000 equates to Unix timestamp) | `uint32` |
| `vin` | List of transaction inputs | [`TxSummaryVIn\[\]`](index.md#txsummaryvin) |
| `vout` | List of transaction outputs | [`TxSummaryVOut\[\]`](index.md#txsummaryvout) |

## SignatureRequest[​](./index.md#signaturerequest "Direct link to SignatureRequest")

| Field Name | Description | Type |
| --- | --- | --- |
| `keyIdentifier` | The unique identifier of the key to use for signing. Returned by the Resolve operation. Required | `string` |
| `format` | Format of the input message and the output signature, separated using ':'. Example: digest:raw. Required | `SigningFormat` |
| `encoding` | Encoding of the payload for the signing request and response, Optional, defaults to base64 encoding | `SigningEncoding` |
| `algorithm` | The signing algorithm to use. Must be compatible with the key spec. Example: ecdsa_256. Required | `SigningAlgorithm` |
| `payload` | The payload to use when creating a digital signature, appropriate to the specified signing format. Required | `string` |
| `metadata` | Additional metadata that is passed to the signing implementation associated with the signing request. Any processing of this metadata is keystore dependent. Optional | `` |
| `tapscriptRootHash` | For Taproot signatures the holder of the key has to 'tweak' it via direct manipulation that requires the tapscriptRootHash | `uint8[]` |

## TxSummaryVIn[​](./index.md#txsummaryvin "Direct link to TxSummaryVIn")

| Field Name | Description | Type |
| --- | --- | --- |
| `txid` | Hash of the output being spent | `HexBytes32` |
| `vout` | Output index within the previous transaction - only available for transactions during assembly when the input values are known | `uint32` |
| `value` | Value of the input being spent in BTC - only available for transactions during assembly when the input values are known | `Number` |
| `valueSat` | Value of the input being spent in satoshis - only present when calculated during assembly | `int64` |
| `scriptSig` | Unlocking script | [`TxSummaryScriptSig`](./index.md#txsummaryscriptsig) |
| `txinwitness` | SegWit witness stack items, each item hex-encoded (absent for non-SegWit inputs) | `HexBytes[]` |
| `sequence` | Input sequence number; values less than or equal to 0xFFFFFFFD (4294967293) opt in to Replaceable By Fee (RBF) | `uint32` |

## TxSummaryScriptSig[​](./index.md#txsummaryscriptsig "Direct link to TxSummaryScriptSig")

| Field Name | Description | Type |
| --- | --- | --- |
| `hex` | Raw script bytes | `uint8[]` |
| `type` | Script type - only available for transactions during assembly when the input scriptPubKey is known |  |
| `address` | Address associated with the input - only available for transactions during assembly when the input scriptPubKey is known | `string` |

## TxSummaryVOut[​](./index.md#txsummaryvout "Direct link to TxSummaryVOut")

| Field Name | Description | Type |
| --- | --- | --- |
| `value` | Output value in BTC | `Number` |
| `valueSat` | Output value in satoshis - only present when calculated during assembly | `int64` |
| `n` | Output index (zero-based) | `int` |
| `scriptPubKey` | Locking script | [`TxSummaryScriptPubKey`](./index.md#txsummaryscriptpubkey) |
| `redeemScript` | Redeem script for script-hash outputs - only available for transactions during assembly when the redeemScript is known | `uint8[]` |

## TxSummaryScriptPubKey[​](./index.md#txsummaryscriptpubkey "Direct link to TxSummaryScriptPubKey")

| Field Name | Description | Type |
| --- | --- | --- |
| `hex` | Raw script bytes | `uint8[]` |
| `address` | Associated address for standard single-address scripts | `string` |
| `type` | Script type (e.g. pubkeyhash, scripthash, witness_v0_keyhash, witness_v1_taproot, nulldata, nonstandard) |  |
