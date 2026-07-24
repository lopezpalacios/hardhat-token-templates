---
title: "Network configurations"
source: https://docs.kaleido.io/platform/chain-infrastructure/nodenetworks/creating-networks-of-nodes
scraped_at: 2026-07-23T16:09:13.140Z
---

# Network configurations

### Introduction[​](./index.md#introduction "Direct link to Introduction")

A network configuration is a platform resource that describes a collection of blockchain or IPFS nodes running on the Kaleido platform, or external peers that have been registered. All of the blockchain nodes (for example, Besu nodes) that reference the same network configuration will be automatically configured to connect to each other as static nodes. IPFS nodes within the same network configuration will automatically peer with each other.

If you create nodes in separate network configurations, those nodes will not be able to communicate with one another.

It is possible to create a network configuration to include blockchain nodes running externally to the Kaleido platform instance. External nodes must be running a compatible version of the same blockchain client (e.g. Hyperledger Besu to join a network of Besu nodes) with compatible configuration.

### Configuration settings[​](./index.md#configuration-settings "Direct link to Configuration settings")

A network configuration defines the configuration settings of the blockchain or IPFS nodes that join. For more detail on how nodes and network configurations are set up, see the [Besu node](../../besunodes/running-nodes/index.md) and [IPFS node](../../ipfsnodes/overview/index.md) documentation topics.

- Blockchain
- When creating a network configuration you must provide the `chain ID` of the network, and optionally a genesis file. If a genesis file is not provided one will be generated automatically.
- IPFS
- When creating a network configuration you must provide the `swarm key` of the network.

### Services that reference network configurations[​](./index.md#services-that-reference-network-configurations "Direct link to Services that reference network configurations")

Several resources in the platform are configured to reference a network configuration, and will automatically connect to other resource types in the same network configuration. Blockchain nodes configured in the same network configuration will be connected to each other. An [EVM gateway](../../evmgateways/overview/index.md) configured in the same network configuration as blockchain nodes will automatically route requests across those nodes.

### Running nodes in separate network configurations[​](./index.md#running-nodes-in-separate-network-configurations "Direct link to Running nodes in separate network configurations")

It is possible to participate in multiple separate blockchain or IPFS networks in a Kaleido platform instance. For example, to run Besu nodes that are not connected to each other, first create a new network configuration for each blockchain. Then create nodes in the appropriate network configuration. Nodes in different network configurations will not be part of the same chain.
