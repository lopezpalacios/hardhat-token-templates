---
title: "Configuration"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/connector-architecture/configuration
scraped_at: 2026-07-23T16:10:29.207Z
---

# Configuration

Connectors provide configuration at multiple levels, from global ecosystem settings down to individual transactions. This layered approach lets you set sensible defaults while retaining flexibility for specific use cases.

![Configuration Levels](../../../../../../assets/docs.kaleido.io/platform/assets/images/connector_config_profiles.drawio-19caeb8a71144eea966fb5a253ab8ef7.svg)

## Configuration levels[​](./index.md#configuration-levels "Direct link to Configuration levels")

### Ecosystem configuration[​](./index.md#ecosystem-configuration "Direct link to Ecosystem configuration")

Ecosystem configuration defines global settings for the blockchain network. These settings apply to all operations within the connector and include:

- **RPC endpoints** — Connection details for blockchain nodes
- **Chain ID** — Network identifier for transaction signing
- **Network-specific defaults** — Base settings tuned for the ecosystem (e.g., block times, gas limits)

Ecosystem configuration is typically set when deploying a connector and rarely changes during operation.

### Configuration profiles[​](./index.md#configuration-profiles "Direct link to Configuration profiles")

Configuration profiles are reusable sets of properties that control how connector flows behave. Each connector defines **configuration types** with schemas covering different parts of the transaction lifecycle.

#### Creating and binding profiles[​](./index.md#creating-and-binding-profiles "Direct link to Creating and binding profiles")

Connector flows declare which configuration types they require. When you deploy a connector flow, you create **configuration profile instances** and bind them to the flow:

1. **Create configuration profiles** — Instances of a config type with specific values (e.g., a "mainnet-conservative" gas pricing profile or a "fast-confirmations" profile)
2. **Bind profiles to flows** — Connect your profiles to the flow's config type requirements
3. **Deploy APIs** — APIs bound to these flows automatically use the configured behavior

This means a single connector flow definition can be deployed multiple times with different configuration profiles—one for high-value transactions with conservative settings, another for high-throughput with aggressive settings.

#### Dynamic profile selection[​](./index.md#dynamic-profile-selection "Direct link to Dynamic profile selection")

Configuration profiles can also be selected dynamically at runtime. Instead of binding a specific profile instance, you can specify a mapping policy that chooses the profile based on transaction input or state.

This enables scenarios like:

- Selecting different confirmation thresholds based on transaction value
- Using different gas strategies based on the calling application
- Applying different retry policies based on the target network

### Transaction-level configuration[​](./index.md#transaction-level-configuration "Direct link to Transaction-level configuration")

Individual transactions can override profile settings at runtime. When submitting a transaction, you can specify parameters that take precedence over the bound configuration profiles:

- **Gas overrides** — Specify exact gas prices or limits for a single transaction
- **Confirmation requirements** — Request more or fewer confirmations than the profile default
- **Timeout settings** — Adjust retry and timeout behavior for specific operations

Transaction-level configuration is useful without needing to create new profiles or modify existing ones.

## Stream configuration[​](./index.md#stream-configuration "Direct link to Stream configuration")

[Streams](../streams/index.md) also use configuration types. Each stream factory defines a configuration type that specifies the schema for the settings that stream requires such as:

- **Checkpoint position** — Where to start reading events from (a specific block, or "latest")
- **Batch settings** — How many events to process at once, timeouts before dispatching
- **Filters** — Which events to listen for (addresses, signatures, topics)

When you create a stream from a factory, you provide configuration that conforms to the factory's configuration type.

## Example: EVM configuration types[​](./index.md#example-evm-configuration-types "Direct link to Example: EVM configuration types")

For EVM connectors, the configuration types include:

| Config type | Purpose |
| --- | --- |
| `evm.gasPricing` | Gas price calculation: EIP-1559 vs legacy format, gas oracle APIs, price caps, auto-increment strategies |
| `evm.gasEstimation` | Gas limit estimation: scale factors for safety margins |
| `evm.confirmations` | Finality tracking: required confirmation count, resubmission policies |
| `evm.submission` | Transaction submission: error classification patterns, retry behavior |

A gas pricing configuration profile might specify:

```
format:  name: eip1559  enableLegacyFallback: truesource:  gasOracleAPI:    enabled: true    url: "https://api.etherscan.io/api?module=gastracker&action=gasoracle"    responseTemplate:      jsonata: |        {          "maxFeePerGas": $number(result.suggestBaseFee) * 1e9,          "maxPriorityFeePerGas": $number(result.FastGasPrice) * 1e9        }caps:  enabled: true  maxFeePerGas: 100000000000  # 100 gwei cap
```

This profile configures:

- EIP-1559 transaction format with legacy fallback
- Primary gas pricing from an external oracle API
- RPC endpoint as fallback with tuned fee history parameters
- A hard cap on gas prices to prevent runaway costs

An ecosystem like Base might provide default confirmation settings:

```
configProfiles:  evm.confirmations:    count: 20    resubmission:      enabled: true
```
