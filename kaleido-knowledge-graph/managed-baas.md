[Home](README.md) · [Current product map](product-map.md) · [Current resource model](platform-resource-model.md) · [Console map](console-map.md) · [Self-hosting](self-hosting-and-operations.md) · [FireFly v2 deep dive](firefly-v2-deep-dive.md) · [FireFly bridge](firefly-bridge.md) · [Events](events-and-integrations.md) · [Keys](key-management.md) · [Contracts](smart-contracts.md)

# Managed BaaS generation

> **Evidence and generation boundary:** this chapter describes the archived documentation rooted at `/baas`. It is an **earlier/legacy generation relative to the current `/platform` documentation**, with a different resource hierarchy, credential model, service catalog, and Console vocabulary. “Earlier” and “legacy” are chronology labels here; they do **not** assert that a capability is deprecated, unavailable, or supported in a particular subscription today. Confirm the target deployment, release, region, entitlement, and live API before making an architecture decision.

The managed BaaS generation presented Kaleido as a full-stack, managed business-network platform rather than only a blockchain-node host. Its center of gravity was:

```text
Organization
  → Consortium / Network
      ├─ Membership
      └─ Environment
          ├─ node ─────────────────── associated with Membership
          ├─ application credential ─ associated with Membership
          ├─ member service ───────── associated with Membership
          └─ environment-wide utility service
```

The surrounding stack supplied contract REST APIs, ordered transaction delivery, event streams, wallets and external signers, identity and directory contracts, private messaging and document exchange, token tooling, explorers, cloud integrations, maintenance, and hybrid connectivity. This chapter reconstructs that model from the local archive and then maps it—cautiously—to the current platform.

## Navigate this chapter

- [Resource hierarchy and ownership](#resource-hierarchy-and-ownership)
- [Managed, customer-managed, and hybrid responsibility](#managed-customer-managed-and-hybrid-responsibility)
- [Protocols and the smart-contract layer](#protocols-and-the-smart-contract-layer)
- [Full-stack planes](#full-stack-planes)
- [Complete managed BaaS capability inventory](#complete-managed-baas-capability-inventory)
- [Applications, credentials, and API entry paths](#applications-credentials-and-api-entry-paths)
- [EthConnect and the REST Gateway transaction path](#ethconnect-and-the-rest-gateway-transaction-path)
- [Event streams](#event-streams)
- [App2App, Document Store, and Kafka](#app2app-document-store-and-kafka)
- [Registry, Address Book, and Directory](#registry-address-book-and-directory)
- [Key management, wallets, and HSMs](#key-management-wallets-and-hsms)
- [Smart Contract Management](#smart-contract-management)
- [Blockchain Application Firewall and multi-tenancy](#blockchain-application-firewall-and-multi-tenancy)
- [Configuration hierarchy](#configuration-hierarchy)
- [High availability, maintenance, and backup](#high-availability-maintenance-and-backup)
- [Console and API task map](#console-and-api-task-map)
- [Mapping the BaaS generation to current platform concepts](#mapping-the-baas-generation-to-current-platform-concepts)
- [Migration and verification questions](#migration-and-verification-questions)

## Resource hierarchy and ownership

![Official Kaleido BaaS resource model](sources/assets/docs.kaleido.io/baas/assets/images/kaleido_resource_model-64ac734a173e86d9cca9154e3187af3f.png)

*Official BaaS resource model showing centralized and decentralized membership ownership. [Source page](sources/pages/baas/using-kaleido/resource-model/index.md).*

### Core resources

| Resource | Scope and purpose | Important ownership rule |
| --- | --- | --- |
| Organization | Top-level Kaleido administrative tenant; owns a plan and can create or administer network resources | Invited users could access organization-owned resources; only the owner could add/remove users and manage billing or subscription changes |
| Consortium / Network | Groups the organizations and memberships participating in a business network | Could be operated centrally by one organization or decentralized across invited organizations |
| Membership | The participant identity through which an organization is represented in a consortium | Nodes, member services, and application credentials were created against a membership ID |
| Environment | Firewall-isolated deployment of a blockchain and its full-stack services inside a consortium | Inherited the consortium membership list; protocol, client, consensus, cloud, and region were environment choices |
| Node | Ledger runtime that accepted application connections and participated in the selected protocol | Belonged to one membership and one environment |
| Application credential | Runtime username/password used for node and member-service ingress | Belonged to one membership and one environment; the plaintext password was shown once and not stored by Kaleido |
| Member service | Runtime owned and controlled by one membership | Other memberships could not use it with their own application credentials |
| Utility service | Environment-wide shared capability | Accessible across members; provisioning membership identified who created it but did not necessarily own it |

The canonical source calls the hierarchy logical and one-to-one with parent resources. A membership was not synonymous with an organization: one organization could create multiple memberships to represent business units, and a consortium could contain memberships owned by several organizations. An Environment inherited the consortium membership list, while each Node, application credential, and member service was still bound to one membership.

Sources: [BaaS resource model](sources/pages/baas/using-kaleido/resource-model/index.md), [business-network governance](sources/pages/baas/using-kaleido/business-networks/governance/index.md), and [environments](sources/pages/baas/using-kaleido/environments/index.md).

### Centralized versus decentralized operation

| Pattern | Resource administration | Application access | Governance consequence |
| --- | --- | --- | --- |
| Centralized | One Kaleido Organization managed resources on behalf of all memberships | Operator distributed endpoints and membership-scoped credentials | Operational control remained with the operator even though resources were labeled by membership |
| Decentralized | Each invited Organization managed resources for its own membership or memberships | Each organization controlled its application credentials and member services | One organization could not administer another organization’s resources or inspect its credentials |

These were ownership patterns, not consensus settings. A centrally administered consortium could still have multiple logical memberships, while decentralization required separately administered organizations and did not arise merely from adding nodes.

### Member and utility services are different edges

```mermaid
flowchart TD
  O["Organization"] --> C["Consortium / Network"]
  C --> M["Membership"]
  C --> E["Environment"]
  E --> N["Node"]
  E --> U["Utility service"]
  M --> N
  M --> AC["Application credential"]
  M --> MS["Member service"]
  U -->|"shared value"| M
  AC -->|"authenticates to resources of same membership and environment"| N
  AC -->|"authenticates"| MS
```

The utility/member distinction changes deletion, access, and billing semantics. The archive explicitly names IPFS and HD Wallet as member-service examples, and Public Ethereum Tether and ID Registry as utility examples. Some utility capabilities were described as always-on and provisioned without counting against plan limits. Do not infer a service’s type solely from the fact that its creation request includes a `membership_id`; for a utility, that ID could identify the provisioning member rather than exclusive ownership.

Source: [BaaS resource model: services](sources/pages/baas/using-kaleido/resource-model/index.md#services).

## Managed, customer-managed, and hybrid responsibility

The BaaS archive describes more than one deployment boundary. It should not be flattened into “Kaleido runs everything” or “self-hosted.”

| Deployment pattern | Kaleido responsibility documented in `/baas` | Customer or member responsibility documented in `/baas` |
| --- | --- | --- |
| Fully managed SaaS | Console and management API; regional Kubernetes infrastructure; node/service lifecycle; network isolation; monitored platform components; tested releases and rolling orchestration | Consortium governance; resource configuration; application and administrative credentials; contracts and application code; signer selection; data classification; consuming-application reliability |
| Customer cloud integration | Managed runtime calls customer-selected cloud services | Own and policy-manage KMS/HSM, S3/Azure Blob, CloudWatch, IAM role/credentials, trust policies, and data retention |
| Private networking | Kaleido node could expose a private ingress through AWS PrivateLink | Customer configured VPC endpoint, subnets, security groups, DNS, and whether public ingress remained enabled |
| Hybrid PrivateStack | Network Bridge and Agent connected a private node to the Kaleido environment and bootstrapped its network identity | Customer ran the node on-premises or in its private cloud, controlled its network security, keys, data, and local operations |
| Externally managed signing or PKI | Kaleido orchestrated calls to an external signing backend or accepted public certificates | Customer generated, retained, rotated, and authorized private keys; for self-managed App2App crypto it also signed, verified, and decrypted client-side |

The archived product page calls the service “fully managed Enterprise SaaS,” while the hybrid page separately describes self-managed nodes connected through PrivateStack. PrivateStack did **not** mean the full Kaleido management plane was installed in the customer environment. The later self-hosted software/control-plane model is a separate evidence set; see [Self-hosting and operations](self-hosting-and-operations.md).

Sources: [Blockchain Business Cloud](sources/pages/baas/kaleido-platform/the-blockchain-business-cloud/index.md), [Borderless Blockchain and PrivateStack](sources/pages/baas/kaleido-platform/foundational-concepts/borderless/index.md), [customer AWS/Azure integrations](sources/pages/baas/using-kaleido/cloud-integrations/your-aws-azure-account/index.md), and [advanced private networking](sources/pages/baas/using-kaleido/cloud-integrations/privatelink/index.md).

### Responsibility invariants

- Kaleido-managed infrastructure did not remove the member’s responsibility for authorization, contract behavior, transaction semantics, or consumer idempotency.
- A customer-owned KMS master key protecting a node filesystem was not the same thing as a transaction-signing HSM key.
- A customer-owned S3 or Azure Blob destination did not make the runtime customer-hosted.
- A self-managed PrivateStack node did not imply a self-hosted Kaleido control plane.
- A membership label did not prove separate infrastructure; multi-tenant nodes could serve tenants below one operator-owned membership.
- The hybrid page describes self-managed nodes generically; it does not establish the exact Besu image, genesis, upgrade, or support procedure for every release. See [Chain Infrastructure and Besu](chain-infrastructure-and-besu.md) before interpreting it as a “manage my own Besu” runbook.

## Protocols and the smart-contract layer

The BaaS generation documented three blockchain families:

| Protocol family | Documented choices and status in the archive | Associated platform assistance |
| --- | --- | --- |
| Enterprise Ethereum | Hyperledger Besu (recommended in the archived selector), Geth, and Quorum; Clique PoA, Raft, and IBFT according to client compatibility | Genesis/environment configuration, nodes, private-transaction support for applicable clients, REST Gateway, event streams, wallets/signers, Solidity management, explorer, token services |
| Hyperledger Fabric | Multi-organization Fabric environments with per-membership CA, orderers, peers, channels, and chaincode lifecycle | Managed Fabric CA, default-channel orchestration, chaincode upload/promotion/deployment, Fabric explorer, and FabConnect references in release notes |
| Corda | Corda OS support is documented. One page says OS 4.8, while an older overview says 4.4 and “Corda Enterprise coming soon”; the OS page instead directs Enterprise customers to support. Treat the exact version and Enterprise availability as unresolved/release-sensitive. | Managed network CAs and notary, node/CorDapp lifecycle, built-in user registry, Network Bridge client access, and Corda-specific deployment configuration |

Sources: [multi-protocol support](sources/pages/baas/kaleido-platform/protocol/multi-protocol-support/index.md), [environment protocol selection](sources/pages/baas/using-kaleido/environments/index.md), [Fabric](sources/pages/baas/kaleido-platform/protocol/fabric/index.md), [Corda OS](sources/pages/baas/kaleido-platform/protocol/corda/corda-os/index.md), and the conflicting [R3 Corda overview](sources/pages/baas/kaleido-platform/protocol/corda/r3-corda/index.md).

### Ethereum transaction and privacy model

For Ethereum, a transaction was sent to one node and propagated by the network. Ordering was per signing address through consecutive nonces. Quorum and Besu private-transaction modes added private transaction managers and a private state path for designated parties. HD Wallets could generate many addresses to reduce address reuse, and the Token ZKP service offered another, separate privacy model for a documented Quorum-specific token flow.

Sources: [Enterprise Ethereum programming model](sources/pages/baas/kaleido-platform/protocol/ethereum/enterprise-ethereum/index.md#programming-model), [Ethereum privacy](sources/pages/baas/kaleido-platform/protocol/ethereum/privacy/index.md), and [Zero Knowledge Tokens](sources/pages/baas/kaleido-services/token-zkp/introduction/index.md).

### Smart-contract layer

The smart-contract layer had three distinct states:

1. **Source and artifact state** — a shared Contract Project, compilations, ABI, bytecode, and developer metadata in Smart Contract Management.
2. **Gateway/API state** — a promoted compilation became a Gateway API definition that EthConnect could expose as REST/OpenAPI.
3. **Chain state** — deployment created an immutable contract instance at a chain address; subsequent transactions changed its state.

Promotion was not deployment, an ABI was not an instance, and a generated API was not the source of ledger truth. The chain remained authoritative for deployed bytecode and state. See [Smart contracts](smart-contracts.md) for the current model and [Smart Contract Management](#smart-contract-management) below for the archived BaaS flow.

### Cross-chain boundary

The BaaS archive does not establish a general cross-chain transaction orchestrator. Several capabilities can look like one but carry narrower guarantees:

- Public Ethereum Tether anchored signed state proofs from one private chain into a contract on a public Ethereum network; it did not execute arbitrary business transactions on both chains.
- Chainlink brought off-chain data or processing results into a contract; an oracle call was not a general blockchain bridge.
- PrivateStack joined self-managed and managed nodes to the **same** business network; crossing infrastructure boundaries was not crossing chains.
- App2App and Document Exchange moved private off-chain data between members, not ledger state between blockchains.
- Token Swap / Atomic Swap used HTLC contracts to broker token trades between
  contracts on the same blockchain or across different blockchains. BaaS
  FireFly and release notes name Kaleido Token Swap functionality, but the
  snapshot has no standalone service chapter. That evidence supports a
  narrowly scoped HTLC capability, not a general cross-chain orchestrator.

Sources for the last item: [BaaS FireFly](sources/pages/baas/kaleido-platform/firefly/index.md#kaleido-core-extensible-components), [full-stack tokens](sources/pages/baas/kaleido-platform/full-stack/tokens/index.md), and [release history](sources/pages/baas/release-notes/release-versions/index.md). See [Cross-chain](cross-chain.md) for current workflow composition, HTLC/DvP, and Canton-specific models.

## Full-stack planes

![Official full-stack BaaS overview](sources/assets/docs.kaleido.io/baas/assets/images/full_stack_blockchain_b2b_tech_stack-6fd1a7a910c2f6be7c5ce05d4e730ce3.png)

*Official BaaS “full-stack blockchain” overview. It is a functional architecture, not a literal list of separately deployable services. [Source page](sources/pages/baas/kaleido-platform/full-stack/what-is-full-stack-blockchain/index.md).*

The full-stack documentation can be normalized into the following planes:

| Plane | BaaS capabilities | State or responsibility owned |
| --- | --- | --- |
| Business application | DApps, mobile/web apps, back-office systems, ESBs, serverless functions | User experience, business authorization, customer/client directory, idempotent processing |
| API and transaction | REST API Gateway/EthConnect, direct JSON-RPC/WSS, BAF, Kafka transaction ingress | ABI/type translation, admission control, nonce ordering, throttling, submission, receipts |
| Event and integration | Event Streams, webhooks, WebSockets, App2App, Document Store, Chainlink | Chain-to-app delivery, B2B payload exchange, oracle integration |
| Identity and key | Memberships, application credentials, Registry/Profile contracts, Address Book, Wallet, HD Wallet, CloudHSM | Participant identity, endpoint authentication, signing-key resolution, PKI-backed destinations |
| Asset and contract | Smart Contract Management, Token Factory, Token Swap, Token Explorer, Ether Pool, Token ZKP | Contract artifacts, deployment APIs, token operations/swaps, derived exploration |
| Chain and consensus | Ethereum, Fabric, Corda nodes; private transaction managers; Fabric CA; Rotate Signers; Tether | Ledger execution, consensus, replicated state, chain-specific governance |
| Operations | Console/Admin API, health dashboard, logs, backups, releases, HA/DR, cloud integrations | Desired infrastructure state, lifecycle, monitoring, maintenance, recoverability inputs |

This division is synthesized from the [full-stack overview](sources/pages/baas/kaleido-platform/full-stack/what-is-full-stack-blockchain/index.md), [API Gateway](sources/pages/baas/kaleido-platform/full-stack/api-gateway/index.md), [transactions](sources/pages/baas/kaleido-platform/full-stack/transactions/index.md), [events](sources/pages/baas/kaleido-platform/full-stack/events/index.md), [messaging](sources/pages/baas/kaleido-platform/full-stack/messaging/index.md), and [identity](sources/pages/baas/kaleido-platform/full-stack/identity/index.md). It does not introduce additional Kaleido products.

## Complete managed BaaS capability inventory

The inventory below covers every top-level service/capability family under the archived `kaleido-services` tree plus the adjacent FireFly, BAF, protocol, and operations capabilities that were reached through other BaaS sections. “Type” uses only the ownership stated by the archive; “integrated capability” means the docs do not establish a separate member/utility service object.

### Application, transaction, and event capabilities

| Capability | Documented role | Type or scope | Evidence |
| --- | --- | --- | --- |
| REST API Gateway / EthConnect | Generate REST/OpenAPI from Solidity ABI; compile/deploy/invoke/query; manage nonce and Kafka-backed ordered submission; retain receipts | Node-integrated application tier | [Introduction](sources/pages/baas/kaleido-services/ethconnect/introduction/index.md) |
| Event Streams | Subscribe to typed contract events and deliver JSON batches to webhook or WebSocket with checkpoint/retry | Configuration attached to a node and Gateway API | [Introduction](sources/pages/baas/kaleido-services/event-streams/introduction/index.md) |
| Blockchain Application Firewall | Reverse proxy for JWT/app-credential authentication and allowlist authorization of REST/JSON-RPC calls | Node-attached configuration/runtime | [Introduction](sources/pages/baas/kaleido-services/baf/introduction/index.md) |
| Block Explorer | Historical/realtime blocks, transactions, contracts, accounts, and analytics | Environment-specific console | [Explorer](sources/pages/baas/kaleido-services/block-explorer/block-explorer-introduction/index.md) |
| FireFly supernodes | Earlier multiparty application stack option on environment creation | Environment type/stack, not FireFly v2 | [BaaS FireFly](sources/pages/baas/kaleido-platform/firefly/index.md) |

### Identity, keys, and security

| Capability | Documented role | Type or scope | Evidence |
| --- | --- | --- | --- |
| On-Chain Registry | Deploy Directory and Profile contracts mapping membership identity proofs to Ethereum addresses and public profile data | Environment utility service | [Registry](sources/pages/baas/kaleido-services/registry/introduction/index.md) |
| Address Book | Browse memberships, runtimes, destinations, signing accounts, profiles, and activity | Provisioned-by-default environment utility | [Address Book](sources/pages/baas/kaleido-services/address-book/index.md) |
| Managed Wallet / EthWallet | Create individual Ethereum accounts and sign through RPC or linked services; optionally delegate to HSM/KMS | Membership-oriented managed signer | [Wallet](sources/pages/baas/kaleido-services/wallet/introduction/index.md) |
| HD Wallet | Deterministically derive many Ethereum accounts from one BIP39 seed | Environment-specific member service | [HD Wallet](sources/pages/baas/kaleido-services/hdwallet/introduction/index.md) |
| CloudHSM Signer | Discover external keys, assign/sign/submit transactions, and expose RPC/WSS/REST Gateway integration | Member service plus membership-scoped configuration | [CloudHSM](sources/pages/baas/kaleido-services/cloudhsm/introduction/index.md) |
| Fabric CA | Issue Fabric enrollment identities; use self-signed root or enroll as an intermediate | Per-membership Fabric service | [Fabric CA](sources/pages/baas/kaleido-services/fabric-ca/introduction/index.md) |

### Private B2B data and storage

| Capability | Documented role | Type or scope | Evidence |
| --- | --- | --- | --- |
| App2App Messaging | Bilateral encrypted/signed messages over a managed Kafka backbone and Socket.IO API | Member service | [App2App](sources/pages/baas/kaleido-services/app2app/introduction/index.md) |
| Document Exchange / Document Store | Hash, compress, encrypt, shard, deliver, acknowledge, organize, and retain files | Member-specific service | [Document Exchange](sources/pages/baas/kaleido-services/document-store/introduction/index.md) |
| IPFS | Content-addressed peer-to-peer storage and retrieval inside an environment | Member service | [IPFS](sources/pages/baas/kaleido-services/ipfs/introduction/index.md) |

### Contracts, tokens, consensus, and interoperability

| Capability | Documented role | Type or scope | Evidence |
| --- | --- | --- | --- |
| Smart Contract Management | Shared Contract Projects, managed/precompiled builds, promotion, Gateway API generation, and instance deployment | Business-network/shared-asset control-plane capability | [Introduction](sources/pages/baas/kaleido-services/smart-contract-management/introduction/index.md) |
| Digital Assets / Token Factory | Create and operate ERC-20 and ERC-721 token contracts | Integrated token capability | [Digital Assets](sources/pages/baas/kaleido-services/digital-assets/introduction/index.md) and [Token Factory](sources/pages/baas/kaleido-services/digital-assets/token-factory/index.md) |
| Token Swap / Atomic Swap | Broker HTLC-based token trades between token contracts on the same or different blockchains; exposed as a BaaS FireFly integration | Release-noted/documented capability; no standalone service chapter is present in this snapshot | [BaaS FireFly](sources/pages/baas/kaleido-platform/firefly/index.md#kaleido-core-extensible-components), [full-stack tokens](sources/pages/baas/kaleido-platform/full-stack/tokens/index.md), and [release history](sources/pages/baas/release-notes/release-versions/index.md) |
| Token Explorer | Discover token contracts, balances, owners, minters, and transfers | Environment exploration UI | [Token Explorer](sources/pages/baas/kaleido-services/digital-assets/token-explorer/index.md) |
| Zero Knowledge Tokens | Fund, privately transfer, and withdraw ZTH-backed ERC-20 value using Anonymous Zether | Documented service, with Quorum-only caveat in the archived page | [Token ZKP](sources/pages/baas/kaleido-services/token-zkp/introduction/index.md) |
| Ether Pool | Allocate the environment’s prefunded native Ether balance | Environment-shared utility | [Ether Pool](sources/pages/baas/kaleido-services/ether-pool/index.md) |
| Rotating Block Signers | Rotate active IBFT validators where the environment had more potential signers than the documented active cap | Environment/consensus utility | [Rotate Signers](sources/pages/baas/kaleido-services/rotate-signers/introduction/index.md) |
| Public Ethereum Tether | Collect signed private-chain block-hash reports and anchor them to a public Ethereum contract | Environment utility service | [Tether](sources/pages/baas/kaleido-services/tether/introduction/index.md) |
| Chainlink | Join member-provisioned Chainlink nodes around common token/oracle contracts for off-chain data | Third-party service integration | [Chainlink](sources/pages/baas/kaleido-services/3rd-party-services/chainlink/introduction/index.md) |

### Operations and cloud integration

| Capability | Documented role | Type or scope | Evidence |
| --- | --- | --- | --- |
| Environment chain-data backup | Scheduled incremental canonical-chain exports for Geth, Quorum, and Besu | Environment configuration using the system monitor node | [Environment backup](sources/pages/baas/kaleido-services/env-backup/index.md) |
| Node/service backup | On-demand export of node or Fabric CA content, including otherwise unsurfaced data and keys, to customer storage | Membership configuration attached to runtime | [Node and service backups](sources/pages/baas/using-kaleido/cloud-integrations/backup/index.md) |
| KMS filesystem protection | Encrypt node-mounted key material with a customer-controlled master key | Per-node cloud configuration | [KMS](sources/pages/baas/using-kaleido/cloud-integrations/kms/index.md) |
| Log streaming | Send node logs to customer CloudWatch; `/logs` remained available for polling | Cloud configuration | [Log streaming](sources/pages/baas/using-kaleido/cloud-integrations/log-streaming/index.md) |
| PrivateLink | Keep node-ingress traffic on the AWS backbone | Optional private ingress and customer VPC endpoint | [Private networking](sources/pages/baas/using-kaleido/cloud-integrations/privatelink/index.md) |
| PrivateStack | Join customer-operated nodes to the managed network | Hybrid bridge and agent | [Borderless Blockchain](sources/pages/baas/kaleido-platform/foundational-concepts/borderless/index.md) |

This is an archive inventory, not a statement that every item can be ordered in a current account. Plan limits, protocol restrictions, release gates, region support, third-party prerequisites, and entitlement requirements appear throughout the source pages.

## Applications, credentials, and API entry paths

### Two credential planes

| Credential | Used against | Scope | Transport |
| --- | --- | --- | --- |
| Administrative API key | SaaS management API for consortia, environments, nodes, services, configurations, logs, and lifecycle | One user acting for one Organization | `Authorization: Bearer <key>` |
| Runtime application credential | Direct node and service endpoints | One Membership in one Environment | HTTP Basic authentication over TLS |

An administrative API key did not authenticate to a node runtime, and an application credential did not authorize SaaS control-plane administration. The archive says an application credential for membership A could reach nodes and member services belonging to A in the same Environment, but not membership B’s resources or a resource in another Environment. The secret was shown once; Kaleido retained a salted verifier rather than the plaintext.

Sources: [APIs and authentication](sources/pages/baas/using-kaleido/apis/index.md), [administrative API keys](sources/pages/baas/developers/automation/api-keys/index.md), and [runtime application credentials](sources/pages/baas/developers/app/credentials/index.md).

### What connected to Kaleido

| Application/client style | BaaS endpoint | Typical responsibility left in the client |
| --- | --- | --- |
| Web3.js, Ethers.js, Web3j, Nethereum, Web3.py, Truffle, Remix, MetaMask | Ethereum JSON-RPC HTTP/WSS through node or BAF | ABI handling, signing if external, nonce/retry unless using a managed signing/submission path |
| REST/OpenAPI client, ESB, backend microservice, serverless function | EthConnect generated Gateway API or webhook | Business payload, signer selection, correlation/idempotency, receipt handling |
| Kafka producer/consumer integration | EthConnect request/reply topics or the platform’s managed Kafka-backed features | Topic protocol and acknowledgements; this was not one generic Kafka API for all services |
| Webhook receiver | Event Stream or EthConnect webhook | Authentication of callback endpoint, idempotent processing, timely success/failure response |
| WebSocket client | JSON-RPC WSS, Event Stream WSS, or App2App Socket.IO | Connection lifecycle, subscription, replay/commit behavior |
| Document application | Document Exchange REST/UI/Socket.IO notification | File classification, retention, destination selection, business correlation |
| Infrastructure automation | Admin API, Kaleido CLI, Terraform | Desired-resource state, secret handling, sequencing, failure recovery |

Source: [Web3 libraries](sources/pages/baas/developers/app/web3/index.md), [regional runtime endpoints](sources/pages/baas/developers/app/regional-endpoint-urls/index.md), [infrastructure as code](sources/pages/baas/developers/automation/infrastructure-as-code/index.md), and [Terraform](sources/pages/baas/developers/automation/terraform/index.md).

### Administrative resource paths

The Admin API used hierarchical REST paths, with long and short forms:

```text
/api/v1/consortia/{consortium_id}/environments/{environment_id}/nodes
/api/v1/consortia/{consortium_id}/environments/{environment_id}/services
/api/v1/consortia/{consortium_id}/environments/{environment_id}/configurations

/api/v1/c/{consortium_id}/e/{environment_id}/n/{node_id}
```

Collections supported field selection, sorting, pagination, and filtering. Runtime URLs were region-specific hostnames containing Environment ID, resource ID, and endpoint type, for example `-rpc`, `-wss`, `-connect`, `-ptx`, or service-specific suffixes.

Sources: [REST resource model](sources/pages/baas/developers/automation/resource-model/index.md) and [regional endpoint URLs](sources/pages/baas/developers/app/regional-endpoint-urls/index.md).

## EthConnect and the REST Gateway transaction path

![Official REST API Gateway overview](sources/assets/docs.kaleido.io/baas/assets/images/infographic_ethconnect-7c6ea7cf58903a7e0ea360f95cebad45.png)

*Official BaaS REST API Gateway/EthConnect overview. [Source page](sources/pages/baas/kaleido-services/ethconnect/introduction/index.md).*

EthConnect was both an application abstraction and a transaction-delivery system:

- It accepted Solidity source/archives or ABI-oriented definitions.
- It generated typed REST and OpenAPI/Swagger surfaces.
- It mapped JSON arguments to ABI/RLP data.
- It exposed deployment, method invocation, read-only calls, and event subscription.
- It selected a signing account through `kld-from`.
- It handled gas estimation/defaulting, nonce allocation, concurrency, throttling, and submission.
- It supported synchronous and Kafka-backed asynchronous operation.

Sources: [EthConnect introduction](sources/pages/baas/kaleido-services/ethconnect/introduction/index.md) and [Smart Contract APIs](sources/pages/baas/kaleido-services/ethconnect/rest-apis/index.md).

### API shapes

| API shape | Path concept | Use |
| --- | --- | --- |
| Gateway API | ABI plus a caller-supplied contract address | Call any compatible deployed instance |
| Instance API | ABI fixed to one registered contract address | Give an instance a stable, scoped API |
| Root deployment | Constructor request | Deploy a new instance |
| Read operation | `GET`, view method, or `kld-call` | Execute read-only `eth_call` behavior |
| Write operation | `POST /:method_name` | Build, sign, and submit an on-chain transaction |

Important request controls included `kld-from`, `kld-ethvalue`, `kld-gas`, `kld-gasprice`, `kld-sync`, `kld-call`, Quorum/Tessera private-transaction fields, and `kld-register` for a friendly instance path. Exact names and supported semantics are release-sensitive.

### Synchronous path

```text
Application REST call
  → generated Gateway API
  → ABI validation and transaction assembly
  → signer selection
  → nonce allocation and signing
  → node submission
  → wait for mining
  → transaction receipt in the HTTP response
```

Setting `kld-sync` blocked the API call until the transaction was mined or failed. This was convenient for development and simple integrations, but it coupled caller latency to chain processing.

### Asynchronous path

```text
Application REST call or webhook
  → generated API / `/hook` / `/fasthook`
  → private Kafka request topic
  → EthConnect ordering, throttling, nonce management
  → managed wallet, node account, or CloudHSM signer
  → Ethereum node
  → mined success, mined failure, or submission error
  → receipt store / reply path
```

Without `kld-sync`, a REST write was queued over the managed Kafka tier and returned an ID immediately. `/fasthook` (and `/`) returned after handing the message to the Kafka client; `/hook` waited for Kafka acknowledgement. Later, `/replies/{id}` returned the stored success, failure, or error receipt. A transport acknowledgement therefore did **not** mean the transaction was mined or successful.

Sources: [synchronous versus asynchronous REST](sources/pages/baas/kaleido-services/ethconnect/rest-apis/index.md#synchronous-vs-asynchronous), [webhooks](sources/pages/baas/kaleido-services/ethconnect/webhooks/index.md), and [receipt store](sources/pages/baas/kaleido-services/ethconnect/receipt-store/index.md).

### Ordering and signer resolution

Ethereum requires one gap-free nonce sequence per sender address. The BaaS transaction layer used Kafka to smooth bursts and EthConnect to serialize/manage nonce assignment for horizontally scaled applications. The selected `from` address could resolve to:

- a node-held account;
- an account in a managed Wallet;
- an HD Wallet signing path where supported by the calling interface; or
- a key discovered by a CloudHSM Signer in the same membership.

The BAF could additionally restrict which authenticated principal was allowed to use which `from` key and target which `to` contract. This is the earlier-generation answer to much of what might be called an “Order Manager”; the archive does not define a separate service by that name. Current Workflow Engine sequencing is a different implementation model; see [Workflow and ordering](workflow-and-ordering.md).

## Event streams

![Official BaaS Event Streams overview](sources/assets/docs.kaleido.io/baas/assets/images/infographic_eventstreams-3dbf2527480f4cb7e567a311b982cb45.png)

*Official BaaS Event Streams overview. [Source page](sources/pages/baas/kaleido-services/event-streams/introduction/index.md).*

An Event Stream was attached to a node and contained one or more contract-event subscriptions. The stream selected a delivery mode; a subscription selected:

- a Gateway API containing the event ABI;
- an event signature;
- a starting block, including block zero for history; and
- optionally one contract instance address, otherwise all contracts matching the signature.

This dependency mattered even for contracts deployed through Web3: the application first had to register or create a compatible Gateway API so the event ABI was available for decoding.

### Delivery modes and controls

| Mode | Configuration | Delivery behavior |
| --- | --- | --- |
| Webhook | Target URL, optional headers, batch size, timeout, blocked-retry settings | POST decoded JSON batches to an HTTP endpoint |
| WebSocket | Stream topic; client listens on the Gateway’s `/ws` endpoint | Push decoded JSON arrays over a long-lived authenticated connection |

The introduction promises exponential backoff, batching, checkpointing, and **at-least-once** delivery. Suspend paused delivery; resume could deliver missed events according to the subscription checkpoint/start configuration. Applications therefore had to deduplicate, and operators had to test replay after callback failure, disconnection, node restart, and stream reconfiguration.

Sources: [Event Streams introduction](sources/pages/baas/kaleido-services/event-streams/introduction/index.md), [webhook usage](sources/pages/baas/kaleido-services/event-streams/usage-webhooks/index.md), and [WebSocket usage](sources/pages/baas/kaleido-services/event-streams/usage-websockets/index.md).

### Custom event-handler boundary

The BaaS Event Streams pages establish webhook and WebSocket delivery, not an arbitrary customer handler running inside the managed stream runtime. Custom processing therefore lived behind the webhook—in a serverless function, service, ESB, analytics pipeline, or other application—or in a WebSocket consumer. The current Hosted Provider/custom event handler model is a separate `/platform` capability; see [Events and integrations](events-and-integrations.md#custom-event-handlers-and-hosted-providers).

### Event Hub terminology

The BaaS archive does not establish a separately deployable product called **Event Hub**. In this generation, likely meanings are:

- contract Event Streams for node-to-application delivery;
- App2App/Document Exchange over the managed Kafka backbone;
- direct Kafka request/reply topics for EthConnect; or
- the FireFly v1 event/multiparty stack.

Those paths have different payloads, offsets, security models, and delivery contracts. See [Events and integrations](events-and-integrations.md) for the current stream/provider model.

## App2App, Document Store, and Kafka

![Official App2App messaging overview](sources/assets/docs.kaleido.io/baas/assets/images/infographic_app2app-d1f4e13e821e6b0db27ef785c3ff5822.png)

*Official BaaS App2App messaging overview. [Source page](sources/pages/baas/kaleido-services/app2app/introduction/index.md).*

### App2App message path

```text
Sending application
  → membership-scoped App2App service
  → sender destination URI and certificate
  → sign + encrypt for recipient destination certificate
  → managed Kafka transport
  → recipient App2App service
  → decrypt + verify
  → recipient Socket.IO subscription
```

A destination was a targetable URI backed by its own X.509 certificate. The destination certificate was published under the membership’s Registry profile so senders could encrypt and receivers could verify signatures. Kaleido-managed destinations kept the private crypto path in the service. With self-managed cryptography, the customer uploaded the public certificate and performed message signing, signature verification, and decryption in its own client.

The Socket.IO connection used runtime application credentials. Producers emitted `produce`; consumers subscribed to destination URIs. `auto_commit=false` required one explicit `commit` per delivered message. `read_ahead` allowed concurrent processing while commits remained ordered. `batch_size` and `batch_timeout` amortized PKCS#7 crypto for managed destinations.

Sources: [App2App destinations](sources/pages/baas/kaleido-services/app2app/destinations/index.md), [send/receive API](sources/pages/baas/kaleido-services/app2app/send-receive/index.md), and [self-managed cryptography](sources/pages/baas/kaleido-services/app2app/self-managed-crypto/index.md).

### Document Exchange path

Document Exchange used the same Registry/destination trust fabric and Kafka backbone but implemented a file protocol:

1. Hash the document and transfer metadata.
2. Sign the transfer hash.
3. Compress and symmetrically encrypt the document.
4. Split it into 256 KiB shards and send shards over Kafka.
5. Encrypt the symmetric key to the recipient destination certificate.
6. Reassemble, decrypt, decompress, and verify the document hash and sender signature.
7. Store it in Kaleido-hosted storage or a customer S3/Azure Blob target.
8. Sign and return an encrypted acknowledgement.

This is a stronger statement than “Kafka moves a file”: the service defined sharding, envelope encryption, identity lookup, integrity verification, acknowledgement, storage, and transfer status around Kafka.

Sources: [Document Exchange introduction](sources/pages/baas/kaleido-services/document-store/introduction/index.md) and [document protocol architecture](sources/pages/baas/kaleido-services/document-store/architecture/index.md).

### Kafka means four different things here

| Kafka use | Producer/consumer contract | Do not confuse with |
| --- | --- | --- |
| EthConnect transaction backbone | REST/webhook or direct topic request → ordered transaction worker → reply/receipt | Current FireFly v2 Kafka Connector, which is documented as outbound event delivery |
| App2App backbone | Encrypted bilateral message envelopes and delivery/commit behavior | A customer-visible general-purpose Kafka cluster |
| Document Exchange backbone | Encrypted shards, metadata, and acknowledgement protocol | Storing documents directly in Kafka |
| BaaS FireFly / Supernode message bus | Reliable transport and delivery inside the multiparty FireFly stack | EthConnect transaction ordering, App2App/Document Exchange protocols, or the current outbound Kafka Connector |

The full-stack messaging page describes at-least-once delivery plus idempotent consumption as the intended enterprise pattern. A Kafka acknowledgement, App2App delivery report, document acknowledgement, Ethereum receipt, and Event Stream checkpoint are separate milestones.

Sources: [off-chain private messaging](sources/pages/baas/kaleido-platform/full-stack/messaging/index.md) and [BaaS FireFly components](sources/pages/baas/kaleido-platform/firefly/index.md#kaleido-core-extensible-components).

## Registry, Address Book, and Directory

![Official On-Chain Registry overview](sources/assets/docs.kaleido.io/baas/assets/images/infographic_registry-089e6d308617bdeed5bfb21c7d236532.png)

*Official BaaS On-Chain Registry overview. [Source page](sources/pages/baas/kaleido-services/registry/introduction/index.md).*

Three similarly named concepts must remain separate:

| Concept | Authoritative data | Purpose |
| --- | --- | --- |
| On-Chain Registry | Directory and Profile smart contracts deployed into the Environment | Bind a membership’s X.509-backed organizational identity to an Ethereum address; optionally register user identities beneath that organization; publish consortium-readable profile key/value data |
| Address Book | Platform/runtime inventory plus Registry-derived identity information | Browse memberships, runtimes, destinations, signing accounts, profile entries, and resource activity |
| External client/customer directory | Customer application or enterprise identity system | Model end users, customers, legal entities, roles, and business authorization |

The Registry was an environment utility. Its provisioning created two contracts:

- **Directory** — organizational identities and their Ethereum ownership
  address, plus optional user identities registered beneath an organization.
- **Profile** — public key/value entries associated with registered addresses, including App2App/Document destination certificates, public encryption keys, private-transaction addresses, or other shared metadata.

An external X.509 identity certificate remained an off-chain proof that peers could inspect; the on-chain registration bound it to an Ethereum owner address. A Kaleido-managed self-signed path retained an encrypted identity private key in the service. An externally signed path required the member to retain the certificate key and use the CLI to prove ownership and submit signed Registry/Profile operations.

The CLI could create and query users under one registered organization. It
explicitly could **not** list a global phonebook of all users: the broadest user
query was bounded by an organization ID. This organization → user identity edge
still did not turn the Registry into a customer/CRM directory.

Sources: [Registry introduction](sources/pages/baas/kaleido-services/registry/introduction/index.md), [certificate model](sources/pages/baas/kaleido-services/registry/pki/index.md), [Console usage](sources/pages/baas/kaleido-services/registry/ui-usage/index.md), and [CLI/self-managed identity](sources/pages/baas/kaleido-services/registry/cli-usage/index.md).

The Address Book was not the Registry database under a second name. It presented a larger environment view:

- memberships and their owning organizations;
- node/service runtimes;
- App2App and Document Exchange destinations;
- node, managed-wallet, and CloudHSM signing accounts;
- on-chain profile entries; and
- a time-stamped resource create/update/delete/state-transition activity log.

HD Wallet-derived accounts were explicitly excluded from the Address Book signing-account panel. Also, nothing in this model makes the Registry a full customer directory. An application should retain its customer/client records and map them to membership, destination, wallet, or signing-address references as needed.

Source: [Address Book](sources/pages/baas/kaleido-services/address-book/index.md). See also [Digital Assets and directory integration](digital-assets-and-directory.md).

## Key management, wallets, and HSMs

![Official CloudHSM Signer overview](sources/assets/docs.kaleido.io/baas/assets/images/infographic_cloudhsm-96d25bbf4dd3438cad58703c701b5683.png)

*Official BaaS CloudHSM Signer overview. [Source page](sources/pages/baas/kaleido-services/cloudhsm/introduction/index.md).*

“Key management” in the BaaS generation covered several independent key classes:

| Key class / service | Where private material lived | Primary use | Recovery/control implication |
| --- | --- | --- | --- |
| Node protocol and signing keys | Generated in the node filesystem/container; encrypted at rest | Node identity, block signing, node-based transaction signing, private-transaction components | Deleted with node unless exported through a supported backup; optional customer KMS protected the mounted material |
| Managed Wallet / EthWallet accounts | Managed-wallet runtime, or delegated to a linked external signer | Individual Ethereum transaction accounts | Exposed account/RPC APIs; linked services could select an address |
| HD Wallet accounts | Deterministic tree derived from one BIP39 seed | Many addresses, partitioning, reduced reuse | Seed custody is the recovery root; one compromise has broad derivation impact |
| CloudHSM Signer keys | Customer AWS CloudHSM, AWS KMS, Azure Key Vault, or HashiCorp Vault backend as described by backend pages | Off-platform Ethereum signing | Kaleido discovered public addresses and sent payloads/hashes for signing; private keys remained in customer backend |
| Registry/App2App X.509 keys | Kaleido-managed service or customer client/PKI depending on selected mode | Organizational proof, destination encryption, message signing | External mode placed issuance, rotation, signing, verification, and decryption on the member |
| KMS master encryption key | Customer AWS KMS or Azure Key Vault | Encrypt node filesystem/key material at rest | This key encrypted other material; it was not itself the Ethereum transaction signer |

Sources: [BaaS key architecture](sources/pages/baas/kaleido-platform/architecture-reference/keys/index.md), [Managed Wallet](sources/pages/baas/kaleido-services/wallet/introduction/index.md), [HD Wallet](sources/pages/baas/kaleido-services/hdwallet/introduction/index.md), [CloudHSM](sources/pages/baas/kaleido-services/cloudhsm/introduction/index.md), and [node KMS integration](sources/pages/baas/using-kaleido/cloud-integrations/kms/index.md).

### CloudHSM request path

```text
REST Gateway or JSON-RPC `eth_sendTransaction`
  → use `from` address as key reference
  → CloudHSM Signer discovers matching external key
  → assign nonce and build RLP transaction
  → customer HSM/KMS/Vault signs
  → signer normalizes Ethereum signature
  → `eth_sendRawTransaction` to bound node
```

Backend pages document AWS CloudHSM, AWS KMS, Azure Key Vault, and HashiCorp Vault. The summary introduction lists only a subset, so backend support is demonstrably version-sensitive. Curve support also varied by backend/page; the target key had to be compatible with Ethereum signing, and the live backend/service schema must be checked.

Sources: [AWS CloudHSM](sources/pages/baas/kaleido-services/cloudhsm/aws-cloudhsm/index.md), [AWS KMS](sources/pages/baas/kaleido-services/cloudhsm/aws-kms/index.md), [Azure Key Vault](sources/pages/baas/kaleido-services/cloudhsm/azure-keyvault/index.md), and [HashiCorp Vault](sources/pages/baas/kaleido-services/cloudhsm/hashicorp-vault/index.md).

The safest operational questions are: who can request a signature, what policy constrains `from` and `to`, who owns nonce authority, how keys are rotated without address loss, how audit records are retained, what happens when the external signer is unavailable, and how backups/restores affect node-held keys. See [Key management](key-management.md) for the current Key Manager model.

## Smart Contract Management

The archived Smart Contract Management flow treated contracts as shared business-network assets:

```text
Contract Project
  → source from GitHub, uploaded `.sol`/`.zip`, or precompiled ABI + bytecode
  → Compilation
  → promote to an Environment
  → Gateway API
  → select a node and signer
  → deploy one or more contract instances
  → generated REST/OpenAPI + event subscriptions + richer Explorer decoding
```

### Artifact lifecycle

| Stage | Stored/managed object | Not yet guaranteed |
| --- | --- | --- |
| Contract Project | Named shared project and source-input strategy | Successful compilation |
| Compilation | Compiler/EVM settings, source or submitted ABI/bytecode/devdocs, success/failure result | Promotion or chain deployment |
| Promotion | Makes a compilation available to one Environment with a Gateway API name | A contract address |
| Instance deployment | Constructor transaction through a selected node and signing account | Business correctness or upgrade governance |
| Registered instance through Smart Contract Management | Contract address associated with API/ABI metadata; the Transaction Analyzer exposes a matching deployment on every node | Business correctness or proof that externally deployed bytecode matches unless the analyzer identifies it |

The archive lists GitHub import, direct source upload, and precompiled input. Promoting to an Environment generated a Gateway API on every node; deploying through its root `POST` created an instance, and the Transaction Analyzer exposed matching deployed instances on every node. Multiple instances could share one compilation/ABI but retain different on-chain state. ABI availability also let the Explorer decode transaction inputs and let Event Streams decode logs. The single-node caveat applies instead to direct `POST /abis` registration through one node's **+ Connect** path; making that API available elsewhere required explicit repetition unless Smart Contract Management was used.

Sources: [Smart Contract Management introduction](sources/pages/baas/kaleido-services/smart-contract-management/introduction/index.md), [usage and promotion](sources/pages/baas/kaleido-services/smart-contract-management/usage/index.md), and [EthConnect integration](sources/pages/baas/kaleido-services/ethconnect/rest-apis/index.md#smart-contract-management-integration).

### Governance boundary

Smart Contract Management governed artifacts and deployment workflows; it did not make contract code safe, make an upgrade atomic, or replace on-chain access control. A production process still needed:

- peer review and reproducible builds;
- ABI/bytecode verification;
- signer and deployer authorization;
- chain-specific upgrade/proxy governance;
- address and version promotion records;
- event/API compatibility tests; and
- a rollback strategy that acknowledges deployed bytecode is immutable.

The current Smart Contract Manager has an evolved service/resource model. Do not assume Contract Project, compilation, promotion, Gateway API, action, build, and deployment IDs are interchangeable across generations. See [Smart contracts](smart-contracts.md).

## Blockchain Application Firewall and multi-tenancy

The BAF sat between applications and a blockchain node as a reverse proxy. It combined:

```text
authentication
  → claim mapping
    → ruleset selection
      → per-request JSON-RPC / REST authorization
        → node
```

### Authentication and authorization

| Layer | Documented controls |
| --- | --- |
| Authentication | JWT signed by configured OAuth/OIDC public keys; Kaleido application credentials through Basic auth or API-key form |
| Claim mapping | Ordered mappings matched JWT claims or application-credential properties to a ruleset |
| Ruleset | Whitelist permissions for chain info, blocks, receipts, transactions, filters/subscriptions, accounts, signing, calls, estimates, deployments, raw transactions, arbitrary RPC methods |
| Transaction inspection | Extract `from`, `to`, operation type, and externally signed sender from EIP-155 raw transactions |
| Browser access | CORS origins/method/header policy |
| Audit/debug | Request type and timing at normal logging; more authentication/authorization detail at higher logging |

The REST Gateway translated REST calls into JSON-RPC, so it also enforced the selected ruleset. For asynchronous Kafka delivery, an internally signed JWT carried the original security context rather than persisting the caller’s original credential.

Sources: [BAF introduction](sources/pages/baas/kaleido-services/baf/introduction/index.md), [usage](sources/pages/baas/kaleido-services/baf/usage/index.md), [rulesets](sources/pages/baas/kaleido-services/baf/rulesets/index.md), [claim mappings](sources/pages/baas/kaleido-services/baf/mappings/index.md), and [OAuth/OIDC](sources/pages/baas/kaleido-services/baf/oauth/index.md).

### Multi-tenant node model

The archive models lower-tier participants as `tenant` resources below an operator-owned membership:

```text
Network Operator Organization
  → operator Membership
      ├─ Tenant { tag, string properties }
      │   → app credential ID or JWT claim
      └─ shared Node
          → BAF configuration
              → references tenant tag
              → templated mapping and ruleset
```

Tenant properties could map an external application user/organization ID to allowed keys, contracts, and RPC operations. Adding, removing, or changing tagged tenants dynamically regenerated policy without restarting the node. General BAF configuration changes required a node/BAF reset, while application-credential rotation, OAuth public-key changes, and tenant changes propagated dynamically.

Sources: [multi-tenant nodes](sources/pages/baas/using-kaleido/multi-tenancy/index.md) and [BAF dynamic updates](sources/pages/baas/kaleido-services/baf/usage/index.md#dynamic-update-for-application-credentials-public-keys-and-tenants).

This was access multi-tenancy over shared infrastructure. It did not, by itself, make all EVM ledger state confidential between tenants. Contract design, private transactions, separate addresses, and application data controls still determined data visibility.

## Configuration hierarchy

Configurability existed at several scopes, and a change at one scope could restart resources:

| Scope | Examples | Operational effect |
| --- | --- | --- |
| Organization/plan | users, API keys, subscription limits, regions/entitlements | Constrained which resources and deployment models could be created |
| Consortium | membership ownership, invitations, region allowlist, governance | Applied to participating organizations and child Environments |
| Environment | protocol/client/consensus, release, cloud/region, backup frequency, reusable cloud configurations | Defined the chain and service isolation boundary |
| Membership | nodes, member services, application credentials, tenants/tags, KMS/HSM/storage/log configurations | Separated administration and runtime access by participant |
| Node | role, size, BAF and referenced tenant tag, backup/KMS/log/PrivateLink integration, event streams | Reset/restart often required for attached configuration changes |
| Service | size, backend/storage configuration, destinations, service-specific settings | Could require service restart or reconciliation |
| Contract API / transaction | ABI, instance address, `kld-*` request fields, private recipients | Affected one API or invocation |
| Event stream/subscription | transport, topic/URL, batching, retry, start block, event/address filter | Controlled replay and delivery behavior |
| App2App connection | `auto_commit`, `read_ahead`, `batch_size`, `batch_timeout` | Controlled acknowledgement, concurrency, and crypto batching |

The management API modeled reusable cloud integrations as Environment `configuration` resources and then attached/referenced them from nodes or services. That relation is different from the current Platform’s File Sets, Credential Sets, profiles, bindings, and Runtime configuration.

Sources: [advanced blockchain configuration](sources/pages/baas/using-kaleido/blockchain-advanced-configuration/index.md), [BAF usage](sources/pages/baas/kaleido-services/baf/usage/index.md), [App2App tuning](sources/pages/baas/kaleido-services/app2app/send-receive/index.md#tuning-parameters-in-socketio-connection-url), and [cloud integrations](sources/pages/baas/using-kaleido/cloud-integrations/your-aws-azure-account/index.md).

## High availability, maintenance, and backup

### Availability architecture

The architecture pages describe Kubernetes-based microservices, multi-availability-zone regional clusters, active/active platform components, active/passive safeguards for stateful runtimes, elastic filesystems, cloud-native load balancers, and multi-region/multi-cloud networks. Tenant network policies and per-resource directories supplied logical/data isolation.

A crucial limitation is explicit: blockchain node software did not support active/active execution in this architecture. Infrastructure maintenance or resource failover moved a node through active/passive restart, documented as approximately two minutes in the archived policy. Network-level availability therefore depended on multiple nodes and protocol quorum, not only one runtime’s failover.

Sources: [HA/DR](sources/pages/baas/kaleido-platform/architecture-reference/hadr/index.md), [tenancy and isolation](sources/pages/baas/kaleido-platform/architecture-reference/tenancy-isolation/index.md), and [infrastructure maintenance](sources/pages/baas/kaleido-platform/maintenance/infrastructure/index.md).

### Maintenance ownership

| Layer | Archived maintenance model |
| --- | --- |
| Console, management API, shared monitoring/infrastructure | Kaleido continuous delivery |
| Host, Kubernetes, storage, networking | Kaleido planned/emergency/optimization maintenance with documented notification policy |
| Blockchain protocol and full-stack service releases | Tested release bundle; user could initiate an Environment upgrade and stage it through dev/test/prod |
| Baseline currency | Archive says Kaleido could automatically advance old Environments after at least one month’s notice |
| Chain continuity | Nodes upgraded one at a time where possible; applications still needed retry/reconnect behavior |

The archive’s specific maintenance weeks, regions, notice periods, and timing targets are historical snapshot data, not a current SLA. Use them to understand the operating model, then obtain the applicable agreement and status policy.

Sources: [maintenance strategy](sources/pages/baas/kaleido-platform/maintenance/strategy-overview/index.md), [protocol/service releases](sources/pages/baas/kaleido-platform/maintenance/protocol-and-services/index.md), [SaaS platform](sources/pages/baas/kaleido-platform/maintenance/saas-platform/index.md), and [maintenance schedule](sources/pages/baas/kaleido-platform/maintenance/maintenance-windows/index.md).

### Two backup mechanisms

| Backup | Scope | Target | Important behavior |
| --- | --- | --- | --- |
| Node/service on-demand backup | One node or supported service (the page specifically discusses Fabric CA) | Customer S3 or Azure Blob, including a documented API-only S3 pre-signed URL path | Export could expose otherwise unsurfaced chain data and signing keys; health/sync and quiescence checks mattered |
| Environment chain-data backup | Canonical incremental chain exports for Geth, Quorum, or Besu | Kaleido-managed S3 plus opted-in customer destinations | Ran one to four times daily; temporarily stopped the system monitor’s Ethereum client and could interrupt Explorer/Ledger API |

Backup is not restore, HA, or disaster recovery by itself. The archive explains export and continuity metadata but does not establish a complete tested restore runbook, target RPO/RTO, key-recovery ceremony, or application-data backup for every service. Those must be verified.

Sources: [node and service backup](sources/pages/baas/using-kaleido/cloud-integrations/backup/index.md) and [environment chain-data backup](sources/pages/baas/kaleido-services/env-backup/index.md).

## Console and API task map

Console names in `/baas` vary across release-era pages. Use this as a historical navigation map, then confirm against the deployed UI and API.

| Goal | Documented BaaS Console path | API/runtime alternative |
| --- | --- | --- |
| Create/revoke administrative API key | User icon → **Profile Settings** → **API Keys**; an older tutorial says top **API** tab | Bearer key against regional `console.../api/v1` Admin API |
| Create runtime application credential | Environment → **Manage Resources** → **Security** → **App Creds** | Environment application-credential resource |
| Add a general service | Environment → **+ ADD** → **Add Services** | `POST .../environments/{e}/services` |
| Inspect/connect to a node | Environment → node → **Connect**/details | Node `-rpc`, `-wss`, `-connect`, and optional `-ptx` endpoints |
| Manage Gateway APIs | Environment → **Apps and Integrations** → **Gateway APIs** | EthConnect REST/OpenAPI endpoints |
| Create/manage Event Streams | Environment → **Apps and Integrations** → **Event Streams**; stream also appears under its node | EthConnect stream/subscription APIs |
| Manage App2App | Member service → **View Dashboard** → destinations | Socket.IO endpoint with application credentials |
| Manage Document Exchange | Environment → **B2B Communications** → **Documents** → runtime | Document Store REST API and Socket.IO notifications |
| Browse network resources/identity | Environment → **Address Book** | Registry service/API plus platform inventory APIs |
| Manage Wallets | Environment → **Key Management** → **Managed Wallets** | Wallet/HD Wallet/CloudHSM runtime APIs |
| Manage shared contracts | **Networks** → **Shared Assets** → **Contract Projects** | Smart-contract management and Gateway APIs |
| Inspect chain/token data | Environment Block Explorer / Digital Assets dashboard / Token Explorer | Explorer and service APIs |
| Configure BAF | Node configuration and attached `configuration` object | Admin API; reset node for general policy changes |
| Configure cloud integration | Environment cloud/storage/security configuration, then attach runtime | `configurations` API plus node/service patch |
| Inspect health/logs | **Health & Monitoring** and resource logs | Environment status and `/logs` APIs; optional CloudWatch streaming |
| Pause or upgrade Environment | Environment dashboard/settings | Environment lifecycle and upgrade APIs |

Sources: [API 101](sources/pages/baas/developers/automation/api-101/index.md), [application credentials](sources/pages/baas/developers/app/credentials/index.md), [EthConnect usage](sources/pages/baas/kaleido-services/ethconnect/usage/index.md), [Smart Contract Management usage](sources/pages/baas/kaleido-services/smart-contract-management/usage/index.md), and [health dashboard](sources/pages/baas/using-kaleido/health-dashboard/index.md). See [Console map](console-map.md) for current platform surfaces.

## Mapping the BaaS generation to current platform concepts

This table is a conceptual translation aid, not a migration specification.

| Earlier `/baas` concept | Closest current `/platform` concept | Translation boundary |
| --- | --- | --- |
| Organization | Instance/Account administration | Current ownership hierarchy is Instance → Account → Environment; do not reuse IDs or assume one Organization equals one Account |
| Consortium / Network | No general one-to-one core resource in the current model | Current Network Configuration describes chain join parameters, not a business consortium |
| Membership | No general one-to-one current platform resource established | Current access uses Users, Groups, Applications, Accounts, Stacks, Services, and grants |
| Environment under Consortium | Environment under Account | Same word, different parent/identity model |
| Node as one runtime resource | Node Service executing on a Runtime and attached to a Network Configuration | Current Service and Runtime are explicitly separate |
| Application credential | Application with API key or OAuth plus explicit access grants | Current authorization is service/stack/path scoped; old membership-wide credential semantics should not be assumed |
| Member/utility service | Service, Runtime, bindings, and access grants | Current catalog does not expose the old member/utility ownership taxonomy as a direct equivalent |
| EthConnect REST Gateway | FireFly v2 EVM Connector APIs + Workflow Engine, depending on goal | Current EVM Gateway is primarily RPC/GraphQL ingress; it is not by itself the old generated smart-contract REST layer |
| EthConnect ordering/nonce | Workflow Engine sequences plus EVM Connector nonce flow | Object model, idempotency, retry, finality, and configuration are different |
| Event Streams | Workflow Engine/connector streams and processors | Different stream factories, handlers, checkpoints, transforms, and envelopes |
| BAF node proxy | EVM Gateway in BAF mode with current policy model | Archived BAF JSON rulesets/claim mappings are not current Rego policies |
| Managed Wallet / HD Wallet / CloudHSM | Key Manager keystores and signers; sometimes Custody Wallet Manager at the business layer | Custody wallets, key stores, keys, and signing addresses are different concepts |
| Smart Contract Management | Current Smart Contract Manager | Build/action/deployment/API/listener model has evolved; no ID compatibility implied |
| Block Explorer | Block Indexer API/UI | Re-indexing and ABI metadata migration may be required |
| Token Factory/Explorer | Asset Manager Tokenization, with Wallet Manager for Custody | Current Digital Assets adds an off-chain asset model and operational layer; it is not a rename |
| App2App / Document Exchange | FireFly v1 Private Data Manager is the closest documented Kaleido family | No direct FireFly v2 connector equivalent is established; current Kafka Connector is outbound |
| On-Chain Registry / Address Book | No general current customer Directory equivalent | Keep business client/customer records external unless a current domain object explicitly models them |
| FireFly supernodes | Original Hyperledger FireFly v1 stack | FireFly v2 connectors + Workflow Engine are a different architecture |
| PrivateStack node | Current self-hosting and external-infrastructure patterns require separate evaluation | Do not infer that PrivateStack is the current self-hosted control plane |
| IPFS | Current IPFS node service | Validate data migration, peer/network configuration, and API compatibility |
| Fabric, Corda, Geth, Quorum managed choices | Current service catalog emphasizes Besu, Canton, and IPFS; middleware can also target external chains | Protocol mention does not prove a current managed node offering |
| Tether, Rotate Signers, Token ZKP, Chainlink, Fabric CA, Ether Pool | No direct current catalog mapping established by this graph | Verify live availability or redesign the capability explicitly |

Current sources: [product map](product-map.md), [platform resource model](platform-resource-model.md), [applications and access](applications-and-access.md), [connectors and transactions](connectors-and-transactions.md), [FireFly bridge](firefly-bridge.md), [events](events-and-integrations.md), [key management](key-management.md), and [smart contracts](smart-contracts.md).

### The most dangerous false equivalences

- Old **Consortium Network** ≠ current **Network Configuration**.
- Old **application credential** ≠ current **Application API key** without grants.
- Old **REST API Gateway/EthConnect** ≠ current **EVM Gateway**.
- Old **Event Stream** ≠ current **Workflow Engine EventStream** object.
- Old **Managed Wallet** ≠ current **Wallet Manager custody wallet**.
- Old **Registry/Address Book** ≠ a general customer/client directory.
- Old **Kafka backbone** ≠ current outbound Kafka Connector.
- Old **FireFly supernode** ≠ FireFly v2 connector stack.
- Old **PrivateStack** ≠ proof of a current self-hosted Kaleido control plane.

## Migration and verification questions

The archived docs do not provide a universal BaaS-to-current migration tool. Treat a transition as a data, identity, protocol, and application migration.

### Product and support boundary

1. Which generation, release, region, plan, and entitlement is the source Environment actually running?
2. Which archived services are still enabled in that deployment, and which current services are orderable in the destination?
3. Is the goal an in-place upgrade, a parallel environment, a chain join, or a new application architecture?
4. Which support/SLA, maintenance, and data-residency terms apply now?

### Governance and resources

5. How do Organization, Consortium, and Membership ownership map to destination Accounts, Applications, Groups, and grants?
6. Which organization administers each node, signer, service, destination, and contract artifact?
7. Are any utility services effectively governed by consortium agreement even though one member provisioned them?
8. Which resource IDs, names, URLs, certificates, and audit records must remain discoverable?

### Chain and protocol continuity

9. Must the existing chain/genesis, chain ID, consensus membership, block history, or private state remain intact?
10. Can the destination run or connect to the exact client/protocol version?
11. For a self-managed/hybrid node, who owns peer discovery, firewall rules, TLS, monitoring, upgrades, backups, and incident response?
12. If changing Fabric/Corda/Ethereum family, is this actually an application/state migration rather than a node migration?

### APIs and in-flight transactions

13. Which generated Gateway and Instance API paths do applications call, and where are their OpenAPI definitions archived?
14. Which `kld-*` parameters, friendly names, private-transaction fields, and receipt-store behaviors are relied upon?
15. Who is the sole nonce authority for each sender during cutover?
16. How will queued Kafka requests be drained, rejected, or reconciled before switching?
17. How will old request IDs and receipts remain queryable?
18. Are caller retries idempotent across a DNS/endpoint change?

### Events and Kafka

19. Inventory every Event Stream, subscription, start block, address filter, callback header, batch/retry setting, checkpoint, and WebSocket topic.
20. Choose a destination start point that neither loses events nor silently double-applies them.
21. Can consumers deduplicate both replayed old events and new-stream events?
22. Which Kafka use is involved—EthConnect transactions, App2App, Document Exchange, FireFly v1 private data, or current outbound events?
23. What acknowledgement proves transport acceptance, application processing, chain submission, mining, and finality respectively?

### Keys, wallets, and identity

24. Where does every node, transaction, HSM, HD seed, Registry, and destination private key live?
25. Can key addresses be preserved, or must contracts/allowlists/customer records accept new addresses?
26. Which BAF policies authorize each signer, and how are those policies translated and tested?
27. How are HSM credentials, trust, network connectivity, signing latency, outage behavior, and audit logs migrated?
28. Are Registry Directory/Profile data and destination certificates still required? If so, who exports and verifies them?
29. Which external customer/client directory records reference old membership, wallet, destination, or contract IDs?

### Contracts and data

30. Export Contract Projects, sources, compiler settings, ABI, bytecode, devdocs, promotions, instance addresses, and verification records.
31. Reproduce builds and compare deployed bytecode before relying on a new API definition.
32. Decide whether existing contract addresses remain in use or new deployments require state migration and governance approval.
33. Preserve App2App unread offsets, explicit commits, destination private keys/certificates, and delivery reports where required.
34. Preserve Document Exchange files, storage metadata, transfer hashes, acknowledgements, retention policies, and customer-cloud access.
35. Decide whether Explorer/Token Explorer data will be migrated or deterministically re-indexed from chain history.

### Operations and acceptance

36. Test node/service restart, signer outage, callback failure, WebSocket reconnect, Kafka replay, and duplicate delivery.
37. Prove backup **and restore**, including key recovery, rather than only generating an export.
38. Measure RPO/RTO and protocol quorum through maintenance/failover.
39. Compare health, logs, metrics, alerting, audit history, and incident ownership.
40. Run a parallel reconciliation period across chain state, receipts, events, balances, contracts, and application records before decommissioning any source path.

## Related reading

- [Current product and capability map](product-map.md)
- [Current platform resource model](platform-resource-model.md)
- [Current Console and UI map](console-map.md)
- [Applications and access](applications-and-access.md)
- [Self-hosting and operations](self-hosting-and-operations.md)
- [Chain Infrastructure and Besu](chain-infrastructure-and-besu.md)
- [FireFly v2 deep dive](firefly-v2-deep-dive.md)
- [FireFly bridge](firefly-bridge.md)
- [Connectors and transactions](connectors-and-transactions.md)
- [Events and integrations](events-and-integrations.md)
- [Workflow and ordering](workflow-and-ordering.md)
- [Key management](key-management.md)
- [Smart contracts](smart-contracts.md)
- [Digital Assets and directory integration](digital-assets-and-directory.md)
- [Relationship index](relationship-index.md)
- [Complete source catalog](source-catalog.md)

---

[Home](README.md) · [Current product map](product-map.md) · [Current resource model](platform-resource-model.md) · [Console map](console-map.md) · [Self-hosting](self-hosting-and-operations.md) · [FireFly v2 deep dive](firefly-v2-deep-dive.md) · [FireFly bridge](firefly-bridge.md) · [Events](events-and-integrations.md) · [Keys](key-management.md) · [Contracts](smart-contracts.md)
