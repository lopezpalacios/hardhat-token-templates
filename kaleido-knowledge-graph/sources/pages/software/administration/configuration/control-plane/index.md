---
title: "Control plane settings"
source: https://docs.kaleido.io/software/administration/configuration/control-plane
scraped_at: 2026-07-24T12:51:30.573Z
---

# Control plane settings

The platform control plane — API gateway, service manager, access manager, and UI server — runs as stateless `Deployments`. Tune these workloads for your platform's performance and reliability requirements.

---

## Sizing[​](./index.md#sizing "Direct link to Sizing")

Set the overall control plane size:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  platform:    size: Small
```

Available sizes: `ExtraSmall`, `Small`, `Medium`, `Large`, `ExtraLarge`

### Default resource allocations[​](./index.md#default-resource-allocations "Direct link to Default resource allocations")

Each size sets default CPU/memory requests and limits per component:

| Component | Size | CPU req | CPU limit | Mem req | Mem limit |
| --- | --- | --- | --- | --- | --- |
| **API Gateway** | ExtraSmall | 150m | 1500m | 50Mi | 250Mi |
|  | Small | 125m | 250m | 128Mi | 256Mi |
|  | Medium | 125m | 500m | 128Mi | 512Mi |
|  | Large | 250m | 1000m | 256Mi | 1Gi |
|  | ExtraLarge | 1000m | 2000m | 512Mi | 1Gi |
| **Service Manager** | ExtraSmall | 50m | 500m | 50Mi | 250Mi |
|  | Small | 50m | 500m | 50Mi | 256Mi |
|  | Medium | 50m | 1000m | 64Mi | 512Mi |
|  | Large | 50m | 2000m | 128Mi | 1Gi |
|  | ExtraLarge | 500m | 1000m | 512Mi | 1Gi |
| **Access Manager** | ExtraSmall | 50m | 500m | 20Mi | 100Mi |
|  | Small | 100m | 500m | 128Mi | 512Mi |
|  | Medium | 300m | 1000m | 128Mi | 1Gi |
|  | Large | 500m | 1500m | 128Mi | 1500Mi |
|  | ExtraLarge | 1000m | 2000m | 128Mi | 2Gi |
| **UI** | ExtraSmall | 10m | 100m | 100Mi | 500Mi |
|  | Small | 10m | 500m | 128Mi | 512Mi |
|  | Medium | 20m | 500m | 256Mi | 512Mi |
|  | Large | 50m | 1000m | 512Mi | 1Gi |
|  | ExtraLarge | 500m | 1000m | 512Mi | 1Gi |

---

## Resource overrides[​](./index.md#resource-overrides "Direct link to Resource overrides")

Override resources for individual components:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  accessManager:    resources:      requests:        cpu: 100m        memory: 128Mi      limits:        cpu: 200m        memory: 256Mi  serviceManager:    resources:      requests:        cpu: 100m        memory: 128Mi  apiGateway:    resources:      requests:        cpu: 100m        memory: 128Mi
```

Each component override also supports `replicas`, `env`, and `logLevel`.

---

## Deployment mode[​](./index.md#deployment-mode "Direct link to Deployment mode")

Control replica strategy for the control plane:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  platform:    deploymentMode: ActiveActive
```

Available modes:

- **`SingleReplica`** — single replica per component (default)
- **`ActiveActive`** — multiple replicas across zones for high availability
- **`AutoscalingActiveActive`** — active-active with HPA autoscaling:

```
spec:  platform:    deploymentMode: AutoscalingActiveActive    autoscalers:      minReplicas: 1      maxReplicas: 3
```

---

## Reconciler tuning[​](./index.md#reconciler-tuning "Direct link to Reconciler tuning")

Tune the service manager's reconciler to scale with the number of runtimes, services, and networks you manage:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  platform:    reconciler:      # Interval in seconds at which the reconciler syncs platform state (PostgreSQL data) to the Kubernetes cluster.      resyncInterval: 120      # The client-side enforced QPS (queries per second) for the Kubernetes client.      k8sClientQPS: 100      # The client-side enforced burst for the Kubernetes client.      k8sClientBurst: 100
```

---

## Scheduling[​](./index.md#scheduling "Direct link to Scheduling")

Apply node affinity and tolerations to all platform control plane pods:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  affinity:    nodeAffinity:      requiredDuringSchedulingIgnoredDuringExecution:        nodeSelectorTerms:          - matchExpressions:              - key: kubernetes.io/arch                operator: In                values: [amd64]              - key: node-role.kubernetes.io/agent                operator: Exists  tolerations:    - key: node-role.kubernetes.io/agent      operator: Exists      effect: NoSchedule
```

> **Note**: These fields apply to all platform components. For runtime-specific scheduling, see [Pod scheduling](../pod-scheduling/index.md).

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- [Configure pod scheduling for runtimes](../pod-scheduling/index.md)
- Review [Operations](../../operations/overview/index.md)
