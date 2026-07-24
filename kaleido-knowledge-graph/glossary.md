# Kaleido glossary

[Home](README.md) · [Relationship index](relationship-index.md) · [Terminology and evidence](terminology-and-evidence.md)

Terms are defined as they are used in this graph. **Original FireFly v1** means the separately documented earlier product generation; the archive does not call the v1 family deprecated.

## A–C

| Term | Meaning | Canonical chapter |
|---|---|---|
| **Account** | Administrative and tenancy container within a Kaleido instance; owns environments and access resources. | [Resource model](platform-resource-model.md) |
| **Account application** | Machine identity representing an external application. It can use API keys or OAuth/JWT and receive account/service permissions. | [Applications and access](applications-and-access.md) |
| **Account user** | Human identity with account roles and service access. | [Applications and access](applications-and-access.md) |
| **Activity** | Asset Manager aggregation of related business events. | [Digital Assets](digital-assets-and-directory.md) |
| **Activity Event** | Asset Manager event given a database sequence atomically with related model changes and grouped under an Activity; it does not create a cross-chain total order. | [Digital Assets](digital-assets-and-directory.md) |
| **API Gateway** | Kaleido ingress layer that authenticates, authorizes, resolves hostnames, and routes platform/service requests. | [Applications and access](applications-and-access.md) |
| **API key** | Credential for an application principal, used through HTTP Basic Auth with key name as username and secret as password. | [Applications and access](applications-and-access.md) |
| **Artifact Registry** | OCI-compatible registry used to hold custom Hosted Provider images. | [Events and integrations](events-and-integrations.md) |
| **Asset Manager** | Tokenization capability for indexing, modeling, querying, reporting, and automating digital-asset state. | [Digital Assets](digital-assets-and-directory.md) |
| **BaaS** | Earlier managed Blockchain-as-a-Service documentation root with an Organization/Consortium/Membership resource model and node/service marketplace. | [Managed BaaS](managed-baas.md) |
| **BaaS application credential** | Membership- and environment-scoped Basic Auth credential for node or member-service ingress; distinct from an organization Admin API key. | [Managed BaaS](managed-baas.md) |
| **BAF gateway** | EVM Gateway deployed in a dedicated Blockchain Application Firewall stack with fine-grained Rego policy for external JSON-RPC callers. | [Applications and access](applications-and-access.md) |
| **Besu** | Hyperledger Besu EVM client available as a platform-managed node service or as an externally operated peer; an arbitrary external EVM RPC endpoint need not be Besu. | [Chain infrastructure](chain-infrastructure-and-besu.md) |
| **Binding** | Declared relationship by which one service uses another service. Static and dynamic bindings have different access checks. | [Resource model](platform-resource-model.md) |
| **Block Indexer** | Service that indexes chain data for query and related capabilities. | [Chain infrastructure](chain-infrastructure-and-besu.md) |
| **Build** | Compiled smart-contract artifact and associated metadata managed by Smart Contract Manager. | [Smart contracts](smart-contracts.md) |
| **Canton participant** | Canton node that hosts parties and connects to synchronizers. | [Cross-chain](cross-chain.md) |
| **Canton Synchronizer** | Canton component that coordinates transaction synchronization/ordering across participants. | [Cross-chain](cross-chain.md) |
| **Chain ID** | EVM network identifier; also part of the connector's sender/nonce sequencing scope. | [Workflow and ordering](workflow-and-ordering.md) |
| **Checkpoint** | Stored event-source progress that advances after successful batch processing. | [Events and integrations](events-and-integrations.md) |
| **Client directory** | In the current model, an external customer/business directory that references Kaleido wallet/account IDs; it is distinct from the BaaS On-Chain Registry's consortium Directory contract. | [Digital Assets](digital-assets-and-directory.md) |
| **Configuration profile** | Reusable typed connector/workflow settings bound to a flow. | [Connectors and transactions](connectors-and-transactions.md) |
| **Connector** | Adapter joining a business system to a blockchain/DLT for APIs, transactions, queries, and events. | [Connectors and transactions](connectors-and-transactions.md) |
| **Connector flow** | Reusable Workflow Engine subflow implementing ecosystem-specific work such as prepare, sign, submit, or confirm. | [Connectors and transactions](connectors-and-transactions.md) |
| **Console** | Kaleido's interactive management interface over platform resources and services. | [Console map](console-map.md) |
| **Consortium** | BaaS-era grouping of member organizations around a business network; not a current Platform Account or Stack. | [Managed BaaS](managed-baas.md) |
| **Contract API** | Typed API generated from a smart-contract interface; current and v1 implementations have different underlying objects. | [Smart contracts](smart-contracts.md) |
| **Correlation processor** | Event-stream processor that resumes/matches a waiting workflow transaction using an event topic. | [Events and integrations](events-and-integrations.md) |
| **Custom Resource Definition (CRD)** | Kubernetes API extension installed by Kaleido Software for Instance, Service, Runtime, and product-specific resources. | [Self-hosting](self-hosting-and-operations.md) |
| **Custody** | Digital Assets capability for wallets, accounts, policies, transfers, requests, and custody operations. | [Digital Assets](digital-assets-and-directory.md) |
| **Custom API** | Connector API generated from a contract or defined for a bespoke operation. | [Connectors and transactions](connectors-and-transactions.md) |
| **Custom event handler** | Provider handler registered through Hosted Provider infrastructure and selected by an event-stream processor. | [Events and integrations](events-and-integrations.md) |

## D–H

| Term | Meaning | Canonical chapter |
|---|---|---|
| **Data-model subscription** | Asset Manager subscription delivering data-model events to an application. | [Digital Assets](digital-assets-and-directory.md) |
| **Digital Assets** | Kaleido product family containing Custody and Tokenization/Asset Manager. | [Product map](product-map.md) |
| **Directory** | Ambiguous: normally an external client directory in the current model; in BaaS, the On-Chain Registry deploys a consortium `Directory` smart contract for organization and organization-scoped user identities. | [Terminology](terminology-and-evidence.md) |
| **DvP** | Delivery versus Payment; the multi-chain recipe uses hash/time-locked contract legs rather than simultaneous execution. | [Cross-chain](cross-chain.md) |
| **Environment** | Logical grouping and lifecycle scope inside an account for stacks, services, runtimes, and network configurations; separate RBAC can apply. | [Resource model](platform-resource-model.md) |
| **EVM Gateway** | JSON-RPC routing layer over one or more EVM backend nodes; BAF adds application policy. | [Chain infrastructure](chain-infrastructure-and-besu.md) |
| **Event Bus** | Original FireFly v1 internal event/listener/subscription model; possible intended meaning of “Event Hub.” | [FireFly bridge](firefly-bridge.md) |
| **Event Hub** | Requested term absent as a current product name; mapped to Workflow Engine streams or FireFly v1 Event Bus depending on intent. | [Terminology](terminology-and-evidence.md) |
| **Event processor** | Terminal part of a Workflow Engine stream. Narrative docs define `handler`, `correlation`, and `transaction_dispatch`; the generated schema also enumerates an unexplained `admin_update` value. | [Events and integrations](events-and-integrations.md) |
| **Event source handler** | Connector/provider component that detects and batches source events. | [Events and integrations](events-and-integrations.md) |
| **Event stream** | Configured source → transform → processor pipeline with a checkpoint. | [Events and integrations](events-and-integrations.md) |
| **External Besu peer** | Customer/third-party operated Besu node joined to a compatible network; its host and lifecycle remain external. | [Chain infrastructure](chain-infrastructure-and-besu.md) |
| **External JSON-RPC** | Remote chain endpoint used by a connector or Block Indexer without becoming a Kaleido-managed node. | [Chain infrastructure](chain-infrastructure-and-besu.md) |
| **Finality** | Configured condition under which a connector considers a submitted transaction complete. | [Workflow and ordering](workflow-and-ordering.md) |
| **BaaS FireFly / Supernode** | Earlier BaaS packaging of FireFly Core, blockchain connector/plugin dependencies, registry, and participant services; not a FireFly v2 connector. | [Managed BaaS](managed-baas.md) |
| **FireFly Core** | Open-source multiparty coordination server covered by the separate FireFly source research. | [FireFly bridge](firefly-bridge.md) |
| **FireFly Interface (FFI)** | FireFly v1-neutral description of contract methods/events used to build Contract APIs. | [FireFly bridge](firefly-bridge.md) |
| **FireFly v1** | Original Kaleido-hosted Hyperledger FireFly product generation; the snapshot does not call it deprecated. | [FireFly bridge](firefly-bridge.md) |
| **FireFly v2 connectors** | Current Kaleido connector architecture based on Workflow Engine. | [FireFly v2 deep dive](firefly-v2-deep-dive.md) |
| **Global Synchronizer** | Canton network synchronization layer supporting documented cross-domain interoperability. | [Cross-chain](cross-chain.md) |
| **Handler processor** | Event processor that delivers a batch to a registered provider handler. | [Events and integrations](events-and-integrations.md) |
| **HD wallet** | Hierarchical deterministic wallet/provider that derives multiple keys from a seed/path hierarchy. | [Key management](key-management.md) |
| **Hosted Provider** | Platform service pattern for containerized custom event handlers/event processors; generic Workflow Providers also serve stages, but the Hosted Provider feature pages establish the event use. | [Events and integrations](events-and-integrations.md) |
| **HTTP Connector** | Outbound integration service for HTTP workflow actions and batched webhook delivery. | [Events and integrations](events-and-integrations.md) |
| **HTLC** | Hash Time-Locked Contract used to lock, withdraw, or refund a cross-chain settlement leg. | [Cross-chain](cross-chain.md) |

## I–P

| Term | Meaning | Canonical chapter |
|---|---|---|
| **Idempotency key** | Caller/event identity used to make retry behavior safe; exact scope depends on the API or stream. | [Connectors and transactions](connectors-and-transactions.md) |
| **Instance** | Top-level Kaleido platform deployment/tenancy boundary containing accounts. | [Resource model](platform-resource-model.md) |
| **Instance CR** | Customer-operated Software custom resource whose desired platform configuration is reconciled by the Kaleido operator. | [Self-hosting](self-hosting-and-operations.md) |
| **IPFS** | Content-addressed distributed storage available as chain-infrastructure service and used by some FireFly v1 flows. | [Chain infrastructure](chain-infrastructure-and-besu.md) |
| **JSONata** | Expression language used to filter and map Workflow Engine stream events. | [Events and integrations](events-and-integrations.md) |
| **Kafka Connector** | Current outbound producer that sends Workflow Engine event envelopes to configured Kafka topics. | [Events and integrations](events-and-integrations.md) |
| **Kafka private-data backbone** | Kaleido-hosted Kafka transport for end-to-end encrypted FireFly v1 Private Data Manager exchange. | [FireFly bridge](firefly-bridge.md) |
| **BaaS Kafka backbones** | Earlier managed-service uses of Kafka for EthConnect request/reply, App2App/Document Exchange delivery, and the BaaS FireFly message bus; none is the current Kafka Connector. | [Managed BaaS](managed-baas.md) |
| **Key handle** | Provider-understood identifier associated with a Key Manager key. | [Key management](key-management.md) |
| **Key Manager** | Uniform key discovery/creation/signing API over configured keystore providers. | [Key management](key-management.md) |
| **Keystore** | Configured backing integration through which keys are resolved and signing is performed; custody of key material varies by provider. | [Key management](key-management.md) |
| **Listener** | Context-specific event selection object: connector source filter, Asset Manager automation listener, or FireFly v1 listener. | [Events and integrations](events-and-integrations.md) |
| **Membership** | BaaS-era representation of an organization or business unit inside a consortium; scopes nodes, application credentials, and member services. | [Managed BaaS](managed-baas.md) |
| **Nonce** | EVM sender sequence number; unique and sequential for an address on a chain. | [Workflow and ordering](workflow-and-ordering.md) |
| **OAuth/JWT application** | Application principal authenticated with a bearer token verified against a JWKS. | [Applications and access](applications-and-access.md) |
| **Omnibus wallet** | Custody structure pooling on-chain funds while tracking client-specific virtual/deposit accounts. | [Digital Assets](digital-assets-and-directory.md) |
| **Order Manager** | Requested but undocumented service name; mapped to Workflow Engine sequencing, EVM nonce management, or FireFly v1 Transaction Manager depending on intent. | [Workflow and ordering](workflow-and-ordering.md) |
| **Ordering context** | Domain in which operations/events have a meaningful sequence; multiple chains have independent contexts. | [Workflow and ordering](workflow-and-ordering.md) |
| **Operator** | Kubernetes controller that reconciles Kaleido Instance, Service, Runtime, and supporting resources into workloads. | [Self-hosting](self-hosting-and-operations.md) |
| **Platform API** | REST management API for Kaleido control-plane resources. | [Console map](console-map.md) |
| **Policy** | Context-dependent authorization or approval logic: platform access, BAF Rego, key-use permission, or custody/workflow policy. | [Applications and access](applications-and-access.md) |
| **Private Data Manager** | FireFly v1 component for private storage and encrypted inter-party exchange. | [FireFly bridge](firefly-bridge.md) |
| **Provider Proxy** | Per-environment discovery/routing/monitoring service for Hosted Providers. | [Events and integrations](events-and-integrations.md) |
| **Provider Service** | Platform service, backed by a dedicated runtime, that executes a custom provider container image. | [Events and integrations](events-and-integrations.md) |

## Q–S

| Term | Meaning | Canonical chapter |
|---|---|---|
| **Rego** | Policy language used for BAF authorization, account/identity validation, key permissions, key constructors, and Asset Manager policy. | [Applications and access](applications-and-access.md) |
| **Runtime** | Executing deployment of a service; distinct from the service's desired resource/configuration. | [Resource model](platform-resource-model.md) |
| **Runtime CR** | Software-side desired execution shape—size, replicas, zone, storage, stopped state—for one or more services. | [Self-hosting](self-hosting-and-operations.md) |
| **Self-hosted Kaleido** | Customer-operated Kaleido Software on conformant Kubernetes with customer-managed infrastructure dependencies and Kaleido CRDs/operator/workloads. | [Self-hosting](self-hosting-and-operations.md) |
| **Sequence map (`sequenceMap`)** | Connector/workflow expression that groups transactions requiring ordered execution. | [Workflow and ordering](workflow-and-ordering.md) |
| **Service** | Deployable Kaleido capability with configuration, runtime(s), bindings, endpoints, status, and access controls. | [Resource model](platform-resource-model.md) |
| **Service CR** | Software-side desired-state custom resource for a logical Kaleido service, created/reconciled through the Service Manager and operator. | [Self-hosting](self-hosting-and-operations.md) |
| **Service binding** | Relationship allowing one service to invoke another. | [Resource model](platform-resource-model.md) |
| **Service endpoint** | API/protocol URL for a service, such as REST, WebSocket, JSON-RPC, GraphQL, gRPC, or UI. | [Applications and access](applications-and-access.md) |
| **Service Manager** | Self-hosted control-plane component that persists platform resource state in PostgreSQL and drives Service/Runtime CR orchestration. | [Self-hosting](self-hosting-and-operations.md) |
| **Signing key** | Blockchain/private key used to authorize a transaction; distinct from an application API credential. | [Key management](key-management.md) |
| **Smart Contract Manager** | Artifact and lifecycle control plane for source, builds, deployment actions/metadata, CI/CD, and upgrades. | [Smart contracts](smart-contracts.md) |
| **Smart-contract layer** | Boundary among artifact management, generated APIs/orchestration, signing/submission, and VM execution. | [Smart contracts](smart-contracts.md) |
| **Stack** | Logical grouping and access boundary for cooperating services in a product/use case. | [Resource model](platform-resource-model.md) |
| **Stage** | Unit of Workflow Engine processing within a workflow/connector flow. | [Workflow and ordering](workflow-and-ordering.md) |
| **Standard API** | Connector-supplied API for common ecosystem operations. | [Connectors and transactions](connectors-and-transactions.md) |
| **Stream envelope** | Workflow event object containing `idempotencyKey`, `topic`, and `data`. | [Events and integrations](events-and-integrations.md) |
| **Stream factory** | Typed/scoped template used to instantiate event streams. | [Events and integrations](events-and-integrations.md) |
| **Subscription** | Context-dependent delivery object, notably Asset Manager data-model or FireFly v1 event subscription. | [Events and integrations](events-and-integrations.md) |

## T–Z

| Term | Meaning | Canonical chapter |
|---|---|---|
| **Task** | Asset Manager automation containing ordered configurable steps; listeners/triggers are one invocation route. | [Digital Assets](digital-assets-and-directory.md) |
| **Token Swap** | Earlier BaaS service/capability described for HTLC-based token trades and FireFly integration; not established as the same product as the current DvP recipe. | [Cross-chain](cross-chain.md#earlier-baas-token-swap-capability) |
| **Tokenization** | Digital Assets capability also described through Asset Manager; models and automates tokenized assets. | [Digital Assets](digital-assets-and-directory.md) |
| **Transaction dispatch** | Event processor that maps an event into a new asynchronous Workflow Engine transaction. | [Events and integrations](events-and-integrations.md) |
| **Transaction Manager** | FireFly v1 component for chain connection, signing, submission, event listening, and confirmations. | [FireFly bridge](firefly-bridge.md) |
| **Transform** | Event-stream filter, mapping, and uniqueness configuration between source and processor. | [Events and integrations](events-and-integrations.md) |
| **Wallet** | Custody business object that organizes blockchain accounts/signing capabilities; not equivalent to a raw Key Manager key. | [Digital Assets](digital-assets-and-directory.md) |
| **Wallet Manager** | Custody-oriented management of wallets/accounts and operations; distinct from Key Manager's uniform signer abstraction. | [Digital Assets](digital-assets-and-directory.md) |
| **Workflow** | Versioned definition of stages/subflows executed by Workflow Engine. | [Workflow and ordering](workflow-and-ordering.md) |
| **Workflow Engine** | Current Kaleido engine for transaction workflows, state, retry, sequencing, event streams, and connector flows. | [Workflow and ordering](workflow-and-ordering.md) |
| **Workflow transaction** | Execution instance of a workflow/API operation; asynchronous instances are durable, while synchronous ones are in-memory and can be abandoned on timeout. | [Workflow and ordering](workflow-and-ordering.md) |

## Ambiguous words

Some words have multiple namespaces:

- **Application** can mean an external business program or the Kaleido application-principal resource representing it.
- **Account** can mean the Kaleido administrative account, a custody account, a virtual/omnibus account, or a blockchain address.
- **Event** can mean a blockchain event, Workflow Engine envelope, workflow transaction event, Asset Manager data-model/activity event, or FireFly v1 event.
- **Policy** can mean platform authorization, BAF Rego, key-use control, or business approval workflow.
- **Transaction** can mean a business request, Workflow Engine execution, FireFly record, signed chain transaction, or chain receipt.

The topic chapters qualify these names rather than merging them.

## Related reading

- [Relationship index](relationship-index.md)
- [Terminology and evidence](terminology-and-evidence.md)
- [Source map](source-map.md)

---

[Home](README.md) · [Relationship index](relationship-index.md)
