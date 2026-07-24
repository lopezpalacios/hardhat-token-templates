# Official Kaleido diagram index

[Home](README.md) · [Product map](product-map.md) · [Managed BaaS](managed-baas.md) · [Self-hosted Software](self-hosting-and-operations.md) · [FireFly v2](firefly-v2-deep-dive.md) · [Source map](source-map.md) · [Bundled archive](sources/README.md)

This is a curated atlas of the official diagrams embedded in the synthesized
chapters. The image files are copied into `sources/assets/`, so the graph still
renders when this folder is moved into its own Git repository or viewed
offline. Each entry links to both the local asset and the archived source page.

## Orientation, products, and resources

| Official visual | Best graph context | Source page |
|---|---|---|
| [Platform architecture](sources/assets/docs.kaleido.io/platform/assets/images/architecture-13ed4a86f35012968f070195455e6fd1.jpg) | Whole-platform orientation; application, asset, middleware, keys, and chain boundaries | [Architecture](sources/pages/platform/kaleido-platform/architecture-reference/architecture/index.md) |
| [Product overview](sources/assets/docs.kaleido.io/platform/assets/images/productoverview-6e34ee0b843d5d07186ea002b2616cfc.png) | Product-to-Console map and product families | [Kaleido overview](sources/pages/platform/kaleido-platform/kaleido-overview/index.md) |
| [Resource model](sources/assets/docs.kaleido.io/platform/assets/images/resource_model-5bac09b8a5ca5c13a415a06fe8ce7930.jpg) | Instance → account → environment → service/runtime | [Resource model](sources/pages/platform/kaleido-platform/key-concepts/resource-model/index.md) |
| [Tenancy model](sources/assets/docs.kaleido.io/platform/assets/images/tenancy_model-fd971856e8ac37d4cc4c950fb32e574d.png) | Self-hosting, isolation, HA/DR, networking, storage, and keys | [Tenancy](sources/pages/platform/kaleido-platform/architecture-reference/tenancy/index.md) |
| [Infrastructure-as-code pipeline](sources/assets/docs.kaleido.io/platform/assets/images/kaleido_pipeline_summary-12b97a860453309902b1d646445b83a4.png) | Release/configuration promotion and operations | [Infrastructure as code](sources/pages/platform/developer-reference/infrastructure-as-code/index.md) |

## Customer-operated Software architecture

| Official visual | Best graph context | Source page |
|---|---|---|
| [Digital Assets / Asset Platform](sources/assets/docs.kaleido.io/software/images/assetplatform.jpg) | Self-hosted product workloads, Service/Runtime CRs, managers, connectors, FireFly, keys, events, providers, and databases | [Software architecture](sources/pages/software/administration/architecture/index.md) |
| [Chain Infrastructure operator](sources/assets/docs.kaleido.io/software/images/chainoperator.jpg) | Multi-zone nodes, gateways, indexers, IPFS, persistent volumes, peering, keys, and applications | [Software architecture](sources/pages/software/administration/architecture/index.md) |
| [CRD installation](sources/assets/docs.kaleido.io/software/images/crd-install.png) | Helm-installed Kaleido API groups and cluster-scoped CRDs | [Install CRDs](sources/pages/software/administration/installation/crds/index.md) |
| [Instance reconciliation](sources/assets/docs.kaleido.io/software/images/instance.png) | Operator + Instance → control-plane Pods, certificates, and database migration | [Installation overview](sources/pages/software/administration/installation/overview/index.md) |
| [Routing](sources/assets/docs.kaleido.io/software/images/routing.png) | Ingress/API Gateway host and path routing to account and service endpoints | [Software architecture](sources/pages/software/administration/architecture/index.md) |
| [Service and Runtime management](sources/assets/docs.kaleido.io/software/images/management.png) | Platform API → Service Manager/PostgreSQL → Service/Runtime CRs → operator/workloads | [Internal orchestration](sources/pages/software/administration/internal-orchestration/index.md) |

The `instance.png` image contains components from the captured release and can
include version-sensitive labels. Use the adjacent Software text and generated
CRD reference as the authority for a particular installation.

## Earlier managed BaaS

| Official visual | Best graph context | Source page |
|---|---|---|
| [Full-stack B2B architecture](sources/assets/docs.kaleido.io/baas/assets/images/full_stack_blockchain_b2b_tech_stack-6fd1a7a910c2f6be7c5ce05d4e730ce3.png) | BaaS ledger, identity, privacy, messaging, integration, tokens, and application stack | [Full-stack blockchain](sources/pages/baas/kaleido-platform/full-stack/what-is-full-stack-blockchain/index.md) |
| [BaaS resource model](sources/assets/docs.kaleido.io/baas/assets/images/kaleido_resource_model-64ac734a173e86d9cca9154e3187af3f.png) | Organization represented through consortium membership; consortium environment; runtime resources jointly associated with membership and environment | [BaaS resource model](sources/pages/baas/using-kaleido/resource-model/index.md) |
| [EthConnect / REST API Gateway](sources/assets/docs.kaleido.io/baas/assets/images/infographic_ethconnect-7c6ea7cf58903a7e0ea360f95cebad45.png) | ABI-generated APIs, nonce-managed transaction submission, receipts, and events | [EthConnect](sources/pages/baas/kaleido-services/ethconnect/introduction/index.md) |
| [BaaS Event Streams](sources/assets/docs.kaleido.io/baas/assets/images/infographic_eventstreams-3dbf2527480f4cb7e567a311b982cb45.png) | Node-scoped subscriptions, checkpointing, webhooks, and WebSockets | [Event Streams](sources/pages/baas/kaleido-services/event-streams/introduction/index.md) |
| [App2App messaging](sources/assets/docs.kaleido.io/baas/assets/images/infographic_app2app-d1f4e13e821e6b0db27ef785c3ff5822.png) | Kafka-backed signed/encrypted bilateral member messaging | [App2App](sources/pages/baas/kaleido-services/app2app/introduction/index.md) |
| [On-Chain Registry](sources/assets/docs.kaleido.io/baas/assets/images/infographic_registry-089e6d308617bdeed5bfb21c7d236532.png) | Membership identity, Directory/Profile contracts, destinations, and Address Book | [Registry](sources/pages/baas/kaleido-services/registry/introduction/index.md) |
| [CloudHSM signer](sources/assets/docs.kaleido.io/baas/assets/images/infographic_cloudhsm-96d25bbf4dd3438cad58703c701b5683.png) | Off-platform keys with managed signing, nonce allocation, and submission | [CloudHSM](sources/pages/baas/kaleido-services/cloudhsm/introduction/index.md) |
| [Managed maintenance strategy](sources/assets/docs.kaleido.io/baas/assets/images/kaleido_maintenance_strategy-a3324e783a92ff03f7d917bcd1833edf.png) | SaaS infrastructure maintenance and user-controlled protocol/service changes | [Maintenance strategy](sources/pages/baas/kaleido-platform/maintenance/strategy-overview/index.md) |

## Applications, keys, and chain infrastructure

| Official visual | Best graph context | Source page |
|---|---|---|
| [API Gateway](sources/assets/docs.kaleido.io/platform/assets/images/api-gateway-71b43873246a9ec36f99726fce98d655.png) | Application ingress, authentication, authorization, and routing | [API Gateway](sources/pages/platform/kaleido-platform/apigateway/index.md) |
| [Identity mapping](sources/assets/docs.kaleido.io/platform/assets/images/identity-mapping-7bdd47162c2a539a643beb3addfeec05.png) | Application identity → service policy → Key Manager → chain action | [Identity mapping recipe](sources/pages/platform/using-the-platform/recipes/identity-mapping/index.md) |
| [Chain infrastructure](sources/assets/docs.kaleido.io/platform/assets/images/chain_infra-4186f8091357bb98ab90987b0854e28c.jpg) | EVM gateway, Besu, IPFS, indexer, and data/contract APIs | [Chain Infrastructure overview](sources/pages/platform/chain-infrastructure/overview/index.md) |
| [Besu configuration](sources/assets/docs.kaleido.io/platform/assets/images/besu_config_diagram-3e816345af570e102150f664eb1348f4.png) | Managed Besu defaults, genesis, signer/sync mode, and custom settings | [Running Besu nodes](sources/pages/platform/chain-infrastructure/besunodes/running-nodes/index.md) |
| [Key Manager architecture](sources/assets/docs.kaleido.io/platform/assets/images/keymanagerarchitecture-678fe48bb339f44f8198baeb2accdffd.png) | Keystores, providers, resolve/sign APIs, and external custody | [Key Manager architecture](sources/pages/platform/web3-middleware/key-management/architecture/index.md) |
| [Remote signing](sources/assets/docs.kaleido.io/platform/assets/images/remotesigningarchitecture-0d5350284903d2532db21db9a2aa1a03.png) | Customer-operated signing module, HSM, or enterprise key system | [Remote module](sources/pages/platform/web3-middleware/key-management/keystores/remotemodule/index.md) |

## Contracts, connectors, workflow, and events

| Official visual | Best graph context | Source page |
|---|---|---|
| [Smart-contract CI/CD](sources/assets/docs.kaleido.io/platform/assets/images/solidity_ci_cd_pipeline-88f47add572b7e25630f33a6ee42f0b3.png) | Source commit → build/artifact → generated API → deploy/promote | [CI/CD pipeline](sources/pages/platform/web3-middleware/smart-contract-management/ci-cd-pipeline/index.md) |
| [Connector overview](sources/assets/docs.kaleido.io/platform/assets/images/connector_overview.drawio-1701f6af4b89bc0db6acec9a365e8d12.svg) | Business APIs, transaction flow, and reverse event flow | [Connectors overview](sources/pages/platform/web3-middleware/firefly-v2-connectors/connectors-overview/index.md) |
| [Connector internal architecture](sources/assets/docs.kaleido.io/platform/assets/images/connector_architecture.drawio-1b284857facf0c722c57fcd8f70e20de.svg) | Workflow Engine, handlers, Key Manager, node/provider, APIs, and streams | [Connector architecture](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/overview/index.md) |
| [Connector API architecture](sources/assets/docs.kaleido.io/platform/assets/images/connector_api_architecture.drawio-8a5090cfe26c9e3410261f3a5a9569e1.svg) | Standard/generated/custom APIs and flow bindings | [Connector APIs](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/apis/index.md) |
| [EVM connector flow](sources/assets/docs.kaleido.io/platform/assets/images/evm_connector_flow_example-31a38949d1b141f4d1d3f7d8c73427d9.png) | Resolve → validate → nonce/order → sign → submit → confirm | [Workflow Engine overview](sources/pages/platform/web3-middleware/workflowengine/index.md) |
| [Connector configuration profiles](sources/assets/docs.kaleido.io/platform/assets/images/connector_config_profiles.drawio-19caeb8a71144eea966fb5a253ab8ef7.svg) | Defaults → profiles → flow instances → per-transaction overrides | [Connector configuration](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/configuration/index.md) |
| [Workflow Engine high-level](sources/assets/docs.kaleido.io/platform/assets/images/workflow_engine_high_level-86c814a2e6ed16d3fa3d64120bbb2466.png) | Outbound, policy, inbound, event, and integration flow families | [Workflow Engine](sources/pages/platform/web3-middleware/workflowengine/index.md) |
| [Workflow execution model](sources/assets/docs.kaleido.io/platform/assets/images/workflow_engine_exec_model-3bb10cf6cbe137d7195743e39ab3a3f2.svg) | Synchronous executor versus durable asynchronous executor/queue lifecycle | [Runtime model](sources/pages/platform/web3-middleware/workflowengine/runtimemodel/index.md) |
| [Workflow state model](sources/assets/docs.kaleido.io/platform/assets/images/workflow_engine_statemodel-59e54eb4c304b46679f33fcec3eb1376.png) | Stage evaluation, handler output, transitions, and state updates | [State model](sources/pages/platform/web3-middleware/workflowengine/statemodel/index.md) |
| [Workflow subflows](sources/assets/docs.kaleido.io/platform/assets/images/workflow_engine_subflows-a8b2d3e757099272a1d08f54fd046d9e.png) | Reusable subflows, nested execution, and sequencing | [Subflows](sources/pages/platform/web3-middleware/workflowengine/subflows/index.md) |
| [Bitcoin transaction flow](sources/assets/docs.kaleido.io/platform/assets/images/btc_tx_flow-0caa712f768688878aefc44b275d2e08.png) | Caller-preselected UTXOs, multi-key signing, submission, monitoring, and fee replacement | [Bitcoin coin transfers](sources/pages/platform/web3-middleware/firefly-v2-connectors/btc/coin_transfers/index.md) |
| [Canton direct-signing flow](sources/assets/docs.kaleido.io/platform/assets/images/direct-flow-7533b8524c5412c5af733c375b15e6c3.png) | Participant-hosted party submission | [Canton flows](sources/pages/platform/web3-middleware/firefly-v2-connectors/canton/flows/index.md) |
| [Canton external-signing flow](sources/assets/docs.kaleido.io/platform/assets/images/ext-signing-flow-01f728981051ab576318f3177a1eae43.png) | Prepare, external Key Manager signing, and execute | [Canton flows](sources/pages/platform/web3-middleware/firefly-v2-connectors/canton/flows/index.md) |
| [Workflow flow model](sources/assets/docs.kaleido.io/platform/assets/images/flow_model-a4d08192b133dff56561dc97c5e90073.png) | Operations, stages, events, handlers, subflows, and providers | [Flow model](sources/pages/platform/web3-middleware/workflowengine/flowmodel/index.md) |
| [Connector streams](sources/assets/docs.kaleido.io/platform/assets/images/connector_streams.drawio-e94e45c2a1a3d42649edb9f57d108b90.svg) | Sources, checkpoints, processors, HTTP, Kafka, and custom handlers | [Connector streams](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/streams/index.md) |
| [HTTP Connector](sources/assets/docs.kaleido.io/platform/assets/images/http_connector_architecture.drawio-8d6e576349675a29bb2182f7a8194869.svg) | Webhooks, workflow requests, OAuth, TLS/mTLS, retry, and ACKs | [HTTP Connector](sources/pages/platform/web3-middleware/firefly-v2-connectors/http/index.md) |
| [FireFly v1 transaction manager](sources/assets/docs.kaleido.io/platform/assets/images/transactionhandleroverview-3564af3fd27db64765d01cd2c4157169.png) | Historical Transaction Controller/Sequencer and the “Order Manager” terminology | [Transaction management](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/transactionmanagement/overview/index.md) |

## Wallets, assets, and cross-chain

| Official visual | Best graph context | Source page |
|---|---|---|
| [Digital Assets architecture](sources/assets/docs.kaleido.io/platform/assets/images/digital_assets-9f7a405c6e978eed9b654c9703defae9.jpg) | Applications, wallets, tasks, data model, middleware, keys, and chain | [Digital Assets overview](sources/pages/platform/digital-assets/overview/index.md) |
| [Wallet resource model](sources/assets/docs.kaleido.io/platform/assets/images/wallets_resource_model-ab8153f8e77a210f98bd799d12a86cd1.png) | Wallet, asset, identifier, account, operation, request, transfer | [Wallets](sources/pages/platform/digital-assets/custody/wallets/index.md) |
| [Custody/tokenization asset model](sources/assets/docs.kaleido.io/platform/assets/images/asset-model-b671a4e5ca71eeaa84b3399d274204b4.png) | Custody stack versus tokenization stack and connector/workflow links | [Asset modeling recipe](sources/pages/platform/using-the-platform/recipes/asset-modeling/index.md) |
| [Multi-chain DvP](sources/assets/docs.kaleido.io/platform/assets/images/multi-chain-690a25ccb6bab723d7e8670bc40f1d2c.png) | HTLC locks, secret reveal, withdrawals, and refunds across ledgers | [Multi-chain DvP](sources/pages/platform/using-the-platform/recipes/dvp/multi-chain/index.md) |
| [Canton topologies](sources/assets/docs.kaleido.io/platform/assets/images/canton-topologies-b3c54d11f4804a6dffe63a94167a1b6b.png) | Participant, Global Synchronizer, private synchronizer, and remote participant | [Canton overview](sources/pages/platform/chain-infrastructure/cantonnodes/overview/index.md) |
| [Original FireFly architecture](sources/assets/docs.kaleido.io/platform/assets/images/firefly_architecture-f4fd0ed7d10f19d001b9fc42fdbdf38a.png) | Explicit v1 boundary in the FireFly bridge | [FireFly v1 introduction](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly/firefly-intro/index.md) |

The chapter embeds use these images as explanatory evidence, not as a claim
that every box in an older diagram is a current product or Console resource.
Read the adjacent caption and source page for generation and version context.

---

[Home](README.md) · [Source map](source-map.md) · [Complete catalog](source-catalog.md)
