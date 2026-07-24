---
title: "Setting up the Kaleido platform"
source: https://docs.kaleido.io/platform/using-the-platform/platform-setup/intro-and-concepts
scraped_at: 2026-07-23T15:54:32.000Z
---

# Setting up the Kaleido platform

This setup guide creates the minimal set of resources needed to start developing Web 3.0 use cases on the Kaleido platform using the integrated products and tools.

This guide uses **Hyperledger Besu** as the example blockchain protocol, however the Kaleido platform supports additional EVM-compatible networks as well as non-EVM protocols, and the same platform constructs (environments, stacks, network configurations, and services) apply across all of them.

Typically a similar set of resources would have already been created as part of provisioning the platform. The following steps can serve as a helpful guide when creating resources in a different environment or account in the platform:

- [Create Chain Infrastructure](../create-chain-infrastructure/index.md)
- [Create Web3 Middleware](../create-web3/index.md)
- [Create Digital Assets](../create_digital_assets/index.md)

> **Pre-requisites**
>
> For this guide you need to be a user of the Kaleido platform with **administrator** access to the account where resources are to be created. Consult with your Kaleido platform administrator(s) if you do not have this access.

**Programmatic alternatives**

Everything covered in this guide can also be managed programmatically. The [Platform API](../../developers/api-reference/index.md) provides full REST endpoints for the complete lifecycle of environments, services, and runtimes. The [Terraform provider](../../developers/terraform/index.md) enables infrastructure-as-code management of all Kaleido resources. The steps below describe creation through the platform UI.

Before progressing there are several Kaleido platform concepts that are valuable in understanding.

##

### Environments[​](./index.md#environments "Direct link to Environments")

[Environments](../../../kaleido-platform/key-concepts/environments/index.md) allow you to group different resources in a single logical deployment. All resources created in the platform need to be created in an environment.

When the Kaleido platform account does not yet have an environment, you can create the first by clicking the **Create environment** button on the account dashboard. Alternatively if you are already viewing a resource in the scope of an existing environment, you can create a new one using the environment selector from the global navigation header and select the **Add a new environment** option. An environment must have a unique name within the account that it is being created in.

Give the environment a name, for example **kaleido-guides**, and click **Create**.

### Stacks[​](./index.md#stacks "Direct link to Stacks")

A [stack](../../../kaleido-platform/key-concepts/stacks/index.md) is a collection of services within one of the three Kaleido product categories: **Chain Infrastructure**, **Web3 Middleware**, or **Digital Assets**. Stacks provide guidance around the optimal relationships and architecture of services for a specific use case, business unit, or chain connection. They also serve as a unit of access control, granting a group of users or applications full access to all services within the stack at once.

When creating a stack, the platform provides a guided experience to help determine the full set of resources that need to be created. The setup guide will walk through the stack creation process for all three Kaleido products.

### Network configurations[​](./index.md#network-configurations "Direct link to Network configurations")

[Network configurations](../../../kaleido-platform/key-concepts/networks/index.md) provide an anchor object for services that need to communicate together, and allow them to discover other services they need communicate with.

In practice, this most commonly represents a blockchain network. the network configuration holds the shared chain parameters (such as chain ID and genesis configuration) that all nodes in that network must agree on, and nodes attached to the same network configuration are guaranteed to share a consistent setup.

A **Hyperledger Besu network configuration** will need to be created for our blockchain node(s) to connect to.

### Services[​](./index.md#services "Direct link to Services")

All components of the Kaleido platform are defined as [Services](../../../kaleido-platform/key-concepts/services/index.md), they are the core constructs of the platform. The creation of each stack will trigger the creation of the following services.

Chain Infrastructure:

- **EVM gateway** - To expose a gateway endpoint to the blockchain network so that other services can connect to it
- At least one **Hyperledger Besu node** - To run a Hyperledger Besu blockchain where the smart contracts will be deployed
- (optionally)**Block indexer** - To provide a visual indexed view of the activity on the blockchain network

Web3 Middleware:

- **FireFly v2 connectors** - To connect business systems to EVM and non-EVM blockchain ecosystems, orchestrating transaction submission through a reliable pipeline (prepare, sign, submit, finality) and streaming chain events to applications
- **Workflow engine** - To orchestrate transactions and events with policy decisions, custom code, and system integrations into rich automated workflows, including multi-party approval, KYC/AML checks, and inbound event-driven processing
- **Hyperledger FireFly v1.x** - The original Web3 orchestration engine comprising the FireFly application layer, a transaction manager for robust transaction management, and a private data manager for secure off-chain data storage and transfer
- **Key manager** - For the creation and management of keys used for signing transactions
- **Smart contract manager** - To develop and manage smart contracts that will be deployed to the blockchain

Digital Assets:

- **Tokenization** - To model, track and manage the full lifecycle of digital assets, providing a structured off-chain data model, automated blockchain event indexing, policy enforcement, and custom reporting.
- **Custody** - To manage segregated and omnibus wallets across the organizational heirarchy with programmable policy and compliance enforecement baked in. Map to a variety of keystores including leading HSM providers.
