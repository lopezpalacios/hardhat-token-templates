---
title: "Pod scheduling and runtimes"
source: https://docs.kaleido.io/software/administration/configuration/pod-scheduling
scraped_at: 2026-07-24T12:51:34.190Z
---

# Pod scheduling and runtimes

The operator creates `Pods` for the core platform microservices and runtimes using either `Deployments` or `StatefulSets`.

![Pod Management](../../../../../assets/docs.kaleido.io/software/images/management.png)

These can be customized to control the labels, annotations, security contexts, and scheduling of the platform pods within your Kubernetes cluster.

---

## Pod labels and annotations[​](./index.md#pod-labels-and-annotations "Direct link to Pod labels and annotations")

Customize the labels and annotations for all platform `Pods`:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  podAnnotations:    cluster-autoscaler.kubernetes.io/safe-to-evict: "false"  podLabels:    acme.com/custom-app-label: "kaleidoplatform"
```

---

## Pod scheduling[​](./index.md#pod-scheduling "Direct link to Pod scheduling")

Control what Kubernetes nodes the platform pods are scheduled on using tolerations and node affinity:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  tolerations: []  affinity:    nodeAffinity:      requiredDuringSchedulingIgnoredDuringExecution:        nodeSelectorTerms:          - matchExpressions:              - key: node-role.kubernetes.io/agent                operator: Exists              - key: kubernetes.io/os                operator: In                values: [linux]              - key: kubernetes.io/arch                operator: In                values: [amd64]
```

---

## Pod and container security[​](./index.md#pod-and-container-security "Direct link to Pod and container security")

Control the Linux security of container processes:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  securityContext:    runAsUser: 1001    readOnlyRootFilesystem: true    allowPrivilegeEscalation: false    runAsNonRoot: true  podSecurityContext:    fsGroup: 1001    runAsUser: 1001    runAsNonRoot: true
```

> **Note**: Leave `runAsGroup` unspecified or set to `0`. Using user `1001` is suggested at a minimum.

---

## Runtime configuration[​](./index.md#runtime-configuration "Direct link to Runtime configuration")

Configure runtime defaults including size and deployment zones:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  runtimes:    defaultSize: Small
```

The default size determines what the UI/API sets the runtime size to on creation if none is provided.

---

## Deployment zones[​](./index.md#deployment-zones "Direct link to Deployment zones")

Define deployment zones to describe topologies and Kubernetes workers for runtime scheduling:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  runtimes:    defaultDeploymentZone: cpu    deploymentZones:      - displayName: AWS USE2 (Compute Optimized)        name: cpu        selector:          matchExpressions:            - key: node-role.kubernetes.io/cpu-workers              operator: In              values: ['true']            - key: topology.kubernetes.io/zone              operator: In              values: [us-east-2a, us-east-2b, us-east-2c]        subZones:          - displayName: us-east-2a            name: us-east-2a            selector:              matchExpressions:                - key: topology.kubernetes.io/zone                  operator: In                  values: [us-east-2a]
```

Deployment zones control boundaries for runtimes:

- **Network topology**: Scheduling runtimes in various private or DMZ subnets
- **Geographical topology**: Scheduling runtimes within different availability zones
- **Compute limits**: Different machine classes with varying CPU/memory

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- [Configure resource limits](../resource-limits/index.md)
- [Configure storage](../storage/index.md)
