# FireFly bridge: v2 connectors, Platform v1, BaaS FireFly, and FireFly Core

[Home](README.md) · [FireFly v2 deep dive](firefly-v2-deep-dive.md) · [Connectors](connectors-and-transactions.md) · [Events](events-and-integrations.md) · [Managed BaaS](managed-baas.md)

The archive contains four FireFly contexts: current FireFly v2 connectors,
the current Platform's separately documented Hyperledger FireFly v1 family,
the earlier BaaS FireFly/Supernode packaging, and open-source FireFly Core.
Their goals overlap—make enterprise applications reliable participants in
Web3—but their service boundaries and object models are different. This page
is the translation layer.

## The naming rule

| Name used in this graph | Generation | Meaning |
|---|---|---|
| **FireFly v2 connectors** | Current Kaleido | Ecosystem adapters whose APIs, connector flows, and streams run on Workflow Engine |
| **Workflow Engine** | Current Kaleido | Generic workflow, transaction, retry, sequence, and event-stream runtime |
| **Hyperledger FireFly v1** | Earlier, separately documented Kaleido generation | Hosted FireFly service composed with Transaction Manager, optional Private Data Manager, Key Manager, IPFS, and multiparty configuration; the snapshot does not label it deprecated |
| **BaaS FireFly / Supernode** | Earlier `/baas` managed generation | Multiparty FireFly Core packaged with chain connector/plugin dependencies, registry, node/IPFS and participant application services |
| **Hyperledger FireFly / FireFly Core** | Open source | The multiparty system analyzed in the separate source-based research |

Kaleido's [connector architecture](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/overview/index.md) says current connectors are built entirely on Workflow Engine. The archive separately labels the original offering [Hyperledger FireFly v1](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly-v1-overview/index.md). The BaaS [FireFly overview](sources/pages/baas/kaleido-platform/firefly/index.md) and [Supernode walkthrough](sources/pages/baas/using-kaleido/quick-start-firefly/firefly-usage/index.md) belong to the multiparty v1 lineage, not to connector v2.

## Four contexts at a glance

| Context | Primary application abstraction | Main execution/coordination boundary | Use this chapter |
|---|---|---|---|
| FireFly v2 | Standard/custom connector API | Workflow Engine + connector flows | [FireFly v2 deep dive](firefly-v2-deep-dive.md) |
| Platform FireFly v1 | FireFly REST API, FFI/Contract API, namespace | FireFly service + Transaction Manager and optional bound services | This bridge and the archived Platform v1 pages |
| BaaS FireFly / Supernode | Multiparty FireFly API and participant node package | FireFly Core plus protocol plugin/dependencies and managed participant services | [Managed BaaS](managed-baas.md) |
| Open-source FireFly Core | Multiparty namespace API and plugin interfaces | Core managers, persistence, blockchain/shared-storage/data-exchange plugins | [Prior research summary](#what-prior-firefly-research-contributes) |

## Side-by-side architecture

| Concern | Current FireFly v2 + Workflow Engine | Original FireFly v1 |
|---|---|---|
| Primary unit | Connector stack and workflow resources | FireFly service / namespace plus bound services |
| Transaction abstraction | API workflow → connector subflow → workflow transaction | FireFly transaction containing external operations |
| Chain adapter | EVM, Canton, BTC, and other connector flows | Transaction Manager / blockchain connector |
| Ordering | Workflow sequence maps and ecosystem-specific logic, such as EVM nonces | Transaction Manager and FireFly operation coordination |
| Signing | Connector stage resolves a signer through Key Manager | Transaction Manager bound to Key Manager; FireFly service can select a default key |
| Contract API | Standard/custom generated connector API | FireFly Interface (FFI) + optional contract location exposed as Contract API |
| Event source | Connector/provider event-source handler | Blockchain connector callbacks and FireFly event managers |
| Event delivery | Workflow Engine stream → processor | Listener/subscription → WebSocket or webhook |
| Private data | Not established as a current connector primitive | Private Data Manager + FireFly orchestration |
| Multiparty messaging | Not established as a current connector primitive | Core FireFly capability |
| Cross-chain composition | Workflow invoking subflows from multiple connectors | No equivalent current Workflow Engine composition is established for v1; each FireFly v1 service connects to a distinct blockchain |
| Extensibility | Composable stages and custom workflows use Workflow Providers; Hosted Provider pages specifically document containerized custom event handlers | Core plugins, connectors, custom contracts, event interfaces |

Sources: [current connectors overview](sources/pages/platform/web3-middleware/firefly-v2-connectors/connectors-overview/index.md), [Workflow Engine](sources/pages/platform/web3-middleware/workflowengine/index.md), [FireFly v1 overview](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly-v1-overview/index.md), and [FireFly v1 services](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly/services/index.md).

[![Official original FireFly architecture](sources/assets/docs.kaleido.io/platform/assets/images/firefly_architecture-f4fd0ed7d10f19d001b9fc42fdbdf38a.png)](sources/assets/docs.kaleido.io/platform/assets/images/firefly_architecture-f4fd0ed7d10f19d001b9fc42fdbdf38a.png)

*Official **FireFly v1** architecture. Keep this visual separate from current FireFly v2 connectors and Workflow Engine. [Source page](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly/firefly-intro/index.md).*

## Current FireFly v2 request path

```text
Application
  → generated or standard connector API
  → API workflow
  → connector subflow
  → validate / resolve Key Manager signer / assign sequence / sign / submit / finalize
  → chain
```

The connector supplies ecosystem-specific operations and defaults. Workflow
Engine supplies the execution and state machinery. Configuration can exist at
ecosystem, reusable profile, flow, and per-transaction levels. One Workflow
Engine transaction can produce zero, one, or multiple blockchain
transactions; API idempotency and blockchain finality are separate concerns.
See the [FireFly v2 deep dive](firefly-v2-deep-dive.md).

## Original FireFly v1 request path

```text
Application
  → FireFly REST API
  → FireFly transaction + operation(s)
  → Transaction Manager / connector
  → Key Manager
  → blockchain
```

The FireFly service can bind a Transaction Manager, optional Private Data Manager, optional IPFS connection, a default signing key, and multiparty settings. The [FireFly v1 service documentation](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly/services/index.md) describes that composition; the component boundaries needed for comparison are summarized in the [side-by-side architecture](#side-by-side-architecture).

## Earlier BaaS FireFly and Supernodes

The BaaS documentation describes FireFly as a multiparty system spanning
on-chain and off-chain flows. A BaaS FireFly node combines FireFly Core with
the protocol connector/plugin dependencies and an identity registry. The
“Supernode” experience bundles a member's chain node, IPFS, monitoring,
application/API surfaces, explorer, and sandbox around that multiparty
runtime. Active/active FireFly Core replicas and leader-elected sequencing are
operational properties of that architecture.

Those objects are neither connector flows nor Workflow Engine transactions.
Likewise, the BaaS node-centric service and credential model is not the
current Platform Service/Runtime model.

Sources: [BaaS FireFly](sources/pages/baas/kaleido-platform/firefly/index.md) ·
[BaaS FireFly usage](sources/pages/baas/using-kaleido/quick-start-firefly/firefly-usage/index.md) ·
[Create a BaaS FireFly network](sources/pages/baas/using-kaleido/quick-start-firefly/first-firefly/index.md)

## Transactions and ordering

### Current

Workflow Engine queues, tracks, and submits work. A connector flow defines the ordered stages needed by its ecosystem. Sequence maps prevent unsafe parallel execution of work that shares an ordering domain. For EVM, the principal ordering domain is chain ID + sender address, and the nonce allocation policy controls when the next transaction may obtain its nonce.

See [Workflow and ordering](workflow-and-ordering.md) and the archived [EVM nonce management](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/nonce-management/index.md).

### FireFly v1

The component is named **Transaction Manager**, not Order Manager. It connects through an EVM Gateway or JSON-RPC URL, manages signing/submission, and exposes polling, caching, event-listener, and confirmation settings. Original FireFly Core also records FireFly transactions and their external operations so business intent and connector work are correlated.

Source: [FireFly v1 Transaction Manager](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/overview/index.md). The transaction/operation distinction from the prior source-based FireFly research is summarized here so no separate repository is required.

## Smart contracts

### Current

Smart Contract Manager manages sources, builds, artifacts, deployment actions/metadata, CI/CD promotion, and upgradeable-contract workflows. Current connector custom APIs turn contract interfaces into typed workflow-backed APIs. Execution still requires a connector, signing path, and chain.

### FireFly v1

FireFly Contract APIs combine a FireFly Interface with an optional fixed location. Calls can invoke/query a named API or supply an interface/location dynamically. In the v1 integration path, Smart Contract Manager can compile and deploy through a FireFly v1 service.

Sources: [Smart Contract Manager](sources/pages/platform/web3-middleware/smart-contract-management/smartcontractmanagement-overview/index.md), [current connector APIs](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/apis/index.md), and [FireFly v1 contract APIs](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly/contract-apis/index.md). The source-based FireFly contract-model findings used for the comparison are incorporated above.

## Events

### Current

```text
Chain/provider source
  → stream source handler
  → checkpoint
  → JSONata filter/map
  → event processor
      ├─ handler → Hosted Provider | HTTP | Kafka
      ├─ correlation
      └─ transaction_dispatch
```

The stream envelope carries an `idempotencyKey`, `topic`, and `data`. Delivery should be treated as at least once. Successful batch processing advances the checkpoint. See [Events and integrations](events-and-integrations.md).

### FireFly v1

```text
Blockchain/plugin event
  → FireFly Event Bus
  → listener / subscription filter
  → webhook or WebSocket
  → application acknowledgement/checkpoint
```

Original FireFly has its own persistent event/subscription objects and multiparty correlation logic. See the archived [v1 event-streaming overview](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly/eventstreaming/eventstreaming_overview/index.md); the source-tested event-delivery distinction used by this graph is summarized above.

These systems solve a similar integration problem but do not share the same stream or subscription object.

## Private data and Kafka

Private Data Manager belongs to the v1 family. It stores private structured/unstructured data and can exchange encrypted payloads:

- over a Kaleido-hosted Apache Kafka hub-and-spoke backbone; or
- directly over HTTPS with mutual TLS.

That Kafka backbone transports end-to-end encrypted private data between FireFly participants. The current Kafka Connector publishes Workflow Engine event envelopes to customer-selected Kafka topics. They are distinct in purpose, protocol role, configuration, and payload.

Sources: [Private Data Manager](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/privatedatamanager/privatedata/index.md), [certificate/transport details](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/privatedatamanager/certificates/index.md), and [current Kafka Connector](sources/pages/platform/web3-middleware/firefly-v2-connectors/kafka/index.md).

## Concept translation table

| If you know this v1 concept… | Look at this current concept… | Translation caveat |
|---|---|---|
| FireFly REST operation | connector standard/custom API | Current API implementation is a workflow |
| FireFly transaction / operation | Workflow Engine transaction / stages | Object fields and lifecycle are different |
| Blockchain connector | ecosystem connector + connector flows | Current flows are explicit, composable workflow definitions |
| Transaction Manager | Workflow Engine + connector submission flow | No current “Order Manager” service |
| Contract API / FFI | custom connector API + contract interface/artifact | Do not assume FFI object compatibility |
| Event listener/subscription | stream factory + event stream + processor | Different checkpoint and processor model |
| Webhook event interface | HTTP Connector event processor | Current handler configuration belongs to the connector service |
| FireFly plugin | provider/handler or connector stage | Extension contracts differ |
| Private Data Manager | no direct current equivalent established | Model separately or retain v1 where supported |
| Multiparty namespace | no direct current connector equivalent established | Current cross-chain workflow is not FireFly multiparty messaging |

## Migration questions to answer

The archive does not present a general v1-to-v2 migration tool. Treat a transition as an architecture migration and inventory:

1. Which v1 APIs and FFI/Contract APIs applications call.
2. Which transaction-manager settings affect nonce, gas, retry, and finality.
3. Which event subscriptions exist, their filters, checkpoints, and duplicate-handling behavior.
4. Whether Private Data Manager, multiparty messaging, or IPFS is in use.
5. Which keys, default signers, and external key providers are bound.
6. Which current connector APIs and flows provide an equivalent business operation.
7. How old event offsets map to a safe new stream start position.
8. Which records must remain queryable from the FireFly v1 data model.
9. Whether the source system is a current Platform v1 stack or an earlier BaaS
   Supernode, including its Organization/Membership credentials and bundled
   services.

Do not assume that renaming an endpoint or deploying a v2 connector preserves idempotency history, event offsets, contract API identifiers, private data, or FireFly multiparty state.

## What prior FireFly research contributes

The source-based FireFly research used while building this graph contributes the following conclusions. They are summarized in this page so the standalone package does not depend on that separate research repository:

- namespaces, identities, messages, data, batches, and pins;
- FireFly transaction/operation persistence;
- plugin interfaces and internal managers;
- multiparty/private-data flows;
- listener/subscription acknowledgement behavior; and
- exact source/test references for the reviewed FireFly commit.

Use this Kaleido graph for Kaleido product packaging, Console and platform resources, current Workflow Engine/connectors, hosted services, and customer/platform ownership boundaries.

## Related reading

- [Connectors and transactions](connectors-and-transactions.md)
- [FireFly v2 deep dive](firefly-v2-deep-dive.md)
- [Managed BaaS](managed-baas.md)
- [Workflow and ordering](workflow-and-ordering.md)
- [Events and integrations](events-and-integrations.md)
- [Smart contracts](smart-contracts.md)
- [Terminology and evidence](terminology-and-evidence.md)
- [Archived FireFly v1 overview](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly-v1-overview/index.md)

---

[Home](README.md) · [Relationships](relationship-index.md) · [Glossary](glossary.md)
