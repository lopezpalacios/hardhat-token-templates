---
title: "Create a Canton Sandbox"
source: https://docs.kaleido.io/platform/chain-infrastructure/cantonnodes/sandbox
scraped_at: 2026-07-23T16:09:11.250Z
---

# Create a Canton Sandbox

### Introduction[​](./index.md#introduction "Direct link to Introduction")

The Canton Sandbox is a simulation environment that mimics The Global Synchronizer network, providing users with a testing environment before engaging with production networks. This sandbox environment is enabled with Canton Coins and allows users to test their applications, validate DAML contracts, and understand the network behavior in a controlled setting.

The sandbox can be configured in two ways:

- **Local Sandbox**: With a local sandbox, users can run their own super validators and participant nodes connected to those super validators within an environment. Super validator nodes perform governance operations on the network and act as authorizing entities. Super validator nodes are responsible for minting and managing the supply of Canton coins on that network.
- **Remote Sandbox**: With a remote sandbox, users can connect participant nodes to externally managed sandbox networks or configure their super validators to join those networks.

#### Sandbox Network Features[​](./index.md#sandbox-network-features "Direct link to Sandbox Network Features")

The Canton Sandbox provides several features that make it ideal for testing and development:

- **Canton Coin Simulation**: The sandbox includes a simulated Canton Coin system that mimics the economic model of The Global Synchronizer network.
- **Full Network Simulation**: Complete simulation of the network governance, consensus mechanisms, and transaction processing.
- **Migration Support**: Support for testing network upgrades and migrations in a safe environment.
- **Isolated Testing**: Complete isolation from production networks, allowing for safe experimentation.

#### Use Cases[​](./index.md#use-cases "Direct link to Use Cases")

The Canton Sandbox is particularly useful for:

- **Application Development**: Test DAML smart contracts and applications before deploying to production networks.
- **Network Upgrades**: Validate migration procedures and network upgrades in a controlled environment.
- **Integration Testing**: Test integration with Canton networks without affecting production systems.
- **Training and Education**: Learn about Canton network operations in a safe, isolated environment.
- **Proof of Concept**: Demonstrate Canton network capabilities to stakeholders without production costs.

The following steps provide instructions to create and configure a Canton Local Sandbox using the Kaleido Platform.

### Canton Validator Network - Sandbox[​](./index.md#canton-validator-network---sandbox "Direct link to Canton Validator Network - Sandbox")

The first step to create a sandbox environment is to create a Canton Validator network of type `Sandbox`. This represents the sandbox network configuration and selects the first super validator node in this network as the founding node to initialize the network. All other super validator nodes onboard themselves to the network through the founding member.

[![Configure validator network](../../../../../assets/docs.kaleido.io/platform/assets/images/canton-sandbox-network-config-40a8fde6b23556cac8817d1aa17af398.png)](https://docs.kaleido.io/platform/assets/files/canton-sandbox-network-config-40a8fde6b23556cac8817d1aa17af398.png/)

#### Configuration Options[​](./index.md#configuration-options "Direct link to Configuration Options")

It has the following configuration:

- **Sandbox Configuration**: Choose between:
- **Local**: Run a simulation super validator within your environment
- **Remote**: Connect to a remote simulation super validator
- **Migration IDs**: This is an optional field to set a migration schedule for the network at a given timestamp. When no config is provided, a default migration ID `0` is set at the time of creation. Adding migration IDs at future timestamps results in a voting process among the super validators to start the migration at the specified timestamp.
- **Remote Super Validator Endpoint**: (Only for Remote type) Specify the endpoint of the remote simulation super validator

### Canton Super Validator Node[​](./index.md#canton-super-validator-node "Direct link to Canton Super Validator Node")

A Canton Super Validator node is an essential component of the sandbox network that performs governance operations and acts as an authorizing entity for all DAML contracts. In the sandbox environment, super validator nodes are responsible for:

- **Network Governance**: Managing network consensus, migration schedules, and validator onboarding
- **Canton Coin Management**: Minting and managing the supply of Canton coins on the network
- **Transaction Authorization**: Managing topology transactions for the network

The first super validator node created in a sandbox network becomes the **founding node**, which initializes the network. All subsequent super validator nodes onboard themselves to the network through the founding member.

#### Configuration Options[​](./index.md#configuration-options-1 "Direct link to Configuration Options")

The image below shows various configuration options for a super validator node in the sandbox environment.

[![Configure canton super validator node](../../../../../assets/docs.kaleido.io/platform/assets/images/canton-super-validator-node-config-744f30a90ff4c285a0ff4bc20225586c.png)](https://docs.kaleido.io/platform/assets/files/canton-super-validator-node-config-744f30a90ff4c285a0ff4bc20225586c.png/)

- **Validator network**: Select the previously created sandbox validator network. This configures the super validator to join and participate in that sandbox network.
- **Party hint**: A unique identifier for the super validator node within the sandbox network.
- **KMS service**: Super validator nodes also hold signing keys for network governance operations. These keys can be stored in the Kaleido Key Management Service for secure, structured storage.
- **Connectivity**: For local sandboxes, the super validator can use internal connectivity. For remote sandboxes or external connections, select a public connectivity zone to attach a static public IP.

#### Endpoints[​](./index.md#endpoints "Direct link to Endpoints")

Canton Super Validator nodes expose multiple endpoints to interact with the network governance system:

- **Super validator**: HTTP-based endpoint used to onboard other super validators and participant members, and network governance functions.
- **Validator**: HTTP-based endpoint for managing the validator application state, Canton coin operations, and network governance functions.
- **Scan**: HTTP-based endpoint to provide network-level information about Canton coins, ongoing votes, and rounds.
- **Admin**: A gRPC-based endpoint for administrative operations including network governance, participant management, and system configuration.
- **Ledger**: A gRPC-based endpoint that is used to submit transactions to the Canton network and interact with the state of the ledger in order to create or archive contract instances.
- **HTTP-Ledger**: HTTP-based proxy for the Ledger endpoint to perform similar ledger operations over HTTP.

### Canton Participant Node[​](./index.md#canton-participant-node "Direct link to Canton Participant Node")

A Canton participant node (also known as a validator node) represents an entity on the sandbox network and is responsible for deploying DAML contracts and managing the state of these contract instances, signing and submitting transactions on behalf of a party hosted on the participant.

In the sandbox environment, participant nodes can interact with the simulation network just like they would with The Global Synchronizer, allowing you to test your applications and smart contracts before deploying to production networks.

#### Configuration Options[​](./index.md#configuration-options-2 "Direct link to Configuration Options")

The image below shows various configuration options for a participant node in the sandbox environment.

[![Configure canton participant node](../../../../../assets/docs.kaleido.io/platform/assets/images/canton-validator-node-config-5632833796d24941d0cfe3edcc470e9d.png)](https://docs.kaleido.io/platform/assets/files/canton-validator-node-config-5632833796d24941d0cfe3edcc470e9d.png/)

- **Validator network**: Select the previously created sandbox validator network. This configures the node to join that sandbox network.
- **Party hint**: Party hint is a human-readable string that is used as an identifier for the party hosted on this node. A new party will be bootstrapped at the time of node creation with a format of `<party-hint>::<node-identifier>`. Party hints are useful to identify an entity during various workflows.
- **KMS service**: Participant nodes hold the signing keys for all the parties hosted on the node. These signing keys can be stored in the Kaleido Key Management Service. This allows all the keys for this node to be stored in a structured format inside a keystore.
- **Connectivity**: For local sandboxes, the node can use internal connectivity. For remote sandboxes, select a public connectivity zone to attach a static public IP to the node or select from a pre-existing IP reservation.
- **Onboarding Secret**: (Optional) A unique string provided for initial onboarding to the sandbox network.

#### Endpoints[​](./index.md#endpoints-1 "Direct link to Endpoints")

Canton Participant nodes in the sandbox environment expose multiple gRPC and HTTPS endpoints to interact with the Canton node. This section covers information about those endpoints and some examples.

- **Ledger**: A gRPC-based endpoint that is used to submit transactions to the sandbox network and interact with the state of the ledger in order to create or archive contract instances.
- **Admin**: A gRPC-based endpoint that is useful to perform administrative operations including registering and connecting to synchronizers, uploading DAR files, and inspecting and managing uploaded packages.
- **HTTP-Ledger**: HTTP-based proxy for the Ledger endpoint to perform similar ledger operations over HTTP.
- **Validator**: HTTP-based endpoint useful to manage the state of the validator application and Canton coin transactions and management.
