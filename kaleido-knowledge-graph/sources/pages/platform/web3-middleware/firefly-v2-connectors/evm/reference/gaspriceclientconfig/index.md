---
title: "Gas Price Client Config"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/reference/gaspriceclientconfig
scraped_at: 2026-07-23T15:55:16.599Z
---

# Gas Price Client Config

### Example[​](./index.md#example "Direct link to Example")

```
{    "format": {        "name": "eip1559",        "enableLegacyFallback": false    },    "source": {        "fixedGasPrice": {            "enabled": true,            "maxFeePerGas": "0x2b67",            "maxPriorityFeePerGas": "0x56ce",            "gasPrice": "0x8235"        },        "gasOracleAPI": {            "cache": {                "enabled": true,                "size": "1k",                "ttl": "5s"            },            "enabled": true,            "enableRPCEndpointFallback": true,            "body": "{}",            "bodyEncoding": "plain",            "httpHeaders": {                "header1": "value1"            },            "method": "GET",            "responseTemplate": {                "jsonata": "{\"maxFeePerGas\": $number(result.suggestBaseFee) * 1e9,\"maxPriorityFeePerGas\": $number(result.FastGasPrice) * 1e9}"            },            "url": "https://api.etherscan.io/api?module=gastracker\u0026action=gasoracle"        },        "rpcEndpoint": {            "cache": {                "enabled": true,                "size": "1k",                "ttl": "5s"            },            "ethFeeHistory": {                "priorityFeePercentile": 50,                "historyBlockCount": 20,                "baseFeeBufferFactor": 1            }        }    },    "autoIncrement": {        "enabled": true,        "maxFeePerGas": {            "multiplier": 1.1        },        "maxPriorityFeePerGas": {            "multiplier": 1.1        },        "gasPrice": {            "multiplier": 1.1        }    },    "caps": {        "enabled": true,        "maxFeePerGas": "0x2b67",        "maxPriorityFeePerGas": "0x56ce",        "gasPrice": "0x8235"    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `format` | Configuration for gas price format | [`GasPriceFormatConfig`](./index.md#gaspriceformatconfig) |
| `source` | Configuration for gas price sources. Gas price will be retrieved from the source first, before auto-increment and capping are applied. | [`GasPriceSourceConfig`](./index.md#gaspricesourceconfig) |
| `autoIncrement` | Configuration for gas price auto-increment. |  |
| When an existing gas price is provided, the newly retrieved value of a gas price field from the configured source will be discarded when the new value is not higher than the existing value. |  |  |
| Auto-increment settings can be used to generate a new gas price based on the existing value to increase the gas price to a higher value when the gas price source is not reflecting current network conditions. | [`GasPriceAutoIncrementConfig`](./index.md#gaspriceautoincrementconfig) |  |
| `caps` | Configuration for maximum values for final gas price returned. | [`GasPriceCapsConfig`](./index.md#gaspricecapsconfig) |

## GasPriceFormatConfig[​](./index.md#gaspriceformatconfig "Direct link to GasPriceFormatConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | Name of the gas price format to use for the transaction | `string` |
| `enableLegacyFallback` | Whether to allow fallback to legacy gas price format if eip1559 is selected as the gas price format but the gas price is not available. | `bool` |

## GasPriceSourceConfig[​](./index.md#gaspricesourceconfig "Direct link to GasPriceSourceConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `fixedGasPrice` | A static fixed gas price for deterministic pricing. The provided value must match the selected gas price format. | [`FixedGasPriceConfig`](./index.md#fixedgaspriceconfig) |
| `gasOracleAPI` | External gas oracle API settings for dynamic pricing | [`GasOracleAPIConfig`](./index.md#gasoracleapiconfig) |
| `rpcEndpoint` | Configuration for retrieving gas price from the connected RPC endpoint. The default gas price source when no other gas price source is available. | [`RPCEndpointConfig`](./index.md#rpcendpointconfig) |

## FixedGasPriceConfig[​](./index.md#fixedgaspriceconfig "Direct link to FixedGasPriceConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Whether to enable a fixed gas price. This will be the only source for gas price if enabled | `bool` |
| `maxFeePerGas` | Maximum fee per gas for EIP-1559 gas price format | [`HexInteger`](./index.md#hexinteger) |
| `maxPriorityFeePerGas` | Maximum priority fee per gas for EIP-1559 gas price format | [`HexInteger`](./index.md#hexinteger) |
| `gasPrice` | Legacy gas price used for legacy gas price format | [`HexInteger`](./index.md#hexinteger) |

## HexInteger[​](./index.md#hexinteger "Direct link to HexInteger")

## GasOracleAPIConfig[​](./index.md#gasoracleapiconfig "Direct link to GasOracleAPIConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `cache` | Cache settings for gas price retrieved from gas oracle API | [`CacheSettings`](./index.md#cachesettings) |
| `enabled` | Whether to enable a gas oracle. If enabled, it takes priority over RPC endpoint gas pricing, unless an error or invalid result is returned | `bool` |
| `enableRPCEndpointFallback` | Whether to enable fallback to RPC endpoint when it fails to retrieve gas price from gas oracle API. | `bool` |
| `body` | Optional body for the HTTP request | `string` |
| `bodyEncoding` | The encoding of the string data supplied in the optional body property | `string` |
| `httpHeaders` | Additional HTTP headers to include in the request | `` |
| `method` | HTTP method to use for the API call | `string` |
| `responseTemplate` | A template that will be evaluated against the returned body of the REST API call and should generate an object with maxFeePerGas, maxPriorityFeePerGas or gasPrice fields depends on formats need to be supported. | [`ResponseTemplateConfig`](./index.md#responsetemplateconfig) |
| `url` | URL endpoint for the gas oracle API | `string` |

## CacheSettings[​](./index.md#cachesettings "Direct link to CacheSettings")

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Whether to enable caching | `bool` |
| `size` | Max size of the gas price cache (in bytes) | `string` |
| `ttl` | Time to live of cached gas price (duration) | `string` |

## ResponseTemplateConfig[​](./index.md#responsetemplateconfig "Direct link to ResponseTemplateConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `jsonata` | JSONata template | `string` |

## RPCEndpointConfig[​](./index.md#rpcendpointconfig "Direct link to RPCEndpointConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `cache` | Cache settings for gas price retrieved from RPC endpoint | [`CacheSettings`](./index.md#cachesettings) |
| `ethFeeHistory` | EIP-1559 fee history settings | [`EthFeeHistoryConfig`](./index.md#ethfeehistoryconfig) |

## CacheSettings[​](./index.md#cachesettings-1 "Direct link to CacheSettings")

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Whether to enable caching | `bool` |
| `size` | Max size of the gas price cache (in bytes) | `string` |
| `ttl` | Time to live of cached gas price (duration) | `string` |

## EthFeeHistoryConfig[​](./index.md#ethfeehistoryconfig "Direct link to EthFeeHistoryConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `priorityFeePercentile` | The percentile of historical priority fees to use. Higher values result in higher priority fees and faster transaction inclusion | `int` |
| `historyBlockCount` | Number of historical blocks to analyze for fee calculation. More blocks provide better averages but may be less responsive to recent changes | `int` |
| `baseFeeBufferFactor` | Multiplier for the base fee to provide a buffer against base fee increases | `float64` |

## GasPriceAutoIncrementConfig[​](./index.md#gaspriceautoincrementconfig "Direct link to GasPriceAutoIncrementConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Whether to enable gas price auto-increment | `bool` |
| `maxFeePerGas` | Settings to increment the EIP-1559 maxFeePerGas. | [`GasPriceIncrementField`](./index.md#gaspriceincrementfield) |
| `maxPriorityFeePerGas` | Settings to increment the EIP-1559 maxPriorityFeePerGas. | [`GasPriceIncrementField`](./index.md#gaspriceincrementfield) |
| `gasPrice` | Settings to increment the legacy gasPrice. | [`GasPriceIncrementField`](./index.md#gaspriceincrementfield) |

## GasPriceIncrementField[​](./index.md#gaspriceincrementfield "Direct link to GasPriceIncrementField")

| Field Name | Description | Type |
| --- | --- | --- |
| `multiplier` | Multiplier to apply to the existing gas price when incrementing. Values less than 1 are ignored. | `float64` |

## GasPriceCapsConfig[​](./index.md#gaspricecapsconfig "Direct link to GasPriceCapsConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Whether to enable gas price caps | `bool` |
| `maxFeePerGas` | Maximum value for maxFeePerGas (in the smallest denomination, e.g., wei) | [`HexInteger`](./index.md#hexinteger) |
| `maxPriorityFeePerGas` | Maximum value for maxPriorityFeePerGas (in the smallest denomination, e.g., wei) | [`HexInteger`](./index.md#hexinteger) |
| `gasPrice` | Maximum value for gasPrice (in the smallest denomination, e.g., wei) | [`HexInteger`](./index.md#hexinteger) |

## HexInteger[​](./index.md#hexinteger-1 "Direct link to HexInteger")
