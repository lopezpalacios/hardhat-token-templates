---
title: "retrieveGasPrice"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/reference/handlers/evm_retrieve_gas_price
scraped_at: 2026-07-23T15:55:21.729Z
---

# retrieveGasPrice

This action determines the best gas price to use for the transaction.

The action might run multiple times during the lifecycle of a transaction, monitoring the gas price market, and also determining whether an increment should be performed.

Multiple sources of gas price information can be configured on the node.

> For legacy (pre-EIP-1559) transactions, REST API–based gas oracles are typically preferred for determining `gasPrice` For EIP-1559 transactions, protocol-native RPC methods such as `eth_feeHistory` provide sufficiently accurate data for setting `maxFeePerGas` and `maxPriorityFeePerGas` and are generally the default choice.

Handler: `evm`

Action: `retrieveGasPrice`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Config profile[​](./index.md#config-profile "Direct link to Config profile")

| Field Name | Description | Type |
| --- | --- | --- |
| `format` | Configuration for gas price format | [`GasPriceFormatConfig`](./index.md#gaspriceformatconfig) |
| `source` | Configuration for gas price sources. Gas price will be retrieved from the source first, before auto-increment and capping are applied. | [`GasPriceSourceConfig`](./index.md#gaspricesourceconfig) |
| `autoIncrement` | Configuration for gas price auto-increment. |  |
| When an existing gas price is provided, the newly retrieved value of a gas price field from the configured source will be discarded when the new value is not higher than the existing value. |  |  |
| Auto-increment settings can be used to generate a new gas price based on the existing value to increase the gas price to a higher value when the gas price source is not reflecting current network conditions. | [`GasPriceAutoIncrementConfig`](./index.md#gaspriceautoincrementconfig) |  |
| `caps` | Configuration for maximum values for final gas price returned. | [`GasPriceCapsConfig`](./index.md#gaspricecapsconfig) |

**GasPriceFormatConfig**

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | Name of the gas price format to use for the transaction | `string` |
| `enableLegacyFallback` | Whether to allow fallback to legacy gas price format if eip1559 is selected as the gas price format but the gas price is not available. | `bool` |

**GasPriceSourceConfig**

| Field Name | Description | Type |
| --- | --- | --- |
| `fixedGasPrice` | A static fixed gas price for deterministic pricing. The provided value must match the selected gas price format. | [`FixedGasPriceConfig`](./index.md#fixedgaspriceconfig) |
| `gasOracleAPI` | External gas oracle API settings for dynamic pricing | [`GasOracleAPIConfig`](./index.md#gasoracleapiconfig) |
| `rpcEndpoint` | Configuration for retrieving gas price from the connected RPC endpoint. The default gas price source when no other gas price source is available. | [`RPCEndpointConfig`](./index.md#rpcendpointconfig) |

**FixedGasPriceConfig**

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Whether to enable a fixed gas price. This will be the only source for gas price if enabled | `bool` |
| `maxFeePerGas` | Maximum fee per gas for EIP-1559 gas price format | [`HexInteger`](./index.md#hexinteger) |
| `maxPriorityFeePerGas` | Maximum priority fee per gas for EIP-1559 gas price format | [`HexInteger`](./index.md#hexinteger) |
| `gasPrice` | Legacy gas price used for legacy gas price format | [`HexInteger`](./index.md#hexinteger) |

**HexInteger**

**GasOracleAPIConfig**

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

**CacheSettings**

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Whether to enable caching | `bool` |
| `size` | Max size of the gas price cache (in bytes) | `string` |
| `ttl` | Time to live of cached gas price (duration) | `string` |

**ResponseTemplateConfig**

| Field Name | Description | Type |
| --- | --- | --- |
| `jsonata` | JSONata template | `string` |

**RPCEndpointConfig**

| Field Name | Description | Type |
| --- | --- | --- |
| `cache` | Cache settings for gas price retrieved from RPC endpoint | [`CacheSettings`](./index.md#cachesettings) |
| `ethFeeHistory` | EIP-1559 fee history settings | [`EthFeeHistoryConfig`](./index.md#ethfeehistoryconfig) |

**CacheSettings**

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Whether to enable caching | `bool` |
| `size` | Max size of the gas price cache (in bytes) | `string` |
| `ttl` | Time to live of cached gas price (duration) | `string` |

**EthFeeHistoryConfig**

| Field Name | Description | Type |
| --- | --- | --- |
| `priorityFeePercentile` | The percentile of historical priority fees to use. Higher values result in higher priority fees and faster transaction inclusion | `int` |
| `historyBlockCount` | Number of historical blocks to analyze for fee calculation. More blocks provide better averages but may be less responsive to recent changes | `int` |
| `baseFeeBufferFactor` | Multiplier for the base fee to provide a buffer against base fee increases | `float64` |

**GasPriceAutoIncrementConfig**

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Whether to enable gas price auto-increment | `bool` |
| `maxFeePerGas` | Settings to increment the EIP-1559 maxFeePerGas. | [`GasPriceIncrementField`](./index.md#gaspriceincrementfield) |
| `maxPriorityFeePerGas` | Settings to increment the EIP-1559 maxPriorityFeePerGas. | [`GasPriceIncrementField`](./index.md#gaspriceincrementfield) |
| `gasPrice` | Settings to increment the legacy gasPrice. | [`GasPriceIncrementField`](./index.md#gaspriceincrementfield) |

**GasPriceIncrementField**

| Field Name | Description | Type |
| --- | --- | --- |
| `multiplier` | Multiplier to apply to the existing gas price when incrementing. Values less than 1 are ignored. | `float64` |

**GasPriceCapsConfig**

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Whether to enable gas price caps | `bool` |
| `maxFeePerGas` | Maximum value for maxFeePerGas (in the smallest denomination, e.g., wei) | [`HexInteger`](./index.md#hexinteger) |
| `maxPriorityFeePerGas` | Maximum value for maxPriorityFeePerGas (in the smallest denomination, e.g., wei) | [`HexInteger`](./index.md#hexinteger) |
| `gasPrice` | Maximum value for gasPrice (in the smallest denomination, e.g., wei) | [`HexInteger`](./index.md#hexinteger) |

**HexInteger**

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `retrieveGasPrice` | `string` |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |
| `retrieveGasPrice` | Input for the retrieveGasPrice action. | [`RetrieveGasPriceInput`](./index.md#retrievegaspriceinput) |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized data | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | The type of handling to perform if any of the match regexp match positive - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for action=transition | `string` |

**RetrieveGasPriceInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `existingGasPrice` | Previously retrieved gas price object, if any, used for caps and auto-increment behavior. | [`GasPriceObject`](./index.md#gaspriceobject) |
| `allowDecrease` | When true, a newly retrieved gas price may be lower than the existing gas price. | `bool` |

**GasPriceObject**

| Field Name | Description | Type |
| --- | --- | --- |
| `maxPriorityFeePerGas` | EIP-1559 maximum priority fee per gas unit (miner tip), in wei. | [`Int`](./index.md#int) |
| `maxFeePerGas` | EIP-1559 maximum total fee per gas unit, in wei. | [`Int`](./index.md#int) |
| `gasPrice` | Legacy gas price per gas unit, in wei, when EIP-1559 fields are not used. | [`Int`](./index.md#int) |

**Int**

**Int**

### Output[​](./index.md#output "Direct link to Output")

| Field Name | Description | Type |
| --- | --- | --- |
| `maxPriorityFeePerGas` | EIP-1559 maximum priority fee per gas unit (miner tip), in wei. | [`Int`](./index.md#int) |
| `maxFeePerGas` | EIP-1559 maximum total fee per gas unit, in wei. | [`Int`](./index.md#int) |
| `gasPrice` | Legacy gas price per gas unit, in wei, when EIP-1559 fields are not used. | [`Int`](./index.md#int) |

**Int**

**Int**

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` | `KA160119` | `Existing gas price cannot have both legacy gasPrice and EIP1559 maxFeePerGas/maxPriorityFeePerGas fields` |
| `Retry` | `KA160118` | `Invalid config profile` |
| `Retry` | `KA160129` | `Invalid gas price object for format '<format>': <gasPriceObject>` |
