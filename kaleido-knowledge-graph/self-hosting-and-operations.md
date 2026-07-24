[Home](README.md) / Self-hosted Kaleido Software

# Self-hosted Kaleido Software: architecture and operations

Kaleido Software is the customer-operated distribution of the Kaleido
Platform. Kaleido supplies signed container images, Helm charts, Kubernetes
custom-resource definitions (CRDs), and an operator. The customer supplies and
operates the Kubernetes cluster, registry, PostgreSQL, networking, DNS,
storage, identity, encryption keys, certificates, observability, backups, and
disaster-recovery environment. The operator then turns one declarative
`Instance` resource—and the platform resources created through the Console or
REST API—into the control plane and runtime workloads.

This chapter describes that complete responsibility boundary and lifecycle. It
also separates the Kubernetes APIs used internally by the software from the
user-facing Platform API.

> **Snapshot and version caveat:** this repository contains the Software
> documentation captured on 2026-07-24. Examples in that snapshot commonly use
> platform build `26.7.0-p14832`; the Kubernetes page recommends 1.33 and lists
> 1.30–1.35 as tested, while marking 1.30–1.32 end-of-life. Treat versions,
> supported integrations, image manifests, RBAC, migrations, and feature gates
> as release-specific. Render and inspect the charts for the exact release
> being installed. The six official diagrams below are architectural views
> from the same snapshot, not immutable API contracts. [Software landing
> page](sources/pages/software/index.md) · [Kubernetes support
> matrix](sources/pages/software/administration/infrastructure/kubernetes/index.md)
> · [release migrations](sources/pages/software/administration/operations/migrations/index.md)

## Navigate this chapter

- [Responsibility boundary](#responsibility-boundary)
- [Production prerequisites](#production-prerequisites)
- [Signed software supply chain](#signed-software-supply-chain)
- [Installation chain](#installation-chain-crds-operator-instance)
- [Architecture and orchestration](#architecture-and-internal-orchestration)
- [Configuration and feature flags](#configuration-surfaces)
- [Identity, ingress, TLS, and network security](#identity-ingress-tls-and-network-security)
- [Encryption, KMS, and rotation](#encryption-kms-workload-identity-and-key-rotation)
- [HA, backup, and disaster recovery](#high-availability-backup-and-disaster-recovery)
- [Upgrades, migrations, and uninstall](#upgrades-migrations-and-uninstall)
- [Observability and support](#observability-troubleshooting-and-support)
- [Kubernetes API and CRD catalog](#kubernetes-api-and-crd-catalog)
- [Cloud and tutorial scope](#cloud-and-tutorial-scope)
- [Self-hosted versus hosted](#self-hosted-versus-hosted)
- [Production readiness checklist](#production-readiness-checklist)

## Responsibility boundary

The key distinction is not where the Console runs; it is who owns the
substrate and day-two controls.

| Layer | Customer-operated Kaleido Software responsibility | What Kaleido Software supplies or automates |
| --- | --- | --- |
| Distribution | Hold entitlement credentials, mirror artifacts into an access-controlled OCI registry, preserve all environment-version images still in use, and enforce signature policy. | Signed images, Helm charts, release manifests, public verification keys, and Rekor-recorded signatures. |
| Kubernetes | Provide a conformant `linux/amd64` cluster, supported version, namespace, cluster-scoped CRD installation, namespaced RBAC, capacity, node lifecycle, CNI, CSI, and ingress controller. | CRDs, optional validation webhook, namespaced operator, reconciliation, workload objects, health probes, and optional policy/controller integrations. |
| Data | Operate PostgreSQL 15+, persistent volumes, optional object storage, backup retention, PITR/WAL, snapshots, and restore tests. | Per-service database migrations and, by default, database create/delete orchestration; deterministic runtime resources and PVC naming. |
| Identity and trust | Operate OIDC, DNS, external TLS, internal CA or service mesh, Kubernetes Secret encryption, cloud IAM, KMS/Key Vault, and signing-provider access. | OIDC integration, API authorization, internal mTLS integration, field-level encryption, key-rotation jobs, and the Key Manager service for blockchain signing. |
| Availability | Define failure domains, database HA, node placement, replica policy, network topology, RPO/RTO, and regional recovery. | Active-active control-plane modes, health probes, operator self-healing, deployment-zone abstractions, and optional PodDisruptionBudgets. |
| Operations | Schedule upgrades, read every intermediate migration, maintain Helm/Instance configuration, monitor, respond, back up, recover, and uninstall safely. | Ordered CRD/operator/Instance upgrade mechanics, automatic workload reconciliation, migration jobs, metrics endpoints, and support escalation. |

The Software administration guide explicitly orders the lifecycle as
infrastructure → security → installation → configuration → operations. It also
states that nothing from Kaleido runs during the first two phases; installation
is the point at which the operator and `Instance` bring the platform up.
[Administration overview](sources/pages/software/administration/overview/index.md)
· [infrastructure requirements](sources/pages/software/administration/infrastructure/overview/index.md)
· [security requirements](sources/pages/software/administration/security/overview/index.md)

## Production prerequisites

### Required infrastructure

| Dependency | Documented minimum or design constraint | Operational consequence |
| --- | --- | --- |
| Kubernetes | Conformant cluster; current snapshot recommends 1.33 on `linux/amd64`. Cluster-admin is required for CRDs and the validation webhook. | The customer owns cluster security, lifecycle, capacity, worker availability, and compatibility validation. |
| Private registry | Private, access-controlled, OCI-compliant, reachable from every node, and large enough for platform plus environment images. | Runtime clusters must not pull directly from Kaleido Artifactory. |
| PostgreSQL | Version 15 minimum; `uuid-ossp`; TLS connectivity; port 5432 by default. | Use HA and backups. Automatic database management needs `CREATEDB`; manual mode requires databases to be pre-created. |
| CNI and ingress | Any CNI is supported; policy enforcement needs a CNI that implements `NetworkPolicy`. An ingress controller must route HTTPS to the API gateway. | Prefer `ipvs` or `nftables` over legacy kube-proxy `iptables` at scale. Routable pod IPs simplify multi-cluster chain peering. |
| DNS | External records for platform hosts and working internal cluster DNS. | A wildcard subdomain is strongly preferred. A non-default cluster domain must be declared so service FQDNs and mTLS SANs agree. |
| CSI and storage | A CSI driver and StorageClass; expansion is recommended. Node-type runtimes need persistent storage. | SSD-backed block storage is preferred for blockchain nodes; snapshot support is part of the recovery design. |
| Object storage | Optional, but recommended for production contract, asset, and private-data payloads. | It can support active-active managers and reduce persistent-volume cost. Migration between object and persistent storage is not documented as supported. |
| OIDC | A standards-compliant provider reachable both by users' browsers and from inside the cluster. | It seeds the first administrator. Production should use the organization's managed provider rather than the tutorial Keycloak. |
| Required TLS and field-encryption inputs | Ingress certificate, an internal mTLS issuer/certificate approach (or Istio), and a supported field-encryption provider/key. | Provision what the `Instance` references before applying it. Production should use cloud KMS/Key Vault; local AES is documented for development only. |
| Conditional security integrations and hardening | Workload identity is preferred for enabled cloud KMS, storage, or signing integrations; static credential Secrets are a documented fallback. Kubernetes Secret encryption is cluster defense in depth. | Configure only the integrations in use, with least privilege; do not mistake every recommended control for an unconditional `Instance` prerequisite. |

Sources: [Kubernetes](sources/pages/software/administration/infrastructure/kubernetes/index.md)
· [image registry](sources/pages/software/administration/infrastructure/image-registry/index.md)
· [database](sources/pages/software/administration/infrastructure/database/overview/index.md)
· [container networking](sources/pages/software/administration/infrastructure/networking/cni/index.md)
· [ingress](sources/pages/software/administration/infrastructure/networking/ingress/overview/index.md)
· [DNS](sources/pages/software/administration/infrastructure/dns/overview/index.md)
· [persistent storage](sources/pages/software/administration/infrastructure/storage/csi/index.md)
· [storage overview](sources/pages/software/administration/infrastructure/storage/overview/index.md)
· [identity provider](sources/pages/software/administration/infrastructure/identity-provider/index.md).

### Personas and permissions

- A **cluster administrator** installs the cluster-scoped CRDs and optional
  `ValidatingWebhookConfiguration`, once per cluster.
- An **instance administrator** installs the operator and creates the
  `Instance` in a namespace. The operator and the resources it creates are
  namespace-scoped.
- The installing user cannot grant permissions it does not already hold.
  Because permissions change between versions, generate the effective RBAC
  from the release's `platform-operator` and
  `platform-operator-options-rbac` charts instead of relying on an old static
  manifest.

[RBAC responsibilities and discovery](sources/pages/software/administration/installation/rbac/index.md)

### Operator tooling

The documented toolchain includes `kubectl`, Helm 3+, `yq`, Cosign, and either
Docker, Podman, or `crane`; provider tutorials add the relevant cloud CLI and,
in some cases, Terraform. [Software access
tools](sources/pages/software/administration/accessing-software/index.md)

## Signed software supply chain

Kaleido distributes signed images and OCI Helm charts from its entitled JFrog
Artifactory. A release's operator chart embeds two inventories:

- the **platform manifest**, which fixes the operator and control-plane images
  for that platform version; and
- the **platform-environment manifests**, which fix runtime images for every
  environment version supported by that platform version.

That split is operationally important: upgrading the control plane does not
force every environment to move at the same time. For a new installation, the
latest environment image set can be enough. For an established installation,
mirror all environment versions still selectable or in use, or older
environments can fail with image-pull errors.

The evidence-backed supply-chain sequence is:

1. Obtain the release version and Artifactory credentials from Kaleido.
2. Pull the exact operator chart and extract its platform and environment image
   lists.
3. Verify each source image with Cosign against Kaleido's published key.
4. Copy each image to the customer's registry; use `cosign copy` when
   signatures must also exist in that registry.
5. Audit the mirror in bulk.
6. Optionally enforce signature verification at admission, for example with
   Kyverno. Account for signing-key rotation, and for Rekor reachability in an
   air-gapped design.
7. Configure the operator's `defaultRegistry`, pull policy, and any narrowly
   scoped per-image overrides.

Kaleido records signatures in the Rekor transparency log. `latest.pem` points
to the current signing key, while dated keys may be needed for older images.
Verification at copy time and admission-time enforcement solve different
problems: the former checks what entered the mirror; the latter blocks later
tampering or an unexpected registry reference.

[Artifact access, manifests, and mirroring](sources/pages/software/administration/accessing-software/index.md)
· [bulk and admission verification](sources/pages/software/administration/security/image-verification/index.md)
· [operator registry configuration](sources/pages/software/administration/installation/operator/index.md)

## Installation chain: CRDs → operator → Instance

The production install is a three-level reconciliation chain, preceded by
artifact mirroring and prerequisite provisioning.

[![Official CRD installation architecture](sources/assets/docs.kaleido.io/software/images/crd-install.png)](sources/assets/docs.kaleido.io/software/images/crd-install.png)

*Official Software diagram: Helm installs Kaleido API extensions into the
cluster before an operator can reconcile their resources. Diagram source:
[Architecture](sources/pages/software/administration/architecture/index.md);
step-by-step source: [Install
CRDs](sources/pages/software/administration/installation/crds/index.md). The
actual CRD set is version-specific.*

### 1. Install CRDs and optional admission validation

The CRD chart extends the Kubernetes API with Kaleido resource types. Its
optional validation webhook rejects invalid `Instance` creates and updates
before reconciliation. The webhook is cluster-scoped, normally runs two
replicas, and uses a `Fail` policy: if no webhook replica is reachable,
`Instance` mutation is blocked, while existing workloads continue running.
Certificates can come from cert-manager or one-time certificate-generation
jobs. [CRD installation and webhook
behavior](sources/pages/software/administration/installation/crds/index.md)

### 2. Install options RBAC and the operator

The core operator chart grants only baseline permissions. A separate options
RBAC chart grants permissions for enabled integrations such as Ingress,
cert-manager, `NetworkPolicy`, PodDisruptionBudgets, ExternalDNS, and native
Traefik resources. Install it in the same namespace and bind it to the
operator's service account. The operator itself is installed by Helm and uses
leader election, so replicas can be increased for operator availability.
[Operator installation and
configuration](sources/pages/software/administration/installation/operator/index.md)

### 3. Create prerequisite Secrets and the `Instance`

The `Instance` references the PostgreSQL credentials, OIDC client, encryption
provider, certificates, storage, workload ServiceAccount, ingress host, and
other infrastructure already provisioned. The operator's Helm configuration,
not the `Instance`, supplies `defaultRegistry`, pull policy, and image
overrides; the Instance ServiceAccount can in turn carry `imagePullSecrets`.
Provider-specific YAML files are samples, not complete production
configurations. Applying the resource starts the platform.

[![Official Platform Instance architecture](sources/assets/docs.kaleido.io/software/images/instance.png)](sources/assets/docs.kaleido.io/software/images/instance.png)

*Official Software diagram: a namespaced operator watches the `Instance` and
creates the platform control plane in that namespace. Diagram sources:
[Architecture](sources/pages/software/administration/architecture/index.md) ·
[installation overview](sources/pages/software/administration/installation/overview/index.md)
· [create an Instance](sources/pages/software/administration/installation/instance/index.md).*

The documented readiness path is to wait for the `Instance`'s `Ready`
condition and inspect the instance-labeled Pods. A normal control-plane
bootstrap creates Access Manager, API Gateway, Service Manager, UI, and NATS
Pods. If readiness fails, inspect the `Instance` status, Pod events, operator
logs, image pulls, PostgreSQL reachability, OIDC configuration, and
Service Manager migration logs. [Instance deployment and
diagnosis](sources/pages/software/administration/installation/instance/index.md)

## Architecture and internal orchestration

### Product workloads on one control plane

The software architecture groups workloads into Digital Assets, Web3
Middleware, Chain Infrastructure, and shared platform tools. They use the same
Access Manager, UI, API Gateway, Service Manager, PostgreSQL-backed desired
state, and operator.

[![Official Digital Assets architecture](sources/assets/docs.kaleido.io/software/images/assetplatform.jpg)](sources/assets/docs.kaleido.io/software/images/assetplatform.jpg)

*Official Software diagram: Digital Assets combines asset indexing and
management with wallets, policy, key, contract, connector, transaction, and
workflow services. [Architecture
source](sources/pages/software/administration/architecture/index.md). Component
availability is release-, feature-, and entitlement-dependent.*

[![Official Chain Infrastructure architecture](sources/assets/docs.kaleido.io/software/images/chainoperator.jpg)](sources/assets/docs.kaleido.io/software/images/chainoperator.jpg)

*Official Software diagram: Chain Infrastructure places node networks,
gateways, indexers, keys, and shared platform services behind the same control
plane. [Architecture
source](sources/pages/software/administration/architecture/index.md). Treat
labels as the captured release's catalog, not a promise that every component
is enabled in every installation.*

### Control plane

| Component | Role |
| --- | --- |
| Access Manager | Authentication, authorization, policy, accounts, applications, users, and identity-provider configuration. |
| UI Server | Console experience, service interaction, endpoint information, and OpenAPI links. |
| API Gateway | External entry point, session handling, account/service routing, and optional API limits. |
| Service Manager | User-facing platform resource lifecycle; persists desired state in PostgreSQL and reconciles it to Kubernetes custom resources. |
| NATS | Internal messaging component created with the platform instance. |
| Platform operator | Watches Kaleido custom resources and materializes or repairs Kubernetes workloads and supporting objects. |

[Architecture reference](sources/pages/software/administration/architecture/index.md)
· [Instance Pods](sources/pages/software/administration/installation/instance/index.md)

[![Official Platform routing model](sources/assets/docs.kaleido.io/software/images/routing.png)](sources/assets/docs.kaleido.io/software/images/routing.png)

*Official Software diagram: external traffic terminates at the ingress/API
gateway and is routed to account and service endpoints; other components stay
inside the instance trust boundary. [Architecture
source](sources/pages/software/administration/architecture/index.md) · [Ingress
source](sources/pages/software/administration/infrastructure/networking/ingress/overview/index.md).*

### From REST request to Pods

The internal control loop is deliberately two-stage:

1. A user, the Console, Terraform, or other automation calls the Platform REST
   API to create or update a service or runtime.
2. Service Manager commits the resource model to PostgreSQL.
3. Service Manager creates or updates the matching `Service` and `Runtime`
   custom resources, plus credential and file Secrets.
4. The operator observes those resources and creates or updates a `Deployment`
   or `StatefulSet`, Kubernetes `Service`, configuration, policies, and Pods.
5. The operator writes CR status; Service Manager watches that status and
   projects it back into PostgreSQL and the Platform API.

Service Manager does not create Pods directly, and application Pods are not
started per transaction. They are long-running workloads driven by desired
state.

[![Official Service and Runtime management model](sources/assets/docs.kaleido.io/software/images/management.png)](sources/assets/docs.kaleido.io/software/images/management.png)

*Official Software diagram: Service Manager maps platform records to Service
and Runtime CRs; the operator maps those CRs to Kubernetes workloads.
[Architecture source](sources/pages/software/administration/architecture/index.md)
· [internal orchestration
source](sources/pages/software/administration/internal-orchestration/index.md).*

### Service and Runtime are different resources

- A **Service CR** holds application configuration, credentials, file
  references, bindings, and database-migration ownership. It does not itself
  run a Pod.
- A **Runtime CR** holds compute size, replica intent, deployment zone,
  storage, and stopped state. It hosts the workload.
- Each Service references one Runtime; one Runtime can host multiple Services
  of a compatible type.
- A Runtime can exist with no Pods until a Service is bound.
- One Runtime does not imply one Pod: Contract Manager has manager and compiler
  workloads, Asset Manager has manager and task engine, Block Indexer has API
  and UI, and EVM Connector has two containers in one Pod.

Configuration is assembled from the `Instance` ConfigMap, Service
`spec.config`, resolved service bindings, encrypted credential/file sets,
generated runtime and binding Secrets, and resource overrides. [Internal
orchestration](sources/pages/software/administration/internal-orchestration/index.md)

### Lifecycle jobs, stop, and delete

The operator creates short-lived jobs for service database migration and
cleanup, FireFly event-stream cleanup, and encryption-key rotation. Migration
jobs complete before a database-backed service is initialized. These are
lifecycle jobs, not per-request or per-transaction workers.

A runtime stop or instance pause scales workloads to zero. Deletion uses
finalizers and ordered cleanup; deleting a Service does not remove shared
Runtime Pods while other Services remain bound. The operator continually
requeues transient failures and reconciles drift. [Workload
lifecycle](sources/pages/software/administration/internal-orchestration/index.md)
· [self-healing](sources/pages/software/administration/operations/hadr/high-availability/index.md)

### Scaling boundary

Runtime workloads scale through their declared size and supported replica
count; the documentation explicitly says they do not use CPU-, memory-, or
queue-driven autoscaling. The stateless control plane is different:
`ActiveActive` uses fixed replicas and `AutoscalingActiveActive` adds HPAs.
FireFly Core and Transaction Manager are single-replica by design in the
captured architecture, while Contract Manager, Key Manager, and chain
infrastructure runtime types can support multiple replicas. [Architecture and
scaling](sources/pages/software/administration/architecture/index.md) ·
[control-plane modes](sources/pages/software/administration/configuration/control-plane/index.md)

## Configuration surfaces

The self-hosted control plane is configurable at the operator, `Instance`, and
platform-resource layers, with feature gates controlling selected product
families.

There are three distinct configuration planes:

1. **Helm/operator configuration** controls the operator Pod, source registry,
   image overrides, and optional controller capabilities.
2. **`Instance.spec`** controls the control plane, dependencies, global
   defaults, security, ingress, feature gates, scheduling, storage, and
   runtime policy.
3. **Platform resources** created through the Console, REST API, or Terraform
   define environments, stacks, services, runtimes, networks, bindings, and
   their service-specific settings.

Most installation tuning is applied by editing or reapplying the `Instance`;
the operator reconciles the change. Seed account settings are the important
exception: they apply only on first creation, after which account and identity
configuration is managed through the Platform UI or API. [Configuration
workflow](sources/pages/software/administration/configuration/overview/index.md)
· [seed behavior](sources/pages/software/administration/configuration/bootstrapping/index.md)

### Operator options

| Option | Effect |
| --- | --- |
| `networkpolicies` | Reconcile control-plane, environment, runtime, and network policies. |
| `istio` | Adapt service metadata/protocols for an Istio mesh. |
| `traefik-ingress` | Permit management of native Traefik CRs. |
| `externaldns` | Permit management of ExternalDNS endpoint CRs. |
| `poddisruptionbudgets` | Add node-runtime PDBs with `maxUnavailable: 1`. |
| `prometheus` | Reconcile Prometheus Operator monitor resources. |
| `cert-manager-disabled` | Stop creating cert-manager certificate resources; use pre-provisioned certificates. |
| `database-management-disabled` | Require administrators to pre-create service databases. |
| `api-runtime-limits` | Enforce size-derived per-runtime API rate/connection limits. |
| `api-account-limits` | Enforce documented global request/connection limits per tenant account. |
| `sysctls` | Apply safe Pod sysctls; recommended only on Kubernetes 1.32+. |
| `disable-instance-validation` | Bypass the operator's `Instance` and referenced-Secret preflight validation. |
| `rosetta` | KinD-only compatibility for x86 images on Apple Silicon. |

The archived pages conflict on the cert-manager option name: the operator
reference uses `cert-manager-disabled`, while the self-managed certificate and
Istio pages say `disable-cert-manager`. Treat the name as release-sensitive;
inspect the target operator chart/config schema and rendered manifests instead
of assuming the two strings are aliases. The table above follows the operator
reference page. See [self-managed
certificates](sources/pages/software/administration/security/tls-certificates/self-managed/index.md)
and [Istio
mTLS](sources/pages/software/administration/security/tls-certificates/istio-service-mesh/index.md)
for the conflicting spelling.

Options need matching RBAC from the same release. Names and defaults can change,
as demonstrated by the v26.6 migration to the options RBAC chart. [Operator
options](sources/pages/software/administration/installation/operator/index.md)
· [v26.6
migration](sources/pages/software/administration/operations/migrations/index.md)

### Instance feature gates

| Feature | `spec.features.additional` value | Dependency or warning |
| --- | --- | --- |
| Paladin chain infrastructure | `feature/paladin` | Enables Paladin service creation. |
| Remote node peering | `feature/remote-peers` | Enables cross-instance Besu/Paladin peer connectivity; network policies are strongly recommended and the docs direct customers to support. |
| FireFly v2 middleware | `feature/v2-middleware` | Enables Workflow Engine and EVM Connector services integrated with key management and policy. |
| Digital Assets custody | `feature/custody` | Requires `feature/v2-middleware`; enables wallet/custody capabilities. |

[Instance feature flags](sources/pages/software/administration/configuration/features/index.md)

### Production tuning surfaces

- Control plane sizes range from `ExtraSmall` to `ExtraLarge`; component
  resources, replicas, environment variables, and log level can be overridden.
- Control plane modes are `SingleReplica`, `ActiveActive`, and
  `AutoscalingActiveActive`.
- Service Manager reconciliation interval and Kubernetes client QPS/burst can
  be tuned.
- Instance-wide Pod labels, annotations, security contexts, affinity, and
  tolerations integrate the platform with scheduling, compliance, and
  observability controls.
- Deployment zones and subzones map runtime placement to availability zones,
  network segments, and compute classes.
- Runtime sizes abstract per-type CPU and memory. Storage types abstract
  StorageClass, access mode, default/min/max/fixed size, and aggregate quota.
- Scratch storage can be `emptyDir` or a generic ephemeral volume.
- Exactly one supported object-storage provider is configured at the Instance
  layer; the preferred access model is workload identity.

[Control plane](sources/pages/software/administration/configuration/control-plane/index.md)
· [Pod scheduling and deployment
zones](sources/pages/software/administration/configuration/pod-scheduling/index.md)
· [runtime limits and
quotas](sources/pages/software/administration/configuration/resource-limits/index.md)
· [storage types](sources/pages/software/administration/configuration/storage/index.md)
· [object storage](sources/pages/software/administration/configuration/object-storage/index.md)

## Identity, ingress, TLS, and network security

### Human and application identity

The first identity provider is seeded from an OIDC client Secret. It must
support browser login and server-side token/JWKS access. Additional providers
can later be attached per account or application. The platform recommends a
confidential client, but supports a public client with PKCE `S256`; private CAs
can be supplied with the OIDC configuration.

The seed can enable just-in-time user provisioning with a default group and a
Rego validation policy. It can also create a bootstrap application for
infrastructure-as-code. Platform Applications can authenticate with generated
API keys or with OAuth 2.0/JWT through a configured identity provider. The
seed bootstrap Application is the OAuth/JWT case documented here; a
Kubernetes ServiceAccount token is one supported bootstrap pattern.

[OIDC configuration](sources/pages/software/administration/security/oidc/overview/index.md)
· [seed and bootstrap
application](sources/pages/software/administration/configuration/bootstrapping/index.md)
· [platform application
identity](sources/pages/software/administration/security/workload-identities/kaleido-platform/index.md)

### Ingress and routing

Only the ingress or its fronting load balancer should accept external traffic,
on HTTPS port 443. It routes to the API Gateway; internal routing then occurs
inside the instance's mutually authenticated network.

A wildcard platform host is preferred because accounts, OIDC hosts, and
dedicated service hosts can be created without rewriting ingress and DNS for
each resource. `spec.ingress.managementMode` is:

- `Reconcile`: the platform creates and maintains the main Ingress;
- `Ignore`: leave an existing Ingress unchanged; or
- `Disable`: remove the platform-managed Ingress so OpenShift Routes, Istio, or
  another external mechanism can take over.

The platform can create additional service-hostname ingresses for external
mTLS or gRPC. NGINX, HAProxy, and Traefik are recognized controller
integrations. The docs also flag upstream Ingress NGINX as retired and
describe Traefik's NGINX-compatibility and native modes, so recognition of the
annotation dialect is not a recommendation to deploy a retired controller.
Other controllers require administrator annotations and their own
external-mTLS design. Even in `Ignore` or `Disable` mode, the platform host
remains required because it drives generated URLs and OAuth redirects.

[Ingress model](sources/pages/software/administration/infrastructure/networking/ingress/overview/index.md)
· [ingress configuration and
controllers](sources/pages/software/administration/configuration/ingress-management/index.md)
· [network perimeter](sources/pages/software/administration/security/network-security/index.md)

### TLS and internal trust

The platform needs two certificate planes:

- an external server certificate, preferably wildcard, for the platform
  domain; and
- client/server certificates for internal service-to-service mTLS.

The preferred integration is cert-manager 1.18+ with a private issuer for
internal mTLS and a suitable issuer for the external certificate. CA
certificates must outlive their leaves because cert-manager does not reissue
leaves merely because a managing CA expires. Alternatively, administrators can
provide a shared mTLS certificate themselves, or delegate internal workload
certificate issuance, service identity, and mTLS to Istio. That mesh identity
does not replace cloud workload identity used to reach KMS, object storage, or
managed signing services. Self-managed certificates reduce per-runtime trust
granularity; Istio mode requires the Platform and mesh certificate mechanisms
to be configured consistently.

[TLS model](sources/pages/software/administration/security/tls-certificates/overview/index.md)
· [cert-manager](sources/pages/software/administration/security/tls-certificates/cert-manager/index.md)
· [self-managed
certificates](sources/pages/software/administration/security/tls-certificates/self-managed/index.md)
· [Istio
mTLS](sources/pages/software/administration/security/tls-certificates/istio-service-mesh/index.md)

### Network and Pod security

- Start from a namespace/instance default-deny ingress policy.
- Enable `networkpolicies` so the operator permits only documented
  control-plane, environment, runtime, and blockchain peer flows.
- Explicitly allow the selected ingress controller to reach API Gateway.
- Design egress separately for cluster DNS, PostgreSQL, cloud APIs, contract
  sources, and any external services; the documented sample is a starting
  point, not a universal allowlist.
- Use NetworkPolicy beneath Istio authorization for L3/L4 defense in depth.
- Expect policy count to grow per network, environment, and runtime type; use
  an efficient CNI and kube-proxy mode for large installations.
- Run non-root, drop privilege escalation and capabilities, use a read-only
  root filesystem where supported, encrypt Kubernetes Secrets at rest, and
  apply admission-time image-signature policy if required.

[Network security](sources/pages/software/administration/security/network-security/index.md)
· [platform-managed network
policies](sources/pages/software/administration/configuration/network-policies/index.md)
· [Pod security
configuration](sources/pages/software/administration/configuration/pod-scheduling/index.md)
· [cluster Secret
encryption](sources/pages/software/administration/infrastructure/kubernetes/index.md)
· [image admission
verification](sources/pages/software/administration/security/image-verification/index.md)

## Encryption, KMS, workload identity, and key rotation

### Separate encryption keys from blockchain signing keys

Kaleido Software has two related but distinct key paths:

- **Instance encryption** protects sensitive platform fields before they are
  written to PostgreSQL, including OIDC secrets, credentials, signing key
  material, and external service credentials.
- **Key Manager** is the platform service used by FireFly, Transaction Manager,
  Wallet Manager, and connectors to resolve and use blockchain signing keys
  across supported keystores.

A cloud KMS configured under `Instance.spec.encryption` is therefore not, by
itself, the application-facing blockchain Key Manager. [Architecture security
model](sources/pages/software/administration/architecture/index.md) ·
[encryption overview](sources/pages/software/administration/security/encryption/overview/index.md)

### Supported field-encryption providers

| Provider | Documented key | Operational note |
| --- | --- | --- |
| AWS KMS | `SYMMETRIC_DEFAULT` / AES-256-GCM | Multi-region key recommended for DR; grant describe/get-public-key/encrypt/decrypt. |
| Azure Key Vault | RSA 4096, or RSA 2048 | RSA 2048 needs a smaller two-part encryption threshold; grant Get, WrapKey, UnwrapKey, Encrypt, and Decrypt. |
| Google Cloud KMS | Symmetric encrypt/decrypt key | Configure the key resource without a version and grant encrypt/decrypt. |
| Local AES-GCM | 32-byte key in a Kubernetes Secret | Development only; production should use a managed KMS. |

[Provider matrix](sources/pages/software/administration/security/encryption/overview/index.md)
· [AWS KMS](sources/pages/software/administration/security/encryption/aws-kms/index.md)
· [Azure Key
Vault](sources/pages/software/administration/security/encryption/azure-keyvault/index.md)
· [Google Cloud
KMS](sources/pages/software/administration/security/encryption/gcp-kms/index.md)

Each microservice stores its own sensitive values in an `encrypted_secrets`
table. Every row records ciphertext, key identity, and key version. Small
values can be encrypted directly; large values use envelope encryption with a
random AES-256-GCM data key wrapped by the provider key. Per-row key metadata
lets old and new keys coexist during an online, resumable rotation.
[Field-level encryption
architecture](sources/pages/software/administration/security/encryption/field-level-architecture/index.md)

### Workload identity

The preferred cloud-access path is:

`Kubernetes ServiceAccount token → cluster OIDC trust → short-lived cloud credential → KMS/object store`

The `Instance` selects the ServiceAccount. AWS uses IRSA, Azure uses Entra
Workload ID plus the required Pod label, and GKE uses Workload Identity.
Permissions should include only the enabled features: field encryption, object
storage, and any managed-signing role assumptions. Static credential Secrets
remain a fallback where federation is unavailable.

[Workload identity
model](sources/pages/software/administration/security/workload-identities/overview/index.md)
· [AWS IRSA](sources/pages/software/administration/security/workload-identities/aws/index.md)
· [Azure Workload
ID](sources/pages/software/administration/security/workload-identities/azure/index.md)
· [GKE Workload
Identity](sources/pages/software/administration/security/workload-identities/gcloud/index.md)

### Key rotation

New values always use the primary key. A `secret-manager` job re-encrypts older
rows in two modes:

- **latest provider version** for versioning providers such as AWS and Google,
  when automatic rotation is enabled; or
- **secondary → primary**, which also supports moving from local encryption to
  a cloud provider or between providers.

Reads remain available because each row still identifies its decrypting key.
Keep the secondary key available until rotation is verified and the rollback
window is closed. Back up PostgreSQL and all non-managed key material before
rotation. The rotation job is keyed to the image and encryption configuration,
so upgrades or encryption changes can run it again.

Installations upgraded from before v25.6 require the documented
`platform-secrets-manager-v2` migration and the unified `spec.encryption`
format before rotation. That migration restarts affected control-plane and
manager Pods and moves encrypted data such as file/credential sets, Besu
genesis and node keys, IPFS swarm keys, client secrets, HD wallet seeds, and
Asset Manager variables.

[Encryption and rotation
configuration](sources/pages/software/administration/configuration/encryption/index.md)
· [v25.6 encrypted-secret
migration](sources/pages/software/administration/operations/migrations/index.md)

## High availability, backup, and disaster recovery

### Availability model

The HADR guide presents five illustrative layers. They are general guidance,
not a customer SLA; validate targets against the actual cluster, cloud,
database, topology, and corporate controls.

| Failure scope | Mechanism | Indicative documentation target |
| --- | --- | --- |
| Pod or VM inside an availability zone | Kubernetes self-healing and warm standby | About 2-minute RTO; zero RPO for flushed writes. |
| Availability-zone loss | Cross-AZ database-backed workloads and control plane | About 30-minute RTO; zero RPO with synchronous database replication. |
| Region loss: platform databases | Database backup and point-in-time restore | 24-hour RTO; about 30-minute RPO with WAL archival. |
| Region loss: chain data | Persistent-volume snapshot restore | 24-hour RTO and RPO with the example daily snapshot cadence. |
| Multi-region or multi-cloud chain | Consensus replication across blockchain nodes | Active/active for consensus-committed data. |

[HADR scope](sources/pages/software/administration/operations/hadr/overview/index.md)
· [availability layers](sources/pages/software/administration/operations/hadr/high-availability/index.md)

The stateless control plane can run active-active. The documented
`ActiveActive` mode uses three replicas per component and two nameservers;
`AutoscalingActiveActive` uses per-component HPAs. Readiness removes failed
replicas from service endpoints. The operator also repairs drift, with faster
requeues for pending/error resources and periodic checks for ready resources.

Database-backed middleware can be rescheduled across zones when PostgreSQL is
itself cross-zone. Node-type runtimes such as Besu and IPFS use PVCs; block
volumes are commonly zone-scoped, so a single node's failover is limited to
that zone. Cross-zone chain resilience comes from multiple protocol-replicated
nodes placed with deployment zones, anti-affinity, and—when enabled—node
PodDisruptionBudgets. PDBs protect voluntary disruption; they are not a
substitute for protocol redundancy or backups.

[Control-plane and runtime
HA](sources/pages/software/administration/operations/hadr/high-availability/index.md)
· [deployment zones](sources/pages/software/administration/configuration/pod-scheduling/index.md)

### What must be backed up

| Data | Why it matters | Backup mechanism described |
| --- | --- | --- |
| PostgreSQL | Service Manager's platform desired state plus the individual middleware and Digital Assets databases. | Managed-service backup/PITR, or base backups plus WAL streaming for self-hosted PostgreSQL. |
| Node/IPFS volumes | Canonical chaindata and other node-type disk state cannot be reconstructed from PostgreSQL. | Regular provider or CSI snapshots; copy out of region when required. |
| Encryption keys | Database secrets cannot be decrypted without the exact key material and access path. | Provider-specific resilient key design; separately secure local keys. |
| Referenced Secrets | OIDC, local encryption, certificates, and other `Instance` dependencies must exist before recovery. | External-secret replication or an independently secured backup. |
| Administrator configuration | Helm values, `Instance` YAML, versions, namespaces, and infrastructure configuration recreate the installation envelope. | Version-controlled and backed-up declarative configuration. |

The Service Manager database is the source of truth for the platform resource
model. Back up the administrator-owned Helm values and `Instance`, but do not
treat individual generated Service/Runtime CRs as the canonical backup: after
recovery they are regrown from PostgreSQL. [Backup
model](sources/pages/software/administration/operations/hadr/backups/index.md)

### Recovery order

The documented new-cluster recovery path is:

1. Restore all PostgreSQL databases to a consistent recovery point.
2. Restore node chaindata volumes and pre-create PVCs with their deterministic
   original names.
3. Restore referenced Secrets and re-establish access to the exact encryption
   keys.
4. Prepare the cluster, namespace, ingress, DNS, storage, and controllers.
5. Install the same CRD and operator version, with the same Helm values.
6. Reapply the backed-up `Instance`.
7. Let Service Manager read PostgreSQL and reconstruct Service/Runtime CR
   desired state and bindings; let the operator reconcile those CRs into
   Deployments, StatefulSets, Kubernetes Services, and Pods.
8. Verify control-plane access, chain synchronization/consensus, middleware
   data, keys, streams, and an end-to-end transaction.

PVC names are derived from runtime IDs. If the expected PVC is absent, the
operator can provision an empty volume and the node must resynchronize; for a
large or finality-bearing chain that is not equivalent to a tested snapshot
restore. The target namespace and software version must match recovery naming
and schema expectations. [Full disaster-recovery
procedure](sources/pages/software/administration/operations/hadr/disaster-recovery/index.md)

## Upgrades, migrations, and uninstall

### Upgrade order

The supported sequence is:

1. Read release notes and every migration section crossed by the upgrade.
2. Back up PostgreSQL, key material, configuration, and critical volumes.
3. Rehearse outside production.
4. Extract the target chart's manifests; mirror and verify the complete target
   image set, including all retained environment versions.
5. Upgrade CRDs.
6. Upgrade the options RBAC and operator with the release's values.
7. Let the operator upgrade the `Instance`, core services, migration jobs, and
   reconcile each runtime against the manifest for that Environment's selected
   version. This does not necessarily advance the Environment to a newer
   runtime version.
8. Watch operator logs, `Instance` status, Pods, and Jobs until ready; then run
   functional verification.

The standard migration procedure uses Helm `--reset-values` so stale chart
defaults do not hide a new release manifest. Preserve intentional custom
values separately and merge them into the target chart deliberately.
[Upgrade procedure](sources/pages/software/administration/operations/upgrade/index.md)
· [version migrations](sources/pages/software/administration/operations/migrations/index.md)

### Why intermediate migrations matter

The local migration history contains concrete, stateful gates:

- v26.6 instructs operators to install the separate options RBAC chart ahead
  of permissions being removed from the main chart; the captured migration
  does not say that removal was already effective;
- v26.4.2 changes the operator ServiceAccount name;
- environment v26.4.1 blocks Besu `FAST` sync mode;
- v25.8 removes Redis and adds Key Manager v2 enablement steps;
- v25.6 separates platform and environment image manifests and requires the
  encrypted-secret format migration for key rotation;
- v24.5 introduces deployment zones and storage types, potentially rescheduling
  runtimes and expanding PVCs;
- v24.2.4 requires a suitable `podSecurityContext` for Besu; and
- v23.12 changes the internal mTLS issuer chain.

Skipping versions can therefore break permissions, image availability,
storage placement, encryption, certificates, or node startup even when Helm
itself succeeds. [Version-specific
migrations](sources/pages/software/administration/operations/migrations/index.md)

### Uninstall

Uninstall is destructive and should follow dependency order:

1. Verify the cluster context, backups, recovery test, and actual Helm release
   names.
2. Delete every `Instance` and wait for finalizers and managed workloads to
   terminate.
3. Uninstall the operator and its options release.
4. Remove CRDs only when no installation remains in the cluster.
5. Retire external databases, volumes, object stores, DNS, keys, registries,
   and identity configuration only under their own retention policy.

Deleting CRDs deletes the custom resources they contain. Deleting the KinD
cluster and local registry is a quick-start cleanup, not a production
retention procedure. The archived uninstall commands use sample Helm release
names; use `helm list` to resolve the names actually installed.
[Uninstall procedures](sources/pages/software/quickstart/uninstall/index.md)
· [finalizer and cleanup
behavior](sources/pages/software/administration/internal-orchestration/index.md)

## Observability, troubleshooting, and support

### Metrics

Platform workloads expose Prometheus-formatted metrics, commonly on `/metrics`
port 5100 or `/metrics/sidecar` port 6000 depending on the component. With the
`prometheus` operator option, the platform can reconcile `ServiceMonitor`
resources; enabling Instance metrics adds Besu `PodMonitor` resources.
Cardinality can be limited to Low, Medium, or High.

The same monitor resources can feed an OpenTelemetry Collector through its
Target Allocator. Datadog can use per-Pod OpenMetrics autodiscovery annotations
propagated from the `Instance`. If network policies are enabled, collectors
need an explicit allowed path. The documentation includes example Besu alerts
for sync state, peer count, head lag, sidecar RPC gap, and disconnect rate.
[Metrics and ingestion
options](sources/pages/software/administration/configuration/metrics/index.md)

### Operational diagnosis

Use this dependency order when an `Instance` or runtime is not ready:

1. `Instance` conditions and validation messages;
2. operator Pod status and manager logs;
3. Kubernetes events, scheduling, image pulls, RBAC, policies, and admission;
4. PostgreSQL reachability, TLS, privileges, and migration Jobs;
5. OIDC/JWKS, certificate, KMS, object-store, and workload-identity access;
6. Service and Runtime CR phase/status;
7. generated Deployments/StatefulSets, Pod probes, and application metrics.

The Software troubleshooting page directs unresolved cases to Kaleido support,
and the install guides provide the relevant operator, Pod, `Instance`, and
Service Manager log checks. [Installation
troubleshooting](sources/pages/software/administration/installation/instance/index.md)
· [operator
troubleshooting](sources/pages/software/administration/installation/operator/index.md)
· [support overview](sources/pages/software/support/overview/index.md)

### Support handoff

A useful ticket identifies the deployment as self-hosted, cluster type,
platform version, symptoms, reproduction steps, relevant screenshots, and
component logs. The support guide defines severities from production outage to
general guidance; production outages page the on-call path. [Support ticket
fields and severity](sources/pages/software/support/tickets/index.md)

## Kubernetes API and CRD catalog

These references describe the Kubernetes reconciliation API installed in the
cluster. They are not the Platform REST API used by normal users. Except for
installer-owned resources such as `Instance`, internal Service/Runtime CRs
should be inspected for diagnosis but created and changed through the Platform
API so PostgreSQL and Kubernetes desired state stay consistent. [Internal API
boundary](sources/pages/software/administration/internal-orchestration/index.md)

| API group | Purpose | Representative top-level resources |
| --- | --- | --- |
| `platform.kaleido.io/v1alpha1` | Instance and control-plane resources | `Instance`, `Environment`, `APIGateway`, `AccessManager`, `ServiceManager`, `UI`, `NATSServer`, `Nameserver`, `Hostname`, `ExternalPeers`, `ObservabilityManager`, `RuntimeResourceOverride` |
| `assetplatform.kaleido.io/v1alpha1` | Web3 Middleware, Digital Assets, and shared-tool Service/Runtime pairs | FireFly, Workflow Engine, Transaction Manager, EVM/BTC/Canton/HTTP/Kafka/Solana connectors, Key/Contract/Wallet/Asset/Policy managers, registry/indexer/provider resources |
| `net.kaleido.io/v1beta1` | Chain networks, nodes, gateways, and indexers | Besu, Paladin, Bitcoin, Canton, Ethereum, OP Stack, Reth, IPFS, Stellar, Tempo, gateways, node and boundary resources |
| Auxiliary groups | Shared schemas and optional controller resources | `common.kaleido.io`, ExternalDNS, and Traefik schema types included in the generated references |

Full field-level schemas:

- [Platform API/CRD
  reference](sources/pages/software/api-references/core-api/index.md)
- [Web3 Middleware and Digital Assets CRD
  reference](sources/pages/software/api-references/assetplatform-api/index.md)
- [Chain Infrastructure CRD
  reference](sources/pages/software/api-references/nodebank-api/index.md)

<details>
<summary>Captured top-level Web3 Middleware, Digital Assets, and shared-tool resources</summary>

`ArtifactRegistryRuntime`, `ArtifactRegistryService`,
`AssetManagerRuntime`, `AssetManagerService`, `BTCConnectorRuntime`,
`BTCConnectorService`, `CantonConnectorRuntime`, `CantonConnectorService`,
`ContractManagerRuntime`, `ContractManagerService`, `EVMConnectorRuntime`,
`EVMConnectorService`, `FireflyRuntime`, `FireflyService`,
`HTTPConnectorRuntime`, `HTTPConnectorService`, `KafkaConnectorRuntime`,
`KafkaConnectorService`, `KeyManagerRuntime`, `KeyManagerService`,
`NFTRuntime`, `NFTService`, `PolicyManagerRuntime`, `PolicyManagerService`,
`PrivateDataManagerRuntime`, `PrivateDataManagerService`,
`ProviderProxyRuntime`, `ProviderProxyService`, `ProviderRuntime`,
`ProviderService`, `SolanaConnectorRuntime`, `SolanaConnectorService`,
`TokenIndexerRuntime`, `TokenIndexerService`, `TransactionManagerRuntime`,
`TransactionManagerService`, `WalletManagerRuntime`, `WalletManagerService`,
`WorkflowEngineRuntime`, and `WorkflowEngineService`.

</details>

<details>
<summary>Captured top-level Chain Infrastructure resources</summary>

`APIKeySet`, `ArcNetwork`, `ArcNodeRuntime`, `ArcNodeService`,
`BesuNetwork`, `BesuNodeRuntime`, `BesuNodeService`,
`BitcoinGatewayRuntime`, `BitcoinGatewayService`, `BitcoinNetwork`,
`BitcoinNodeRuntime`, `BitcoinNodeService`, `BlockIndexerRuntime`,
`BlockIndexerService`, `BoundaryNodeSet`, `CantonParticipantNodeRuntime`,
`CantonParticipantNodeService`, `CantonSuperValidatorNodeRuntime`,
`CantonSuperValidatorNodeService`, `CantonSynchronizerNetwork`,
`CantonSynchronizerNodeRuntime`, `CantonSynchronizerNodeService`,
`CantonValidatorNetwork`, `CelestiaNodeRuntime`, `CelestiaNodeService`,
`DANetwork`, `EVMGatewayRuntime`, `EVMGatewayService`,
`ErigonNodeRuntime`, `ErigonNodeService`, `EthereumPOSNetwork`,
`ExternalNetwork`, `GnosisNetwork`, `IPFSNetwork`, `IPFSNodeRuntime`,
`IPFSNodeService`, `JWKSet`, `NethermindNodeRuntime`,
`NethermindNodeService`, `Network`, `Node`, `NodeGateway`,
`OPGethNodeRuntime`, `OPGethNodeService`, `OPRethNodeRuntime`,
`OPRethNodeService`, `OPSequencerNodeRuntime`, `OPSequencerNodeService`,
`OPStackL2Network`, `PaladinNetwork`, `PaladinNodeRuntime`,
`PaladinNodeService`, `RethNodeRuntime`, `RethNodeService`,
`StellarGatewayRuntime`, `StellarGatewayService`,
`StellarHorizonNodeRuntime`, `StellarHorizonNodeService`, `StellarNetwork`,
`StellarRPCNodeRuntime`, `StellarRPCNodeService`, `SubNetwork`,
`TempoNetwork`, `TempoNodeRuntime`, and `TempoNodeService`.

</details>

The CRD catalog is a snapshot. A type appearing in the generated schema does
not prove that it is enabled, licensed, production-ready, or exposed in a
particular platform/environment version. Feature flags, release manifests,
Console availability, and support guidance remain authoritative for a deployed
release.

## Cloud and tutorial scope

| Route | What the local guide demonstrates | Boundary |
| --- | --- | --- |
| KinD quick start | Single-node local cluster, local registry proxy, self-signed/evaluation dependencies, and the CRD → operator → Instance path. | Evaluation and testing only; deleting the cluster deletes the installation and data. |
| AWS EKS | EKS, ingress, DNS/TLS, RDS, KMS, S3, workload IAM, optional PrivateLink, and sample Keycloak. | Example infrastructure and IAM, explicitly not production-ready. |
| Azure AKS | AKS, Azure PostgreSQL, Blob, Key Vault, workload identity, ingress/DNS/TLS, and sample Keycloak. | Example configuration, explicitly not production-ready. |
| Google GKE | Standard non-Autopilot GKE, `standard-rwo` CSI, Cloud DNS, ingress/TLS, development PostgreSQL and Keycloak, Prometheus, and Artifact Registry. | Reference setup; production controls remain customer-owned. |
| Red Hat OpenShift | Install into an existing cluster, OpenShift registry, Routes, RBAC, SCC, storage, cert-manager, and monitoring integrations. | Existing-cluster guide; OpenShift-specific security and routing must be preserved. |
| Alibaba ACK | ACK, Terway CNI, RRSA, ESSD CSI, DNS, ingress, ApsaraDB RDS, and registry. | Alibaba support is marked preview; object-storage and key integrations require support consultation. |
| Istio | Delegating ingress, internal workload certificates/mTLS, and application-layer authorization to the mesh. | The archived pages conflict on whether platform `networkpolicies` should remain enabled; validate the target release and chosen isolation model. |

Sources: [Software quick-start versus administration
scope](sources/pages/software/index.md) · [KinD
setup](sources/pages/software/quickstart/kind-cluster/index.md) · [AWS
EKS](sources/pages/software/tutorials/aws/index.md) · [Azure
AKS](sources/pages/software/tutorials/azure/index.md) · [Google
GKE](sources/pages/software/tutorials/google-cloud/index.md) · [Red Hat
OpenShift](sources/pages/software/tutorials/redhat-openshift/index.md) ·
[Alibaba ACK](sources/pages/software/tutorials/alibaba/index.md) · [Istio
service mesh](sources/pages/software/tutorials/istio/index.md).

The general [NetworkPolicy
configuration](sources/pages/software/administration/configuration/network-policies/index.md#istio-service-mesh)
recommends enabling `networkpolicies` alongside Istio for L3/L4 defense in
depth. The captured [Istio
tutorial](sources/pages/software/tutorials/istio/index.md#operator-helm-values-disable-platform-managed-network-policies)
instead omits that option and delegates network isolation to Istio. Treat this
as version/design-sensitive guidance rather than a universal setting.

## Self-hosted versus hosted

| Question | Customer-operated Software | Current Kaleido-hosted Platform |
| --- | --- | --- |
| Who operates Kubernetes, PostgreSQL, networking, storage, identity, and observability? | The customer and its cloud/platform teams. | Kaleido operates the managed substrate described in the current [hosted infrastructure](sources/pages/platform/kaleido-platform/maintenance/infrastructure/index.md) and [tenancy architecture](sources/pages/platform/kaleido-platform/architecture-reference/tenancy/index.md). |
| How is desired state expressed? | Helm values and a Kubernetes `Instance` for installation; Console/REST/Terraform resources after bootstrap. | Users still manage Accounts, Environments, Stacks, Services, and Runtimes; the underlying cluster/operator layer is abstracted. |
| Who performs platform upgrades and migrations? | The customer mirrors artifacts and executes ordered CRD/operator upgrades and every required intermediate migration. | Kaleido applies hosted platform releases; user-controlled runtime/protocol changes remain separately documented and version-sensitive. |
| Who owns backup, RPO/RTO, and regional recovery? | The customer designs, executes, and tests them using the Software guidance. | Kaleido documents managed infrastructure resilience, while customers still own business continuity above the service boundary. |
| When is Software the natural fit? | When cluster placement, network boundary, data residency, IAM/KMS, release timing, or operational integration must remain customer-controlled. | When the managed responsibility boundary is preferred. |

The products exposed above the substrate can look similar; the responsibility
boundary is not. The earlier `/baas` managed generation has an additional,
different Organization/Consortium/Node service model; see [Managed
BaaS](managed-baas.md). A self-hosted evaluation should therefore test the
operating model—not only whether a transaction succeeds.

## Production readiness checklist

### Supply chain and installation

- [ ] Pin a supported platform build and every environment version in use.
- [ ] Mirror all manifest-listed images and required OCI artifacts.
- [ ] Verify signatures and decide whether admission enforcement is required.
- [ ] Render the exact release's CRD, core, and options RBAC before approval.
- [ ] Separate cluster-admin CRD work from namespaced instance administration.
- [ ] Preserve Helm values, `Instance` YAML, chart versions, and image lists.

### Infrastructure and security

- [ ] Validate Kubernetes, CNI, CSI, ingress, DNS, and PostgreSQL compatibility.
- [ ] Run PostgreSQL in HA mode with TLS, `uuid-ossp`, backups, and tested PITR.
- [ ] Choose block/storage classes, expansion, snapshots, and object storage
  before workloads accumulate data.
- [ ] Integrate production OIDC and bootstrap an auditable automation identity.
- [ ] Encrypt Kubernetes Secrets and platform fields; use workload identity
  and least-privilege cloud permissions.
- [ ] Design external TLS, internal mTLS or mesh trust, CA rotation, default
  deny, ingress allow, and service-specific egress.
- [ ] Separate field-encryption KMS design from blockchain-signing Key Manager
  design.

### Availability and lifecycle

- [ ] Set control-plane replica mode and spread it across failure domains.
- [ ] Place multiple chain nodes across zones/regions according to consensus.
- [ ] Define PDB, maintenance, node-drain, and capacity procedures.
- [ ] Back up PostgreSQL, all node volumes, encryption keys, referenced Secrets,
  and administrator configuration.
- [ ] Prove a new-cluster restore, including deterministic PVC rebinding and an
  end-to-end transaction.
- [ ] Define RPO/RTO from business requirements rather than adopting the
  documentation's illustrative values.
- [ ] Rehearse upgrades and all intermediate migrations outside production.
- [ ] Treat `Instance`, CRD, database, volume, key, and registry deletion as
  separate retention decisions.

### Observability and support

- [ ] Scrape operator, control-plane, middleware, and node metrics.
- [ ] Permit collectors through network policy and control metric cardinality.
- [ ] Alert on control-plane readiness, reconciliation errors, database and KMS
  access, migration jobs, node sync/peers/head lag, storage, and image pulls.
- [ ] Retain version, cluster, topology, changes, relevant logs, and a tested
  severity/escalation path for support.

## Related graph routes

- [Home](README.md)
- [Managed BaaS](managed-baas.md)
- [Platform resource model](platform-resource-model.md)
- [Console map](console-map.md)
- [Chain Infrastructure and Besu](chain-infrastructure-and-besu.md)
- [Key management](key-management.md)
- [FireFly bridge](firefly-bridge.md)
- [Terminology and evidence](terminology-and-evidence.md)
