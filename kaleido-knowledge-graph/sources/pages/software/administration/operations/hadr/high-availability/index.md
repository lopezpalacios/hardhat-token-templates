---
title: "High availability"
source: https://docs.kaleido.io/software/administration/operations/hadr/high-availability
scraped_at: 2026-07-24T12:51:49.065Z
---

# High availability

The Kaleido platform is designed to be resilient to infrastructure outages across multiple layers — from individual pod failures to full availability zone loss. This page summarizes the built-in HA capabilities and the configuration options available to administrators.

---

## Layers of availability[​](./index.md#layers-of-availability "Direct link to Layers of availability")

The platform provides five layers of resilience, each building on the last:

| Layer | Scope | Mechanism | RTO | RPO |
| --- | --- | --- | --- | --- |
| 1 | Pod / VM failure within an AZ | Kubernetes self-healing + warm standby failover | ~2 min | 0 (flushed writes) |
| 2 | Full AZ outage | Cross-AZ failover for DB-backed runtimes and control plane | ~30 min | 0 (synchronous DB replication) |
| 3 | Region loss (platform DB) | Database backup + PITR restore | 24 hrs | ~30 min (WAL archival) |
| 4 | Region loss (chain data) | Volume snapshot restore | 24 hrs | 24 hrs (snapshot cadence) |
| 5 | Multi-region / multi-cloud | Blockchain protocol replication across nodes | 0 (active/active) | 0 (consensus-committed) |

Layers 1–2 are automatic. Layers 3–4 require [backup procedures](../backups/index.md). Layer 5 depends on network topology and the consensus algorithm for the blockchain network.

---

## Active-active control plane[​](./index.md#active-active-control-plane "Direct link to Active-active control plane")

The platform control plane — API gateway, service manager, access manager, and UI server — is stateless and backed by PostgreSQL. This makes it a natural fit for multi-replica deployments behind Kubernetes Services.

**`ActiveActive`** runs a fixed 3 replicas per component (2 for nameservers). This is the simplest HA mode: no autoscaler, predictable resource footprint, and tolerance for losing up to 2 replicas per component without downtime. Use this when your load is steady and you want deterministic capacity.

**`AutoscalingActiveActive`** creates a `HorizontalPodAutoscaler` (HPA) per component that scales on CPU utilization. The replica count floats between your configured `minReplicas` (default 1) and `maxReplicas` (default 3). The CPU utilization target is calculated dynamically from the ratio of CPU requests to limits for the component's [size](../../../configuration/control-plane/index.md#sizing) — components with a large headroom between request and limit get a higher utilization target before scaling out. Use this when load is variable and you want to trade some complexity for cost efficiency.

In both modes, Kubernetes distributes traffic across healthy replicas via the Service. If a pod fails readiness, it is removed from endpoints and traffic shifts to the remaining replicas with no client-side changes.

See [Control plane settings](../../../configuration/control-plane/index.md#deployment-mode) for configuration details.

---

## Self-healing and continuous reconciliation[​](./index.md#self-healing-and-continuous-reconciliation "Direct link to Self-healing and continuous reconciliation")

The platform operator runs a continuous reconcile loop for every managed resource. If a child object (Deployment, StatefulSet, Service, ConfigMap, etc.) drifts from the desired state or is deleted, the operator recreates or patches it on the next reconcile cycle.

Reconcile intervals are tuned by resource phase:

- **Ready** resources requeue every **15 minutes** for drift correction
- **Pending** resources requeue every **10 seconds** for faster convergence
- **Error** resources requeue every **30 seconds** with backoff

This means the operator will self-heal deleted or modified Kubernetes resources without manual intervention. The reconciler interval for the service manager component is also [tunable](../../../configuration/control-plane/index.md#reconciler-tuning).

---

## Automatic failover[​](./index.md#automatic-failover "Direct link to Automatic failover")

### Stateless runtimes (DB-backed)[​](./index.md#stateless-runtimes-db-backed "Direct link to Stateless runtimes (DB-backed)")

Runtimes that use PostgreSQL as their primary data store — including the control plane (API gateway, service manager, access manager, UI), FireFly, key manager, and most middleware services — can fail over across availability zones automatically. Kubernetes reschedules the pod to a healthy node, and the runtime reconnects to the same cross-AZ database cluster.

### Stateful runtimes (persistent storage)[​](./index.md#stateful-runtimes-persistent-storage "Direct link to Stateful runtimes (persistent storage)")

Chain infrastructure runtimes (Besu, Reth, IPFS, etc.) use persistent storage (`PersistentVolumeClaims`) - such as high-performance block storage or networked filesystems - for their data. These volumes are typically AZ-scoped if using block storage, so failover is limited to nodes within the same AZ. Kubernetes will reschedule the pod to another node in the same zone that can mount the volume.

For cross-AZ resilience of stateful runtimes, rely on blockchain network replication (Layer 5) and [volume backups](../backups/index.md#chaindata) (Layer 4). Use [deployment zones](../../../configuration/pod-scheduling/index.md#deployment-zones) to control which AZs runtimes land in, and [storage types](../../../configuration/storage/index.md#storage-types) to configure the storage backing these volumes.

### Health probes[​](./index.md#health-probes "Direct link to Health probes")

All platform workloads are configured with liveness, readiness, and startup probes:

- **Startup probes** give runtimes time to initialize (failure threshold of 10, 15s period) before liveness kicks in
- **Liveness probes** trigger pod restarts on unrecoverable hangs (failure threshold of 5, 10s period)
- **Readiness probes** gate traffic routing — unhealthy pods are removed from Service endpoints

> **NOTE**: probes are not configurable at this time - the operator prescribes different values for different runtime workloads based on their expected behavior and requirements.

---

## Topology-aware scheduling[​](./index.md#topology-aware-scheduling "Direct link to Topology-aware scheduling")

### Deployment zones[​](./index.md#deployment-zones "Direct link to Deployment zones")

Deployment zones let administrators define scheduling boundaries that map to your cluster's physical topology — availability zones, compute classes, or network segments:

```
spec:  runtimes:    defaultDeploymentZone: compute    deploymentZones:      - name: compute        displayName: Compute Optimized (multi-AZ)        selector:          matchExpressions:            - key: node-role.kubernetes.io/compute              operator: Exists            - key: topology.kubernetes.io/zone              operator: In              values: [us-east-1a, us-east-1b, us-east-1c]        subZones:          - name: us-east-1a            displayName: US East 1a            selector:              matchExpressions:                - key: topology.kubernetes.io/zone                  operator: In                  values: [us-east-1a]
```

When a runtime is assigned to a zone (or subzone), the operator sets **required node affinity** so the pod can only schedule onto matching nodes. See [Deployment zones](../../../configuration/pod-scheduling/index.md#deployment-zones) for full configuration.

### Pod affinity and anti-affinity[​](./index.md#pod-affinity-and-anti-affinity "Direct link to Pod affinity and anti-affinity")

The operator sets **preferred pod anti-affinity** on network node runtimes (blockchain nodes, IPFS nodes) and multi-replica middleware (transaction managers) to spread siblings across failure domains:

- **Weight 100**: prefer a different `topology.kubernetes.io/zone` from sibling pods in the same network
- **Weight 50**: prefer a different `kubernetes.io/hostname`

These are soft constraints — if only one zone has capacity, pods still schedule rather than remain pending.

The operator also sets **preferred pod affinity** to co-locate related workloads for lower latency:

- **Node gateways** prefer the same zone as their backing `knode` pods (weight 100 on zone), so gateway-to-node traffic stays intra-AZ
- **Transaction managers** prefer the same host as their bound EVM gateway runtime (weight 100 on hostname, weight 50 on zone), reducing hops for high-throughput transaction submission

Together, the anti-affinity spreads redundant copies for resilience while the affinity keeps dependent pairs close for performance.

---

## Pod disruption budgets[​](./index.md#pod-disruption-budgets "Direct link to Pod disruption budgets")

When the `poddisruptionbudgets` operator option is enabled in the operator Helm chart values, the operator creates `PodDisruptionBudgets` for network node runtimes with `maxUnavailable: 1`. This ensures that voluntary disruptions (node drains, cluster upgrades, autoscaler scale-down) cannot take down more than one node in a network simultaneously.

PDBs are created for node runtimes only (blockchain and IPFS nodes) — not for the stateless control plane or middleware runtimes.

---

## Database high availability[​](./index.md#database-high-availability "Direct link to Database high availability")

The platform relies on PostgreSQL for all non-chaindata persistence. Database HA is outside the operator's scope but is critical:

- **Managed database services** (RDS, Cloud SQL, Azure PostgreSQL): enable multi-AZ deployment and automated failover. The platform reconnects automatically.
- **Self-hosted PostgreSQL**: configure streaming replication with synchronous standby across AZs.

In either case, database HA provides Layer 2 cross-AZ resilience for all DB-backed runtimes and the control plane.

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- [Configure backups](../backups/index.md) for Layers 3–4
- [Disaster recovery procedures](../disaster-recovery/index.md) for restoring from backups
- [Control plane settings](../../../configuration/control-plane/index.md) for active-active and sizing
- [Pod scheduling](../../../configuration/pod-scheduling/index.md) for deployment zones and affinities
