# Kaleido knowledge graph

This is a Markdown-first map of the Kaleido platform: its products, control-plane resources, runtime services, integration paths, and relationship to Hyperledger FireFly. It is designed to work directly in GitLab. Start with a question below, follow normal Markdown links, and use the archived source links when you need the underlying documentation.

**Evidence snapshot:** 616 captured Kaleido documentation pages, 28 locally
preserved HTTP-404 provenance stubs, and 634 official assets, finalized on
2026-07-24. The archive covers the current **Platform**, the earlier managed
**BaaS** documentation, and customer-operated **Kaleido Software**. The
[complete source catalog](source-catalog.md) makes every archived page
reachable, while the [evidence guide](terminology-and-evidence.md) keeps those
generations and deployment models separate.

## Standalone repository layout

This folder is intentionally self-contained. You can copy it to a new Git
repository and start at this file without the parent FireFly workspace:

| Path | Role |
|---|---|
| Authored `*.md` chapters | Synthesized knowledge graph and navigation |
| `sources/pages/` | Readable local Kaleido documentation |
| `sources/assets/` | The 634 official diagrams, screenshots, icons, and downloaded attachments |
| `sources/raw/` | Sanitized HTML snapshot for provenance/debugging |
| `sources/manifest.json` | Crawl metadata and original URLs |
| `scripts/` | Catalog, source-link repair, and standalone validation tools |
| `NOTICE.md` | Provenance and publication-rights notice |

External `docs.kaleido.io` links are retained only as optional provenance
links. Essential graph citations and image paths resolve inside this folder.
The [official diagram index](diagram-index.md) is the quickest visual tour.

### Validate the standalone repository

```bash
python3 scripts/repair_source_links.py --check
python3 scripts/generate_source_catalog.py --check
python3 scripts/validate_links.py
```

The validator checks package containment, authored-chapter anchors, bundled
source-page paths, all 634 assets, the official diagram embeds, source-catalog
coverage, and the requested topic groups.

## Read the three documentation roots correctly

The archive is broader than one version of one product:

| Root | What it documents | How this graph treats it |
|---|---|---|
| [`/platform`](sources/pages/platform/index.md) | Current product portfolio, resource model, Digital Assets, Web3 Middleware, FireFly v2 connectors, Workflow Engine, and Chain Infrastructure | Canonical source for current product and service concepts |
| [`/baas`](sources/pages/baas/index.md) | Earlier managed Blockchain-as-a-Service model, consortium resources, node-centric APIs, and the legacy service marketplace | A historical/earlier managed plane; not silently merged into current resources |
| [`/software`](sources/pages/software/index.md) | Customer-operated Kaleido Platform installation and operations on Kubernetes | Canonical source for self-hosted control-plane, infrastructure, security, HA/DR, and upgrade mechanics |

“Earlier” is an evidence label, not a claim that Kaleido has deprecated or
withdrawn a capability. Verify availability against the release and
subscription you operate.

## Kaleido in one minute

Kaleido is an enterprise Web3 platform with four connected layers:

1. The **platform control plane** organizes accounts, environments, stacks, services, runtimes, identities, policies, endpoints, and lifecycle operations.
2. **Digital Assets** supplies custody/wallet and tokenization/asset-management capabilities.
3. **Web3 Middleware** supplies APIs, workflows, transaction orchestration, signing, contract artifacts, and event integrations.
4. **Chain Infrastructure** supplies or connects to networks and nodes such as Besu, Canton, IPFS, EVM gateways, and indexers.

An application normally authenticates at Kaleido's API Gateway, calls a platform or service endpoint, and lets middleware coordinate a key manager and a chain endpoint. Events travel in the reverse direction through connectors and streams to application handlers, HTTP webhooks, Kafka, or additional workflows.

```mermaid
flowchart LR
  App["External application"] --> Gateway["API Gateway"]
  Gateway --> Control["Platform control plane"]
  Gateway --> APIs["Service / generated APIs"]
  Control --> Env["Environment"]
  Env --> Stack["Stack"]
  Stack --> Svc["Services"]
  Svc --> Runtime["Runtimes"]
  APIs --> Workflow["Workflow Engine"]
  Workflow --> Connector["FireFly v2 connector"]
  Connector --> Keys["Key Manager"]
  Connector --> Chain["Besu / Canton / external chain"]
  Chain --> Stream["Event stream"]
  Stream --> Processor["handler / correlation / transaction dispatch"]
  Processor --> Integration["Hosted Provider / HTTP / Kafka"]
  Assets["Digital Assets"] --> Workflow
  Contracts["Smart Contract Manager"] --> APIs
```

The diagram is orientation only. The linked tables and the [relationship index](relationship-index.md) are the canonical navigable graph.

[![Official Kaleido platform architecture](sources/assets/docs.kaleido.io/platform/assets/images/architecture-13ed4a86f35012968f070195455e6fd1.jpg)](sources/assets/docs.kaleido.io/platform/assets/images/architecture-13ed4a86f35012968f070195455e6fd1.jpg)

*Official Kaleido architecture view connecting applications, digital-asset services, Web3 middleware, keys, and chain infrastructure. [Source page](sources/pages/platform/kaleido-platform/architecture-reference/architecture/index.md). Click the image for full size.*

## Start with your question

| I want to understand… | Start here | Continue with |
|---|---|---|
| the whole product portfolio | [Product map](product-map.md) | [Platform resource model](platform-resource-model.md) |
| how Products map to the Console | [Console map](console-map.md) | [Product map](product-map.md) |
| accounts, environments, stacks, services, and runtimes | [Platform resource model](platform-resource-model.md) | [Self-hosting and operations](self-hosting-and-operations.md) |
| customer-operated Kaleido Software | [Self-hosting and operations](self-hosting-and-operations.md) | [Software source map](source-map.md#customer-operated-kaleido-software) |
| the earlier managed BaaS product and service catalog | [Managed BaaS](managed-baas.md) | [Generation boundaries](terminology-and-evidence.md#documentation-roots-and-generations) |
| how an application connects | [Applications and access](applications-and-access.md) | [Connectors and transactions](connectors-and-transactions.md) |
| managing my own Besu | [Chain infrastructure and Besu](chain-infrastructure-and-besu.md) | [The three Besu ownership models](chain-infrastructure-and-besu.md#three-meanings-of-manage-my-own-besu) |
| keys, signers, HSMs, or wallets | [Key management](key-management.md) | [Digital Assets and directory](digital-assets-and-directory.md) |
| smart-contract artifacts, deployment, or generated APIs | [Smart contracts](smart-contracts.md) | [Smart-contract layer boundaries](smart-contracts.md#the-smart-contract-layer) |
| FireFly v2 architecture in depth | [FireFly v2 deep dive](firefly-v2-deep-dive.md) | [Connectors and transactions](connectors-and-transactions.md) |
| events, custom handlers, HTTP, or Kafka | [Events and integrations](events-and-integrations.md) | [Delivery and ordering](workflow-and-ordering.md) |
| workflows, sequencing, nonces, or “Order Manager” | [Workflow and ordering](workflow-and-ordering.md) | [Terminology resolutions](terminology-and-evidence.md#requested-terms-that-are-not-current-product-names) |
| custody, Wallet Manager, client directory, or tokenization | [Digital Assets and directory](digital-assets-and-directory.md) | [Applications and access](applications-and-access.md) |
| cross-chain orchestration, DvP, or Canton | [Cross-chain](cross-chain.md) | [Events and integrations](events-and-integrations.md) |
| FireFly v2 versus current Platform v1, BaaS FireFly, and open-source FireFly | [FireFly bridge](firefly-bridge.md) | [FireFly v2 deep dive](firefly-v2-deep-dive.md) |
| the neighbors of a particular concept | [Relationship index](relationship-index.md) | [Glossary](glossary.md) |
| official Kaleido architecture diagrams | [Diagram index](diagram-index.md) | [Source map](source-map.md) |
| the original evidence | [Source map](source-map.md) | [All 616 captured pages and 28 stubs](source-catalog.md) |

## The product and resource views are different

Kaleido documentation uses both a **product taxonomy** and a **resource hierarchy**. They answer different questions.

| View | Root question | Main nodes |
|---|---|---|
| Product portfolio | What capability am I buying or building with? | Digital Assets, Web3 Middleware, Chain Infrastructure |
| Control plane | Where is it owned and operated? | Instance, account, environment, stack, service, runtime |
| Access | Who or what may call it? | User, application, API key/OAuth identity, role, service permission, policy |
| Data plane | What handles the request? | Endpoint, API Gateway, connector, workflow, provider, node, external RPC |
| Business model | What does my application manage? | Client/customer, wallet/account, asset, contract, workflow transaction, event |

Do not flatten these into one tree. A connector is a product capability instantiated as a service in an environment, with its mapped runtime, endpoints, and multiple transaction/event relationships. Current EVM, Bitcoin, and Canton connector services have a 1:1 service-to-runtime mapping. See the [resource model](platform-resource-model.md) and [product map](product-map.md).

## Central relationships

| From | Relationship | To |
|---|---|---|
| Kaleido instance | contains | accounts |
| Account | contains and governs | environments, users, applications, access policy |
| Environment | scopes and lifecycle-controls | stacks, services, runtimes and network configurations |
| Stack | groups and guides access to | cooperating services |
| Service | declares | a platform capability and its configuration |
| Runtime | executes | a service deployment |
| Application principal | authenticates with | API key or OAuth/JWT |
| API Gateway | authenticates, authorizes, and routes | platform APIs and service endpoints |
| FireFly v2 connector | adapts | ecosystem transactions, queries, and events |
| Workflow Engine | coordinates | workflows, transactions, subflows, retries, sequence maps, streams |
| Key Manager | resolves and invokes | signing keys held by a configured keystore |
| Custody / Wallet Manager | models | business wallets, accounts, transfers, and custody operations |
| Smart Contract Manager | stores build artifacts and orchestrates | deployment actions through a connector or FireFly service |
| Generated contract API | invokes through | connector and Workflow Engine |
| Blockchain event source | feeds | event stream |
| Event stream | filters/maps and sends to | handler, correlation, or transaction-dispatch processor; handlers can be backed by Hosted Provider, HTTP, or Kafka |
| Asset Manager | indexes and automates | multi-chain asset data-model events |
| BAF gateway | enforces | application-specific EVM JSON-RPC policy |
| External Besu peer | participates in | a Kaleido network configuration |
| External JSON-RPC endpoint | backs | a connector or Block Indexer without becoming a platform-managed node |
| Customer-operated Kaleido Instance CR | is reconciled by | Kaleido Kubernetes operator into control-plane and service/runtime resources |
| Service Manager | persists desired state in | PostgreSQL and Service/Runtime custom resources |
| Earlier BaaS organization | is represented in | a consortium by one or more memberships |
| Earlier BaaS consortium | contains in parallel | memberships and isolated blockchain environments |
| Earlier BaaS environment | inherits the consortium membership list and contains | nodes, application credentials, and member services associated with memberships, plus shared utility services |

The [relationship index](relationship-index.md) expands these into a subject → predicate → object graph with links in both directions.

## Important boundaries

- **Current FireFly v2 is not original FireFly v1.** Kaleido's current connector/workflow architecture reuses FireFly lineage and naming, but the Hyperledger FireFly v1 stack, Event Bus, Transaction Manager, and Private Data Manager form a separately documented earlier generation. The snapshot does not label v1 deprecated. See the [FireFly bridge](firefly-bridge.md).
- **The managed BaaS hierarchy is not the current Platform hierarchy.** BaaS
  represents an Organization in a Consortium through Memberships, while
  Environments are separate children of that Consortium and inherit its
  membership list. Nodes, credentials, and member services are jointly scoped
  to an Environment and Membership. Current Platform instead uses Instance →
  Account → Environment → Stack/Service ↔ Runtime. See [Managed
  BaaS](managed-baas.md).
- **Self-hosted Software is a real customer-operated distribution.** Its
  documentation specifies signed artifacts, Kubernetes CRDs and operator,
  Instance installation, PostgreSQL, infrastructure integrations, security,
  backup/DR, and upgrades. This is different from connecting one external
  node to Kaleido. See [Self-hosting and operations](self-hosting-and-operations.md).
- **Smart Contract Manager is not the chain execution engine.** It manages artifacts and lifecycle metadata. Deployment and invocation still flow through connector APIs, signing, and a blockchain endpoint.
- **Key Manager is not automatically the custodian.** It offers uniform key resolution/signing across configured providers. Custody adds wallet/account/business-operation models; the actual key material can live in Kaleido, a cloud KMS/HSM, HashiCorp Vault, Fireblocks, or another remote module.
- **Kafka Connector is outbound and producer-only.** It is separate from the Kaleido-hosted Kafka backbone documented for FireFly v1 Private Data Manager.
- **Workflow event streams are checkpointed, at-least-once delivery paths.** Downstream processors must handle duplicate delivery.
- **“Event Hub,” “Order Manager,” and “Directory” are not current first-class Kaleido resource names in this archive.** They are preserved as entry points and mapped to documented primitives in [terminology and evidence](terminology-and-evidence.md).

## Guided paths

### Platform architect

1. Read the [product map](product-map.md).
2. Follow the [resource model](platform-resource-model.md) from instance to runtime.
3. Compare [application ingress](applications-and-access.md) with [Besu ownership topologies](chain-infrastructure-and-besu.md).
4. Compare [managed BaaS](managed-baas.md) with [customer-operated Software](self-hosting-and-operations.md).

### Application or integration developer

1. Choose an [application access path](applications-and-access.md).
2. Follow a request through the [FireFly v2 deep dive](firefly-v2-deep-dive.md).
3. Design retry-safe behavior using [workflow ordering](workflow-and-ordering.md).
4. Choose an outbound integration in [events and integrations](events-and-integrations.md).

### Security or custody engineer

1. Separate [application identity](applications-and-access.md) from blockchain identity.
2. Map the [key-management trust boundaries](key-management.md).
3. Decide whether business wallets belong in [Custody](digital-assets-and-directory.md).
4. Apply gateway, key-use, and contract policies described in the linked chapters.

### Smart-contract or asset developer

1. Read the [smart-contract layer](smart-contracts.md).
2. Connect generated APIs to [connector flows](connectors-and-transactions.md).
3. Model assets and automation in [Digital Assets](digital-assets-and-directory.md).
4. For multiple ledgers, compare the [cross-chain models and earlier BaaS Token Swap evidence](cross-chain.md).

## Scope and provenance

The main evidence is the bundled three-root documentation archive: 343 current
Platform pages, 183 managed BaaS pages, and 90 customer-operated Software
pages. It reports 616 captured pages and 449 discovered URLs returning HTTP
404: 421 versioned Software sitemap paths plus 28 content-linked targets
preserved as local provenance stubs. It also contains 634 assets and reports
zero non-404 page or asset failures. The [FireFly bridge](firefly-bridge.md)
incorporates the source-based FireFly distinctions needed by this graph, so
the standalone package does not depend on a separate FireFly repository.

This graph is a synthesis, not a substitute for version-specific deployment instructions. Product availability, Console labels, runtime options, and APIs can change by release and subscription. See [terminology and evidence](terminology-and-evidence.md) before treating an inferred topology as an operational guarantee.

---

[Products](product-map.md) · [Resources](platform-resource-model.md) · [Console](console-map.md) · [Managed BaaS](managed-baas.md) · [Self-hosted Software](self-hosting-and-operations.md) · [Applications](applications-and-access.md) · [Besu](chain-infrastructure-and-besu.md) · [Keys](key-management.md) · [Contracts](smart-contracts.md) · [FireFly v2](firefly-v2-deep-dive.md) · [Connectors](connectors-and-transactions.md) · [Events](events-and-integrations.md) · [Workflow](workflow-and-ordering.md) · [Digital Assets](digital-assets-and-directory.md) · [Cross-chain](cross-chain.md) · [FireFly bridge](firefly-bridge.md) · [Diagrams](diagram-index.md) · [Relationships](relationship-index.md) · [Glossary](glossary.md) · [Sources](source-map.md) · [Notice](NOTICE.md)
