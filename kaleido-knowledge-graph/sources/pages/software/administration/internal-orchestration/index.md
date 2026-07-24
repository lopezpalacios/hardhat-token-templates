---
title: "Internal orchestration"
source: https://docs.kaleido.io/software/administration/internal-orchestration
scraped_at: 2026-07-24T12:51:47.690Z
---

# Internal orchestration

The platform's control plane and operator coordinate through a set of internal CustomResourceDefinitions installed on the cluster. These are **not** the user-facing platform API: users provision runtimes and services through the REST API (see [Architecture](../architecture/index.md)), and service manager translates those calls into the custom resources documented here. The operator then reconciles them into the running workloads.

This page is a reference for operators who need to inspect or troubleshoot the resources the platform creates in a Namespace. You do not create or edit these resources by hand in normal operation.

## Service and Runtime resources[​](./index.md#service-and-runtime-resources "Direct link to Service and Runtime resources")

Each logical platform component is split into two custom resource types:

- **Service custom resource** — configuration, credentials, file references, service-to-service bindings, and database migration ownership. It does not run application Pods itself.
- **Runtime custom resource** — compute sizing, zone placement, storage, and stop/start state. It hosts the actual workload Pods.

The relationship is **Service + Runtime → workload**, not strictly one custom resource per Pod:

- One **Runtime** can host **multiple Services** of the same type (for example, one FireflyRuntime serving several FireflyService namespaces in a single FireFly Core process).
- One **Service** references exactly one **Runtime** via `spec.runtime`.
- Some components produce **multiple Pods per Runtime** — Contract Manager (manager + compiler), Asset Manager (manager + task engine), Block Indexer (API + UI). EVM Connector is a single Pod with two containers.
- FireFly Core, Transaction Manager, Workflow Engine, and several stack singletons are typically limited to **one per stack**.
- Chain infrastructure components (Besu, Paladin, Block Indexer, EVM Gateway) are provisioned in the context of a **network** (for example a BesuNetwork) rather than an application stack.

Pods follow service bindings

For most runtime types, Pods are only created once at least one **service is bound** to the runtime. A Runtime custom resource can exist without any Pods until a Service is attached to it.

## API groups[​](./index.md#api-groups "Direct link to API groups")

Web3 middleware and digital assets components use the API group `assetplatform.kaleido.io/v1alpha1`, while chain infrastructure nodes and gateways use `net.kaleido.io/v1beta1`. Both controller sets are packaged into the single platform operator.

## Component catalog[​](./index.md#component-catalog "Direct link to Component catalog")

The components map onto the platform's products as follows. This is a representative selection, not the exhaustive catalog.

**Chain Infrastructure**

| Component | Service CR | Short name | Runtime CR | Short name | Workload(s) |
| --- | --- | --- | --- | --- | --- |
| Besu | BesuNodeService | `bns` | BesuNodeRuntime | `bnr` | StatefulSet |
| Paladin | PaladinNodeService | `pns` | PaladinNodeRuntime | `pnr` | StatefulSet |
| EVM Gateway | EVMGatewayService | `egs` | EVMGatewayRuntime | `egr` | Deployment |
| Block Indexer | BlockIndexerService | `bis` | BlockIndexerRuntime | `bir` | Deployment (API) + Deployment (UI) |

**Web3 Middleware**

| Component | Service CR | Short name | Runtime CR | Short name | Workload(s) |
| --- | --- | --- | --- | --- | --- |
| Hyperledger FireFly | FireflyService | `ffs` | FireflyRuntime | `ffr` | StatefulSet (`firefly` container) |
| Transaction Manager | TransactionManagerService | `tms` | TransactionManagerRuntime | `tmr` | Deployment |
| EVM Connector | EVMConnectorService | `ecs` | EVMConnectorRuntime | `ecr` | Deployment (2 containers per Pod: `connector-manager` + `evmconnect`) |
| BTC Connector | BTCConnectorService | `btcs` | BTCConnectorRuntime | `btcr` | Deployment |
| Canton Connector | CantonConnectorService | `ccs` | CantonConnectorRuntime | `ccr` | Deployment |
| Kafka Connector | KafkaConnectorService | `kcs` | KafkaConnectorRuntime | `kcr` | Deployment |
| Workflow Engine | WorkflowEngineService | `wes` | WorkflowEngineRuntime | `wer` | StatefulSet |

**Digital Assets**

| Component | Service CR | Short name | Runtime CR | Short name | Workload(s) |
| --- | --- | --- | --- | --- | --- |
| Asset Manager | AssetManagerService | `ams` | AssetManagerRuntime | `amr` | StatefulSet (manager) + Deployment (task engine) |
| Wallet Manager | WalletManagerService | `wms` | WalletManagerRuntime | `wmr` | Deployment |
| Policy Manager | PolicyManagerService | `pms` | PolicyManagerRuntime | `pmr` | StatefulSet |

**Platform tools**

| Component | Service CR | Short name | Runtime CR | Short name | Workload(s) |
| --- | --- | --- | --- | --- | --- |
| Contract Manager | ContractManagerService | `cms` | ContractManagerRuntime | `cmr` | StatefulSet (manager) + Deployment (compiler) |
| Key Manager | KeyManagerService | `kms` | KeyManagerRuntime | `kmr` | Deployment |
| Artifact Registry | ArtifactRegistryService | `ars` | ArtifactRegistryRuntime | `arr` | Deployment |

Container images are resolved from the operator catalog (for example `ffr` → `firefly-core`, `ecr` → `kaleido-evmconnect`, `bnr` → `kaleido-node-besu`, `egr` → `kaleido-node-gateway`, `bir-api` / `bir-ui` → `block-explorer-api` / `block-explorer-ui`).

## Workload lifecycle[​](./index.md#workload-lifecycle "Direct link to Workload lifecycle")

### Creation[​](./index.md#creation "Direct link to Creation")

1. A user creates a **Runtime** (for example FireflyRuntime) via the API → service manager creates the Runtime custom resource.
2. A user creates a **Service** (for example FireflyService) bound to that runtime → service manager creates the Service custom resource, its credential and file Secrets, and queues a service reconcile.
3. The **service reconciler** in the operator runs in order: it adds a finalizer to the Service custom resource; for database-backed services it creates a database migration Job and waits for it to succeed before marking the service `initialized`; then it runs any service-specific setup (bindings, encryption key rotation Jobs).
4. The **runtime reconciler** detects the bound services, generates config Secrets, and creates the StatefulSet or Deployment along with its Services and NetworkPolicies.
5. The operator updates the custom resource `status.phase` to `Ready`; service manager watches that status and updates PostgreSQL and the API.

A service reconcile will not proceed to runtime Pod readiness until its migration Jobs complete; the operator re-queues (typically every 10 seconds) until they succeed.

### Ephemeral Job Pods[​](./index.md#ephemeral-job-pods "Direct link to Ephemeral Job Pods")

Alongside the long-running workload Pods, the operator creates short-lived Job Pods during service lifecycle events. These are owned by the Service custom resource (or platform component custom resource) via controller references, so Job completion re-triggers reconciliation.

| Job type | When created | Image used | Which services |
| --- | --- | --- | --- |
| **Database migrations** | Service create/update, before `initialized` | The service/runtime component image (e.g. `firefly-core`, `kaleido-key-manager`) | All database-backed services |
| **Database cleanup** | Service delete, during the finalizer | Same component image as migrations | Same database-backed services (skipped when database management is disabled) |
| **Event streams cleanup** | FireflyService delete, after database cleanup | Transaction Manager image (`evmconnect`) | FireflyService only — removes event streams from the Transaction Manager |
| **Encryption key rotation** | Service/platform reconcile when a secondary key or automatic key rotation is configured | `secret-manager` image | Service manager, Access manager, KeyManagerService, AssetManagerService |

Migration Jobs create a per-service PostgreSQL database (naming varies, e.g. `firefly-{name}`, `bc-{name}`, `bi-{name}`), and the service `initialized` flag is set only after the Job reports success. The Job name includes a hash of the image tag and database configuration, so a new Job is created whenever migrations need to re-run. On delete, the finalizer is removed only once the cleanup Jobs and resource teardown complete. See [Database](../infrastructure/database/overview/index.md) for the PostgreSQL requirements, [Encryption](../security/encryption/overview/index.md) for how key material is configured, and [operator options](../installation/operator/index.md) for toggles such as disabling database management.

These Jobs are **not** created per API request or per transaction — only on service create/update (migrations), encryption config changes (key rotation), or service delete (cleanup). Completed Jobs leave a finished Job object behind (key-rotation Jobs have a 3-day TTL).

### Stopping, pausing, and deletion[​](./index.md#stopping-pausing-and-deletion "Direct link to Stopping, pausing, and deletion")

Runtime workloads are long-running, not per-request ephemeral Pods. Scaling to zero is supported via the `stopped` flag on the runtime or instance-level pause flags — not by request completion.

| Action | Mechanism |
| --- | --- |
| **Stop a runtime** | API sets `stopped: true` → Runtime spec updated → operator sets replicas to 0 |
| **Pause an entire instance** | Instance ConfigMap `paused` or `runtimes.paused` → all runtime replicas → 0 |
| **Delete a service** | Finalizer blocks deletion → database cleanup Job → component cleanup Jobs → finalizer removed → Service custom resource deleted (workload Pods remain if other services are still bound) |
| **Delete a runtime** | Service manager waits for dependent services → annotates the custom resource for deletion → deletes it → operator tears down workloads (stateful runtimes use finalizers and ordered deletion) |

## How configuration is injected[​](./index.md#how-configuration-is-injected "Direct link to How configuration is injected")

| Source | What it provides | Consumed by |
| --- | --- | --- |
| **Instance ConfigMap** | PostgreSQL, blob storage, mTLS, cluster domain, pause flags, image registry | All operator reconcilers |
| **Service `spec.config`** | User-defined JSON config (blockchain URLs, service references, feature flags) | Operator translates into runtime config |
| **Service `spec.bindings`** | Resolved internal endpoints for dependent services | Operator wiring |
| **Credential Secrets (CredSets)** | Encrypted credentials (basic auth, API keys), stored in PostgreSQL and reconciled to Kubernetes Secrets | Mounted or referenced in generated config |
| **File Secrets (FileSets)** | TLS certificates and other mounted files | Mounted into Pods |
| **Runtime config Secrets** | Generated application config | Mounted into the runtime Pods |
| **Binding Secrets** | `{name}-{suffix}-binding` with `host`, `port`, `protocol` and component-specific keys | Cross-service discovery |
| **Resource overrides** | Scoped overrides at instance, environment, or runtime level | Applied during reconcile |

Service manager's mutator resolves service-reference fields in the config JSON into binding entries on the Service custom resource before the operator processes it.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Return to the [Architecture reference](../architecture/index.md) for the high-level picture.
- See [Installation](../installation/overview/index.md) for installing the CRDs and the operator.
