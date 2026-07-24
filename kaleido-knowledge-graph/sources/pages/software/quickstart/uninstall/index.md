---
title: "Uninstall"
source: https://docs.kaleido.io/software/quickstart/uninstall
scraped_at: 2026-07-24T12:52:05.379Z
---

# Uninstall

This guide covers different uninstall scenarios for the Kaleido Platform.

---

## Uninstall instance[​](./index.md#uninstall-instance "Direct link to Uninstall instance")

Delete a Kaleido Platform instance while preserving the operator and CRDs for future use.

### Delete platform instance[​](./index.md#delete-platform-instance "Direct link to Delete platform instance")

Delete the instance and wait for all associated pods to terminate:

```
kubectl delete instance kaleidoplatform
```

Monitor the deletion process:

```
kubectl get pods -l kaleido/instance-name=kaleidoplatform -w
```

---

## Uninstall platform[​](./index.md#uninstall-platform "Direct link to Uninstall platform")

Completely remove the Kaleido Platform operator, CRDs, and all associated resources from a Kubernetes cluster.

Destructive Operation

This procedure **permanently deletes** all platform components and data. Ensure backups exist before proceeding. This action cannot be undone.

### Before you begin[​](./index.md#before-you-begin "Direct link to Before you begin")

1. [Create backups](../../administration/operations/hadr/backups/index.md) of any critical data
2. Verify the correct cluster context
3. Ensure no active platform instances exist

### Delete all platform instances[​](./index.md#delete-all-platform-instances "Direct link to Delete all platform instances")

First, delete any remaining platform instances:

```
kubectl get instanceskubectl delete instance --all
```

Wait for all pods to terminate:

```
kubectl get pods -A -l kaleido/instance-name
```

### Uninstall platform operator[​](./index.md#uninstall-platform-operator "Direct link to Uninstall platform operator")

```
helm uninstall kaleido-operator
```

### Delete platform CRDs[​](./index.md#delete-platform-crds "Direct link to Delete platform CRDs")

!!! warning "This Removes All Custom Resources" Deleting CRDs will remove all Kaleido Platform custom resources permanently.

```
helm uninstall kaleido-platform-crds
```

Verify CRDs are removed:

```
kubectl get crds | grep platform.kaleido.io
```

Expected output: No results

---

## Uninstall quickstart setup[​](./index.md#uninstall-quickstart-setup "Direct link to Uninstall quickstart setup")

Remove the local quickstart environment including the KinD cluster and associated resources.

### Quick clean[​](./index.md#quick-clean "Direct link to Quick clean")

The fastest way to remove everything:

```
# Delete the entire KinD cluster (removes all components and data)kind delete cluster --name kaleidoplatform# Remove local registry containerdocker rm -f kaleido-reg
```

Expected output:

```
Deleting cluster "kaleidoplatform" ...Deleted nodes: ["kaleidoplatform-control-plane"]kaleido-reg
```

### Verify deletion[​](./index.md#verify-deletion "Direct link to Verify deletion")

Confirm everything is removed:

```
kind get clustersdocker ps -a | grep kaleido
```
