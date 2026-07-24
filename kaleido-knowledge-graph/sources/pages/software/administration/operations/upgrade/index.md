---
title: "Upgrade procedures"
source: https://docs.kaleido.io/software/administration/operations/upgrade
scraped_at: 2026-07-24T12:51:50.684Z
---

# Upgrade procedures

Upgrade your Kaleido Platform installation to the latest version.

---

## Before you begin[​](./index.md#before-you-begin "Direct link to Before you begin")

Before upgrading, complete these steps:

1. Review the [version migrations guide](../migrations/index.md) for breaking changes
2. Create a [database backup](../hadr/backups/index.md)
3. Backup your `kaleido-values.yaml` configuration file
4. Test upgrades in non-production environments first

---

## Upgrade components[​](./index.md#upgrade-components "Direct link to Upgrade components")

The Kaleido Platform consists of three main components that must be upgraded in order:

1. **Custom Resource Definitions (CRDs)** - Kubernetes API extensions
2. **Platform Operator** - Controller managing platform lifecycle
3. **Platform Instance** - The running platform installation

---

## Step 1: Update container registry[​](./index.md#step-1-update-container-registry "Direct link to Step 1: Update container registry")

Pull and mirror the new version images before upgrading.

Follow the [image mirroring instructions](../../accessing-software/index.md), using `NEW_KALEIDO_VERSION` as the target version.

---

## Step 2: Upgrade CRDs[​](./index.md#step-2-upgrade-crds "Direct link to Step 2: Upgrade CRDs")

Set the target version:

```
export NEW_KALEIDO_VERSION=<target-version>  # e.g., 24.10.0
```

Upgrade the CRDs using Helm:

```
helm upgrade kaleido-platform-crds \  oci://kaleidoio.jfrog.io/platform/platform-operator-crds-helm \  --version $NEW_KALEIDO_VERSION \  --wait
```

Verify CRD upgrade:

```
kubectl get crds | grep platform.kaleido.io
```

---

## Step 3: Upgrade platform operator[​](./index.md#step-3-upgrade-platform-operator "Direct link to Step 3: Upgrade platform operator")

Upgrade the operator using Helm:

```
export NAMESPACE=default  # or your custom namespacehelm upgrade kld -n ${NAMESPACE} \  oci://kaleidoio.jfrog.io/platform/platform-operator-helm \  --version $NEW_KALEIDO_VERSION \  --values ./kaleido-values.yaml \  --wait
```

Verify operator upgrade:

```
kubectl wait --for=condition=ready pod \  -l control-plane=controller-manager \  -n ${NAMESPACE} \  --timeout=300s
```

View operator logs to view the upgrade in progress:

```
kubectl logs -n ${NAMESPACE} -l control-plane=controller-manager -c manager --tail=50
```

---

## Step 4: Platform instance auto-upgrade[​](./index.md#step-4-platform-instance-auto-upgrade "Direct link to Step 4: Platform instance auto-upgrade")

The platform operator automatically upgrades the `Instance` to the new version. The operator will:

1. Upgrade core platform services to their new image versions
2. Create new Kubernetes jobs to run database migrations for services as needed
3. Upgrade runtimes to their new image versions

Monitor the upgrade progress:

```
kubectl get instance kaleidoplatform -w
```

Watch pod updates:

```
kubectl get pods -l kaleido/instance-name=kaleidoplatform -w
```

Wait for instance to become ready:

```
kubectl wait --for=condition=ready instance/kaleidoplatform --timeout=5m
```

---

## Step 5: Verify upgrade[​](./index.md#step-5-verify-upgrade "Direct link to Step 5: Verify upgrade")

Verify all pods are running and migration jobs succeeded:

```
kubectl get pods -l kaleido/instance-name=kaleidoplatform
```
