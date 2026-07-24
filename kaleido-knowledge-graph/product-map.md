[Home](README.md) / Product map

# Kaleido product and capability map

Kaleido is one platform with a shared resource and security model and three
current product families:

1. **Digital Assets** — business-facing asset modeling and custody.
2. **Web3 Middleware** — application APIs, transaction orchestration, signing, smart-contract tooling, and event integration.
3. **Chain Infrastructure** — blockchain and decentralized-storage nodes plus gateways and indexes.

This chapter uses the current textual [platform landing
page](sources/pages/platform/index.md), [platform
overview](sources/pages/platform/kaleido-platform/kaleido-overview/index.md),
[service
catalog](sources/pages/platform/kaleido-platform/key-concepts/services/index.md),
and [setup
guide](sources/pages/platform/using-the-platform/platform-setup/intro-and-concepts/index.md)
as the canonical taxonomy. The self-hosted Software root packages these same
families for customer-operated infrastructure. The BaaS root documents an
earlier managed product/resource model and is kept as a separate generation.

## Product graph

```mermaid
flowchart LR
  App["External applications"]

  subgraph DA["Digital Assets"]
    AM["Tokenization / Asset Manager"]
    WM["Custody / Wallet Manager"]
  end

  subgraph MW["Web3 Middleware"]
    WE["Workflow Engine"]
    C["EVM, Bitcoin, Canton connectors"]
    KM["Key Manager"]
    SCM["Smart Contract Manager"]
    EP["HTTP, Kafka, hosted providers"]
    FF1["FireFly v1.x services"]
  end

  subgraph CI["Chain Infrastructure"]
    N["Besu, Canton, IPFS nodes"]
    GW["EVM Gateway / BAF"]
    BI["Block Indexer"]
    NC["Network Configuration"]
  end

  App --> WM
  App --> AM
  App --> WE
  App --> GW
  WM --> AM
  WM --> WE
  AM --> WE
  SCM --> C
  WE --> C
  C --> KM
  C --> GW
  GW --> N
  BI --> N
  N --> NC
  C --> EP
```

The arrows show common runtime relationships, not mandatory containment. All deployable services still live in the shared [platform resource model](platform-resource-model.md), and their APIs are protected by the [application and access model](applications-and-access.md).

[![Official Kaleido product overview](sources/assets/docs.kaleido.io/platform/assets/images/productoverview-6e34ee0b843d5d07186ea002b2616cfc.png)](sources/assets/docs.kaleido.io/platform/assets/images/productoverview-6e34ee0b843d5d07186ea002b2616cfc.png)

*Official product overview for Digital Assets, Web3 Middleware, and Chain Infrastructure. [Source page](sources/pages/platform/kaleido-platform/kaleido-overview/index.md).*

## Product, delivery model, and generation are separate axes

| Axis | Choices represented in the archive | What changes |
|---|---|---|
| Current product family | Digital Assets, Web3 Middleware, Chain Infrastructure | Business capability and service composition |
| Current delivery model | Kaleido-hosted, dedicated, customer-operated Software | Infrastructure and operational responsibility, not the product taxonomy |
| Documentation generation | Current Platform versus earlier managed BaaS | Resource names, service catalog, application ingress, and orchestration architecture |

Customer-operated Software exposes the current Platform through Kubernetes
CRDs, a Kaleido operator, an `Instance` custom resource, and the same logical
Service/Runtime model. Its API references include current Digital Assets,
Web3 Middleware, and Chain Infrastructure service types. See [Self-hosting and
operations](self-hosting-and-operations.md).

The BaaS generation instead represents Organizations in a Consortium through
Memberships, while Environments are separate Consortium children that inherit
the membership list. Nodes, credentials, and member services are then scoped
to both an Environment and Membership. Its node-centric service marketplace
includes EthConnect/REST API Gateway, Event Streams, App2App, Document Store,
On-Chain Registry, managed/HD wallets, CloudHSM, BAF, IPFS, and other services.
See [Managed BaaS](managed-baas.md). Similar business goals do not make those
resources aliases of current Workflow Engine, connector, or Account/Stack
resources.

Sources: [Software architecture](sources/pages/software/administration/architecture/index.md) ·
[Software API references](sources/pages/software/api-references/assetplatform-api/index.md) ·
[BaaS resource model](sources/pages/baas/using-kaleido/resource-model/index.md) ·
[BaaS service stack](sources/pages/baas/kaleido-services/kaleido-b2b-tech-stack/index.md)

## Canonical product families

| Product family | Current capability | Primary service or resource | Main responsibility |
| --- | --- | --- | --- |
| Digital Assets | Tokenization | Asset Manager | Model assets, index chain events into an off-chain data model, query and report, and run policy/task automation |
| Digital Assets | Custody | Wallet Manager | Present a curated model of assets, wallets, accounts, requests, transfers, and omnibus structures |
| Web3 Middleware | FireFly v2 connectors | Workflow Engine plus EVM, Bitcoin, or Canton connector | Generate chain-standard/custom APIs; validate, sequence, sign, submit, retry, finalize, and correlate events |
| Web3 Middleware | Key management | Key Manager | Resolve keys, integrate keystores/HSMs, sign, and enforce key-use policy |
| Web3 Middleware | Smart-contract management | Smart Contract Manager | Compile or ingest builds, retain ABI/bytecode metadata, deploy, generate APIs/listeners, and supply ABI data to indexers |
| Web3 Middleware | Event/system integration | Kafka Connector, HTTP Connector, Hosted Providers | Deliver workflow events; HTTP can call external APIs, while Hosted Providers run custom event handlers |
| Web3 Middleware | Original FireFly v1.x | FireFly, Transaction Manager, optional Private Data Manager | Original multiparty/gateway middleware, transaction backend, event bus, and private-data exchange |
| Chain Infrastructure | EVM network | Besu node plus Network Configuration | Run or join a private/consortium EVM network |
| Chain Infrastructure | Canton network | Canton participant node | Connect to Canton synchronizers and expose ledger/admin interfaces |
| Chain Infrastructure | Decentralized storage | IPFS node | Store and retrieve decentralized off-chain content |
| Chain Infrastructure | EVM ingress | EVM Gateway; optionally BAF mode | Load-balance EVM RPC and optionally apply application-aware Rego policy |
| Chain Infrastructure | Chain query | Block Indexer | Index blocks, transactions, and events; expose query API and explorer UI |

Sources: [Digital Assets overview](sources/pages/platform/digital-assets/overview/index.md), [Web3 Middleware setup](sources/pages/platform/using-the-platform/platform-setup/create-web3/index.md), [Chain Infrastructure setup](sources/pages/platform/using-the-platform/platform-setup/create-chain-infrastructure/index.md), and the [complete service catalog](sources/pages/platform/kaleido-platform/key-concepts/services/index.md).

### Digital Assets

Digital Assets has two product offerings:

- **Tokenization** creates an **Asset Manager** service. It is the asset-specific off-chain model, index, query, reporting, and automation layer.
- **Custody** creates a **Wallet Manager** service and selects a Tokenization stack. Custody uses the Tokenization data model to onboard assets, track balances, and detect operations.

The Wallet Manager does not replace the Asset Manager or Web3 Middleware. It curates them into business concepts and operations. A custody request is delegated to an orchestration backend, and its transfer/balance history is obtained from the Asset Manager index. See [Digital Assets and directory integration](digital-assets-and-directory.md).

Sources: [Digital Assets setup](sources/pages/platform/using-the-platform/platform-setup/create_digital_assets/index.md), [Custody overview](sources/pages/platform/digital-assets/custody/overview/index.md), and [Wallets](sources/pages/platform/digital-assets/custody/wallets/index.md).

### Web3 Middleware

The setup guide exposes two generations:

| Generation | Stack composition | Status in the documentation |
| --- | --- | --- |
| FireFly v2 connectors | Workflow Engine + ecosystem connector + Key Manager | “Next generation”; the current connector architecture |
| FireFly v1.x | FireFly + Transaction Manager + Key Manager; Private Data Manager where needed | “Original orchestration engine”; still documented, but not explicitly declared deprecated |

The v2 stack wizard creates reusable configuration profiles, connector flows, a chain-standard API, and a chain-standard stream. The current connector catalog covers EVM, Bitcoin, and Canton. The Workflow Engine owns workflow state, sequencing, retry, and event-stream coordination; each connector owns ecosystem-specific assembly, submission, finality, and event handling.

Key Manager and Smart Contract Manager are complementary platform services cataloged under Web3 Middleware. Smart Contract Manager is created manually rather than by the standard v2 stack wizard. HTTP/Kafka connectors and Hosted Providers extend the workflow/event surface. See [Console map](console-map.md) for the creation paths.

Sources: [Create Web3 Middleware](sources/pages/platform/using-the-platform/platform-setup/create-web3/index.md), [connector overview](sources/pages/platform/web3-middleware/firefly-v2-connectors/connectors-overview/index.md), and [Workflow Engine](sources/pages/platform/web3-middleware/workflowengine/index.md).

### Chain Infrastructure

Chain Infrastructure supplies managed node and access services:

- Besu nodes for private or consortium EVM networks.
- Canton participant nodes for Canton networks and synchronizers.
- IPFS nodes for decentralized content.
- EVM Gateways for JSON-RPC, JSON-RPC WebSocket, and GraphQL access.
- Blockchain Application Firewall (BAF) stacks: EVM Gateway instances with application-aware fine-grained policy for external callers.
- Block Indexers for historical API/UI exploration and ABI-aware decoding.
- Network Configurations as the shared chain/genesis/fork anchor for managed nodes.

“Supported protocol” and “platform-managed node service” are not equivalent. The overview mentions broader Quorum, Fabric, Corda, and public-network support; the current service catalog documents managed Besu, Canton, and IPFS node services. Other compatible chains can be connected to middleware or a Block Indexer through external RPC endpoints without becoming a managed node type. A Kaleido EVM Gateway instead routes to routable platform nodes in its network configuration.

Sources: [Chain Infrastructure overview](sources/pages/platform/chain-infrastructure/overview/index.md), [Stacks](sources/pages/platform/kaleido-platform/key-concepts/stacks/index.md), and [services](sources/pages/platform/kaleido-platform/key-concepts/services/index.md).

## Control plane, execution plane, and records

The documentation’s architecture artwork mixes functional layers and service labels. The following classification is safer for reasoning about responsibility:

| Plane | Examples | What it owns | What it does not own |
| --- | --- | --- | --- |
| Platform control plane | Accounts, environments, stacks, services, runtimes, access, network configurations | Desired resource configuration, deployment lifecycle, routing, access grants | Business transaction truth or blockchain consensus |
| Middleware execution plane | Workflow Engine, connectors, Key Manager, Smart Contract Manager, FireFly v1 | Transaction/event workflow state, signing delegation, API generation, build metadata | Canonical chain state |
| Infrastructure data/consensus plane | Besu/Canton/IPFS nodes, external chains | Ledger consensus, chain state, or content addressing | Application customer directory |
| Derived query plane | Block Indexer, Asset Manager | Indexed/normalized views and business-context records | Replacement for the underlying ledger as source of truth |
| Business operations plane | Wallet Manager and Business Operations Center | Curated custody operations and user experience | Direct custody of keys unless bound to Key Manager-backed resources |

This split is analytical, not five additional Kaleido products. It prevents conceptual image labels such as “Event Bus,” “Policy Engine,” or “DLT Event Bus” from being mistaken for separately deployable services.

Sources: [Architecture reference](sources/pages/platform/kaleido-platform/architecture-reference/architecture/index.md), [resource model](sources/pages/platform/kaleido-platform/key-concepts/resource-model/index.md), [Asset Manager indexing](sources/pages/platform/digital-assets/tokenization/indexing/index.md), and [API Gateway](sources/pages/platform/kaleido-platform/apigateway/index.md).

## Typical end-to-end product path

| Step | Product/resource | Relationship |
| --- | --- | --- |
| 1 | External application | Authenticates as a Kaleido Application through the API Gateway |
| 2 | Wallet Manager, Asset Manager, generated connector API, or BAF Gateway | Exposes the business or chain-facing API |
| 3 | Workflow Engine | Coordinates validation, policy, sequencing, retries, and lifecycle |
| 4 | Ecosystem connector | Adapts the operation to EVM, Bitcoin, or Canton |
| 5 | Key Manager | Resolves a key and delegates signing to a configured keystore |
| 6 | EVM Gateway/node or external chain endpoint | Submits to the target network |
| 7 | Connector event stream / Block Indexer | Observes finality, blocks, logs, and decoded events |
| 8 | Asset Manager | Maps relevant events into business asset state |
| 9 | Wallet Manager / Business Operations Center | Presents balances, transfers, and custody operations |
| 10 | HTTP, Kafka, or Hosted Provider | Delivers or custom-processes selected events |

Not every solution uses every step. Direct RPC applications can call an EVM Gateway without Digital Assets, while custody can bind several chain and signing backends behind one curated model.

## Taxonomy cautions

| Documentation term or artifact | How to model it |
| --- | --- |
| Product overview image labels such as “Digital Asset Manager,” “Policy Engine,” “Task Manager,” “Event Bus,” “Interop,” and “Org/User Wallet” | Conceptual or earlier-generation labels unless the current service catalog defines a deployable service |
| Custody shown under Web3 Middleware in older imagery | Use the current text: Custody is part of Digital Assets |
| Stacks page says Web3 Middleware is centered on Hyperledger FireFly | Version-sensitive/v1-centric prose; current setup distinguishes v2 connectors from v1.x |
| HTTP Connector has a complete documentation section but is absent from the generic Service/runtime catalog | Treat it as a documented integration capability; verify availability and Service type against the target Platform release |
| “FireFly v2” | A connector/Workflow Engine generation, not the same runtime architecture as open-source FireFly v1.x |
| `/baas` FireFly, EthConnect, Event Streams, or Registry | Earlier managed-generation capabilities; use their own resource and reliability models rather than renaming them to current services |
| `/software` | Customer-operated distribution of the current Platform, not a fourth product family |
| “Wallet” | Scope it: Custody wallet, Key Manager v1 wallet (deprecated API concept), or HD-wallet keystore |
| “Account” | Scope it: Platform Account, Custody Account (Wallet × Asset), or external customer account |
| “Network” | Distinguish a Network Configuration from a physical blockchain network |
| “Event Hub” or “Order Manager” | Not current documented service names; resolve them to event streams/providers and Workflow Engine sequencing respectively |

## Related reading

- [Platform resource model](platform-resource-model.md)
- [Console and UI map](console-map.md)
- [Applications and access](applications-and-access.md)
- [Self-hosting and operations](self-hosting-and-operations.md)
- [Managed BaaS](managed-baas.md)
- [Chain Infrastructure and Besu](chain-infrastructure-and-besu.md)
- [Key management](key-management.md)
- [Smart contracts](smart-contracts.md)
- [Connectors and transactions](connectors-and-transactions.md)
- [FireFly v2 deep dive](firefly-v2-deep-dive.md)
- [Events and integrations](events-and-integrations.md)
- [Digital Assets and directory integration](digital-assets-and-directory.md)
- [Source and evidence map](source-map.md)
- [Complete source catalog](source-catalog.md)
