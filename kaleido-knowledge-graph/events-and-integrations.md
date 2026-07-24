[Home](README.md)

# Events and integrations

Kaleido does not document one current product named **Event Hub**. The useful current model is a graph of event sources, Workflow Engine streams, transforms, processors, and destination-specific services. Blockchain connectors source events; the Workflow Engine checkpoints and routes them; HTTP, Kafka, custom providers, correlation processors, or transaction-dispatch processors consume them.

```text
connector / internal transaction events
  → event source
  → optional filter
  → optional mapping
  → optional topic prefix
  → event processor
      → workflow correlation
      → new workflow transaction
      → custom provider
      → HTTP webhook
      → Apache Kafka
```

This chapter describes the current **FireFly v2 connector and Workflow
Engine** event plane first. [Earlier managed
BaaS](#earlier-managed-baas-event-and-messaging-planes) and [original FireFly
v1](#original-firefly-v1-event-delivery) have their own event, transaction,
messaging, and Kafka paths and must not be treated as the same runtime. The
archive presents v1 as the original generation but does not call it
deprecated.

Sources: [Workflow Engine event streams](sources/pages/platform/web3-middleware/workflowengine/event-streams/index.md) · [Connector overview](sources/pages/platform/web3-middleware/firefly-v2-connectors/connectors-overview/index.md) · [Hosted providers](sources/pages/platform/web3-middleware/hosted-providers/overview/index.md)

## “Event Hub” terminology resolution

The exact phrase “Event Hub” does not occur as a Kaleido product or service in the archived platform corpus. Use the requested term as a navigation alias, not as an invented resource:

| Intended meaning | Documented Kaleido primitive |
|---|---|
| Current shared event-routing layer | Workflow Engine **event streams** and **stream factories** |
| Detect chain activity | Connector event-source handler, such as EVM transaction/block streams |
| Route an event into an in-flight process | `correlation` processor plus transaction event matchers |
| Start work from an event | `transaction_dispatch` processor |
| Run application-specific event code | Handler processor in a provider; optionally a Hosted Provider |
| Publish to a message bus | Kafka Connector producer handler |
| Deliver to an application endpoint | HTTP Connector `httpBatch` webhook processor |
| Curated asset/business events | Asset Manager listeners, subscriptions, Activities, and Activity Events |
| Earlier BaaS node events | BaaS Event Streams attached to a node/REST API Gateway |
| Earlier BaaS bilateral messaging | App2App or Document Store destination pipeline |
| Original FireFly v1 event layer | FireFly v1 Event Bus, listeners, and subscriptions |

A diagram or inventory that labels all of these as one deployable “Event Hub” would erase important ownership, persistence, and delivery differences.

Sources: [Event streams](sources/pages/platform/web3-middleware/workflowengine/event-streams/index.md) · [Stream factories](sources/pages/platform/web3-middleware/workflowengine/stream-factories/index.md) · [Asset Manager listeners and subscriptions](sources/pages/platform/digital-assets/tokenization/automation/listeners/index.md) · [FireFly v1 event streaming](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly/eventstreaming/eventstreaming_overview/index.md)

## Event planes and topic namespaces

There is no single global event namespace. A `topic` only has meaning in the plane that created it.

| Plane | Unit and scope | Topic / identity | Persistence and consumer |
|---|---|---|---|
| Connector source event | Chain-specific observation | Source-defined topic; for example `evm.<chainId>.transactions.<txHash>` | Source supplies a checkpoint; a stream sends the event to its processor |
| Workflow stream envelope | `{idempotencyKey, topic, data}` | May be rewritten by a JSONata mapping; `uniquenessPrefix` behavior differs between narrative and reference-schema text | Workflow Engine stores the checkpoint, not a second general event archive |
| Workflow transaction event | Event associated with an in-flight transaction | Flow event definitions match a topic; handler bindings can add `topicPrefix` | Durable correlation events are persisted with the transaction; ephemeral matches are memory-only |
| Asset Manager data-model event | Change surfaced by the Asset Manager | Subscription topic filter | Current reference names WebSocket; overview/schema also list webhook, so webhook support is version-sensitive |
| Asset Manager Activity Event | Business event grouped under one Activity | Defaults to `<activity-name>/<event-name>` | Stored in the data model with a database sequence and can trigger subscriptions |
| Kafka record | Broker message on a configured Kafka topic | The Workflow Engine event `topic` becomes the Kafka **message key**, not the Kafka topic | Retention, partitions, and consumption belong to the external Kafka deployment |
| BaaS Event Stream | Node-scoped contract/event subscription | Contract address, event signature/filter, and from-block checkpoint | Webhook or WebSocket delivery with retry/checkpoint behavior |
| BaaS App2App / document message | Membership-to-membership destination | Registry-derived destination and service protocol metadata | Kafka-backed encrypted/signed delivery with service-specific acknowledgement/commit |
| Original FireFly v1 event | FireFly Event Bus event selected by a listener/subscription | FireFly topic and/or listener filter | Delivered through a FireFly subscription over webhook or WebSocket |

Do not compare sequence numbers or topic strings across these planes as if they shared one clock. An Activity Event database sequence is not an EVM block position; a Kafka topic is not the `topic` field in a Workflow Engine envelope.

Sources: [Event stream transform and processors](sources/pages/platform/web3-middleware/workflowengine/event-streams/index.md) · [Workflow bindings](sources/pages/platform/web3-middleware/workflowengine/reference/workflow/index.md) · [Activity Event](sources/pages/platform/digital-assets/tokenization/reference/events-activities/activityevent/index.md) · [Kafka event format](sources/pages/platform/web3-middleware/firefly-v2-connectors/kafka/index.md)

## Source → transform → processor

Every current Workflow Engine stream has three conceptual parts.

[![Official connector stream architecture](sources/assets/docs.kaleido.io/platform/assets/images/connector_streams.drawio-e94e45c2a1a3d42649edb9f57d108b90.svg)](sources/assets/docs.kaleido.io/platform/assets/images/connector_streams.drawio-e94e45c2a1a3d42649edb9f57d108b90.svg)

*Official stream architecture from node/indexer sources through factories, instances, transforms, checkpoints, correlation, transaction dispatch, HTTP, Kafka, and custom processors. [Source page](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/streams/index.md).*

### 1. Event source

Two source types are documented:

- `handler`: a provider such as an EVM, Bitcoin, or Canton connector polls or subscribes to its native system and returns events plus a checkpoint;
- `transaction`: the source is the Workflow Engine’s internal transaction-event stream.

Connector-provided **stream factories** package a source handler and its configuration schema. A factory can validate user-friendly input, transform it to handler configuration with JSONata, validate the result, and generate a factory-scoped OpenAPI CRUD interface. The processor remains a deployment choice.

Sources: [Event sources](sources/pages/platform/web3-middleware/workflowengine/event-streams/index.md#event-sources) · [Stream factories](sources/pages/platform/web3-middleware/workflowengine/stream-factories/index.md)

### 2. Transform

The optional transform executes in this order:

1. `filter`: a JSONata boolean over `topic`, `data`, and `idempotencyKey`;
2. `mapping`: a JSONata object that may replace the payload, topic, and idempotency key; and
3. `uniquenessPrefix`: applied last. The narrative page says it prefixes the final topic; the stream reference schema says it prefixes both `topic` and `idempotencyKey`. Verify the live service version if identity construction depends on this distinction.

Filtering near the native source is normally more efficient. The stream transform is useful when source filtering is not expressive enough or a destination needs a smaller or differently shaped envelope. A repeatedly invalid filter or mapping can block the stream, so transforms are operational code, not cosmetic formatting.

Sources: [Event transforms](sources/pages/platform/web3-middleware/workflowengine/event-streams/index.md#transform) · [stream reference schema](sources/pages/platform/web3-middleware/workflowengine/reference/stream/index.md#streamtransform) · [HTTP webhook transform example](sources/pages/platform/web3-middleware/firefly-v2-connectors/http/recipes/webhook-events/index.md)

### 3. Event processor

| Processor type | Effect | Persistence boundary |
|---|---|---|
| `handler` | Sends batches over WebSocket to a handler registered by a provider | External handler decides how to persist or forward the event |
| `correlation` | Matches topics against triggers registered by in-flight transactions and re-evaluates their event handlers | Durable matches create transaction events; ephemeral matches are not persisted |
| `transaction_dispatch` | Maps each event through a `transactionTemplate` and creates a new asynchronous Workflow Engine transaction | New transaction is durable and should carry a derived idempotency key |

The generated Stream reference schema additionally enumerates
`admin_update`, but the narrative event-stream page neither describes its
behavior nor presents it as a user-configurable processor. Treat it as a
schema-visible internal/reserved value unless the API documentation for the
deployed version says otherwise; no behavior is inferred here.

For direct asynchronous request/reply, the documentation recommends posting an event to the known transaction ID. Correlation must be configured and its trigger registered before the event occurs, so it is a poor substitute when the remote system can return that ID.

Sources: [Event processors](sources/pages/platform/web3-middleware/workflowengine/event-streams/index.md#event-processors) · [Stream reference schema](sources/pages/platform/web3-middleware/workflowengine/reference/stream/index.md#eventprocessor) · [Workflow events and triggered re-evaluation](sources/pages/platform/web3-middleware/workflowengine/flowmodel/index.md#events)

## Checkpoints, ordering, and delivery semantics

A handler event source returns its next checkpoint with each poll. The Workflow Engine persists that checkpoint only after the processor successfully handles the batch. On restart it resumes from the last persisted checkpoint. A stream can be started, stopped, updated, reset, or deleted; changing its definition does not itself reset its checkpoint.

The safe integration contract is **at-least-once delivery**:

- EVM and Canton stream documentation explicitly calls the delivery at-least-once.
- The HTTP processor redelivers the whole batch after a non-acknowledgement or lost response.
- The Kafka processor withholds acknowledgement until all broker delivery reports succeed; a failed batch is retried.
- A crash after the destination side effect but before checkpoint persistence can expose the same event again.

Every receiver should therefore deduplicate on `idempotencyKey`, preferably with an atomic insert/upsert in the same transaction as its side effect. Ordering is scoped to a source/checkpoint and, downstream, to the chosen destination mechanism. It is not a platform-wide total order.

For Kafka, the event `topic` becomes the message key. With the default `consistent_random` partitioner, equal keys go to the same partition and retain their relative partition order. Different keys or topics can be processed concurrently. Asset Manager Activity Events receive a database sequence atomically with their data-model commit, but events arriving from different original ordering contexts still require an aggregation pattern.

Sources: [Workflow checkpoints and lifecycle](sources/pages/platform/web3-middleware/workflowengine/event-streams/index.md#checkpoints) · [EVM stream semantics](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/streams/index.md) · [HTTP delivery semantics](sources/pages/platform/web3-middleware/firefly-v2-connectors/http/reference/event-processor/index.md#delivery-semantics) · [Kafka delivery and partitioning](sources/pages/platform/web3-middleware/firefly-v2-connectors/kafka/index.md)

## Custom event handlers and Hosted Providers

Workflow handlers execute outside the Workflow Engine and register from provider runtimes over WebSocket. A current custom event processor can run in infrastructure you operate, or as a **Hosted Provider** container on the Kaleido platform.

The hosted lifecycle is:

```text
custom handler source
  → OCI container image
  → Artifact Registry namespace/repository/tag
  → Provider Service runtime + JSON configuration
  → automatic registration through Provider Proxy
  → handler processor binding on an event stream
```

The three hosted services have separate responsibilities:

| Service | Responsibility |
|---|---|
| Artifact Registry | OCI-compatible storage for namespaced, tagged provider images; accepts Docker/ORAS pushes or browser-uploaded tarballs |
| Provider Service | Runs one selected image and its uploaded JSON configuration; registers its handlers and can be updated to another image tag |
| Provider Proxy | One per environment; discovers providers, routes traffic, and aggregates `CONNECTED` / `ERROR` health |

Provider configuration can contain references and credentials for services the handler calls, such as an Asset Manager or EVM Connector. Treat that file as security-sensitive. Containerizing code does not make external effects idempotent: a handler can receive the same batch again and must deduplicate before writing to a database, API, or chain.

Sources: [Hosted Provider architecture](sources/pages/platform/web3-middleware/hosted-providers/overview/index.md) · [Artifact Registry](sources/pages/platform/web3-middleware/hosted-providers/artifact-registry/index.md) · [Provider Service](sources/pages/platform/web3-middleware/hosted-providers/provider-service/index.md) · [Provider Proxy](sources/pages/platform/web3-middleware/hosted-providers/provider-proxy/index.md)

## Apache Kafka

The requested “kaftka” topic maps to **Apache Kafka**. The current **Kafka Connector** is an outbound event processor:

```text
blockchain connector event source
  → Workflow Engine stream
  → filter / map
  → kafka.producer.<configured-topic>
  → external Kafka broker
  → consumer application
```

It is:

- **producer-only**—it does not consume Kafka messages or inject them into workflows;
- batch-oriented—every event is serialized as the full JSON envelope;
- at-least-once—consumers must handle duplicates;
- one handler per configured Kafka topic; and
- separate from the Kaleido-hosted Kafka backbone used for encrypted FireFly v1 private-data exchange.

The service configuration supplies bootstrap brokers, topic names, acknowledgement policy, and partitioner. It optionally supplies:

- TLS CA/client certificate/key through encrypted file-set references; and
- SASL `PLAIN`, `SCRAM-SHA-256`, or `SCRAM-SHA-512` credentials through a credential set.

Each configured topic registers `kafka.producer.<topic>`. Multiple destinations require multiple stream definitions even when one connector service knows several topics.

Sources: [Kafka Connector](sources/pages/platform/web3-middleware/firefly-v2-connectors/kafka/index.md) · [Kafka configuration](sources/pages/platform/web3-middleware/firefly-v2-connectors/kafka/configuration/index.md) · [Kafka event streams](sources/pages/platform/web3-middleware/firefly-v2-connectors/kafka/event-streams/index.md) · [FireFly v1 private-data transport](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/privatedatamanager/privatedata/index.md)

## HTTP Connector and webhooks

One HTTP Connector service represents one backend and exposes two handlers:

| Handler | Direction | Use |
|---|---|---|
| `request` | Workflow → HTTP backend | Query or act on an external API from a workflow stage |
| `httpBatch` | Event stream → HTTP backend | POST a JSON array of event envelopes as a webhook |

The service—not the workflow or stream—owns the base URL, headers, credentials, TLS/mTLS, OAuth client-credentials flow, timeouts, throttling, and in-line retry. This keeps secrets out of workflow definitions.

For webhooks, the detailed event-processor reference explicitly lists `200`, `201`, and `202` as acknowledgement responses; any other outcome produces redelivery after retry/backoff. The shorter recipe says `2xx` generically, so returning one of the three explicitly enumerated statuses is the conservative interoperable behavior. The target should implement a bulk idempotent upsert keyed by each event’s `idempotencyKey`.

For workflow actions, JSONata builds the method, path, headers, and body from transaction state. Response mappings can transform output, wait and poll, transition forward, fail, or retry. A workflow stage itself may run again, so POST-like calls also need a business idempotency mechanism in the remote API.

Sources: [HTTP Connector](sources/pages/platform/web3-middleware/firefly-v2-connectors/http/index.md) · [HTTP configuration](sources/pages/platform/web3-middleware/firefly-v2-connectors/http/configuration/index.md) · [Webhook recipe](sources/pages/platform/web3-middleware/firefly-v2-connectors/http/recipes/webhook-events/index.md) · [External API workflow recipe](sources/pages/platform/web3-middleware/firefly-v2-connectors/http/recipes/call-external-api/index.md)

[![Official HTTP Connector architecture](sources/assets/docs.kaleido.io/platform/assets/images/http_connector_architecture.drawio-8d6e576349675a29bb2182f7a8194869.svg)](sources/assets/docs.kaleido.io/platform/assets/images/http_connector_architecture.drawio-8d6e576349675a29bb2182f7a8194869.svg)

*Official HTTP Connector view covering workflow calls, event batches, acknowledgements, OAuth, TLS/mTLS, retry, throttling, and backend state transitions. [Source page](sources/pages/platform/web3-middleware/firefly-v2-connectors/http/index.md).*

## Asset Manager listeners, subscriptions, and Activities

Asset Manager exposes a separate business/data-model event layer:

- **FireFly listeners** consume blockchain or off-chain events from a configured FireFly v1 service.
- **Data-model listeners** react to balance, metadata, KYC, and other model changes.
- A listener invokes a **Task** to index, update balances, enrich data, or trigger another workflow.
- A **subscription** delivers filtered data-model events to an application. The detailed current reference names WebSocket as the available transport; overview/schema text also lists webhook, so webhook availability is version-sensitive.
- An **Activity** groups events and task invocations for a business process.
- An **Activity Event** is stored, sequenced, and can trigger another subscription.

For WebSocket subscriptions, delivery depends on `distributionMode`:

| Mode | Delivery contract | Multiple connections |
|---|---|---|
| `load_balance` (default) | Acknowledged, at-least-once batches; a client acknowledges one batch before receiving the next | Batches are distributed across active connections, and each connection acknowledges a different batch for the shared subscription |
| `broadcast` | Best-effort / at-most-once copies | Every active connection receives each batch; there is no acknowledged durable hand-off |

Choose `load_balance` for durable worker pools and `broadcast` only when every
currently connected observer needs a copy and loss during disconnect is
acceptable.

Activities are the important multi-source pattern. Each original source has its own ordering context, so an indexer for each source emits normalized Activity Events. A separate Activity Event consumer re-evaluates the aggregate and takes an idempotent next action only when the required situation exists. This is how the docs model cases such as two-chain bridge observations arriving in either order.

Sources: [Listeners](sources/pages/platform/digital-assets/tokenization/automation/listeners/index.md) · [data-model subscription reference](sources/pages/platform/digital-assets/tokenization/reference/automation/datamodelsubscription/index.md) · [Activity](sources/pages/platform/digital-assets/tokenization/reference/events-activities/activity/index.md) · [Activity Event](sources/pages/platform/digital-assets/tokenization/reference/events-activities/activityevent/index.md) · [Situation detection](sources/pages/platform/digital-assets/custody/situationdetection/index.md)

## Earlier managed BaaS event and messaging planes

The BaaS generation uses several separate Kafka-backed or event-delivery
systems:

| BaaS system | Source/request | Delivery and reliability | Not equivalent to |
|---|---|---|---|
| Event Streams | Node/REST API Gateway smart-contract events, filtered by contract/event and start block | Webhook or WebSocket; checkpoints, suspend/resume, logs, retry/backoff, and at-least-once delivery | Current Workflow Engine source → transform → processor stream |
| EthConnect transaction gateway | Generated REST/API transaction request | Synchronous request or reliable asynchronous Kafka-backed submission, nonce/order management, receipt tracking, and event subscription | Current EVM connector workflow transaction |
| App2App | Bilateral member message | Registry destination, signed/encrypted payload, Socket.IO/WebSocket consumption, explicit commit/read-ahead controls | FireFly v1 Private Data Manager or current Kafka Connector |
| Document Store | File/document send to another member | Hash, sign, compress, encrypt, 256 KiB shards over Kafka, destination storage and receipt/acknowledgement | Generic object storage or current event stream |
| BaaS FireFly / Supernode | FireFly multiparty calls and internal component exchange | Its BaaS overview lists an Apache Kafka message bus for reliable transport and delivery; the overview does not define a customer Kafka handler contract | Current producer-only Kafka Connector or a claim that every BaaS Kafka path is one API |

The BaaS On-Chain Registry and Address Book supply membership identity and
destination certificates to App2App and Document Store. The broker transport
is managed infrastructure; it does not mean those systems expose a general
Kafka consumer API.

The BaaS FireFly page's Kafka message-bus bullet is also distinct evidence
from the detailed Platform FireFly v1 Private Data Manager transport pages.
Their lineage may overlap, but the graph does not infer topic or API
compatibility across documentation generations.

Sources: [BaaS Event
Streams](sources/pages/baas/kaleido-services/event-streams/introduction/index.md) ·
[webhook delivery](sources/pages/baas/kaleido-services/event-streams/usage-webhooks/index.md) ·
[WebSocket delivery](sources/pages/baas/kaleido-services/event-streams/usage-websockets/index.md) ·
[EthConnect](sources/pages/baas/kaleido-services/ethconnect/introduction/index.md) ·
[App2App](sources/pages/baas/kaleido-services/app2app/introduction/index.md) ·
[App2App send/receive](sources/pages/baas/kaleido-services/app2app/send-receive/index.md) ·
[Document Store architecture](sources/pages/baas/kaleido-services/document-store/architecture/index.md) ·
[Registry](sources/pages/baas/kaleido-services/registry/introduction/index.md) ·
[BaaS FireFly components](sources/pages/baas/kaleido-platform/firefly/index.md#kaleido-core-extensible-components)

## Original FireFly v1 event delivery

FireFly v1 has a distinct event model:

```text
smart-contract event / FireFly off-chain event
  → FireFly listener or Event Bus
  → FireFly event record
  → subscription filter
  → webhook or WebSocket application
```

A blockchain **listener** selects contract event signatures and indexes matching events. A **subscription** filters by listener or topic and delivers them to an application. Webhooks retry non-`2xx` outcomes according to FireFly configuration. WebSocket consumers explicitly acknowledge each event before the next unacknowledged event is sent.

This is not a current Workflow Engine stream, and the FireFly v1 Event Bus is not a generic name for the current event plane. Likewise, the v1 hosted Kafka backbone transports end-to-end-encrypted private data between Private Data Managers; it is not the current producer-only Kafka Connector.

Sources: [FireFly v1 event streaming](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly/eventstreaming/eventstreaming_overview/index.md) · [FireFly webhook subscriptions](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly/eventstreaming/webhooks/index.md) · [FireFly WebSocket subscriptions](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly/eventstreaming/websockets/index.md) · [FireFly v1 Private Data Manager](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/privatedatamanager/privatedata/index.md)

## Console paths

| Task | Console or API path |
|---|---|
| Inspect current streams | Environment → **Services** → **Workflow engine** → **Streams** |
| Create a connector-scoped stream | Connector stream-factory OpenAPI UI or Workflow Engine `/stream-factories/{id}/api` |
| Diagnose stream progress | Stream detail/API → state and current checkpoint |
| Store a custom handler image | Environment → **Services** → **Create service** → **Artifact registry** → namespace → repository → upload/push tag |
| Create provider routing | Environment → **Services** → **Create service** → **Provider proxy** |
| Run the custom handler | Provider Proxy → **Providers** → **Create Provider** → select artifact and upload configuration; this creates the Provider Service |
| Monitor all custom providers | Provider Proxy → **Providers** |
| Configure Kafka | Platform services API → create/update `KafkaConnectorService`; bind a stream to `kafka.producer.<topic>` |
| Configure an HTTP destination | Platform services API → create/update `HttpConnectorService`; bind `httpBatch` |
| Inspect a BaaS Event Stream | BaaS node/service dashboard → Event Streams / subscription status and logs |
| Create a FireFly v1 subscription | FireFly v1 service → **Configuration** → **Open APIUI** → `POST /subscriptions` |

The archive supplies detailed Console steps for Hosted Providers and FireFly v1. Current Kafka and HTTP Connector pages document service creation primarily through the platform API, so the graph does not invent a Console wizard for them.

Sources: [Stream lifecycle](sources/pages/platform/web3-middleware/workflowengine/event-streams/index.md#stream-lifecycle) · [Artifact Registry creation](sources/pages/platform/web3-middleware/hosted-providers/artifact-registry/index.md) · [Provider Service creation](sources/pages/platform/web3-middleware/hosted-providers/provider-service/index.md) · [Kafka configuration API](sources/pages/platform/web3-middleware/firefly-v2-connectors/kafka/configuration/index.md) · [HTTP configuration API](sources/pages/platform/web3-middleware/firefly-v2-connectors/http/configuration/index.md)

## Knowledge-graph relationships

```text
Connector --REGISTERS--> EventSourceHandler
StreamFactory --TEMPLATES--> EventStream
EventStream --READS_FROM--> EventSource
EventStream --APPLIES--> Transform
EventStream --DELIVERS_TO--> EventProcessor

CorrelationProcessor --MATCHES--> TransactionTrigger
TransactionDispatchProcessor --CREATES--> WorkflowTransaction
HandlerProcessor --RUNS_IN--> Provider

HostedProvider --PACKAGED_IN--> OCIImage
OCIImage --STORED_IN--> ArtifactRegistry
ProviderService --REGISTERS_WITH--> ProviderProxy

HTTPConnector --REGISTERS_HANDLER--> httpBatch
KafkaConnector --REGISTERS_HANDLER--> kafka.producer.Topic
KafkaConnector --PRODUCES_TO--> ExternalKafkaBroker

BaaSEventStream --DELIVERS_TO--> Webhook | WebSocket
BaaSApp2App --RESOLVES_DESTINATION_IN--> OnChainRegistry
BaaSApp2App --TRANSPORTS_OVER--> ManagedKafka
BaaSDocumentStore --SHARDS_AND_TRANSPORTS_OVER--> ManagedKafka

AssetManagerListener --INVOKES--> Task
Activity --GROUPS--> ActivityEvent
ActivityEvent --TRIGGERS--> ActivitySubscription

FireFlyV1Listener --INDEXES--> FireFlyV1Event
FireFlyV1Subscription --DELIVERS--> Webhook | WebSocket
```

## Evidence cautions

- The generic Workflow Engine checkpoint page says resume ensures no events are “missed or duplicated,” but connector, HTTP, and Kafka pages explicitly specify at-least-once delivery and redelivery after a lost acknowledgement. Design to the stricter contract: duplicates are possible.
- “Exactly once” statements in Workflow Engine and connector overviews concern idempotent transaction submission to a chain, not arbitrary event-handler or webhook side effects.
- The generic connector overview describes durable events as persisted, while the detailed event-stream page says the engine stores only a checkpoint and the processor chooses persistence. Use the detailed page for storage architecture.
- Source ordering, Workflow Engine processing order, Activity Event database sequence, and Kafka partition order are different guarantees.
- An accepted webhook response proves only that the receiver acknowledged a batch; it does not prove that a downstream business action or chain transaction finalized. The detailed reference enumerates `200`, `201`, and `202`, while the recipe abbreviates this to `2xx`.
- Hosted Provider health `CONNECTED` means the provider is registered and available, not that its application-specific processing is correct.
- The current Kafka Connector is producer-only. Kafka-to-workflow ingestion requires a custom provider or another explicitly designed integration.

## Related reading

- [Connectors and transactions](connectors-and-transactions.md)
- [Workflow and ordering](workflow-and-ordering.md)
- [Cross-chain and interoperability](cross-chain.md)
- [FireFly v2 deep dive](firefly-v2-deep-dive.md)
- [Managed BaaS](managed-baas.md)
- [Home](README.md)
