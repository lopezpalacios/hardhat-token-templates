---
title: "Getting started"
source: https://docs.kaleido.io/platform/chain-infrastructure/cantonnodes/getting-started
scraped_at: 2026-07-23T16:09:09.469Z
---

# Getting started

### Introduction[​](./index.md#introduction "Direct link to Introduction")

This guide walks you through the process of creating a Canton Chain Infrastructure using the Kaleido platform UI. By the end of this guide, you will have a Canton network configured with the appropriate nodes ready to participate in the blockchain network.

The creation wizard follows four steps: **Protocol**, **Network**, **Nodes**, and **Summary**.

### Step 1: Create chain infrastructure[​](./index.md#step-1-create-chain-infrastructure "Direct link to Step 1: Create chain infrastructure")

From the Kaleido home page, click **Create Chain Infrastructure** to open the creation wizard.

[![Create Chain Infrastructure](../../../../../assets/docs.kaleido.io/platform/assets/images/canton-create-chain-infra-f7042d2ca0bfdad5cbe9032c2aeffdcf.png)](https://docs.kaleido.io/platform/assets/files/canton-create-chain-infra-f7042d2ca0bfdad5cbe9032c2aeffdcf.png/)

### Step 2: Select protocol[​](./index.md#step-2-select-protocol "Direct link to Step 2: Select protocol")

Canton nodes allow you to run Canton participant, synchronizer, and super validator nodes as part of a Canton network. You can run multiple nodes as part of the same network in a single Kaleido platform instance.

When a Canton node is created it is defined as part of a network. It will be configured with connectivity details to other nodes in that network and to the selected synchronizer. Each node can choose the Canton networks to join by connecting to the synchronizer for the network. Each node can be configured with custom options such as participant party allocation and synchronizer-specific settings.

In the **Protocol** step, select **Canton** as the core technology for the Chain Infrastructure and provide a name for your deployment.

[![Select Canton protocol](../../../../../assets/docs.kaleido.io/platform/assets/images/canton-select-protocol-6298aaa6a86a165a5b360ac7d903dbe5.png)](https://docs.kaleido.io/platform/assets/files/canton-select-protocol-6298aaa6a86a165a5b360ac7d903dbe5.png/)

### Step 3: Choose Network Type[​](./index.md#step-3-choose-network-type "Direct link to Step 3: Choose Network Type")

Choose a Canton network to work with. The Canton protocol supports many networks to be created. The global [Canton Network](https://www.canton.network/), backed by the [Global Synchronizer](https://www.canton.network/global-synchronizer) and governed by the [Canton Foundation](https://canton.foundation/), is the recommended network to use for maximum access to a large ecosystem of digital assets. In addition, other networks can be launched or joined. The Kaleido platform supports provisioning a Canton node to join an existing network, including the global Canton Network, or launching a new Canton network with their own Canton synchronizer.

[![Choose network type](../../../../../assets/docs.kaleido.io/platform/assets/images/canton-select-network-type-1752a662b6c6adc70cd08f7cb2ff19db.png)](https://docs.kaleido.io/platform/assets/files/canton-select-network-type-1752a662b6c6adc70cd08f7cb2ff19db.png/)

Four network options are available:

| Network Type | Description |
| --- | --- |
| **Canton public** | Provision and connect a validator node to the global Canton Network devnet, testnet, or mainnet. See [Connecting to The Global Synchronizer](../global-synchronizer/index.md). |
| **Canton synchronizer** | Create or connect to a standalone private synchronizer network. See [Creating a Private Canton Synchronizer Network](../private-synchronizer/index.md). |
| **Canton simulation sandbox** | Create or connect to a simulation of the global Canton Network. See [Create a Canton Sandbox](../sandbox/index.md). |
| **Reuse an existing network configuration** | Add nodes to an existing network configuration in the current environment. |

### Step 4: Configure Nodes[​](./index.md#step-4-configure-nodes "Direct link to Step 4: Configure Nodes")

In the **Nodes** step, add the nodes that will participate in the network. The available node types depend on the network type selected in the previous step:

- **Canton public**: A Canton participant node (validator node) will be provisioned and join the target Canton Network (devnet, testnet or mainnet).
- **Canton synchronizer**: A Canton synchronizer node and a Canton participant node will be provisioned to form a private Canton network.
- **Canton simulation sandbox**: A Canton super validator node and a Canton validator node will be provisioned to form a network simulating the global Canton Network, with Canton Coin enabled for transaction traffic control.

Each node type has its own configuration options described in the detailed guides linked above.

### Step 5: Review and Create[​](./index.md#step-5-review-and-create "Direct link to Step 5: Review and Create")

The **Summary** step presents a review of your entire configuration. Verify all settings and click **Create** to provision the Canton Chain Infrastructure.

[![Review and create](../../../../../assets/docs.kaleido.io/platform/assets/images/canton-confirmation-c4924a3928db0f432e888b55878adc41.png)](https://docs.kaleido.io/platform/assets/files/canton-confirmation-c4924a3928db0f432e888b55878adc41.png/)

Once created, the nodes will begin provisioning and connecting to the selected network. You can monitor the status from the Chain Infrastructure dashboard.

### Next Steps[​](./index.md#next-steps "Direct link to Next Steps")

Once your Canton participant node is running, you can start managing parties on the node. See [Party Management](../party-management/index.md) to learn how to view existing parties and allocate new ones.
