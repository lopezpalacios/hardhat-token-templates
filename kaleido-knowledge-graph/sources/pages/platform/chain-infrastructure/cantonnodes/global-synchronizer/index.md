---
title: "Connecting to The Global Synchronizer"
source: https://docs.kaleido.io/platform/chain-infrastructure/cantonnodes/global-synchronizer
scraped_at: 2026-07-23T16:09:10.330Z
---

# Connecting to The Global Synchronizer

### Introduction[​](./index.md#introduction "Direct link to Introduction")

The Canton Global Synchronizer is a decentralized synchronization domain managed by a set of Super Validators. The Global Synchronizer acts as a global point of reference and enables interoperability across diverse applications and infrastructures while preserving privacy, scalability, and decentralization. It allows cross-domain transactions and acts as a bridge between multiple centralized synchronizers and ensures that the transactions are atomic, consistent, and verifiable.

The Global Synchronizer network uses Canton Coins to limit the amount of traffic sent from a participant node. This helps prevent excessive load on the synchronizer by one malicious entity from overloading the system.

The following steps provide instructions to connect a node to The Global Synchronizer using the Kaleido Platform.

> This guide assumes that IP addresses have already been allow-listed and added to an IP Pool for the required Global Synchronizer Foundation. The participant node will not be able to connect to The Global Synchronizer network until the public IP attached to this node has been added to the allow list.

### Canton Validator Network - Global[​](./index.md#canton-validator-network---global "Direct link to Canton Validator Network - Global")

The first step to create a validator node connected to The Global Synchronizer is to create a Canton Validator network that represents the network configuration. The network configuration determines the network this node will connect to and the super validators to interact with.

[![Configure validator network](../../../../../assets/docs.kaleido.io/platform/assets/images/canton-validator-network-config-bf0004a360ad1a0abbcb5076e042965a.png)](https://docs.kaleido.io/platform/assets/files/canton-validator-network-config-bf0004a360ad1a0abbcb5076e042965a.png/)

It requires the following configuration:

- **Canton Network type**: Select the Global Synchronizer network that nodes in this network should connect to. `DevNet`, `TestNet`, and `MainNet` are the three well-known Global Synchronizers managed by the Global Synchronizer Foundation.
- **Remote Super Validator Endpoint**: Select a remote super validator that the nodes in this network should connect to access the network.

### Canton Participant Node[​](./index.md#canton-participant-node "Direct link to Canton Participant Node")

A Canton participant node (also known as a validator node) represents an entity on the network and is responsible for deploying DAML contracts and managing the state of these contract instances, signing and submitting transactions on behalf of a party hosted on the participant.

As mentioned before, participant nodes earn a fraction of the Canton coins by staying active on the network. These Canton coins can then be used to send traffic to the network by burning some amount of the coins. Each participant node maintains a view of the ledger which tracks changes to the state for parties hosted on the node.

#### Configuration Options[​](./index.md#configuration-options "Direct link to Configuration Options")

The image below shows various configuration options for a participant node.

[![Configure canton participant node](../../../../../assets/docs.kaleido.io/platform/assets/images/canton-validator-node-config-5632833796d24941d0cfe3edcc470e9d.png)](https://docs.kaleido.io/platform/assets/files/canton-validator-node-config-5632833796d24941d0cfe3edcc470e9d.png/)

- **Validator network**: Select the previously created validator network. This configures the node to join that network.
- **Party hint**: Party hint is a human-readable string that is used as an identifier for the party hosted on this node. A new party will be bootstrapped at the time of node creation with a format of `<party-hint>::<node-identifier>`. Party hints are useful to identify an entity during various workflows.
- **KMS service**: Participant nodes hold the signing keys for all the parties hosted on the node. These signing keys can be stored in the Kaleido Key Management Service. This allows all the keys for this node to be stored in a structured format inside a keystore.
- **Connectivity**: To connect to The Global Synchronizer, the node requires an allow-listed IP address. Select a public connectivity zone to attach a static public IP to the node or select from a pre-existing IP reservation.
- **Onboarding Secret**: It is a unique string provided to the node operators for initial onboarding to the TestNet and MainNet.

#### Endpoints[​](./index.md#endpoints "Direct link to Endpoints")

Canton Participant nodes expose multiple gRPC and HTTPS endpoints to interact with the Canton node. This section covers information about those endpoints and some examples.

- **Ledger**: A gRPC-based endpoint that is used to submit transactions to the Canton network and interact with the state of the ledger in order to create or archive contract instances.
- **Admin**: A gRPC-based endpoint that is useful to perform administrative operations including registering and connecting to synchronizers, uploading DAR files, and inspecting and managing uploaded packages.
- **HTTP-Ledger**: HTTP-based proxy for the Ledger endpoint to perform similar ledger operations over HTTP.
- **Validator**: HTTP-based endpoint useful to manage the state of the validator application and Canton coin transactions and management.
