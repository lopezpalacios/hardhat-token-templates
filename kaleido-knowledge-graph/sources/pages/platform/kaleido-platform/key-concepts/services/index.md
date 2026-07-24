---
title: "Services"
source: https://docs.kaleido.io/platform/kaleido-platform/key-concepts/services
scraped_at: 2026-07-23T15:54:16.957Z
---

# Services

Each capability of the Kaleido platform is made available as a service.

This includes all functionality in the following products:

- Kaleido Digital Assets
- Kaleido Web3 Middleware
- Kaleido Chain Infrastructure

This consistency allows the Kaleido platform to provide a security and administration model that is unified across all the capabilities of the platform.

It also allows the linking together of services with [bindings](./index.md#bindings) such that combinations of services can be used together without needing to configure the technical linkage between components directly.

## Services in the Kaleido platform[​](./index.md#services-in-the-kaleido-platform "Direct link to Services in the Kaleido platform")

### Digital Assets[​](./index.md#digital-assets "Direct link to Digital Assets")

| Service | Description | Service endpoints |
| --- | --- | --- |
| [Asset managers](../../../digital-assets/tokenization/overview/index.md) | Create and manage tokenized asset models, smart contract lifecycle, policies, tasks, and automations. | rest + ws: `/api/v1` |
| [Custody (Wallet managers)](../../../digital-assets/custody/overview/index.md) | Manage digital asset holdings across wallets, accounts, pools, and omnibus structures. | rest: `/api/v1` |

### Web3 Middleware[​](./index.md#web3-middleware "Direct link to Web3 Middleware")

| Service | Description | Service endpoints |
| --- | --- | --- |
| [Key managers](../../../web3-middleware/key-management/introduction/index.md) | Integration, transaction signing, and security policy management for cryptographic key stores. | rest: `/api/v1` |
| [Smart contract managers](../../../web3-middleware/smart-contract-management/smartcontractmanagement-overview/index.md) | Build and deploy smart contracts from your DevOps pipeline. Link on-chain compiled builds back to original source code. | rest: `/api/v1` |
| [Workflow engine](../../../web3-middleware/workflowengine/index.md) | Orchestrates complex transaction and event workflows across blockchains and off-chain systems. | rest + ws: `/api/v1` |
| [EVM connector](../../../web3-middleware/firefly-v2-connectors/evm/index.md) | Reliable transaction submission and event streaming for EVM-compatible blockchains (Ethereum, Besu, L2s). | rest + ws: `/api/v1` |
| [Bitcoin connector](../../../web3-middleware/firefly-v2-connectors/btc/index.md) | Transaction assembly, fee calculation, signing, submission, and confirmation management for Bitcoin UTXO-based transactions. | rest + ws: `/api/v1` |
| [Canton connector](../../../web3-middleware/firefly-v2-connectors/canton/index.md) | Interact with Canton networks via HTTP APIs and event streams, supporting direct and interactive (external) signing submission flows. | rest + ws: `/api/v1` |
| [Kafka connector](../../../web3-middleware/firefly-v2-connectors/kafka/index.md) | Bridges workflow engine event streams to Apache Kafka topics. | — |
| [Hosted providers](../../../web3-middleware/hosted-providers/overview/index.md) | Run custom event-handler microservices on the platform. Comprised of an artifact registry, provider proxy, and individual provider services. | rest: `/api/v1` |
| [Hyperledger FireFly](../../../web3-middleware/hyperledger-firefly-v1/firefly/firefly-intro/index.md) | Enterprise-grade Web3 middleware. Each service is a separate FireFly namespace providing an isolated data zone, event bus, and multi-party API. | rest + ws: `/api/v1` |
| [Transaction managers](../../../web3-middleware/hyperledger-firefly-v1/transactionmanagers/overview/index.md) | Enterprise transaction management engine for reliable submission of blockchain transactions and event detection. Runs as the transaction backend for a FireFly namespace. | rest: `/` |
| [Private data managers](../../../web3-middleware/hyperledger-firefly-v1/privatedatamanager/privatedata/index.md) | Off-chain data distribution service for sharing data between multi-party Hyperledger FireFly organisations. | rest: `/api/v1` |

### Chain Infrastructure[​](./index.md#chain-infrastructure "Direct link to Chain Infrastructure")

| Service | Description | Service endpoints |
| --- | --- | --- |
| [EVM gateways](../../../chain-infrastructure/evmgateways/overview/index.md) | Gateway and firewall to EVM networks. Provides load-balanced JSON-RPC, WebSocket, and GraphQL endpoints with fine-grained access control. | `jsonrpc``jsonrpcws``graphql` |
| [Block indexers](../../../chain-infrastructure/blockindexers/running-block-indexers/index.md) | Enterprise-grade block, transaction, and event indexer. Provides API and UI endpoints for querying and exploring historical chain data. | rest: `/api/v1``ui` |
| [Besu nodes](../../../chain-infrastructure/besunodes/running-nodes/index.md) | Hyperledger Besu blockchain node for building private and consortium EVM blockchain networks. | `jsonrpc``jsonrpcws``graphql` |
| [Canton nodes](../../../chain-infrastructure/cantonnodes/overview/index.md) | Canton participant node for connecting to Canton networks and synchronisers, including the Canton Network Global Synchroniser. | rest: `/api/v1`Ledger API (gRPC) |
| [IPFS nodes](../../../chain-infrastructure/ipfsnodes/overview/index.md) | InterPlanetary File System node for decentralised off-chain storage of NFT artifacts and other data. | `gateway``api` |

## Service to runtime mapping[​](./index.md#service-to-runtime-mapping "Direct link to Service to runtime mapping")

Services are bound to [Runtimes](../runtimes/index.md) using one of the following models:

- Each service instance has an individual runtime. Examples:
- Blockchain nodes
- Blockchain transaction managers
- Multiple services within an environment can optionally share the same runtime. Examples:
- Hyperledger FireFly namespaces
- Asset managers

The following services are available in the platform:

| Service | Runtime tenancy |
| --- | --- |
| Key manager | Many:1 |
| Workflow engine | Many:1 |
| Hyperledger FireFly | Many:1 |
| Asset manager | Many:1 |
| Wallet manager | Many:1 |
| Contract manager | 1:1 |
| Transaction manager | 1:1 |
| Private data manager | 1:1 |
| EVM connector | 1:1 |
| Bitcoin connector | 1:1 |
| Canton connector | 1:1 |
| Kafka connector | 1:1 |
| Hosted provider | 1:1 |
| Block indexer | 1:1 |
| EVM gateway | 1:1 |
| Besu node | 1:1 |
| Canton node | 1:1 |
| IPFS node | 1:1 |

## Service data isolation[​](./index.md#service-data-isolation "Direct link to Service data isolation")

As well as providing a unique security context, each service is configured with separate isolated data storage.

Where state is stored in an SQL Database for example, each service instance will be allocated a separate database, within the Relational Database Management System (RDBMS) configured on the [instance](../instances/index.md).

This is true even when services share the same runtime.

## Endpoints[​](./index.md#endpoints "Direct link to Endpoints")

External network connectivity into services is exposed through a secure API Gateway tier, which applies access control based on **endpoints**. Every HTTP and WebSocket request made to a service comes through a dedicated endpoint for that service instance. Endpoints are a combination of a hostname and a path, as described below.

Routing to the correct internal path on the correct runtime, with the correct verified authentication, occurs within the secure mutual-TLS secured networking of the instance.

### Services with multiple endpoints[​](./index.md#services-with-multiple-endpoints "Direct link to Services with multiple endpoints")

Some services might have multiple endpoints. For example an EVM Gateway service has the following endpoints to route to the bank of Blockchain nodes it workload balances against:

- A `jsonrpc` endpoint for JSON/RPC commands over HTTPS
- A `jsonrpcws` endpoint for JSON/RPC commands and notifications over WebSockets
- A `graphql` endpoint for GraphQL commands over HTTPS

Each service documents its own individual endpoints, based on the individual characteristics of the service runtime and tenancy model.

> Most endpoints support a single protocol such as HTTPS or WebSockets, but some endpoints such as Hyperledger FireFly might allow you to use both protocols on a single endpoint.

### Path based routing to endpoints[​](./index.md#path-based-routing-to-endpoints "Direct link to Path based routing to endpoints")

Service API endpoints can be addressed on the account hostname, at a path that uniquely targets the environment, service and endpoint combination.

For example the below endpoint URL addresses the `rest` endpoint of `service1`, in `env1`,

- `account1.myassetplatform.kaleido.cloud/endpoint/env1/service1/rest`

> Note that a name or ID can be used for each segment of the path, except the hostname itself that must be chosen explicitly when configuring the account.

### Endpoint hostnames[​](./index.md#endpoint-hostnames "Direct link to Endpoint hostnames")

Alternatively when configuring a service, a unique hostname can be bound to each of the endpoints of that service. These dedicated hostnames work *in addition* to the path-based routing described above.

For example the above long path could be replaced with the following by binding the hostname `service1-rest` to the `rest` endpoint of `service1`:

- `service1-rest.myassetplatform.kaleido.cloud`

When using service endpoint hostnames, you can optionaly configure them to enforce mTLS for requests coming into the platform on that hostname. Requests must present a valid SSL certificate that must be signed by one of the [endpoint mTLS (CA) certificates](../endpoint-mtls-certificates/index.md) configured for the owning account.

> Service hostnames are enforced as unique across the [instance](../instances/index.md). As such, it is not possible to inform you of the reason for a clash in the case that clash occurs with an account other than the one you are operating in.

## Bindings[​](./index.md#bindings "Direct link to Bindings")

Bindings are used to link together resources owned by the same [account](../accounts/index.md) within an [environment](../environments/index.md).

Some services require other services in order to perform their task, such as:

- Hyperledger FireFly namespaces require a transaction manager

Other services require a [network configuration](../networks/index.md) to perform their task, such as:

- Hyperledger Besu nodes require a Besu blockchain network configuration

Some services have optional bindings, such as:

- Block indexers can optionally be bound to an individual Besu node, or an EVM gateway, or a remote JSON/RPC endpoint configured manually.

These static linkages are performed when configuring the services.

Once bound a dependent service cannot be deleted, until the binding is removed.

> Admin access is required on both services when performing a static binding. Once bound, the service might be indirectly routed requests from the service it is bound to, originating in application connections that do not have direct access to the endpoints of that service itself.

See documentation of the individual service you are using for details of the bindings it supports, and the security considerations unique to those bindings.

### Dynamic bindings[​](./index.md#dynamic-bindings "Direct link to Dynamic bindings")

Some services such as the smart contract manager service, allow you to dynamically communicate with multiple services in the same account by specifying the name/ID of the service in API calls.

In these cases where a dynamic binding approach is used, the original API authentication context is re-verified by the API gateway between the two services.

As such the application connection must be explicitly granted access to *both* services to perform the requested action.

#### Dynamic bindings and fine grained permissions[​](./index.md#dynamic-bindings-and-fine-grained-permissions "Direct link to Dynamic bindings and fine grained permissions")

In cases where it is not desirable to grant an application complete access to a dynamically bound service, it is possible to specify fine grained API access for that dynamic binding. In many cases, the necessary fine grained rules to be specified are obvious from usage intent.

Take for example the case of the asset manager service dynamically binding to a FireFly service due to the usage of a FireFly request step in an asset manager task. The fine grained permissions necessary on the firefly service can be easily deduced from the intended usage of the FireFly request steps because the configuration of that step includes `path` and `verb` which should be used to construct the API access rules in the fine-grained API access permission.

In the case of the contract manager service dynamically binding to a FireFly service to perform actions, the following fine grained permissions are necessary to grant an application permission to create actions to deploy contracts, create contract APIs and create contract listeners within the FireFly service.

```
[  {    "actions": ["GET", "POST"],    "resource": {      "matches": "/api/v1/contracts/**"    }  },  {    "actions": ["GET", "POST"],    "resource": {      "matches": "/api/v1/apis"    }  },  {    "actions": ["GET"],    "resource": {      "matches": "/api/v1/apis/*"    }  },  {    "actions": ["GET", "POST"],    "resource": {      "matches": "/api/v1/listeners"    }  },  {    "actions": ["GET"],    "resource": {      "matches": "/api/v1/listeners/*"    }  },  {    "actions": ["GET"],    "resource": {      "matches": "/api/v1/status"    }  },  {    "actions": ["POST"],    "resource": {      "matches": "/api/v1/verifiers/resolve"    }  },  {    "actions": ["GET"],    "resource": {      "matches": "/api/v1/operations/*"    }  }]
```

## File sets[​](./index.md#file-sets "Direct link to File sets")

Some services require binary files as part of their configuration, such as x509 certificates, or large JSON/YAML configuration files to be passed directly down to the service for verification.

These are managed as file sets and stored separately to the main configuration of the service. The files are individually encrypted.

## Credential sets[​](./index.md#credential-sets "Direct link to Credential sets")

Credentials such as usernames and passwords, or API Keys, required to integrate with external systems are also stored and encrypted separately to the main configuration of the service.
