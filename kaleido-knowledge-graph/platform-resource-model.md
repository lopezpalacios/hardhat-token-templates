[Home](README.md) / Platform resource model

# Platform resource model

The navigational spine of the Kaleido platform is:

> **Instance → Account → Environment → Stack → Service ↔ Runtime**

This is a useful route through the Console, but it is not a pure ownership tree. Accounts own platform resources; environments scope related services, runtimes, stacks, and network configurations; stacks group services by product/use case; and services are executed by runtimes. Network configurations, endpoints, bindings, principals, and access grants sit beside that spine.

The canonical source is Kaleido’s [unified resource model](sources/pages/platform/kaleido-platform/key-concepts/resource-model/index.md), supplemented by the individual [Instance](sources/pages/platform/kaleido-platform/key-concepts/instances/index.md), [Account](sources/pages/platform/kaleido-platform/key-concepts/accounts/index.md), [Environment](sources/pages/platform/kaleido-platform/key-concepts/environments/index.md), [Stack](sources/pages/platform/kaleido-platform/key-concepts/stacks/index.md), [Service](sources/pages/platform/kaleido-platform/key-concepts/services/index.md), and [Runtime](sources/pages/platform/kaleido-platform/key-concepts/runtimes/index.md) pages.

## Unified graph

```mermaid
flowchart TB
  I["Instance"]
  A["Account"]
  E["Environment"]
  ST["Stack"]
  S["Service"]
  R["Runtime"]
  N["Network Configuration"]
  EP["Service Endpoint"]
  B["Binding"]
  F["File / Credential Set"]
  P["User Group / Application"]
  G["Access Grant / Policy"]
  AG["API Gateway"]

  I -->|"contains security domains"| A
  I -->|"supplies DNS, gateway, catalog, orchestration"| AG
  A -->|"owns"| E
  E -->|"scopes"| ST
  ST -->|"groups or reserves"| S
  E -->|"scopes"| S
  E -->|"scopes"| R
  E -->|"scopes"| N
  S <-->|"allocated to"| R
  S -->|"exposes"| EP
  EP -->|"ingress through"| AG
  S -->|"linked by"| B
  B -->|"may target"| S
  B -->|"may target"| N
  S -->|"uses encrypted"| F
  A -->|"owns"| P
  P -->|"receives"| G
  G -->|"authorizes"| ST
  G -->|"authorizes"| S
```

Normal Markdown tables below are the primary navigation and definition layer; the Mermaid diagram is only a visual summary.

[![Official Kaleido unified resource model](sources/assets/docs.kaleido.io/platform/assets/images/resource_model-5bac09b8a5ca5c13a415a06fe8ce7930.jpg)](sources/assets/docs.kaleido.io/platform/assets/images/resource_model-5bac09b8a5ca5c13a415a06fe8ce7930.jpg)

*Official resource model showing instance, account, environment, services, runtimes, resources, networks, and cross-account replication. [Source page](sources/pages/platform/kaleido-platform/key-concepts/resource-model/index.md).*

## Core resource dictionary

| Resource | Parent/scope | Purpose | Important boundary |
| --- | --- | --- | --- |
| Instance | Top-level platform deployment | Dedicated platform copy with DNS zones, database server, API Gateway, service catalog, and deployment orchestration | “Dedicated instance” does not necessarily mean a dedicated cloud account or Kubernetes cluster |
| Account | Instance | Administrative security domain; owns every resource and the users, groups, and applications that can access it | Platform Account is not a custody account or customer account |
| Environment | Account | Logical deployment that groups services, runtimes, network configurations, and stacks | Environment separation can carry distinct RBAC without a separate account |
| Stack | Environment | Product/use-case grouping of services and an access-control convenience | A stack is not a runtime and is not itself the product implementation |
| Service | Account + environment | Unique configured capability with isolated state, endpoint definitions, and bindings | A service is a logical/API resource; it may share executable capacity |
| Runtime | Environment | Containerized executable processes, CPU/memory size, storage, zone/subzone, and HA topology | Runtime is execution capacity, not the service’s API identity |
| Network Configuration | Environment | Shared chain/network ID, genesis, fork, bootstrap, and discovery anchor for nodes | It is a configuration/grouping object, not necessarily one physical blockchain |

### Instance

An Instance is a provisioned copy of the Kaleido platform. Its common infrastructure includes one or more DNS zones, an API Gateway, a service catalog/orchestrator, and a database server with service-isolated databases. An instance can have several Accounts.

Depending on deployment and isolation level, a dedicated instance may be colocated with other instances in a cloud environment or Kubernetes cluster. Therefore model these as separate attributes:

- `instance tenancy`
- `cloud-account tenancy`
- `cluster tenancy`
- `runtime tenancy`

The docs also distinguish Kaleido-hosted, dedicated-cloud, and self-hosted offerings. That hosting choice is orthogonal to the resource graph: all three still expose Instances and their descendants.

Sources: [Instances](sources/pages/platform/kaleido-platform/key-concepts/instances/index.md), [platform overview](sources/pages/platform/kaleido-platform/kaleido-overview/index.md), and [tenancy architecture](sources/pages/platform/kaleido-platform/architecture-reference/tenancy/index.md).

### Account

An Account is the administrative security domain. Services, runtimes, network configurations, environments, users/groups, and applications are all created in an Account context.

Every Instance starts with a seed Account. Child Accounts can share an Identity Provider created by the parent, and the parent temporarily retains Identity Provider administration during bootstrap. Account creation is available from the avatar menu under **Manage accounts → Create account** or through the Platform API. API-created Accounts can include an OAuth bootstrap Application for infrastructure-as-code.

Cross-account linkage is not an ordinary graph edge. Current environment documentation says to contact Kaleido for linking environments across Accounts or Instances, even though older resource-model artwork suggests richer cross-account replication/member relationships.

Source: [Accounts](sources/pages/platform/kaleido-platform/key-concepts/accounts/index.md).

### Environment

An Environment is the logical deployment boundary within an Account:

- Multiple teams, projects, or lifecycle stages can use separate Environments.
- Services, Runtimes, Stacks, and Network Configurations are scoped to it.
- RBAC can separate access to services in different Environments.
- Stopping an Environment stops its Services and Runtimes and prevents new Service/Runtime creation.
- Starting it restarts resources that are not individually stopped.
- Deletion normally requires it to be empty; `force=true` deletes contained resources and cannot be undone.
- Its version selects a tested collection of Service/Runtime versions. Automatic upgrade follows current releases; manual selection lasts only while that version remains supported.

Source: [Environments](sources/pages/platform/kaleido-platform/key-concepts/environments/index.md).

### Stack

A Stack is a guided grouping and access point, categorized as Digital Assets, Web3 Middleware, or Chain Infrastructure.

| Stack family | Typical grouped resources |
| --- | --- |
| Chain Infrastructure | Nodes, optional internal EVM Gateway, optional Block Indexer, or a separate BAF Gateway stack |
| Web3 Middleware v2 | Workflow Engine, ecosystem connector, Key Manager, then profiles/flows/APIs/streams |
| Web3 Middleware v1 | FireFly, Transaction Manager, Key Manager, and optional Private Data Manager |
| Digital Assets: Tokenization | Asset Manager |
| Digital Assets: Custody | Wallet Manager linked to a Tokenization stack |

A Stack may grant a group or Application access to the services dedicated to it. Do not infer that every Service in an Environment belongs exclusively to one Stack: shared Key Managers and other cross-cutting services are possible.

Sources: [Stacks](sources/pages/platform/kaleido-platform/key-concepts/stacks/index.md) and [platform setup](sources/pages/platform/using-the-platform/platform-setup/intro-and-concepts/index.md).

### Service and Runtime

A Service is the stable configured API/security/data-isolation identity. A Runtime is the executable deployment that provides its function. Even when services share a Runtime, each Service receives separate isolated data storage.

| Runtime tenancy | Documented services |
| --- | --- |
| Many services to one Runtime | Key Manager, Workflow Engine, FireFly, Asset Manager, Wallet Manager |
| One Service to one Runtime | Contract Manager, Transaction Manager, Private Data Manager, EVM/Bitcoin/Canton/Kafka connectors, Hosted Provider, Block Indexer, EVM Gateway, Besu/Canton/IPFS nodes |

The service table documents those mappings, not a guarantee that every Service always has one container. A Runtime can have multiple containers—for example, Smart Contract Manager separates build orchestration from compilation.

Runtime configuration includes:

- CPU/memory size.
- Persistent-storage size/type where required.
- Deployment zone and, for eligible stateful runtimes, subzone.
- Active/active or active/passive HA according to Service support.

Stateful node runtimes using local block storage can be restricted to one availability zone for failover. Production network resilience then requires multiple node services, commonly behind an active/active Gateway.

Sources: [Services](sources/pages/platform/kaleido-platform/key-concepts/services/index.md) and [Runtimes](sources/pages/platform/kaleido-platform/key-concepts/runtimes/index.md).

### How customer-operated Software realizes Service and Runtime

The Software documentation exposes the reconciliation path beneath the
logical model:

```text
Console / Platform REST API
  → Service Manager
  → PostgreSQL desired state
  → Service CR + Runtime CR
  → Kaleido operator
  → Deployment / StatefulSet / Job
  → Pod(s), volumes, Services, Secrets
```

| Layer | Object and responsibility |
|---|---|
| Platform API | The supported user-facing control plane for Accounts, Environments, Services, and Runtimes |
| Service Manager | Persists resource state in PostgreSQL and reconciles the logical service/runtime relationship |
| Kubernetes custom resources | `Service` and `Runtime` CRs communicate desired state to the operator; product-specific CRDs add typed configuration |
| Runtime CR | Declares desired size, replicas/zone placement, storage, and stopped/running state |
| Kaleido operator | Reconciles custom resources into standard Kubernetes workloads and reports status |
| Generated runtime workload | Executes the reconciled runtime as Pods through a Deployment or StatefulSet |

A Runtime can host multiple Services, but every Service references exactly one
Runtime through `spec.runtime`. Only the Runtime can exist unbound: for most
runtime types it has no Pods until at least one Service is attached. Directly
editing generated workloads bypasses the documented desired-state control
plane.

The Software API references expose three broad API groups:

- `platform.kaleido.io/v1alpha1` for the Instance/control plane;
- `assetplatform.kaleido.io/v1alpha1` for Digital Assets and Web3 Middleware
  Service/Runtime types; and
- `net.kaleido.io/v1beta1` for Chain Infrastructure resources.

The schemas contain a broader, release-sensitive catalog. The Asset Platform
API explicitly lists EVM, Bitcoin, Canton, HTTP, Kafka, and Solana connector
pairs plus Workflow Engine, FireFly, Artifact Registry, Asset Manager,
Contract Manager, Key Manager, NFT, Policy Manager, Private Data Manager,
Provider Proxy/custom Provider, Token Indexer, Transaction Manager, and Wallet
Manager Service/Runtime pairs. The NodeBank API adds Besu, Paladin, Canton,
IPFS, gateways, and indexers. A type's presence in one Software schema is
evidence of that release's API surface, not a promise that it appears in every
hosted subscription or Console.

Sources: [Software internal
orchestration](sources/pages/software/administration/internal-orchestration/index.md) ·
[Software architecture](sources/pages/software/administration/architecture/index.md) ·
[Core API](sources/pages/software/api-references/core-api/index.md) ·
[Asset Platform API](sources/pages/software/api-references/assetplatform-api/index.md) ·
[NodeBank API](sources/pages/software/api-references/nodebank-api/index.md)

### Do not merge the earlier BaaS hierarchy

The `/baas` documentation uses a different ownership graph:

```text
Organization
  → Consortium / business network
      ├─ Membership
      └─ Environment
          ├─ Node ─────────────────── associated with Membership
          ├─ Application Credential ─ associated with Membership
          ├─ member Service ───────── associated with Membership
          └─ shared utility Service
```

A decentralized consortium lets participating organizations independently
manage resources associated with their Memberships; a centralized consortium
has one Organization administer all memberships. Environments inherit the
Consortium's membership list rather than belonging beneath one Membership.
This is not an alternate spelling of current Instance → Account → Environment
→ Stack → Service ↔ Runtime. Use the [Managed BaaS chapter](managed-baas.md)
for that model.

Source: [BaaS resource
model](sources/pages/baas/using-kaleido/resource-model/index.md).

## Adjacent resources

### Network Configurations

Every managed blockchain/IPFS node attaches to a Network Configuration containing the parameters needed to join:

- Chain/network ID.
- Genesis configuration.
- Fork configuration.
- Optional platform-generated bootstrap configuration.
- Node discovery/grouping information.

Nodes attached to one Network Configuration are guaranteed consistent configuration. The reverse is not true: nodes attached to different Network Configurations may still join the same physical chain. When bootstrapping across Environments, generate genesis once, download it, and supply it to the other Network Configurations; independently bootstrapping each produces incompatible chains.

Source: [Network Configurations](sources/pages/platform/kaleido-platform/key-concepts/networks/index.md).

### Endpoints and API Gateway

Services expose typed Endpoints—REST, WebSocket, REST+WS, JSON-RPC, JSON-RPC WS, GraphQL, gRPC, UI, gateway, or API depending on the Service. An Endpoint can be reached by an account-hostname path:

```text
https://<account-hostname>/endpoint/<environment>/<service>/<endpoint>
```

Selected Endpoints can also receive dedicated hostnames. Those hostnames still terminate at the API Gateway; no Service Runtime is directly exposed as ingress. Dedicated service hostnames can enforce client mTLS using account-owned endpoint CA certificates.

Sources: [Services: endpoints](sources/pages/platform/kaleido-platform/key-concepts/services/index.md#endpoints), [API Gateway](sources/pages/platform/kaleido-platform/apigateway/index.md), and [endpoint URLs](sources/pages/platform/developer-reference/endpoints/index.md).

### Bindings

Bindings represent Service dependencies inside the same Account and Environment.

| Binding mode | Example | Authorization consequence | Lifecycle consequence |
| --- | --- | --- | --- |
| Static | FireFly → Transaction Manager; Besu node → Network Configuration; Block Indexer → node/Gateway | Administrator needs access to configure both; caller may need only the front Service | Dependency prevents deletion until binding is removed |
| Dynamic | Contract Manager action → named FireFly service; Asset Manager task → named service | API Gateway rechecks the original principal; caller needs access to both Services | Relationship exists for that action rather than permanent configuration |

Dynamic fine-grained grants should permit only the target paths/methods needed by the calling action. See [Applications and access](applications-and-access.md).

Source: [Services: bindings](sources/pages/platform/kaleido-platform/key-concepts/services/index.md#bindings).

### Files, credentials, and identity resources

| Resource | Relationship |
| --- | --- |
| File Set | Encrypted binary/configuration material supplied to a Service |
| Credential Set | Encrypted username/password/API-key material used by a Service for an external integration |
| User | Human platform principal, authenticated by the Account Identity Provider |
| Group | Collection of Users that receives access |
| Application | External software principal authenticated by API key or OAuth/JWT |
| Access grant | Relates a Group or Application to Account, Stack, Service, or policy scope |
| Endpoint mTLS CA | Account resource used to validate certificates on selected dedicated service hostnames |

Application API keys are not the same as Service Credential Sets: the first authenticates *to* Kaleido; the second lets a Service authenticate *to an external system*.

Sources: [Services: file and credential sets](sources/pages/platform/kaleido-platform/key-concepts/services/index.md#file-sets), [Applications](sources/pages/platform/kaleido-platform/key-concepts/applications/index.md), and [endpoint mTLS certificates](sources/pages/platform/kaleido-platform/key-concepts/endpoint-mtls-certificates/index.md).

## Relationship index

| Subject | Relationship | Object |
| --- | --- | --- |
| Instance | contains | Account |
| Instance | supplies | API Gateway, DNS zones, database infrastructure, catalog/orchestrator |
| Account | owns | Environment, Stack, Service, Runtime, Network Configuration, principal, access resource |
| Environment | scopes | Stack, Service, Runtime, Network Configuration |
| Stack | groups/guides access to | Service |
| Service | executes on | Runtime |
| Service Manager | persists and reconciles | Service and Runtime desired state |
| Kubernetes Service CR | declares | logical service configuration |
| Kubernetes Runtime CR | declares | executable sizing, placement, storage, and lifecycle |
| Kaleido operator | realizes | Instance, Service, Runtime, and product custom resources as Kubernetes workloads |
| Service | exposes | Endpoint |
| API Gateway | authenticates, authorizes, routes | Platform API, UI, Service Endpoint |
| Service | statically or dynamically binds to | Service |
| Node Service | attaches to | Network Configuration |
| Service | consumes | File Set, Credential Set |
| Group/Application | receives | Access grant |
| Access grant | authorizes | Stack, Service, or account administration |

## Model invariants and cautions

- An Account is the security/ownership boundary; an Environment is the logical deployment boundary.
- A Service is not its Runtime. Service identity and data isolation remain distinct even when execution is shared.
- A Stack is not a mandatory physical deployment unit; it is a guided product grouping and access point.
- A Network Configuration is neither a connector nor proof of a distinct physical chain.
- All external ingress—including dedicated Service hostnames and the EVM Gateway—passes through the API Gateway.
- “Self-hosted platform,” “private blockchain,” and “Hosted Provider” describe unrelated axes.
- The earlier BaaS Organization/Consortium/Membership graph is not the current
  Instance/Account/Stack graph.
- The current docs require Kaleido coordination for cross-Account/Instance Environment links; do not infer automatic federation from old diagrams.

## Related reading

- [Product and capability map](product-map.md)
- [Console and UI map](console-map.md)
- [Applications and access](applications-and-access.md)
- [Self-hosting and operations](self-hosting-and-operations.md)
- [Managed BaaS](managed-baas.md)
- [Chain Infrastructure and Besu](chain-infrastructure-and-besu.md)
- [Digital Assets and directory integration](digital-assets-and-directory.md)
- [Relationship index](relationship-index.md)
- [Source and evidence map](source-map.md)
- [Complete source catalog](source-catalog.md)
