---
title: "Overview"
source: https://docs.kaleido.io/platform/chain-infrastructure/cantonnodes/overview
scraped_at: 2026-07-23T15:53:27.284Z
---

# Overview

### Introduction[​](./index.md#introduction "Direct link to Introduction")

Canton is a privacy-preserving, decentralized blockchain interoperability protocol designed for multi-party workflows and digital asset management. Built for enterprise-grade performance and scalability, it powers the Digital Asset Platform, enabling participants to securely share data across distributed ledgers while maintaining strict control over visibility and access.

Canton supports a variety of deployment topologies tailored to different application requirements. A single participant node can connect to multiple synchronizers, enabling:

- Interoperability across domains
- Scalable multi-ledger workflows
- Custom trust and privacy configurations per synchronizer

This modular architecture allows organizations to build scalable and secure ecosystems while preserving data locality and compliance.

### Core Concepts[​](./index.md#core-concepts "Direct link to Core Concepts")

#### Synchronizer[​](./index.md#synchronizer "Direct link to Synchronizer")

A synchronizer (formerly Domains) orchestrates and orders the transactions across all connected participants and provides a shared infrastructure for interaction and coordination among multiple participants. It is responsible for ordering all the events and broadcasting those events to the parties involved in a confidential manner. Multiple Synchronizer nodes interact with one another either through BFT mechanism or centralized backend to form a Synchronizer. Synchronizers can be of two types: Global (Public Synchronizer) and Private Synchronizer. Based on the use case, participant nodes can be configured to connect to one Public Synchronizer and one or more Private Synchronizers. The following table illustrates the key differences between these Synchronizers:

|  | Private Synchronizer | Global Synchronizer |
| --- | --- | --- |
| Consensus management | Consensus is managed by one or more synchronizer nodes and could be centralized or decentralized | Consensus is managed by one or more super validator nodes in a decentralized way through BFT |
| Scalability | Designed for low throughput usage, suitable for cross-domain workflows | Designed for high throughput within a trusted environment |
| Access control | Accessible to trusted set of parties / applications for confidential workflows | Publicly accessible to authorized participants and their applications across organizations, enabling cross-domain workflows. |
| Usage control | Synchronizer usage is not controlled since it is managed / used by a closed set of applications | Synchronizer usage is controlled by Canton coin to prevent overload by malicious applications |
| Use case | Useful when interacting with a closed set of trusted parties / applications | Useful when interacting with a broad set of parties / applications in a trustless manner and to bridge between multiple private synchronizers |

#### Participant node[​](./index.md#participant-node "Direct link to Participant node")

A participant node (also known as a validator node) represents an entity on the network. It is the one that hosts DAML applications, manages the state of contracts, performs admin operations, and signs and submits transactions on behalf of the parties. Each node holds a signing key that is used to sign and submit transactions for the parties hosted on that node. To learn how to manage parties on a participant node, including both local parties and external parties, see [Party Management](../party-management/index.md).

A participant node can join multiple Canton network by connecting to their synchronizer. However, if a synchronizer enables traffic control with Canton Coins, then the participant node also needs to have the Canton Coin application deployed accordingly to properly function. A participant node can only be connected to one Canton network, via the synchronizer, that enables Canton Coins.

#### Super validator node[​](./index.md#super-validator-node "Direct link to Super validator node")

A Super Validator Node functions similarly to a participant node by hosting parties and signing transactions on the global synchronizer network. In addition to these responsibilities, super validators also play a key role in governing the global synchronizer, including approving topology changes, onboarding participants, and maintaining trust in the network.

#### Synchronizer Node[​](./index.md#synchronizer-node "Direct link to Synchronizer Node")

A Synchronizer Node in a Private Synchronizer provides the coordination, ordering, and confidentiality mechanisms required to execute workflows among a set of trusted entities. It acts as the shared infrastructure for securely transmitting and deterministically ordering transactions between participant nodes that belong to a closed, controlled network.

### Using Canton on Kaleido[​](./index.md#using-canton-on-kaleido "Direct link to Using Canton on Kaleido")

Canton provides a wide range of flexible topologies that can be tailored to fit specific use case requirements. Kaleido's user interface offers a clean and intuitive experience for deploying and managing various Canton components to form the desired network architecture.

To learn how to create a Canton Chain Infrastructure through the Kaleido UI, see the [Getting Started](../getting-started/index.md) guide.

[![Supported topologies for Canton](../../../../../assets/docs.kaleido.io/platform/assets/images/canton-topologies-b3c54d11f4804a6dffe63a94167a1b6b.png)](https://docs.kaleido.io/platform/assets/files/canton-topologies-b3c54d11f4804a6dffe63a94167a1b6b.png/)

Some of the common topologies that can be achieved are:

- **Connect to the Global Synchronizer**: One of the most common topologies that users might want to achieve is to connect a participant node to one of the global synchronizer networks, i.e., DevNet, TestNet, or MainNet. The Global Synchronizer Foundation runs and manages these global synchronizer networks in a decentralized way through a set of super validator providers for those networks. All network governance operations are orchestrated by the Global Synchronizer Foundation. Users willing to connect to one of these networks run a participant node (also known as a validator node) which connects to one of these super validator nodes. Kaleido users can easily deploy infrastructure using the Kaleido platform using these [instructions](../global-synchronizer/index.md) and start interacting with the global synchronizer network. Currently, Kaleido does not support provisioning of Super Validator nodes for the Global Synchronizer networks.
- **Create a Sandbox**: Users who wish to test / validate their application before engaging with one of the Global Synchronizer networks have the option to provision their own instance of the Canton Synchronizer network. This sandbox environment mimics the Global Synchronizer network and is enabled with Canton coin. Users can follow the [instructions](../sandbox/index.md) to use the Kaleido platform to:

- Start a Sandbox Synchronizer and super validator nodes to manage the network governance.
- Join another Sandbox Synchronizer just as with a participant node or be a part in managing the consensus with managed super validators.
- **Create a Synchronizer Network**: In addition to connecting to the Global Synchronizer, participant nodes can connect to one or more synchronizer networks to manage confidential business logic among a trusted set of entities. Use these [instructions](../private-synchronizer/index.md) to connect a participant node to one or more private synchronizers.
