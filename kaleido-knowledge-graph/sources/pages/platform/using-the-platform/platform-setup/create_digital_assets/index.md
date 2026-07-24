---
title: "Digital Assets"
source: https://docs.kaleido.io/platform/using-the-platform/platform-setup/create_digital_assets
scraped_at: 2026-07-23T15:54:31.223Z
---

# Digital Assets

Now that we have Chain Infrastructure and Web3 Middleware, the final step is to create the Digital Assets stacks that will model, track, and manage digital assets on the blockchain network.

Digital Assets includes two product offerings:

- [Tokenization](../../../digital-assets/tokenization/overview/index.md) — to model, track and manage the full lifecycle of digital assets, providing a structured off-chain data model, automated blockchain event indexing, policy enforcement, and custom reporting.
- [Custody](../../../digital-assets/custody/overview/index.md) — to manage digital asset holdings through a curated API covering asset definitions, wallet identities, accounts, operations, and transfers, including omnibus wallet structures for managing pooled assets at scale.

## Create a Tokenization stack[​](./index.md#create-a-tokenization-stack "Direct link to Create a Tokenization stack")

Select **Create Digital Assets** then **Tokenization** to start the guided experience. The stack creation guide prompts you for all information needed to provision the services and resources for your Tokenization stack.

For the benefit of this guide you can provide the following configuration for each step:

1. Name - **tokenization**
2. Asset manager name - **tokenization-asset-manager**

On the summary step it should detail that creating the Tokenization stack will create the following resources:

- an Asset manager

Click **Create** and the platform will co-ordinate the creation of those resources to completion.

## Create a Custody stack[​](./index.md#create-a-custody-stack "Direct link to Create a Custody stack")

Select **Create Digital Assets** then **Custody** to start the guided experience. The stack creation guide prompts you for all information needed to provision the services and resources for your Custody stack. The Custody stack leverages the data model of a Tokenization stack to onboard assets, track balances, detect operations - so you will be prompted to select the Tokenization stack within this flow to define that linkage.

For the benefit of this guide you can provide the following configuration for each step:

1. Name - **custody**
2. Wallet manager name - **custody-wallet-manager**
3. Select a tokenization stack - **tokenization** (select previously created Tokenization stack)

On the summary step it should detail that creating the Custody stack will create the following resources:

- a Wallet manager

Click **Create** and the platform will co-ordinate the creation of those resources to completion.

## Create the contract manager[​](./index.md#create-the-contract-manager "Direct link to Create the contract manager")

A contract manager is needed to build, compile, and deploy smart contracts to the blockchain network.

To create a contract manager, navigate to **Environment resources**, then **Services** and **Create service**, select the **Contract manager** service type, provide a name, for example **contracts**, and click **Create**.

We now have the full stack of Chain Infrastructure, Web3 Middleware, Digital Assets, and platform tool services needed for building a Web 3.0 solution. Explore the [Getting started guide](../../getting-started/intro/index.md) to start building such a solution using the Kaleido platform.
