---
title: "Platform APIs"
source: https://docs.kaleido.io/platform/developer-reference/api-reference
scraped_at: 2026-07-23T16:09:15.117Z
---

# Platform APIs

The Kaleido platform exposes three distinct categories of programmable interfaces:

- **Platform API** — manages the lifecycle of accounts, environments, services, and access control
- **Service APIs** — the REST/WebSocket/JSON-RPC APIs exposed by each individual service
- **Service handler interfaces** — extension-point APIs implemented by your own code to plug custom signing, transaction, and event-handling logic into platform services

## Platform API[​](./index.md#platform-api "Direct link to Platform API")

The Platform API is a REST API that covers all administrative operations across the platform. Use it to automate environment provisioning, service configuration, access management, and monitoring without using the console UI.

Key resource areas include:

| Resource area | Description |
| --- | --- |
| Accounts & environments | Create and manage accounts, environments, runtimes, and network configurations |
| Services | Create, configure, bind, start, stop, and delete service instances |
| Access management | Manage users, groups, applications, API keys, identity providers, and service access policies |
| Endpoint hostnames | Configure dedicated hostnames and mTLS certificates for service endpoints |
| File & credential sets | Upload configuration files and credentials used by service runtimes |

The full OpenAPI specification is available at [https://{account-hostname}/api/v1/index.html](../../using-the-platform/developers/api-reference/index.md), or accessible from the platform UI via the **i** button in the top-right corner of the console.

![Platform API](../../../../assets/docs.kaleido.io/platform/assets/images/api-reference-f277c9532a9eca3ab5b84f2fd9bab826.png)

To discover all service endpoints and their URLs programmatically, issue a `GET` request to:

```
/api/v1/environments/{environment-id}/services
```

See [API gateway](../../kaleido-platform/apigateway/index.md) for details on authentication, authorisation, and routing.

## Service APIs[​](./index.md#service-apis "Direct link to Service APIs")

Each service exposes its own API surface via the platform's API gateway. The endpoint type and base path vary by service.

### Digital Assets[​](./index.md#digital-assets "Direct link to Digital Assets")

| Service | Endpoint type | Base path | Documentation |
| --- | --- | --- | --- |
| Asset manager | REST + WebSocket | `/api/v1` | [Digital Assets — Tokenization](../../digital-assets/tokenization/overview/index.md) |
| Custody (Wallet manager) | REST | `/api/v1` | [Digital Assets — Custody](../../digital-assets/custody/overview/index.md) |

### Web3 Middleware[​](./index.md#web3-middleware "Direct link to Web3 Middleware")

| Service | Endpoint type | Base path | Documentation |
| --- | --- | --- | --- |
| Key manager | REST | `/api/v1` | [Key management](../../web3-middleware/key-management/introduction/index.md) |
| Smart contract manager | REST | `/api/v1` | [Smart contract management](../../web3-middleware/smart-contract-management/smartcontractmanagement-overview/index.md) |
| Workflow engine | REST + WebSocket | `/api/v1` | [Workflow engine](../../web3-middleware/workflowengine/index.md) |
| EVM connector | REST + WebSocket | `/api/v1` | [EVM connector](../../web3-middleware/firefly-v2-connectors/evm/index.md) |
| Bitcoin connector | REST + WebSocket | `/api/v1` | [Bitcoin connector](../../web3-middleware/firefly-v2-connectors/btc/index.md) |
| Canton connector | REST + WebSocket | `/api/v1` | [Canton connector](../../web3-middleware/firefly-v2-connectors/canton/index.md) |
| Kafka connector | — | — | [Kafka connector](../../web3-middleware/firefly-v2-connectors/kafka/index.md) (event processor only, no inbound API) |
| Hyperledger FireFly | REST + WebSocket | `/api/v1` | [Hyperledger FireFly v1.x](../../web3-middleware/hyperledger-firefly-v1/firefly/firefly-intro/index.md) |
| Transaction manager | REST | `/` | [Transaction managers](../../web3-middleware/hyperledger-firefly-v1/transactionmanagers/overview/index.md) |
| Private data manager | REST | `/api/v1` | [Private data managers](../../web3-middleware/hyperledger-firefly-v1/privatedatamanager/privatedata/index.md) |
| Hosted providers | REST | `/api/v1` | [Hosted providers](../../web3-middleware/hosted-providers/overview/index.md) |

### Chain Infrastructure[​](./index.md#chain-infrastructure "Direct link to Chain Infrastructure")

| Service | Endpoint type | Base path | Documentation |
| --- | --- | --- | --- |
| EVM gateway | JSON-RPC, JSON-RPC WS, GraphQL | `/` | [EVM gateways](../../chain-infrastructure/evmgateways/overview/index.md) |
| Block indexer | REST + UI | `/api/v1` | [Block indexers](../../chain-infrastructure/blockindexers/running-block-indexers/index.md) |
| Besu node | JSON-RPC, JSON-RPC WS, GraphQL | `/` | [Besu nodes](../../chain-infrastructure/besunodes/running-nodes/index.md) |
| Canton node | REST + Ledger API | `/api/v1` | [Canton nodes](../../chain-infrastructure/cantonnodes/overview/index.md) |
| IPFS node | Gateway, API | `/` | [IPFS nodes](../../chain-infrastructure/ipfsnodes/overview/index.md) |

For the complete list of endpoint URLs available for a given service instance, see [Service endpoints](../../kaleido-platform/apigateway/index.md#service-endpoints) or view the **Endpoints** tab for the service in the platform UI.

## Service handler interfaces[​](./index.md#service-handler-interfaces "Direct link to Service handler interfaces")

Several platform services are extensible via **handler interfaces** — callback APIs that your own code implements to inject custom logic into the platform's transaction and event pipelines.

Rather than the platform calling a fixed implementation, it calls a handler hosted by your infrastructure (or a hosted provider) at well-defined extension points.

### Connector handlers[​](./index.md#connector-handlers "Direct link to Connector handlers")

The FireFly v2 connector architecture delegates the chain-specific steps of transaction assembly, signing co-ordination, submission, and confirmation to a set of named handlers. Each connector documents the precise request/response shape, state patches, and trigger registrations for every handler action:

| Connector | Handler reference |
| --- | --- |
| EVM connector | [EVM handler reference](../../web3-middleware/firefly-v2-connectors/evm/reference/handlers/evm_build_txn_data/index.md) |
| Bitcoin connector | [BTC handler reference](../../web3-middleware/firefly-v2-connectors/btc/reference/handlers/btc_validate_tx_spec/index.md) |
| Canton connector | [Canton handler reference](../../web3-middleware/firefly-v2-connectors/canton/reference/handlers/canton_validate_tx/index.md) |

### Key manager signer handlers[​](./index.md#key-manager-signer-handlers "Direct link to Key manager signer handlers")

The key manager service delegates all cryptographic operations — key resolution, signature preparation, and completion — to a signer handler implementation. This allows custom keystores and HSMs to be integrated into the platform's signing pipeline:

| Service | Handler reference |
| --- | --- |
| Key manager | [Signer handler reference](../../web3-middleware/key-management/reference/handlers/signer_resolve/index.md) |
