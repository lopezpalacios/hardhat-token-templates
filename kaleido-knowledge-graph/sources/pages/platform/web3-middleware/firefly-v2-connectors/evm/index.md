---
title: "EVM connector"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm
scraped_at: 2026-07-23T15:55:10.653Z
---

# EVM connector

The EVM connector enables reliable transaction submission and smart contract interaction across Ethereum Virtual Machine (EVM) compatible blockchains. It implements the connector architecture described in the [connector overview](../connectors-overview/index.md), providing enterprise-grade transaction management for the diverse EVM ecosystem.

## Overview[​](./index.md#overview "Direct link to Overview")

The EVM connector abstracts the complexity of EVM transaction handling into a unified interface. Whether you're interacting with Ethereum mainnet, Layer 2 rollups like Arbitrum or Optimism, or private enterprise chains running Besu, the connector provides:

- **Reliable transaction delivery** — Transactions are persisted and retried until confirmed or explicitly failed
- **Advanced nonce management** — Correct transaction ordering across concurrent submissions
- **Flexible gas management** — Multiple strategies for gas pricing and estimation
- **Confirmation tracking** — Configurable finality thresholds per ecosystem
- **Smart contract interaction** — Both generic and type-safe APIs for contract calls

## Supported ecosystems[​](./index.md#supported-ecosystems "Direct link to Supported ecosystems")

The EVM connector supports a wide range of EVM-compatible ecosystems, each with pre-configured defaults appropriate for that chain:

| Ecosystem | Networks | Native currency |
| --- | --- | --- |
| **Ethereum** | Mainnet, Sepolia | ETH |
| **Polygon** | Mainnet, Amoy | POL |
| **Arbitrum** | One, Nova, Sepolia | ETH |
| **Optimism** | Mainnet, Sepolia | ETH |
| **Base** | Mainnet, Goerli, Sepolia | ETH |
| **Avalanche** | C-Chain, Fuji | AVAX |
| **BNB Chain** | Mainnet, Testnet | BNB |
| **zkSync** | Mainnet, Sepolia | ETH |
| **Linea** | Mainnet, Sepolia | ETH |
| **Gnosis** | Mainnet, Chiado | xDAI |
| **Besu** | Custom networks | Configurable |
| **Generic EVM** | Any EVM chain | Configurable |

Each ecosystem definition includes:

- Chain IDs for known networks
- Native currency metadata (name, symbol, decimals, unit conversions)
- Default configuration profiles optimized for that ecosystem
- Network-specific overrides (e.g., lower confirmations for testnets)

### Adding custom networks[​](./index.md#adding-custom-networks "Direct link to Adding custom networks")

For private chains or unlisted networks, use the **Generic EVM** or **Besu** ecosystem as a base and configure:

- RPC endpoint connection
- Chain ID
- Confirmation requirements (0 for instant-finality chains like IBFT/QBFT)
- Gas pricing strategy appropriate for your network

## Connector flows[​](./index.md#connector-flows "Direct link to Connector flows")

The EVM connector provides two core flows that implement the transaction lifecycle:

- **Submission flow** — Submits transactions and confirms finality (asynchronous)
- **Query flow** — Reads data from the blockchain (synchronous)

Each flow exposes subflow operations that APIs can invoke. The submission flow provides a two-operation design: a synchronous `resolve` operation for admission validation, and an asynchronous `submit` operation for the full transaction lifecycle.

For detailed information on flow stages and configuration bindings, refer to [EVM Flows](./flows/index.md) for details.

## Available APIs[​](./index.md#available-apis "Direct link to Available APIs")

The EVM connector provides standard APIs for common blockchain operations, plus support for generated APIs from contract ABIs. Refer to [APIs](./apis/index.md) for details.

### Generated APIs[​](./index.md#generated-apis "Direct link to Generated APIs")

For type-safe contract interaction, you can generate APIs from Solidity ABIs:

- Each contract method becomes a dedicated API operation
- Input validation based on ABI types
- Automatic encoding/decoding of parameters
- Custom APIs for your specific contracts

### API operations[​](./index.md#api-operations "Direct link to API operations")

All submission APIs share common patterns:

```
{  "idempotencyKey": "idempotency-key"  "input": {    "key": "my-signing-key", // Key identifier (resolves to address)    "gas": 100000, // Optional: fixed gas limit    ...  }}
```

For complete API documentation including all operations and options, see [APIs](./apis/index.md).

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- [EVM Flows](./flows/index.md) — Detailed flow stages and configuration bindings
- [APIs](./apis/index.md) — Standard and custom APIs for transaction and smart contract submission
- [Event streams](./streams/index.md) — Listening for contract events and block updates
- [Gas management](./gas-management/index.md) — Configuring gas pricing and estimation
- [Nonce management](./nonce-management/index.md) — How transaction ordering works
