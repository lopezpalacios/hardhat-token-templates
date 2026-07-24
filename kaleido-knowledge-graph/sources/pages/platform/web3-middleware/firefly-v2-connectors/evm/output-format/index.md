---
title: "Output format"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/output-format
scraped_at: 2026-07-23T15:55:13.644Z
---

# Output format

EVM APIs and Event streams provide an `outputFormat` field to control how ABI-decoded values and raw JSON/RPC fields are serialized to JSON.

It is available in the following locations:

- [`call` action input](../reference/handlers/evm_call/index.md) - formats `eth_call` return data
- [`getTxnInfo` action input](../reference/handlers/evm_get_txn_info/index.md) - formats transaction and decoded event data
- [Transaction events config](../reference/evmtransactioneventsconfig/index.md) - formats decoded data delivered on the event stream

The optional value uses a `key=value&key=value` syntax, like HTTP query parameters.

Example: `mode=object&number=string&bytes=hex-0x&address=hex-0x&pretty=false`

## Parameters[​](./index.md#parameters "Direct link to Parameters")

### `mode` - ABI data layout[​](./index.md#mode---abi-data-layout "Direct link to mode---abi-data-layout")

Controls how ABI-decoded events and Solidity structs are structured in JSON output.

| Value | Description |
| --- | --- |
| `object` | Named key/value object: `{"from":"0x...", "value":"100"}` *(default)* |
| `array` | Flat ordered array matching the ABI field order: `["0x...", "100"]` |
| `self-describing` | Array of `{"name":"...", "type":"...", "value":"..."}` objects with embedded type info |

### `number` - Integer formatting[​](./index.md#number---integer-formatting "Direct link to number---integer-formatting")

Controls how Solidity integer types (`uint256`, `int128`, etc.) and JSON/RPC numeric fields are represented.

| Value | Description |
| --- | --- |
| `string` | Decimal string *(default)*: `"100000000000000000000"` |
| `hex` / `hex-0x` | Hex string with `0x` prefix: `"0x56bc75e2d63100000"` |
| `json-number` | JSON number: `100000000000000000000` **including very large numbers** |

> Many JSON parsers silently lose precision on integers larger than 2^53. Use `json-number` only when your application code is known to handle arbitrary-precision numbers (e.g., Java's `BigInteger`, Go's `encoding/json` with `json.Number`, or a BigInt-aware JavaScript parser).

### `bytes` - Byte array formatting[​](./index.md#bytes---byte-array-formatting "Direct link to bytes---byte-array-formatting")

Controls how `bytes` and `bytesN` Solidity types are encoded, as well as binary JSON/RPC fields.

| Value | Description |
| --- | --- |
| `hex` / `hex-0x` | Hex string with `0x` prefix *(default)*: `"0xa1b2c3d4"` |
| `hex-plain` | Hex string without prefix: `"a1b2c3d4"` |
| `base64` | Base64-encoded string: `"obLD1A=="` |

### `address` - Address formatting[​](./index.md#address---address-formatting "Direct link to address---address-formatting")

Controls how Solidity `address` types are encoded.

| Value | Description |
| --- | --- |
| `hex` / `hex-0x` | Lowercase hex with `0x` prefix *(default)*: `"0x3b97b1800d7dae9400a31cd92a9e59c8b30b78b1"` |
| `hex-plain` | Lowercase hex without prefix: `"3b97b1800d7dae9400a31cd92a9e59c8b30b78b1"` |
| `checksum` | EIP-55 mixed-case checksum: `"0x3B97b1800D7Dae9400A31cD92a9e59c8B30b78B1"` |

### `pretty` - JSON indentation[​](./index.md#pretty---json-indentation "Direct link to pretty---json-indentation")

Controls if the JSON is pretty-printed.

| Value | Effect |
| --- | --- |
| `true` | Enable indented output |
| `false` | Compact single-line output *(default)* |

## Defaults[​](./index.md#defaults "Direct link to Defaults")

When `outputFormat` is empty or omitted, the following defaults apply:

| Parameter | Default |
| --- | --- |
| `mode` | `object` |
| `number` | `string` |
| `bytes` | `hex-0x` |
| `address` | `hex-0x` |
| `pretty` | `false` |

## Examples[​](./index.md#examples "Direct link to Examples")

**Defaults**

ABI-decoded data arrives as named objects with decimal integers and `0x`-prefixed hex:

```
{  "from": "0xabcdef1234567890abcdef1234567890abcdef12",  "to": "0x9876543210fedcba9876543210fedcba98765432",  "value": "1000000000000000000"}
```

**With JSON numbers**

```
"outputFormat": "number=json-number"
```

This gives named-object layout, native JSON numbers (ensure your handler supports them):

```
{  "from": "0xabcdef1234567890abcdef1234567890abcdef12",  "to": "0x9876543210fedcba9876543210fedcba98765432",  "value": 1000000000000000000}
```

**EIP-55 checksum addresses and hex integers**

```
outputFormat: "address=checksum&number=hex-0x"
```

Useful when the downstream system validates address checksums or expects hex quantities consistent with JSON/RPC conventions.

```
{  "from": "0xAbCdEf1234567890AbCdEf1234567890abCdEf12",  "to": "0x9876543210fEdBcA9876543210FedBCa98765432",  "value": "0xde0b6b3a7640000"}
```

**Self-describing output with JSON numbers**

```
outputFormat: "mode=self-describing&number=json-number"
```

Each parameter is emitted with its name and Solidity type, useful for generic consumers that cannot look up the ABI independently. Use only if your JSON parser handles large integers correctly.

```
[  { "name": "from",  "type": "address", "value": "0xabcdef1234567890abcdef1234567890abcdef12" },  { "name": "to",    "type": "address", "value": "0x9876543210fedcba9876543210fedcba98765432" },  { "name": "value", "type": "uint256", "value": 1000000000000000000 }]
```

**Flat array output**

```
outputFormat: "mode=array"
```

Returns ABI output as a positional array rather than a named object. The array order matches the order of parameters in the ABI definition.

```
[  "0xabcdef1234567890abcdef1234567890abcdef12",  "0x9876543210fedcba9876543210fedcba98765432",  "1000000000000000000"]
```

**Pretty-printed for debugging**

```
outputFormat: "pretty=true"
```

Without `pretty`, output is emitted as a single compact line:

```
{"from":"0xabcdef1234567890abcdef1234567890abcdef12","to":"0x9876543210fedcba9876543210fedcba98765432","value":"1000000000000000000"}
```

With `pretty=true`, the same data is indented:

```
{  "from": "0xabcdef1234567890abcdef1234567890abcdef12",  "to": "0x9876543210fedcba9876543210fedcba98765432",  "value": "1000000000000000000"}
```
