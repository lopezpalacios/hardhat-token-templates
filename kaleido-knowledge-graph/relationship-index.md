# Relationship index

[Home](README.md) · [Glossary](glossary.md) · [Product map](product-map.md) · [Source map](source-map.md)

This is the graph in explicit **subject → relationship → object** form. Follow the subject or object link to learn ownership, lifecycle, configuration, and evidence. `distinct from` edges are intentional: they prevent similarly named concepts from collapsing into one node.

## Documentation and delivery boundaries

| Subject | Relationship | Object |
|---|---|---|
| [Complete documentation snapshot](source-map.md) | contains three evidence corpora with different scopes | current Platform, earlier BaaS, and customer-operated Software |
| [Current Platform documentation](product-map.md) | describes | the current product portfolio, resource model, APIs, connectors, and services |
| [Earlier BaaS documentation](managed-baas.md) | records | an earlier Kaleido-managed Organization/Consortium/Environment generation and its hosted services |
| [Customer-operated Kaleido Software](self-hosting-and-operations.md) | packages for customer Kubernetes | the Platform control plane, operator, and runtime catalog |
| Current Platform documentation | and customer-operated Software documentation answer respectively | product/API behavior and installation/operations behavior |
| Customer-operated Software | moves responsibility for | cluster, registry, PostgreSQL, ingress, identity dependencies, keys, availability, backup, and upgrades to the customer operator |
| Earlier BaaS resource names | must be interpreted within | the earlier managed-service generation rather than assumed to be current Platform resources |
| A similarly named capability across the three corpora | can have | a generation-specific API, ownership model, runtime, or delivery mechanism |

## Platform containment and lifecycle

| Subject | Relationship | Object |
|---|---|---|
| [Kaleido Platform](product-map.md) | exposes | Console and Platform API |
| [Kaleido instance](platform-resource-model.md#instance) | contains | accounts |
| [Instance](platform-resource-model.md#instance) | establishes top-level boundary for | control-plane deployment and tenancy |
| [Account](platform-resource-model.md#account) | contains | environments |
| [Account](platform-resource-model.md#account) | governs | users, applications, roles, subscription and account policy |
| [Environment](platform-resource-model.md#environment) | groups and lifecycle-controls | stacks, services and network configurations; separate RBAC can apply |
| [Environment](platform-resource-model.md#environment) | can contain one | Provider Proxy |
| [Stack](platform-resource-model.md#stack) | groups | cooperating services and bindings |
| [Stack](platform-resource-model.md#stack) | belongs to | environment |
| [Service](platform-resource-model.md#service-and-runtime) | declares | capability type and desired configuration |
| [Service](platform-resource-model.md#service-and-runtime) | belongs directly to or through stack in | environment |
| [Service](platform-resource-model.md#service-and-runtime) | exposes | endpoints |
| [Service](platform-resource-model.md#service-and-runtime) | executes on / is allocated to | a runtime that can be dedicated or shared |
| [Runtime](platform-resource-model.md#service-and-runtime) | executes | service workload |
| [Runtime](platform-resource-model.md#service-and-runtime) | has | runtime settings, status and lifecycle |
| [Binding](platform-resource-model.md#bindings) | connects | one service to another service |
| [Network configuration](chain-infrastructure-and-besu.md) | defines | ledger participation/topology |
| [Endpoint](applications-and-access.md#endpoints-and-network-protection) | exposes | a service protocol through API Gateway |
| [Terraform provider](self-hosting-and-operations.md#configuration-surfaces) | manages through | Platform API resources |

## Customer-operated Software installation and reconciliation

| Subject | Relationship | Object |
|---|---|---|
| [Kaleido Software release](self-hosting-and-operations.md) | is distributed as | versioned Helm charts and Cosign-signed container images |
| Release manifests embedded in the operator chart | enumerate | control-plane and environment/runtime images for that release |
| Customer platform operator | verifies and mirrors | Kaleido images into a customer-controlled private registry |
| Private registry | supplies images to | the platform operator and the workloads it reconciles |
| CRD Helm chart | extends the cluster Kubernetes API with | Kaleido custom resource definitions |
| Optional validation webhook | rejects before reconciliation | invalid `Instance` resources |
| Platform operator Helm release | installs | the controller and its Kubernetes service account/RBAC |
| [Platform operator](self-hosting-and-operations.md) | watches and reconciles | `Instance`, Service, Runtime, Environment, and supporting custom resources |
| `Instance` custom resource | declares | one namespaced Platform control plane and its infrastructure/security configuration |
| Platform operator | reconciles the `Instance` into | Access Manager, UI Server, API Gateway, Service Manager, and supporting Kubernetes resources |
| [Platform API request](self-hosting-and-operations.md) | reaches through API Gateway | Service Manager |
| Service Manager | persists desired Platform resource state in | PostgreSQL |
| Service Manager | translates API state into | Service and Runtime custom resources plus credential/file Secrets |
| Service custom resource | carries | component configuration, credentials, files, bindings, and database-migration ownership |
| Runtime custom resource | carries | compute sizing, placement, storage, and stop/start state |
| Service custom resource | references exactly one | Runtime custom resource |
| Runtime custom resource | can host | multiple compatible Services where the component supports it |
| Bound Service and Runtime custom resources | are reconciled by the operator into | Deployments or StatefulSets, Services, Secrets, NetworkPolicies, Jobs, and Pods |
| Database-backed Service creation or update | can gate readiness on | an operator-managed database migration Job |
| Kubernetes workload status | flows back through | custom-resource status → Service Manager → PostgreSQL and Platform API |
| Service Manager database | acts as source of truth for | regrowing derived Service and Runtime custom resources |
| [External OIDC identity provider](self-hosting-and-operations.md) | authenticates | administrative users, including the first seed-account administrator |
| Platform Ingress | routes external HTTPS by configured hostnames to | API Gateway |
| External server TLS certificate | protects | the Platform ingress domain |
| Internal mTLS certificates | authenticate and encrypt | service-to-service traffic |
| cert-manager, customer-managed certificates, or Istio | can provide according to deployment mode | certificate issuance and internal transport security |
| [Instance encryption configuration](self-hosting-and-operations.md) | selects | a local development key or supported cloud KMS/Key Vault provider |
| Platform microservice | encrypts sensitive fields before writing to | its PostgreSQL database |
| Cloud KMS or Key Vault | retains and operates | production field-encryption key material |
| Kubernetes workload identity | exchanges short-lived service-account JWTs for | cloud credentials used for KMS and object storage access |
| Static Kubernetes Secret | can replace when workload identity is unavailable | cloud-provider credentials |
| Platform field encryption | protects | persisted Platform/service secrets rather than blockchain transaction authorization |
| [Active-active control plane](self-hosting-and-operations.md) | runs multiple replicas of | stateless PostgreSQL-backed control-plane services |
| Kubernetes probes and rescheduling | combine with operator reconciliation to | recover unhealthy or drifted workloads |
| Database-backed runtime | can fail over across zones when backed by | cross-zone PostgreSQL and suitable cluster capacity |
| Stateful chain runtime | depends for local state on | persistent volume placement, snapshots, and protocol-level node replication |
| Database high availability | remains | customer infrastructure responsibility outside the Platform operator |
| [Customer backup plan](self-hosting-and-operations.md) | must cover | PostgreSQL, chaindata volumes, encryption keys, referenced Secrets, and Helm/Instance configuration |
| PostgreSQL backup | preserves | control-plane desired state and service databases |
| Chaindata volume snapshot | preserves | canonical local state for Besu, IPFS, and other node runtimes |
| Encryption-key and Secret backup | enables | decryption and bootstrap after restore |
| Disaster recovery | restores in dependency order | PostgreSQL and volumes → keys/Secrets → cluster prerequisites → matching CRDs/operator → `Instance` |
| Reapplied `Instance` after restore | causes | Service Manager and operator to regrow derived Kubernetes resources from restored state |
| [Software upgrade](self-hosting-and-operations.md) | proceeds in order through | mirrored release images → CRDs → operator → automatically reconciled `Instance` and runtimes |
| Upgraded operator | creates as needed | service database-migration Jobs before upgraded workloads become ready |

## Product portfolio

| Subject | Relationship | Object |
|---|---|---|
| [Kaleido product portfolio](product-map.md) | divides into | Digital Assets, Web3 Middleware and Chain Infrastructure |
| [Digital Assets](digital-assets-and-directory.md) | includes | Custody / Wallet Manager |
| [Digital Assets](digital-assets-and-directory.md) | includes | Tokenization / Asset Manager |
| [Web3 Middleware](product-map.md#web3-middleware) | includes | FireFly v2 connectors |
| [Web3 Middleware](product-map.md#web3-middleware) | includes | Workflow Engine |
| [Web3 Middleware](product-map.md#web3-middleware) | includes | Key Manager |
| [Web3 Middleware](product-map.md#web3-middleware) | includes | Smart Contract Manager |
| [Web3 Middleware](product-map.md#web3-middleware) | includes | HTTP Connector, Kafka Connector and Hosted Providers |
| [Web3 Middleware](product-map.md#web3-middleware) | documents separately as an earlier generation | Hyperledger FireFly v1 family |
| [Chain Infrastructure](chain-infrastructure-and-besu.md) | includes or connects | Besu, Canton and IPFS nodes |
| [Chain Infrastructure](chain-infrastructure-and-besu.md) | includes | EVM Gateway / BAF and Block Indexer |
| [Guides and tutorials](source-catalog.md#using-the-platform) | explain | setup paths and recipes |
| [Developer reference](source-map.md) | specifies | resource, API, endpoint and authentication models |

## Earlier managed BaaS resource and service graph

| Subject | Relationship | Object |
|---|---|---|
| [BaaS Organization](managed-baas.md) | is the earlier model's top-level | administrative, subscription, billing, and API-key boundary |
| Organization | creates or participates in | consortia |
| Consortium / Network | groups | member organizations represented as memberships |
| Organization | is represented in one consortium by | one or more memberships |
| Centralized consortium | places management of membership resources under | one founding Organization |
| Decentralized consortium | lets each participating Organization manage | resources owned by its own membership(s) |
| Consortium | contains | one or more environments |
| [BaaS Environment](managed-baas.md) | inherits the consortium's | membership list |
| Environment | isolates and hosts | a blockchain, nodes, services, and application credentials |
| Environment configuration | selects for that environment | protocol/client, consensus, and deployment region |
| BaaS node | belongs to exactly one | environment and membership |
| BaaS node | exposes | RPC/WebSocket endpoints and, where applicable, EthConnect/Kafka connection details |
| Application credential | is scoped jointly to | one environment and one membership |
| Application credential | authenticates access to | nodes and member services associated with that membership |
| Application-credential password | is returned to and retained by | the creating member rather than stored in plaintext by Kaleido |
| [Member service](managed-baas.md) | is owned and lifecycle-controlled by | one membership's Organization |
| Member service | is protected by | application credentials for that membership |
| [Utility service](managed-baas.md) | provides shared value across | all memberships in an environment |
| Utility service | is configurable according to | environment-management privileges rather than private member ownership |
| [EthConnect REST API Gateway](managed-baas.md) | generates from Solidity/ABI | REST/OpenAPI operations for deployment, invocation, query, and events |
| EthConnect | submits to and queries | an environment's Ethereum nodes |
| Earlier BaaS Kafka backbone | supports for EthConnect | buffered transaction streaming, throttling, nonce management, and reply delivery |
| BaaS event stream | is attached as configuration to | a node |
| BaaS event stream | contains | one or more contract-event subscriptions |
| BaaS event stream | delivers with checkpointed at-least-once semantics to | webhook or WebSocket consumers |
| [App2App Messaging](managed-baas.md) | is a member service providing | Kafka-backed, signed, encrypted bilateral messages |
| App2App destination | belongs to | a membership and exposes an application endpoint |
| App2App Messaging | relies on | On-Chain Registry membership identities and destination certificates |
| [Document Exchange](managed-baas.md) | hashes, signs, compresses, encrypts, and shards | files for member-to-member transfer |
| Document Exchange | transports encrypted shards and acknowledgements over | the earlier BaaS Kafka backbone |
| Document Exchange | can persist files in | Kaleido-hosted or customer-controlled object storage |
| BaaS FireFly / Supernode | lists as a core component | an Apache Kafka message bus for reliable transport and delivery |
| BaaS FireFly Kafka message bus | is not established as API-compatible with | EthConnect, App2App/Document Exchange, Platform FireFly v1, or current Kafka Connector contracts |
| [On-Chain Registry / Directory](managed-baas.md) | is an environment utility that deploys | Directory and Profile smart contracts |
| Directory contract | maps | organizational Ethereum addresses to X.509 identity certificates |
| BaaS Registry organization | can contain | registered on-chain user identities with an Ethereum owner account |
| Registry user query | is bounded by | one parent organization; no global user phonebook is documented |
| BaaS Registry user | is distinct from | current Platform User and external customer master-data record |
| Profile contract | publishes for consortium use | destination certificates, encryption public keys, private addresses, and other profile values |
| App2App destination dashboard | acts as | an environment address book over registered destinations |
| BaaS Address Book | organizes beneath each membership | runtimes, App2App/Document Store destinations, signing accounts, and on-chain profile data |
| BaaS Address Book signing-account view | includes | node, Managed Wallet, and CloudHSM-delegated accounts |
| BaaS Address Book signing-account view | explicitly excludes | HD Wallet-derived accounts |
| BaaS Address Book Activity Log | records environment-wide | timestamped resource create/update/delete operations and state transitions |
| [Managed Wallet](managed-baas.md) | generates/manages | individual Ethereum accounts for linked BaaS services |
| Managed Wallet | can delegate each signing operation to | customer-controlled cloud HSM/KMS |
| HD Wallet | derives many accounts and private keys from | one BIP-39 seed and hierarchical path |
| CloudHSM Signer | discovers external accounts and requests signatures from | AWS CloudHSM, Azure Key Vault, or supported Vault backends |
| CloudHSM Signer | integrates with EthConnect to | sign and submit transactions without sharing private keys with Kaleido |
| [Blockchain Application Firewall](managed-baas.md) | sits as reverse proxy between | application and blockchain node |
| BAF authentication and rulesets | can authorize by | app credential or OAuth/JWT identity |
| BAF ruleset | restricts | RPC operations, contract deployment/invocation, read access, and permitted signing keys |

## Identities, access, and ingress

| Subject | Relationship | Object |
|---|---|---|
| [Human user](applications-and-access.md#principal-model) | authenticates through | interactive identity/SSO |
| [Application principal](applications-and-access.md#principal-model) | represents | external machine/client |
| [Application principal](applications-and-access.md#authentication) | authenticates with | API key or OAuth bearer JWT |
| API key | uses as username/password | key name and generated secret in HTTP Basic Auth |
| OAuth application | has JWT verified against | configured JWKS |
| OAuth token matching multiple Applications | receives as a documented fallback | grants of the oldest-created matching Application |
| OAuth application design | should prevent | ambiguous multi-Application matches through audience/additional claims and validation policy |
| Account-admin application | can access | account-wide administration subject to its grant |
| Service permission | grants to | user group or application |
| Service permission | restricts | service, paths and HTTP methods |
| Service WebSocket access | cannot be narrowed by | fine-grained path/action rules; an authorized application receives the full service WebSocket surface |
| [API Gateway](applications-and-access.md#request-path) | authenticates | user/application request |
| API Gateway | authorizes | account and service action |
| API Gateway | resolves hostname and routes | platform API or service endpoint |
| API Gateway | communicates internally using | platform transport/mTLS controls |
| [External application](applications-and-access.md#application-connection-patterns) | calls through | API Gateway |
| Browser/mobile Web3 application | may colocate | end-user wallet/signing |
| Enterprise backend | commonly separates | application API from organization-managed signing |
| Static service binding | requires caller access to | front service |
| Dynamic service binding | rechecks original identity for | both front and target service |
| [BAF gateway](applications-and-access.md#application-connection-patterns) | enforces | Rego policy on EVM JSON-RPC |
| BAF policy | can restrict | RPC method, contract, signer, deployment, log address and event topic |
| Internal middleware | should bind to | internal EVM gateway rather than identity-dependent BAF policy |

## Chain and Besu topologies

| Subject | Relationship | Object |
|---|---|---|
| [Platform-managed Besu node](chain-infrastructure-and-besu.md#three-meanings-of-manage-my-own-besu) | is lifecycle-managed by | Kaleido platform service/control plane |
| Platform-managed Besu node | participates in | Kaleido network configuration |
| [External Besu peer](chain-infrastructure-and-besu.md#three-meanings-of-manage-my-own-besu) | is operated by | customer/external organization |
| External Besu peer | joins | compatible network configuration |
| External Besu peer operator | retains operational responsibility for | host, process, data, keys, patching and observability |
| [External JSON-RPC endpoint](chain-infrastructure-and-besu.md#three-meanings-of-manage-my-own-besu) | backs | connector or Block Indexer |
| External JSON-RPC endpoint | does not become | platform-managed Besu node |
| EVM Gateway | routes JSON-RPC to | eligible backend nodes |
| BAF gateway | adds application policy in front of | EVM JSON-RPC |
| Block Indexer | reads and indexes | EVM chain data |
| IPFS node | stores/retrieves | content-addressed off-chain data |
| Canton participant | connects to | private or Global Synchronizer |
| Canton participant | can connect to multiple | synchronizers subject to documented constraints |
| Canton Synchronizer | orders/synchronizes | Canton transactions |

## Current connectors and workflow

| Subject | Relationship | Object |
|---|---|---|
| [FireFly v2 connector](connectors-and-transactions.md) | adapts | a blockchain/DLT ecosystem |
| Connector | runs its flows on | Workflow Engine |
| Connector | exposes | standard APIs |
| Connector | exposes | contract-generated or custom APIs |
| Standard API | implements | common ecosystem operations |
| Custom API | exposes | smart-contract or bespoke business operation |
| API workflow | invokes | connector subflows |
| [Connector flow](connectors-and-transactions.md#transaction-lifecycle) | composes | transaction/query stages |
| Workflow/API composition | can invoke | connector subflows and bound custom handlers |
| Ecosystem configuration | supplies | RPC, chain and connector-wide defaults |
| Configuration profile | binds reusable settings to | connector flow |
| Per-transaction override | refines | allowed profile behavior |
| [Workflow Engine](workflow-and-ordering.md) | executes | workflows and connector flows |
| Workflow Engine | persists | asynchronous transaction/workflow state and stream checkpoints |
| Workflow transaction | advances through | stages and state updates |
| Workflow transaction | can be deduplicated when the caller supplies | idempotency key |
| Stage evaluation | is delegated to | a bound registered handler, Kaleido-supplied or custom |
| `sequenceMap` | groups | transactions sharing an ordering domain |
| EVM sequence | is commonly keyed by | chain ID + sender address |
| EVM connector `assign-nonce` stage | allocates | unique sequential nonce within the sender/chain sequence |
| Nonce allocation policy | gates next allocation on | nonce, signed, submitted or completed milestone |
| Confirmation tracking | determines | transaction finality under configured policy |

## FireFly v2 object and execution graph

| Subject | Relationship | Object |
|---|---|---|
| [FireFly v2 architecture](firefly-v2-deep-dive.md) | combines | Workflow Engine resources with ecosystem-specific connector providers |
| Workflow definition | declares | operations, stages, subflows, events, constants, schemas, and API options |
| Workflow version | stores with a name and content hash | one workflow definition |
| Workflow | can retain | multiple workflow versions |
| Runnable Workflow | selects | one `currentVersion` |
| Runnable Workflow | binds logical references to | provider handlers, child workflows, and configuration profiles |
| Generated Workflow API/OpenAPI | is derived from | operations and schemas in the selected workflow definition |
| [Workflow transaction](firefly-v2-deep-dive.md) | invokes | one operation in a runnable Workflow |
| Workflow transaction | records | status, submitter identity/context, labels, current/all sequences, and optional idempotency key |
| Workflow transaction | can orchestrate | zero, one, or multiple blockchain/DLT transactions |
| Synchronous operation | executes inline with state held in | memory for the duration of the request |
| Asynchronous operation | persists and runs through | admission, queued, in-flight, and historical phases |
| Admission subflow | validates and resolves before | durable asynchronous dispatch and sequence-sensitive work |
| Pending stage | delegates evaluation to | its bound external handler |
| Provider runtime | registers and serves handlers over | a WebSocket connection to Workflow Engine |
| Workflow Engine | sends to handlers | batched stage or event evaluations |
| Handler | returns | next stage/subflow, ordered state patches, triggers, or transaction events |
| Handler-returned transition or patch | becomes | a persisted state-update record |
| State-update record | contains | workflow/subflow context, sequence, flow node, transition, and RFC 6902 JSON Patch operations |
| Ordered state-update replay | reconstructs | current workflow transaction state after page-in or restart |
| Workflow document | supplies mappings and logical nodes but does not fix | every possible transition between stages |
| Handler implementation | determines at evaluation time | transition, side effect, retry convergence, and state mutation |
| Side-effecting handler | must tolerate | repeated evaluation and redelivery |
| [Workflow-scoped executor](firefly-v2-deep-dive.md) | provides the default queue for | asynchronous transactions in one workflow |
| `sequenceMap` on a subflow invocation | selects | a sequence-scoped ordering context |
| Sequenced subflow | delegates execution from workflow executor to | sequence executor |
| Sequence executor | orders by assignment time | transactions sharing that sequence identifier |
| Exiting a sequenced subflow | delegates execution back to | the workflow executor |
| Queue reducer | folds minimal state from | in-flight transactions ahead in the same sequence |
| Queue reducer | supports ordered allocation of | account nonces or UTXO/state selections |
| Executor policy | applies its first matching rule when creating | a workflow- or sequence-scoped executor |
| Executor policy entry | can tune or label | inflight limits, evaluation timing, retries, event batches, and cycle protection |
| [Idempotency key](firefly-v2-deep-dive.md) | deduplicates | repeated submission of the same Workflow Engine transaction request |
| Idempotency key | does not establish | blockchain inclusion, execution success, or finality |
| Confirmation/finality handler | evaluates | chain-specific inclusion, confirmations, replacement, and finality policy |
| EVM `sequenceMap` | groups by | one signing address on one network/chain; archived pages conflict between `public_address:network` and `chainId:fromAddress` literals |
| EVM `assign-nonce` stage | uses sequence/reducer state to allocate | one immutable nonce per in-flight transaction |
| `previousTxnsCondition` | gates EVM nonce allocation on | prior nonce assignment, signing, submission, or completion |
| One EOA on one chain | must have | one nonce-allocation authority |
| EVM gas pricing profile | selects and constrains | EIP-1559 or legacy fee values from fixed, oracle, or RPC sources |
| EVM gas estimation profile | derives separately from price | gas limit, scale factor, or explicit transaction override |
| EVM resubmission policy | can raise under configured caps | gas price while retaining the same nonce |
| [Bitcoin connector](firefly-v2-deep-dive.md) | orchestrates for preselected coins and keys | fee calculation, assembly, multi-signing, submission, and confirmation |
| Bitcoin transaction | consumes | unspent outputs as inputs and creates new outputs |
| BTC confirmation stream | can delay delivery until | a configured number of block confirmations |
| [Canton connector](firefly-v2-deep-dive.md) | generates typed APIs from | DAR template and choice metadata |
| Canton direct-submission flow | delegates signing to | participant-managed keys |
| Canton interactive-submission flow | performs | prepare → external multi-sign → execute |
| Canton contract-event stream | reads and filters | `GetUpdates` creations, archives, and exercises |
| [Stream factory](firefly-v2-deep-dive.md) | constrains and templates | handler/transaction event source configuration for related streams |
| Running stream | connects to exactly one processor | event source → optional filter/mapping → handler, correlation, or transaction-dispatch processor |
| Stream reference schema | additionally enumerates without narrative behavior documentation | `admin_update` processor type |
| Handler event source | returns with each polled batch | source-specific events and a next checkpoint |
| Successful batch processing | persists | the next stream checkpoint |
| Restart or reconnection | resumes polling from | the last persisted checkpoint |
| Checkpointed stream delivery | is operationally | at least once, so downstream processing must deduplicate |
| Correlation processor | matches event topics against | triggers registered by in-flight transactions |
| Transaction-dispatch processor | maps each source event into | a new asynchronous workflow transaction and idempotency key |

## Keys, custody, and wallets

| Subject | Relationship | Object |
|---|---|---|
| [Key Manager](key-management.md) | presents | uniform key API |
| Key Manager | binds | one or more keystores/providers |
| Key Manager key handle | is a provider-understood identifier associated with | provider-resident key |
| Keystore/provider | generates or imports | key subject to provider capability |
| Keystore/provider | performs | signing without necessarily exporting private key |
| ECDSA signing request | signs | an algorithm-sized digest and returns `rs` or supported secp256k1 `rsv` |
| Ed25519 signing request | signs | a raw message and returns `rs` |
| Key Manager signing payload | encodes request and signature as | Base64 or `0x`-prefixed hexadecimal |
| Kaleido keystore | is one option among | external KMS/HSM/Vault/Fireblocks/remote providers |
| HD wallet provider | derives | keys from hierarchical seed/path |
| Key permission | restricts for an application or user group | key `resolve`, `sign`, `create`, and `delete` actions |
| Connector signing stage | resolves key through | Key Manager |
| [Custody / Wallet Manager](digital-assets-and-directory.md#custody-and-wallet-manager) | models | wallets, accounts, transfers and requests |
| Custody wallet | can reference/use | signing backend |
| Omnibus wallet | contains | pool, virtual accounts and deposit accounts |
| External client directory | references | Kaleido wallet/account identifier |
| External client directory | remains owned by | business application/domain system |
| Key Manager | is distinct from | Custody business wallet model |
| Application credential | is distinct from | blockchain signing key |

## Smart-contract layer

| Subject | Relationship | Object |
|---|---|---|
| [Smart Contract Manager](smart-contracts.md) | stores/manages | source and build artifacts |
| Smart Contract Manager | compiles | source into ABI and bytecode artifacts |
| Build | contains | ABI, bytecode, provenance and compiler metadata |
| Deployment action | sends through | connector/FireFly service and signer |
| Deployment | creates | on-chain contract instance/address |
| Build path/metadata | supports | CI/CD organization, promotion and lifecycle tracking |
| Upgradeable-contract workflow | manages | implementation/proxy upgrade artifacts and actions |
| API generator | uses contract ABI/interface to generate | typed custom API |
| Generated API | invokes/queries | on-chain contract through connector |
| Event decoder | uses | ABI/interface |
| BaaS Smart Contract Management promotion | installs | the compiled contract's Gateway API on every Environment node |
| BaaS Transaction Analyzer | matches deployment bytecode to known compilation and publishes | an instance API on every Environment node, including for external deployment transactions |
| Smart Contract Manager | does not execute | contract bytecode |
| Blockchain VM | executes | deployed contract bytecode |
| Signing key | authorizes | deployment or state-changing invocation |

## Events and integrations

| Subject | Relationship | Object |
|---|---|---|
| [Stream factory](events-and-integrations.md#source-transform-processor) | templates/scopes | event streams |
| [Event stream](events-and-integrations.md#source-transform-processor) | connects | source handler to transform and processor |
| Handler source | polls/subscribes to and detects | connector/provider events |
| Transaction source | emits | internal Workflow Engine transaction events |
| Source filter | selects | relevant source events |
| Stream checkpoint | records | successfully processed source progress |
| JSONata filter | includes/excludes | event |
| JSONata mapping | transforms | event data |
| Uniqueness prefix | prefixes/namespaces | workflow event topic; the reference schema also says `idempotencyKey`, while narrative prose says topic only |
| Stream envelope | contains | `idempotencyKey`, `topic`, `data` |
| Handler processor | sends batches to | registered provider handler |
| Correlation processor | matches | event topic to waiting workflow transaction |
| Transaction-dispatch processor | starts | new asynchronous workflow transaction |
| One Workflow Engine stream | selects | one processor; handler and transaction-dispatch are alternatives |
| Successful batch processing | advances | stream checkpoint |
| Failed batch | causes | retry/redelivery |
| Downstream consumer | should deduplicate using | `idempotencyKey` |
| [Artifact Registry](events-and-integrations.md#custom-event-handlers-and-hosted-providers) | stores | provider OCI image |
| Provider Service | runs | custom handler image |
| Provider Service | registers with | Provider Proxy |
| Provider Proxy | discovers, routes and monitors | providers |
| Event stream handler | references | Provider Service ID |
| [HTTP Connector](events-and-integrations.md#http-connector-and-webhooks) | posts event batch to | external HTTP backend |
| HTTP Connector | can invoke | external API from workflow stage |
| [Kafka Connector](events-and-integrations.md#apache-kafka) | produces | Workflow event envelope to Kafka topic |
| Configured Kafka topic | causes the connector to register | handler `kafka.producer.<topic>` |
| Kafka Connector | does not consume | broker records into Workflow Engine |
| Current Kafka Connector | is distinct from | FireFly v1 hosted Kafka private-data backbone |

## Digital Assets

| Subject | Relationship | Object |
|---|---|---|
| [Asset Manager](digital-assets-and-directory.md#tokenization-and-asset-manager) | indexes | chain/source events into data model |
| Asset Manager data model | represents | assets and business state |
| Asset Manager query API | reads | modeled cross-chain state |
| Listener | matches | FireFly or data-model event |
| Listener | invokes | automation task |
| Task | executes | ordered automation steps |
| Policy | gathers/evaluates | approvals and evidence |
| Data-model subscription | delivers | asset events to application |
| `load_balance` data-model subscription | distributes acknowledged at-least-once batches across | active WebSocket workers |
| `broadcast` data-model subscription | sends best-effort/at-most-once copies to | every active WebSocket connection |
| Balance Change reference schema | conflicts with the overview's universal extensibility claim by omitting | `info` and `labels` |
| Activity | groups | related activity events |
| Activity Event | receives a database sequence in the same atomic transaction as | related data-model changes |
| Situation detection | observes | multi-event/multi-chain condition |
| Custody sweeping | detects deposits, records logical ownership, and submits on-chain movement from | deposit accounts to omnibus pool structures |

## Cross-chain

| Subject | Relationship | Object |
|---|---|---|
| [Workflow-composed cross-chain flow](cross-chain.md#workflow-composed-connectors) | observes | event on Chain A |
| Workflow-composed flow | invokes | connector subflow on Chain B |
| Hosted Provider event handler | must submit itself or feed another explicit pipeline to create | a destination Workflow transaction |
| Workflow/subflow sequence | orders | work sharing its configured sequence key, not all connector or chain activity globally |
| Workflow composition | does not inherently guarantee | cryptographic atomicity |
| [HTLC DvP](cross-chain.md#htlc-multi-chain-delivery-versus-payment) | deploys | settlement contract on each chain |
| HTLC leg | locks | asset/value under shared hashlock and timelock |
| Secret disclosure | enables | corresponding withdrawal(s) |
| Expired timelock | enables | refund according to contract |
| [Earlier BaaS Token Swap](cross-chain.md#earlier-baas-token-swap-capability) | is documented as | an HTLC-based token-trade service/capability with FireFly integration |
| Earlier BaaS Token Swap | does not establish | a current Platform product or a general-purpose cross-chain bridge |
| [Canton Global Synchronizer](cross-chain.md#canton-native-interoperability) | coordinates | atomic/consistent cross-domain transaction |
| Asset Manager Activity | groups | observations from independent source ordering contexts |
| Activity Event subscription/evaluator | correlates | independently ordered observations without rewriting chain order |

## Hyperledger FireFly v1

| Subject | Relationship | Object |
|---|---|---|
| [FireFly v1 service](firefly-bridge.md) | binds | Transaction Manager |
| FireFly v1 service | optionally binds | Private Data Manager and IPFS |
| FireFly v1 service | can select | default signing key |
| FireFly v1 Core | exposes | REST/OpenAPI and event subscriptions |
| FireFly transaction | contains | operations |
| Operation | invokes/tracks | external connector/plugin work |
| Contract API | combines | FFI and optional contract location |
| Listener/subscription | filters and delivers | FireFly Event Bus records |
| Subscription | delivers through | WebSocket or webhook |
| Private Data Manager | stores/exchanges | private structured and file data |
| Private Data Manager | encrypts end-to-end over | hosted Kafka backbone |
| Private Data Manager | alternatively transfers over | point-to-point mTLS HTTPS |
| FireFly v1 Transaction Manager | is distinct from | requested “Order Manager” |
| FireFly v1 Event Bus | is a possible v1 mapping for | requested “Event Hub” |

## Explicit non-equivalences

| Subject | Relationship | Object |
|---|---|---|
| Smart Contract Manager | distinct from | blockchain execution layer |
| Key Manager | distinct from | Custody / Wallet Manager |
| Application API key | distinct from | blockchain private key |
| Service | distinct from | runtime |
| External Besu peer | distinct from | external JSON-RPC endpoint |
| BAF gateway | distinct from | Besu node |
| Workflow event topic | not necessarily the same as | Kafka topic |
| Workflow event stream | distinct from | persistent event payload store |
| Workflow-composed cross-chain action | distinct from | atomic cross-chain protocol |
| Current FireFly v2 connector | distinct from | Hyperledger FireFly v1 service |
| Current Kafka Connector | distinct from | FireFly v1 hosted Kafka backbone |
| Current Kafka Connector | distinct from | BaaS EthConnect, App2App/Document Exchange, and BaaS FireFly Kafka roles |
| Customer-operated current Software resource model | distinct from | earlier BaaS Organization/Consortium/Environment resource model |
| Platform field-encryption key/KMS | distinct from | blockchain signing key/Key Manager |
| Workflow transaction | distinct from | blockchain/DLT transaction |
| Workflow submission idempotency | distinct from | chain confirmation and finality |
| Earlier BaaS EthConnect Kafka backbone | distinct from | current outbound-only Kafka Connector |
| Earlier BaaS On-Chain Registry / Directory | distinct from | customer application's current client directory |
| Workflow Engine | not documented as | “Order Manager” |
| Workflow Engine stream | not documented as | “Event Hub” |
| External client directory | not documented as | native Kaleido Directory resource |

## Node-to-chapter lookup

| Node family | Canonical chapter |
|---|---|
| Product, portfolio, service family | [Product map](product-map.md) |
| Instance, account, environment, stack, service, runtime, binding | [Platform resource model](platform-resource-model.md) |
| Console navigation | [Console map](console-map.md) |
| User, application, API key, OAuth, API Gateway, endpoint, BAF | [Applications and access](applications-and-access.md) |
| Deployment ownership, configuration, monitoring, release | [Self-hosting and operations](self-hosting-and-operations.md) |
| Software distribution, CRDs, operator, `Instance`, reconciliation, HA/DR/upgrade | [Self-hosting and operations](self-hosting-and-operations.md) |
| Earlier BaaS Organization, Consortium, Membership, Environment, node, app credential, hosted service | [Managed BaaS](managed-baas.md) |
| Besu, node network, external peer/RPC, Canton, IPFS, gateway, indexer | [Chain infrastructure and Besu](chain-infrastructure-and-besu.md) |
| Key, keystore, signer, HSM/KMS, permissions | [Key management](key-management.md) |
| Contract source/build/deployment/API | [Smart contracts](smart-contracts.md) |
| Connector, API, flow, transaction, idempotency | [Connectors and transactions](connectors-and-transactions.md) |
| FireFly v2 definition/version/workflow, handlers, executors, reducers, ecosystem pipelines, checkpoints | [FireFly v2 deep dive](firefly-v2-deep-dive.md) |
| Stream, handler, Provider, HTTP, Kafka | [Events and integrations](events-and-integrations.md) |
| Workflow, sequence, nonce, retry, finality | [Workflow and ordering](workflow-and-ordering.md) |
| Wallet, customer directory mapping, asset, automation | [Digital Assets and directory](digital-assets-and-directory.md) |
| Multi-chain workflow, DvP/HTLC, Canton interoperability | [Cross-chain](cross-chain.md) |
| Current versus FireFly v1 | [FireFly bridge](firefly-bridge.md) |

## Related reading

- [Glossary](glossary.md)
- [Terminology and evidence](terminology-and-evidence.md)
- [Source map](source-map.md)
- [Managed BaaS](managed-baas.md)
- [Self-hosting and operations](self-hosting-and-operations.md)
- [FireFly v2 deep dive](firefly-v2-deep-dive.md)

---

[Home](README.md) · [Glossary](glossary.md)
