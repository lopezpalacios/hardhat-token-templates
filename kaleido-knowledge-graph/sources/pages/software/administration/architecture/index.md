---
title: "Architecture"
source: https://docs.kaleido.io/software/administration/architecture
scraped_at: 2026-07-24T12:51:30.654Z
---

# Architecture

The Kaleido platform is a modular system for building institutional-grade blockchain solutions, organized into three products plus a set of complementary platform tools:

- **Digital Assets** — create and manage the full lifecycle of any digital asset on any network, built around a high-performance data model that indexes blockchain events, correlates on- and off-chain data, enforces policies, and generates reports.
- **Web3 Middleware** — an orchestration layer for blockchain transactions and events, powered by [Hyperledger FireFly](https://hyperledger.github.io/firefly/), with built-in key management and identity, reliable transaction submission, and event streaming across public and private chains.
- **Chain Infrastructure** — launch and scale blockchain networks and nodes (Besu, Paladin, IPFS, and more), with an EVM gateway for load balancing and permissioning and a block indexer for querying chain activity.
- **Platform tools** — the smart contract manager, key manager, and hosted providers shared across the three products.

Whichever products you use, they all run on the same control plane and operator described below. The diagrams below depict the platform architecture in its two primary modes.

**Asset indexing:**

![Asset Tokenization Architecture](../../../../assets/docs.kaleido.io/software/images/assetplatform.jpg)

**Chain infrastructure:**

![Chain Infrastructure Architecture](../../../../assets/docs.kaleido.io/software/images/chainoperator.jpg)

In both modes, the control plane orchestrates services and runtime workloads using internal custom resources, and provides API gateway, UI, and access management capabilities. The operator reconciles the custom resources into workloads running on the Kubernetes cluster. The control plane is grouped together as an instance, which the operator also manages via custom resource reconciliation.

Therefore, internal Kubernetes APIs (i.e. CustomResourceDefinitions) the platform requires must be installed to the cluster:

![Kubernetes API Installation](../../../../assets/docs.kaleido.io/software/images/crd-install.png)

Creating a platform instance then consists of deploying the operator and applying an Instance custom resource within a Kubernetes Namespace:

![Platform Instance](../../../../assets/docs.kaleido.io/software/images/instance.png)

## Core platform microservices[​](./index.md#core-platform-microservices "Direct link to Core platform microservices")

The four control plane microservices managed by the Instance are:

- **Access manager** - Enforces authorization and policy, manages accounts, applications, users, and identity providers
- **UI server** - Provides users a rich experience for managing and interacting with services, with endpoint information to programmatically use services via OpenAPI documentation or applications
- **API gateway** - Provides session management and routing for the platform
- **Service manager** - Allows users to instantiate runtimes, services, and networks which the operator then reconciles

![Platform Routing](../../../../assets/docs.kaleido.io/software/images/routing.png)

![Resource Management](../../../../assets/docs.kaleido.io/software/images/management.png)

See the [platform documentation](../../../platform/index.md) for more information on resource management.

## How runtime workloads are provisioned[​](./index.md#how-runtime-workloads-are-provisioned "Direct link to How runtime workloads are provisioned")

The on-demand workloads in the diagrams — FireFly Core, the Transaction Manager, the connectors, and the rest — are **not** created per API request or per individual transaction. They are long-running, declaratively managed workloads brought up when a user (or automation) provisions platform **services** and **runtimes** through the platform API. As the resource management diagram above shows, that request flows through a two-stage reconciliation model:

1. **Service manager** (control plane microservice) receives REST API calls such as `POST/PUT /api/v1/runtimes` and `POST/PUT /api/v1/services`, persists state in PostgreSQL, and reconciles the desired state into Kubernetes custom resources.
2. **The operator** watches those custom resources and reconciles them into Deployments and StatefulSets, which Kubernetes then schedules as Pods.

So three triggers fire in sequence — an API request, then a change to a Service or Runtime custom resource, then operator reconciliation:

| Stage | Trigger | Effect |
| --- | --- | --- |
| **User / automation** | Platform REST API (via the API gateway) | Creates or updates Runtime and Service records in PostgreSQL |
| **Service manager** | API event → reconcile queue; periodic background sync; informer watching custom resource status | Creates or updates Service and Runtime custom resources, and the backing credential and file Secrets |
| **Operator** | Watches Runtime custom resources, bound Service custom resources, the Instance ConfigMap, the Environment custom resource, and resource overrides | Creates or updates workload objects (StatefulSet / Deployment) → Pods |

Service manager does not create Pods directly; it only manages the desired state of the custom resources. **Operator-driven reconciliation** is the mechanism that materializes Pods, translating a custom resource spec into Kubernetes workload resources. Service manager polls the custom resource status until it reaches `Ready` or `Stopped`, then updates PostgreSQL and the API.

These internal custom resources, the full component catalog, and the lifecycle the operator drives them through — creation, ephemeral Jobs, scaling to zero, and deletion — are documented in [Internal orchestration](../internal-orchestration/index.md).

## Scaling[​](./index.md#scaling "Direct link to Scaling")

Runtime workloads scale through the operator, not through Kubernetes autoscaling. A runtime's `size` and, where supported, `replicas` determine the Deployment/StatefulSet replica count and the CPU and memory requests, while `stopped` and instance pause flags force replicas to zero. There is no CPU/memory or queue-depth autoscaling for runtime workloads, and no per-request Pod spin-up.

The platform's own control plane microservices (service manager, API gateway, UI, Access manager) are the exception: they run behind a HorizontalPodAutoscaler in active-active deployment modes. FireFly Core and the Transaction Manager run a single replica by design; Contract Manager, Key Manager, and the chain infrastructure runtimes support multiple replicas.

## Failure and self-healing[​](./index.md#failure-and-self-healing "Direct link to Failure and self-healing")

Recovery is handled in layers by both Kubernetes and operator reconciliation.

- **Kubernetes layer** — Deployments and StatefulSets use standard Pod restart semantics; failed containers are restarted by the kubelet. Readiness and liveness probes determine when Pods join Service endpoints. The operator inspects StatefulSet/Deployment health (`N of M replicas ready`) when setting runtime status.
- **Service manager layer** — deduplicated per-resource reconcile queues with background workers; retry-on-conflict on Kubernetes API updates; re-queue after 2–5 seconds on transient apply failures; status polling until the custom resource phase is `Ready` or `Stopped`; leader-elected periodic sync plus informers on all catalog custom resource types.
- **Operator layer** — re-queue after **10 seconds** on resource creation failure, after **1 minute** on status update failure, and every **10 seconds** while a deletion is in progress. Stateful runtimes use finalizers and ordered teardown. After a runtime is `Ready`, an HTTP health check runs against the service status endpoint.

The operator explicitly re-queues on resource errors rather than failing permanently, so transient failures self-heal without manual intervention.

## Security[​](./index.md#security "Direct link to Security")

The platform separates three security concerns. Each is set up in the [Security](../security/overview/index.md) section before installation and consumed by the platform at runtime — they are summarized here only to show how they fit the architecture.

- **Blockchain signing keys** — Key Manager (`kms` / `kmr`) is the dedicated service for blockchain signing and key resolution. Transaction Manager, FireFly, Wallet Manager, and EVM Connector reference it via service bindings; runtimes never talk to an HSM or KMS directly for signing. Key Manager has keystore connectors for external backends including AWS KMS, AWS CloudHSM, GCP KMS, Azure Key Vault, HashiCorp Vault, Fireblocks, and software keystores.
- **At-rest encryption** — platform microservices encrypt sensitive fields before persisting them to PostgreSQL. The encryption key material is configured at the **Instance** level, and the operator runs key-rotation Jobs when a secondary key or automatic rotation is configured. See [Encryption](../security/encryption/overview/index.md).
- **Prerequisite secrets** — some credentials are not created by the platform at runtime and must already exist as Kubernetes Secrets before or during Instance bootstrap. The main example is internal mTLS, where the operator either reads a pre-existing wildcard certificate Secret or issues one through a cert-manager Issuer. These are commonly populated by the External Secrets Operator. See [TLS certificates](../security/tls-certificates/overview/index.md).

Application credentials (credential sets) and mounted files (file sets) are encrypted in PostgreSQL via the Instance encryption config, reconciled to Kubernetes Secrets, and referenced from Service custom resources. Blockchain signing does not go through credential sets — it goes through Key Manager keystores.

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- For the internal CRD catalog and reconcile lifecycle in depth, see [Internal orchestration](../internal-orchestration/index.md).
- The platform runs on any conformant Kubernetes cluster. Continue to [Infrastructure](../infrastructure/overview/index.md) for the cluster, database, networking, and storage requirements.
