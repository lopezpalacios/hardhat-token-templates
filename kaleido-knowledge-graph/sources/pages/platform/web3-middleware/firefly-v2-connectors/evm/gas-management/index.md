---
title: "Gas management"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/gas-management
scraped_at: 2026-07-23T16:10:32.910Z
---

# Gas management

The EVM connector provides flexible gas management through two configuration types:

- **Gas pricing** (`evm.gasPricing`) — How much to pay per unit of gas
- **Gas estimation** (`evm.gasEstimation`) — How many units of gas to allocate

## Gas pricing[​](./index.md#gas-pricing "Direct link to Gas pricing")

Controls how gas prices are determined for transactions.

### Transaction format[​](./index.md#transaction-format "Direct link to Transaction format")

| Option | Description |
| --- | --- |
| `format.name` | `eip1559` (default) or `legacy` |
| `format.enableLegacyFallback` | Fall back to legacy if EIP-1559 unavailable |

**EIP-1559** transactions use `maxFeePerGas` and `maxPriorityFeePerGas`, which is the recommended format for most modern EVM chains. **Legacy** transactions use a single `gasPrice` value.

### Price sources[​](./index.md#price-sources "Direct link to Price sources")

The connector supports multiple sources for gas prices, used in order of priority:

#### Fixed gas price[​](./index.md#fixed-gas-price "Direct link to Fixed gas price")

Set a static gas price, usually used for free gas chains:

```
source:  fixedGasPrice:    gasPrice: 0 # 0 gwei (legacy)    # Or for EIP-1559:    maxFeePerGas: 0    maxPriorityFeePerGas: 0
```

#### Gas oracle API[​](./index.md#gas-oracle-api "Direct link to Gas oracle API")

Query an external gas oracle service:

```
source:  gasOracleAPI:    enabled: true    url: "GAS_ORACLE_URL"    responseTemplate:      jsonata: |        {          "maxFeePerGas": $number(result.suggestBaseFee) * 1e9,          "maxPriorityFeePerGas": $number(result.FastGasPrice) * 1e9        }
```

The `responseTemplate` uses JSONata to extract and transform the oracle response into the expected format.

#### RPC endpoint[​](./index.md#rpc-endpoint "Direct link to RPC endpoint")

Use the blockchain node's RPC methods:

```
source:  RPCEndpoint:    ethFeeHistory:      baseFeeBufferFactor: 1.2 # 20% buffer on the base fee      priorityFeePercentile: 50 # 0-100 for eth_feeHistory reward percentile (default 50)    ethGasPrice:      enabled: true # Fallback for legacy chains
```

For EIP-1559 chains, `eth_feeHistory` provides base fee and priority fee data. For legacy chains, `eth_gasPrice` returns the current gas price.

### Auto-increment[​](./index.md#auto-increment "Direct link to Auto-increment")

When transactions are resubmitted (e.g., due to gas price being too low), the auto-increment settings control how the price is adjusted:

```
autoIncrement:  enabled: true  factor: 1.125 # Multiply price by 1.125 on each retry  maxRetries: 10 # Maximum number of retries
```

### Price caps[​](./index.md#price-caps "Direct link to Price caps")

Prevent runaway costs by setting maximum values:

```
caps:  enabled: true  maxFeePerGas: 100000000000 # 100 gwei maximum  maxPriorityFeePerGas: 5000000000 # 5 gwei maximum  gasPrice: 100000000000 # For legacy transactions
```

### Complete example[​](./index.md#complete-example "Direct link to Complete example")

```
format:  name: eip1559  enableLegacyFallback: truesource:  gasOracleAPI:    enabled: true    url: "GAS_ORACLE_URL"    responseTemplate:      jsonata: |        {          "maxFeePerGas": $number(result.suggestBaseFee) * 1e9,          "maxPriorityFeePerGas": $number(result.FastGasPrice) * 1e9        }  RPCEndpoint:    ethFeeHistory:      baseFeeBufferFactor: 1.2      priorityFeePercentile: 50autoIncrement:  enabled: true  factor: 1.125caps:  enabled: true  maxFeePerGas: 100000000000
```

This configuration:

1. Uses EIP-1559 format with legacy fallback
2. First tries the Etherscan gas oracle
3. Falls back to RPC `eth_feeHistory` if the oracle fails
4. Increases price by 12.5% on each retry
5. Caps maximum fee at 100 gwei

## Gas estimation[​](./index.md#gas-estimation "Direct link to Gas estimation")

Controls gas limit estimation for transactions.

### Scale factor[​](./index.md#scale-factor "Direct link to Scale factor")

The primary setting is `scaleFactor`, which multiplies the result of `eth_estimateGas`:

```
scaleFactor: 1.2 # Add 20% buffer to estimated gas
```

This buffer accounts for:

- State changes between estimation and execution
- Slight variations in execution paths
- Safety margin to prevent out-of-gas failures

### When estimation is skipped[​](./index.md#when-estimation-is-skipped "Direct link to When estimation is skipped")

Gas estimation is skipped when:

- A fixed `gas` value is provided in the API input
- The transaction template includes a pre-set gas limit

In these cases, the provided value is used directly.

## Ecosystem defaults[​](./index.md#ecosystem-defaults "Direct link to Ecosystem defaults")

Each ecosystem comes with sensible defaults. For example:

**Ethereum mainnet:**

- EIP-1559 format
- RPC-based pricing with fee history
- 1.2x estimation buffer

**Private Besu chains:**

- May use fixed gas price (gas-free networks)
- Lower or no estimation buffer
- Instant finality (0 confirmations)

You can override any of these defaults when deploying connector flows using configuration profile.

You can also set a gas limit and bypass transaction simulation by including `gas` parameter in the `input` for each transaction:

```
{  "to": "0x...",  "key": "my-key",  "gas": 150000 // Override: use this gas limit instead of estimation}
```

## Configuring gas management[​](./index.md#configuring-gas-management "Direct link to Configuring gas management")

To configure gas management for your connector:

### 1. Create a gas pricing profile[​](./index.md#1-create-a-gas-pricing-profile "Direct link to 1. Create a gas pricing profile")

Create a configuration profile of type `evm.gasPricing` with your desired settings:

```
name: mainnet-gas-pricingtype: evm.gasPricingvalue:  format:    name: eip1559    enableLegacyFallback: true  source:    RPCEndpoint:      ethFeeHistory:        baseFeeBufferFactor: 1.2        priorityFeePercentile: 50  caps:    enabled: true    maxFeePerGas: 100000000000
```

### 2. Create a gas estimation profile[​](./index.md#2-create-a-gas-estimation-profile "Direct link to 2. Create a gas estimation profile")

Create a configuration profile of type `evm.gasEstimation`:

```
name: standard-estimationtype: evm.gasEstimationvalue:  scaleFactor: 1.2
```

### 3. Bind profiles to the connector flow[​](./index.md#3-bind-profiles-to-the-connector-flow "Direct link to 3. Bind profiles to the connector flow")

When deploying the EVM submission flow, bind your profiles to the flow's configuration requirements:

```
configProfileBindings:  gasPricing: mainnet-gas-pricing  gasEstimation: standard-estimation
```

### Multiple configurations[​](./index.md#multiple-configurations "Direct link to Multiple configurations")

You can create multiple profile sets for different use cases:

| Use case | Gas pricing profile | Gas estimation profile |
| --- | --- | --- |
| **High-value transactions** | Conservative caps, oracle pricing | Higher scale factor (1.5x) |
| **High-throughput batch** | Aggressive auto-increment, higher caps | Standard scale factor (1.2x) |
| **Testnet** | Fixed low price or RPC-based | Lower scale factor (1.1x) |

Deploy separate connector flow instances with different bindings, or use dynamic configuration selection to choose profiles based on transaction attributes.
