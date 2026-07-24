---
title: "Getting started guide"
source: https://docs.kaleido.io/platform/using-the-platform/getting-started/intro
scraped_at: 2026-07-23T15:54:29.645Z
---

# Getting started guide

This guide provides an introduction to the Kaleido platform by creating a simple Web 3.0 solution using **FireFly v2 connectors**, the current generation of Kaleido's Web3 Middleware.

Here we will demonstrate how to deploy, transact and index an [ERC-20](https://ethereum.org/en/developers/docs/standards/tokens/erc-20/) token.

Kaleido's Web3 Middleware generates a custom API for the ERC-20 smart contract, exposing its operations for deployment and transaction invocation. It also provides event streams that capture activity emitted by the contract, and the indexing logic that routes those events to the Digital Assets layer for processing.

Kaleido's Digital Assets collects these contract events and records them in a highly performant, asset-aware data model, building a structured, queryable view of on-chain activity. It will be responsible for:

- listening to events from a deployed smart contract
- invoking off-chain logic that will:
- model the on-chain token as an asset
- update ownership of token value in the data model when certain contract events occur, such as mint and transfer

> **Using FireFly v1.x?** If your stack uses Hyperledger FireFly v1.x middleware, refer to the [FireFly v1.x getting started guide](../firefly-v1-getting-started/deploy-erc20-contract/index.md) for the equivalent walkthrough.

The guide has the following steps:

- [Create and deploy the ERC-20 contract](../create-and-deploy-contract/index.md)
- [Mint and invoke the connector](../invoke-connector/index.md)
- [Index contract activity and model the asset](../index-and-model-assets/index.md)
- [Getting started with Canton](../getting-started-canton/index.md)

Upon completing this guide you will have a solution modeling on-chain activity as assets in the platform.

> **Pre-requisites**
>
> For this guide you need to be a user of the Kaleido platform with sufficient access permissions to the services used. Consult your Kaleido platform administrator if you do not have this access.
>
> **Services**: the following stacks and services must already be provisioned in your environment. If they are not, follow the [Platform setup](../../platform-setup/intro-and-concepts/index.md) guide first:
>
> - A Web3 Middleware stack with a configured EVM connector
> - A Digital Assets stack with an asset manager
> - A workflow engine service
>
> **Resources**: the following must exist within those services before starting. If you have not yet created them, the steps at the bottom of this page will walk you through it:
>
> - A signing key in the key manager
> - An ERC-20 smart contract build in the smart contract manager

## Setting up pre-requisites[​](./index.md#setting-up-pre-requisites "Direct link to Setting up pre-requisites")

### Create a signing key[​](./index.md#create-a-signing-key "Direct link to Create a signing key")

- From the environment dashboard click the **Key management** panel.
- If you have not yet created a key manager, click **Create key manager** and accept the default configuration by clicking **Create**.
- Once the key manager is ready, click **Add keystore**.
- Select **Kaleido HD wallet** from the keystore type options.
- Give the keystore a name and make a note of the recovery passphrase. You will need this if you ever need to regenerate your HD wallet.
- Select **Ethereum** as the protocol to support.
- Click **Add key**, give the key a name, and press **Create**.

### Create an ERC-20 smart contract build[​](./index.md#create-an-erc-20-smart-contract-build "Direct link to Create an ERC-20 smart contract build")

- From the environment dashboard click the **Smart contract management** panel.
- If you have not yet created a contract manager, click **Create contract manager** and accept the default configuration.
- Once the smart contract manager is ready, select **Builds** from the left navigation.
- Click **Create build**.
- In the **Contract type** dropdown select **Fungible: ERC-20**.
- Leave **Premint** at `0`.
- Under **Features** select **Mintable** and **Ownable**.
- Leave all other values at their defaults and click **Next**.
- Optionally give the build a name and a path to group your contracts, then click **Create**.

Your smart contract build is now stored in the smart contract manager. Do not deploy it yet, it will be deployed by the EVM connector in the [first step](../create-and-deploy-contract/index.md) of this guide.
