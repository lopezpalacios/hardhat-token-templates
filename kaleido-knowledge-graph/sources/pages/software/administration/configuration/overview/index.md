---
title: "Configuration & tuning"
source: https://docs.kaleido.io/software/administration/configuration/overview
scraped_at: 2026-07-24T12:51:34.148Z
---

# Configuration & tuning

After successfully installing the Kaleido Platform (Phase 3), configure advanced settings for production deployments including pod scheduling, resource management, security policies, and storage optimization.

---

## Configuration areas[​](./index.md#configuration-areas "Direct link to Configuration areas")

### 1. Bootstrapping the seed account[​](./index.md#1-bootstrapping-the-seed-account "Direct link to 1. Bootstrapping the seed account")

Customize the initial platform account for first-time access and automated bootstrapping:

- Seed account customization
- Bootstrap application configuration

[Bootstrap the seed account →](../bootstrapping/index.md)

### 2. RBAC & permissions[​](./index.md#2-rbac--permissions "Direct link to 2. RBAC & permissions")

Configure Role-Based Access Control for platform operations:

- Kubernetes RBAC for operator
- Platform-level access controls
- Service account configuration

[Configure RBAC →](../../installation/rbac/index.md)

### 3. Features[​](./index.md#3-features "Direct link to 3. Features")

Enable optional platform capabilities:

- Web3 Middleware (FireFly V2 Workflow Engine)
- Digital Assets (Custody)

[Configure features →](../features/index.md)

### 4. Control plane settings[​](./index.md#4-control-plane-settings "Direct link to 4. Control plane settings")

Tune the platform's stateless control plane workloads:

- Sizing and resource overrides
- Deployment mode (single-replica, active-active, autoscaling)
- Reconciler tuning
- Pod scheduling for control plane

[Configure control plane →](../control-plane/index.md)

### 5. Pod scheduling & runtimes[​](./index.md#5-pod-scheduling--runtimes "Direct link to 5. Pod scheduling & runtimes")

Configure how platform pods are scheduled across your Kubernetes cluster, including:

- Node affinity and tolerations
- Deployment zones for runtime placement
- Pod labels and annotations
- Topology spread constraints

[Configure pod scheduling →](../pod-scheduling/index.md)

### 6. Resource limits & requests[​](./index.md#6-resource-limits--requests "Direct link to 6. Resource limits & requests")

Define CPU and memory resource limits for platform components and runtimes:

- Platform microservices resource allocation
- Runtime size configurations
- Autoscaling policies
- Resource quotas

[Configure resource limits →](../resource-limits/index.md)

### 7. Storage configuration[​](./index.md#7-storage-configuration "Direct link to 7. Storage configuration")

Optimize persistent storage for runtimes:

- Storage classes and types
- Volume sizing and quotas
- Scratch storage configuration
- Backup and snapshot policies

[Configure storage →](../storage/index.md)

### 8. Network policies[​](./index.md#8-network-policies "Direct link to 8. Network policies")

Implement fine-grained network isolation and security:

- Ingress and egress rules for platform pods
- Runtime network isolation
- Service-to-service communication controls

[Configure network policies →](../network-policies/index.md)

### 9. Metrics[​](./index.md#9-metrics "Direct link to 9. Metrics")

- Metrics Ingestion options
- Available metrics

## [Configure metrics →](../metrics/index.md)[​](./index.md#configure-metrics- "Direct link to configure-metrics-")

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

Before proceeding with Phase 4, ensure:

- [Phase 3: Platform installation](../../installation/overview/index.md) is complete
- Platform instance is running and verified
- Access to modify instance configuration

---

## Configuration workflow[​](./index.md#configuration-workflow "Direct link to Configuration workflow")

1. **Start with defaults**: The platform includes sensible defaults for most configurations
2. **Identify requirements**: Review your production requirements (security, compliance, performance)
3. **Apply configurations**: Update the `Instance` resource with your customizations
4. **Verify changes**: Check that the platform operator applies changes correctly
5. **Monitor impact**: Observe resource usage, performance, and security posture

---

## Applying configuration changes[​](./index.md#applying-configuration-changes "Direct link to Applying configuration changes")

Most Phase 4 configurations are applied by updating your `Instance` resource:

```
kubectl edit instance kaleidoplatform
```

Or apply a modified YAML file:

```
kubectl apply -f kaleidoplatform.yaml
```

The platform operator will automatically reconcile and apply changes.

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Start with [Bootstrapping the seed account](../bootstrapping/index.md)
- Proceed to [Operations](../../operations/overview/index.md) for upgrade and maintenance procedures
