---
title: "Chain Infrastructure"
source: https://docs.kaleido.io/platform/using-the-platform/platform-setup/create-chain-infrastructure
scraped_at: 2026-07-23T16:09:37.950Z
---

# Chain Infrastructure

The first stack to setup is Chain Infrastructure. Creating a new Chain Infrastructure will create the blockchain network and related services to be able to communicate with that network.

##

### Create a Chain Infrastructure[​](./index.md#create-a-chain-infrastructure "Direct link to Create a Chain Infrastructure")

The dashboard for an environment is the launch point for creating a stack in the platform. When there are no existing stacks, the platform will guide you to create your first. Select **Create Chain Infrastructure** to start the guided experience.

The stack creation guide prompts you for all information needed to provision the services and resources for your blockchain network and nodes. It is designed for straightforward setup with sensible defaults, while exposing advanced configuration options for those with specific protocol-level requirements.

For the benefit of this guide you can provide the following configuration for each step:

1. Select a protocol - **Besu**
2. Name - **besu**
3. How will the blockchain be configured - **Start a new blockchain**
4. Add nodes to participate in the blockchain network - one Hyperledger Besu node
5. Add other services: Check **Create an EVM gateway**
6. Add other services: Leave **Create a block indexer** unchecked (you can [optionally create a block indexer](../../../chain-infrastructure/blockindexers/running-block-indexers/index.md) later)

On the summary step it should detail that creating the Chain Infrastructure will create the following resources:

- a Chain Infrastructure
- a Hyperledger Besu network configuration
- a Hyperledger Besu node
- an EVM gateway

Click **Create** and the platform will co-ordinate the creation of those resources to completion.

Now that we have Chain Infrastructure with a running blockchain network, the next step is to create Web3 Middleware and Digital Assets.
