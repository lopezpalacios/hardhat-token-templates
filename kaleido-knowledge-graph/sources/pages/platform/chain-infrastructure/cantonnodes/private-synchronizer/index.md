---
title: "Creating a Private Canton Synchronizer Network"
source: https://docs.kaleido.io/platform/chain-infrastructure/cantonnodes/private-synchronizer
scraped_at: 2026-07-23T15:53:27.872Z
---

# Creating a Private Canton Synchronizer Network

### Introduction[​](./index.md#introduction "Direct link to Introduction")

A Private Canton Synchronizer Network is a standalone, self-managed network that provides confidential business logic management among a trusted set of entities. Unlike the Global Synchronizer, private synchronizer networks are completely controlled by the participating organizations, offering enhanced privacy, custom governance rules, and tailored network policies.

Private synchronizer networks consist of two main node types:

- **Synchronizer Nodes**: Manage network governance, consensus, and participant onboarding
- **Participant Nodes**: Deploy and interact with DAML contracts on the network

#### Private Network Features[​](./index.md#private-network-features "Direct link to Private Network Features")

Private Canton Synchronizer Networks provide several features that make them ideal for confidential business operations:

- **Enhanced Privacy**: Complete control over data visibility and access controls
- **High throughput**: Traffic on Synchronizer network is not limited by Canton coin / transaction fee

The following steps provide instructions to create and configure a Private Canton Synchronizer Network using the Kaleido Platform.

### Canton Synchronizer Network[​](./index.md#canton-synchronizer-network "Direct link to Canton Synchronizer Network")

The first step to create a synchronizer network is to create a Canton Validator network of type `Synchronizer`. This represents the private network configuration and establishes the foundation for your confidential business network.

[![Configure validator network](../../../../../assets/docs.kaleido.io/platform/assets/images/canton-synchronizer-network-config-1fde260b750127f2e82ec1e3cb201a2e.png)](https://docs.kaleido.io/platform/assets/files/canton-synchronizer-network-config-1fde260b750127f2e82ec1e3cb201a2e.png/)

#### Configuration Options[​](./index.md#configuration-options "Direct link to Configuration Options")

It has the following configuration:

- **Canton Synchronizer network type**: Choose between:
- **Local**: Run local synchronizer and participant nodes for this network
- **Remote**: Connect your participant node running in this environment to a remote synchronizer node
- **Remote Synchronizer endpoint**: Optionally connect the participant nodes in this network to a remote synchronizer using the provided endpoint.

### Canton Synchronizer Node[​](./index.md#canton-synchronizer-node "Direct link to Canton Synchronizer Node")

A Canton Synchronizer Node consists of sequencer and mediator components that are responsible for ordering transactions and routing them to the involved parties while preserving privacy. Synchronizer nodes collectively form a Synchronizer domain (sync domains) that the participant nodes can connect to interact with other connected parties and exercise DAML contracts.

#### Configuration Options[​](./index.md#configuration-options-1 "Direct link to Configuration Options")

The image below shows various configuration options for a synchronizer node in the private network.

[![Configure canton synchronizer node](../../../../../assets/docs.kaleido.io/platform/assets/images/canton-synchronizer-node-config-f826186269c580aacd76d1028896a288.png)](https://docs.kaleido.io/platform/assets/files/canton-synchronizer-node-config-f826186269c580aacd76d1028896a288.png/)

- **Synchronizer network**: Select the previously created synchronizer network. This configures the synchronizer to join and govern that network.
- **KMS service**: Synchronizer nodes hold critical signing keys for network governance operations. These keys can be stored in the Kaleido Key Management Service for secure, structured storage.
- **Connectivity**: Configure network connectivity based on your deployment model (internal, private, or public).

#### Endpoints[​](./index.md#endpoints "Direct link to Endpoints")

Canton Synchronizer nodes expose multiple endpoints to interact with the network governance system:

- **Admin**: A gRPC-based endpoint for administrative operations on the sequencer service.
- **Sequencer**: gRPC-based endpoint for transaction ordering and routing services.
- **Mediator**: gRPC-based endpoint that provides confirmation service.

### Canton Participant Node[​](./index.md#canton-participant-node "Direct link to Canton Participant Node")

A Canton Participant Node represents a business entity on the private synchronizer network and is responsible for deploying DAML contracts and managing the state of these contract instances. Participant nodes can connect and interact with multiple synchronizer networks at once.

#### Configuration Options[​](./index.md#configuration-options-2 "Direct link to Configuration Options")

The image below shows various configuration options for a participant node in the private network.

[![Configure canton participant node](../../../../../assets/docs.kaleido.io/platform/assets/images/canton-participant-node-config-4f669e606c38ee5190c1e1aa9590b59a.png)](https://docs.kaleido.io/platform/assets/files/canton-participant-node-config-4f669e606c38ee5190c1e1aa9590b59a.png/)

- **Synchronizer networks**: Select one or more synchronizer networks. This configures the participant node to register and connect to those synchronizers.
- **Party hint**: Party hint is a human-readable string that is used as an identifier for the party hosted on this node. A new party will be bootstrapped at the time of node creation with a format of `<party-hint>::<node-identifier>`. Party hints are useful to identify an entity during various workflows.
- **KMS service**: Participant nodes hold the signing keys for all the parties hosted on the node. These signing keys can be stored in the Kaleido Key Management Service. This allows all the keys for this node to be stored in a structured format inside a keystore.
- **Connectivity**: Configure network connectivity based on your deployment requirements and network topology.

#### Endpoints[​](./index.md#endpoints-1 "Direct link to Endpoints")

Canton Participant nodes in the private network expose multiple gRPC and HTTPS endpoints to interact with the Canton node:

- **Ledger**: A gRPC-based endpoint that is used to submit transactions to the private network and interact with the state of the ledger in order to create or archive contract instances.
- **Admin**: A gRPC-based endpoint that is useful to perform administrative operations including registering and connecting to synchronizers, uploading DAR files, and inspecting and managing uploaded packages.
- **HTTP-Ledger**: HTTP-based proxy for the Ledger endpoint to perform similar ledger operations over HTTP.
