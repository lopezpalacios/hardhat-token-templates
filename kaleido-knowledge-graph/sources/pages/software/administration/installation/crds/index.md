---
title: "Install Custom Resource Definitions"
source: https://docs.kaleido.io/software/administration/installation/crds
scraped_at: 2026-07-24T12:51:45.626Z
---

# Install Custom Resource Definitions

Install the Kaleido Platform Custom Resource Definitions (CRDs) to extend your Kubernetes API with platform-specific resources.

![Kubernetes API Installation](../../../../../assets/docs.kaleido.io/software/images/crd-install.png)

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

Before installing CRDs, ensure you have:

- Kubernetes cluster access with cluster-admin privileges
- `helm` CLI installed and configured
- JFrog Artifactory credentials for accessing the Kaleido Helm repository

---

## Login to Helm registry[​](./index.md#login-to-helm-registry "Direct link to Login to Helm registry")

Authenticate Helm with the Kaleido JFrog Artifactory:

```
helm registry login kaleidoio.jfrog.io
```

Enter your JFrog username and password when prompted.

---

## Install CRDs using Helm[​](./index.md#install-crds-using-helm "Direct link to Install CRDs using Helm")

Set your Kaleido platform version:

```
export KALEIDO_VERSION=26.7.0-p14832
```

Install the CRDs using the Helm chart:

```
helm upgrade --install kaleido-platform-crds \  oci://kaleidoio.jfrog.io/platform/platform-operator-crds-helm \  --version $KALEIDO_VERSION \  --wait
```

---

## Verify CRD installation[​](./index.md#verify-crd-installation "Direct link to Verify CRD installation")

Check that Kaleido CRDs are registered in your Kubernetes cluster:

```
kubectl get crds | grep kaleido
```

Expected output:

```
environments.platform.kaleido.io           <date>instances.platform.kaleido.io              <date>runtimes.platform.kaleido.io               <date>services.platform.kaleido.io               <date>
```

You should see multiple CRDs with the `platform.kaleido.io` domain.

---

## List all Kaleido CRDs[​](./index.md#list-all-kaleido-crds "Direct link to List all Kaleido CRDs")

To see detailed information about all installed Kaleido CRDs:

```
kubectl get crds -o custom-columns=NAME:.metadata.name | grep platform.kaleido.io
```

---

## Enable the validation webhook (recommended)[​](./index.md#enable-the-validation-webhook-recommended "Direct link to Enable the validation webhook (recommended)")

The CRDs chart can also deploy a validation webhook server alongside the CRDs. It registers a ValidatingWebhookConfiguration that checks Instance resources at admission time, so misconfigured instances are rejected by the Kubernetes API with a clear error instead of failing later during reconciliation.

Like the CRDs themselves, the webhook configuration is cluster-scoped: a single installation validates Instance resources in every namespace, across all platform instances in the cluster, so it is installed by the cluster administrator together with the CRDs.

Enable it on the same Helm release:

```
export REGISTRY=<YOUR-REGISTRY>helm upgrade --install kaleido-platform-crds \  oci://kaleidoio.jfrog.io/platform/platform-operator-crds-helm \  --version $KALEIDO_VERSION \  --set webhook.enabled=true \  --set webhook.server.image.repository=${REGISTRY}/kaleido-platform-operator \  --wait
```

By default the webhook serving certificate is issued by [cert-manager](../../security/tls-certificates/cert-manager/index.md) using a self-signed Issuer created in the release namespace. If cert-manager is not available in the cluster, set `webhook.certManager.enabled=false` and `webhook.certgen.enabled=true` to generate the certificate with one-time Jobs instead.

Verify the webhook server is running:

```
kubectl get pods -l control-plane=webhook-serverkubectl get validatingwebhookconfigurations | grep kaleido
```

> The webhook server runs two replicas with a `Fail` policy: if no replica is reachable, creates and updates of Instance resources are rejected until it recovers. Other platform resources and running workloads are unaffected.

---

## Troubleshooting[​](./index.md#troubleshooting "Direct link to Troubleshooting")

### CRDs not showing up[​](./index.md#crds-not-showing-up "Direct link to CRDs not showing up")

If CRDs don't appear after installation:

1. Check Helm installation status:

```
helm list -A | grep crds
```

1. Check for errors in Helm output during installation
2. Verify you have cluster-admin privileges:

```
kubectl auth can-i create customresourcedefinitions
```

Expected output: `yes`

### Upgrading CRDs[​](./index.md#upgrading-crds "Direct link to Upgrading CRDs")

If you need to upgrade CRDs to a new version:

```
export NEW_KALEIDO_VERSION=<new-version>helm upgrade kaleido-platform-crds \  oci://kaleidoio.jfrog.io/platform/platform-operator-crds-helm \  --version $NEW_KALEIDO_VERSION \  --wait
```

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Review [RBAC permissions](../rbac/index.md) for the operator installation.
- Proceed to [Install the platform operator](../operator/index.md).
