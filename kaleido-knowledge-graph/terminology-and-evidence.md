# Terminology and evidence

[Home](README.md) · [Glossary](glossary.md) · [Source map](source-map.md) · [Complete catalog](source-catalog.md)

This page records how the graph turns documentation into claims, where names are ambiguous, and where the archive is insufficient. It is the guardrail against making similarly named Kaleido and FireFly concepts look interchangeable.

## Evidence model

| Label | Meaning in this graph |
|---|---|
| **Documented** | Directly stated in one or more archived Kaleido pages |
| **Synthesized** | A relationship assembled from multiple documented pages; each component is sourced |
| **Conceptual mapping** | A user or industry term mapped to the closest documented Kaleido primitives |
| **FireFly v1 / earlier generation** | Documented under the separately presented Hyperledger FireFly v1 family; this label does not assert that Kaleido has deprecated it |
| **Version-sensitive** | Described in a release note, schema, or Console walkthrough that may not match every deployment |
| **Not established** | The archive does not provide enough evidence to make the claim |

Substantive topic chapters link directly to archived Markdown. The mechanically
generated [source catalog](source-catalog.md) covers all 616 captured pages and
28 local HTTP-404 provenance stubs, including low-level reference types that
are not individually summarized.

## Snapshot and completeness

The local [archive README](sources/README.md) records a three-root crawl
finalized on 2026-07-24 with:

- 343 current Platform pages;
- 183 managed BaaS pages;
- 90 customer-operated Software pages;
- 28 content-linked HTTP-404 targets preserved as local provenance stubs;
- 634 assets; and
- zero page or asset failures.

“Full knowledge graph” therefore means complete navigation of this snapshot plus a cross-linked synthesis of its concepts. It does not mean that unavailable, access-controlled, external SDK, or undocumented operational material has been reconstructed.

## Documentation roots and generations

| Documentation root | Evidence role | Guardrail |
|---|---|---|
| [`/platform`](sources/pages/platform/index.md) | Current product, resource, API, and Console model | Use as canonical current terminology unless a release-specific page says otherwise |
| [`/baas`](sources/pages/baas/index.md) | Earlier managed Blockchain-as-a-Service generation | Keep Organization/Consortium/Membership resources and the service marketplace separate from current Account/Stack/Runtime resources |
| [`/software`](sources/pages/software/index.md) | Current customer-operated Kaleido Software administration | Use for Kubernetes installation, platform orchestration, infrastructure, security, and day-2 operations |

The archive itself calls FireFly v2 “next generation” and FireFly v1 the
“original” engine. This graph uses **current**, **earlier**, **original**, and
**legacy/BaaS** as navigation labels; none of them independently proves
deprecation, end of support, or commercial availability.

## Requested terms that are not current product names

### Event Hub

No current product or service named **Event Hub** or **EventHub** appears in
the archive.

| Possible intent | Documented Kaleido mapping | Boundary |
|---|---|---|
| a current event-routing hub | [Workflow Engine event streams](events-and-integrations.md#source-transform-processor) | Streams are source → transform → processor pipelines, not a general-purpose durable event store |
| custom event processing | [Hosted Provider handler](events-and-integrations.md#custom-event-handlers-and-hosted-providers) | The archive does not contain the complete provider SDK/container contract |
| outbound broker integration | [Kafka Connector](events-and-integrations.md#apache-kafka) | Outbound producer only |
| original FireFly events | [FireFly v1 Event Bus](firefly-bridge.md#events) | v1 architecture, not the current connector stream model |
| Microsoft Azure Event Hubs | none established | The archive documents Kafka interoperability, not an Azure Event Hubs integration |

Canonical graph edge:

```text
Requested term "Event Hub"
  ├─ current likely mapping → Workflow Engine EventStream
  ├─ v1 likely mapping → FireFly v1 Event Bus
  └─ not documented as → Kaleido service/resource
```

### Order Manager

No current service called **Order Manager** appears in the archive. Do not silently rename the FireFly v1 **Transaction Manager**.

| Ordering concern | Documented owner |
|---|---|
| Workflow transaction scheduling, state, retry | Workflow Engine |
| Reusable transaction sequence grouping | connector `sequenceMap` |
| EVM ordering | chain ID + sender address sequence and nonce management |
| Source event order and replay position | event stream source/checkpoint |
| Canton consensus/order | synchronizer |
| Business purchase/order state | application or a custom workflow |
| FireFly v1 transaction submission | FireFly v1 Transaction Manager |

See [Workflow and ordering](workflow-and-ordering.md#order-manager-terminology-resolution).

### Directory, client, wallet

The current Platform docs do not define a general-purpose **Directory**
resource. They define Applications, users, identities, wallets, accounts, and
custody reference objects. The earlier BaaS docs do contain an **On-Chain
Registry** that deploys `Directory` and `Profile` smart contracts and exposes
organization, subordinate user identity, and destination information through
Registry APIs and an Address Book. Registry users are scoped beneath a parent
organization and cannot be queried as a global phonebook. That is a BaaS-era
consortium identity directory, not a current customer master-data service.

The safe business mapping is:

```text
External client/customer directory
  → stores Kaleido wallet/account identifiers as references
  → authorizes business actions in the application
  → calls Custody / Wallet Manager
  → resolves a signing backend through custody/key infrastructure
```

This keeps customer master data and application authorization outside Kaleido
unless a documented domain-specific object explicitly models it. See
[Digital Assets and directory](digital-assets-and-directory.md#client-directory-wallet-resolution)
and [Managed BaaS](managed-baas.md#registry-address-book-and-directory).

### “Kaftka”

The product and protocol name is **Kafka**. The archive uses it in at least
five scoped contexts:

1. the current FireFly v2 **Kafka Connector**, an outbound event processor;
2. the Platform FireFly v1 Private Data Manager's hosted encrypted-data
   transport;
3. the earlier BaaS EthConnect ordered transaction request/reply backbone;
4. the earlier BaaS App2App/Document Exchange message and shard transport; and
5. the earlier BaaS FireFly/Supernode Apache Kafka message bus, listed for
   reliable transport and delivery.

These contexts can share Kafka technology without sharing handlers, topics,
payloads, credentials, acknowledgement rules, or product lifecycle. See
[Events and integrations](events-and-integrations.md#apache-kafka) and
[Managed BaaS](managed-baas.md).

## Self-hosted

The Software root documents a production Kaleido Platform deployment on
customer infrastructure. It includes artifact access and verification,
infrastructure prerequisites, CRDs, operator and Instance installation,
bootstrap, control-plane and runtime sizing, encryption, HA, backup,
disaster-recovery, migration, and upgrade guidance.

Therefore:

- **self-hosted Software** means the customer operates the Kubernetes,
  PostgreSQL, storage, networking, DNS, identity, registry, and security
  dependencies around Kaleido's operator and workloads;
- entitlement and authenticated JFrog access are still required for Kaleido
  Helm charts, release manifests, and signed images;
- the KinD and cloud tutorials are examples, not production architecture
  guarantees; and
- “external node,” “external RPC,” and “customer-managed key provider” do not by themselves mean the entire Kaleido control plane is self-hosted.

See [Self-hosting and operations](self-hosting-and-operations.md).

## “Manage my own Besu”

This phrase has three different documented interpretations:

1. A **platform-managed Besu node** whose lifecycle is controlled as a Kaleido
   service, whether the platform instance is Kaleido-hosted or customer-operated.
2. An **externally operated Besu peer** that joins a Kaleido network configuration.
3. An **external EVM JSON-RPC endpoint** used as a connector or Block Indexer backend.

They differ in ownership, lifecycle, observability, credentials, networking, and which Kaleido features can act on them. See [Chain infrastructure and Besu](chain-infrastructure-and-besu.md#three-meanings-of-manage-my-own-besu).

## FireFly naming

This graph uses these exact labels:

| Label | Meaning |
|---|---|
| **FireFly v2 connectors** | Current Kaleido connector architecture paired with Workflow Engine |
| **Workflow Engine** | Current Kaleido workflow, transaction, sequencing, retry, and stream control plane |
| **Hyperledger FireFly v1** | Original Web3 Middleware generation, still documented in current Platform and customer-operated Software sources; the snapshot does not call it deprecated |
| **BaaS FireFly / Supernode** | FireFly multiparty packaging in the earlier `/baas` documentation; part of the v1 lineage, not a FireFly v2 connector |
| **FireFly Core** | Open-source multiparty system described by the existing FireFly research |
| **Transaction Manager v1** | FireFly v1 transaction backend |
| **Private Data Manager v1** | FireFly v1 private-data exchange component |

The [FireFly bridge](firefly-bridge.md) and [FireFly v2 deep
dive](firefly-v2-deep-dive.md) compare them without implying direct object
compatibility.

## Event reliability conflicts

Some overview prose calls streams durable or suggests events are persisted. Detailed Workflow Engine and connector pages describe checkpoint storage, acknowledgement, retry, and duplicate delivery. This graph uses the conservative operational model:

- source progress is checkpointed;
- delivery is **at least once**;
- a batch can be replayed after a failure;
- consumers deduplicate with `idempotencyKey`; and
- source ordering guarantees do not imply a single total order across independent chains or Kafka partitions.

See [Events and integrations](events-and-integrations.md#checkpoints-ordering-and-delivery-semantics) and [Workflow and ordering](workflow-and-ordering.md#executor-and-sequence-hierarchy).

## Console and API variation

Console labels and paths are copied from task-oriented pages and can differ from API reference terminology or later releases. The [Console map](console-map.md) marks:

- paths explicitly documented in the archive;
- API-only paths when no Console flow is stated; and
- conflicts where two pages name different tabs or entry points.

Do not treat absence of a Console walkthrough as proof that a feature is unavailable in every current Console.

## Hosted Provider implementation gap

The archive establishes Artifact Registry, Provider Proxy, Provider Service, image lifecycle, handler registration at the platform level, and how an event stream references a provider. It does not fully specify the provider container's port, registration wire protocol, health endpoint, environment contract, or SDK surface. A production custom handler needs the version-matched external provider SDK/reference implementation in addition to these pages.

## Cross-chain is not one guarantee

The graph keeps three current models separate:

- workflow-composed actions across chains;
- hash/timelock-based DvP across multiple smart contracts; and
- Canton cross-domain synchronization.

It additionally records the earlier BaaS Token Swap service/capability as
generation-scoped evidence of HTLC-based token trades, not as a fourth current
interoperability architecture.

Only the guarantee documented for the selected model should be claimed. A workflow that observes Chain A and submits to Chain B is useful orchestration, but it is not automatically cryptographically atomic. See [Cross-chain](cross-chain.md).

## How to verify a claim

1. Follow the chapter's archive links.
2. Check whether the statement is documented, synthesized, conceptual, FireFly v1/earlier-generation, or version-sensitive.
3. Confirm the exact product release and deployment model in use.
4. Inspect the live service's OpenAPI/schema and Console rather than assuming snapshot parity.
5. Test authentication, failure, retry, replay, restart, and authorization—not only the happy path.
6. For connector execution semantics, read the self-contained [FireFly v2 deep dive](firefly-v2-deep-dive.md).
7. For the FireFly Core distinctions used here, read the self-contained [FireFly bridge](firefly-bridge.md#what-prior-firefly-research-contributes).

## Related reading

- [Source and evidence map](source-map.md)
- [Complete source catalog](source-catalog.md)
- [Glossary](glossary.md)
- [FireFly bridge](firefly-bridge.md)
- [FireFly v2 deep dive](firefly-v2-deep-dive.md)
- [Managed BaaS](managed-baas.md)
- [Self-hosting and operations](self-hosting-and-operations.md)
- [Events and integrations](events-and-integrations.md)

---

[Home](README.md) · [Relationship index](relationship-index.md) · [Source map](source-map.md)
