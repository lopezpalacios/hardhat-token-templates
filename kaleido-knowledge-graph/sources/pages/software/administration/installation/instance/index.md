---
title: "Create platform instance"
source: https://docs.kaleido.io/software/administration/installation/instance
scraped_at: 2026-07-24T13:16:27.441Z
---

# Create platform instance

Create and configure the Kaleido Platform instance using the Instance custom resource.

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

Before creating an instance, ensure the infrastructure and security dependencies it references are in place:

- [CRDs are installed](../crds/index.md) and the [operator is deployed](../operator/index.md)
- [Ingress](../../infrastructure/networking/ingress/overview/index.md): an ingress controller and the wildcard hostname the platform is served on
- [DNS](../../infrastructure/dns/overview/index.md): the wildcard DNS record resolving to the ingress
- [Database](../../infrastructure/database/overview/index.md): a reachable PostgreSQL server and its credentials Secret
- [Storage](../../infrastructure/storage/overview/index.md): a StorageClass for persistent volumes, and object storage if used
- [Encryption](../../security/encryption/overview/index.md): the KMS key or local AES Secret used to encrypt sensitive data at rest
- [TLS certificates](../../security/tls-certificates/overview/index.md): the Ingress server certificate and the internal mTLS issuer
- [OIDC identity provider](../../security/oidc/overview/index.md): the `kaleidoplatform-oauth` Secret for administrative login

---

## Download instance configuration[​](./index.md#download-instance-configuration "Direct link to Download instance configuration")

Download the cloud-specific `kaleidoplatform.yaml` for the installation:

- **AWS** [`kaleidoplatform.yaml`](../../../../../assets/docs.kaleido.io/software/assets/files/kaleidoplatform-1ede32f3e2431417001ef37978fc2cc1.yaml)
- **Azure** [`kaleidoplatform.yaml`](../../../../../assets/docs.kaleido.io/software/assets/files/kaleidoplatform-bb29acb0552fefeec0f3c9583b2902f1.yaml)
- **Google Cloud** [`kaleidoplatform.yaml`](../../../../../assets/docs.kaleido.io/software/assets/files/kaleidoplatform-9c07e565e46fe6122da13fa21fc2ac97.yaml)
- **Alibaba Cloud** [`kaleidoplatform.yaml`](../../../../../assets/docs.kaleido.io/software/assets/files/kaleidoplatform-6989c56f1ed9db3af4e8d2ae01014e8c.yaml)
- **Red Hat OpenShift** [`kaleidoplatform.yaml`](../../../../../assets/docs.kaleido.io/software/assets/files/kaleidoplatform-51a1b4d0a7cc4f0f682f3781de7270bd.yaml)

> These are samples, not complete configurations: each shows a typical Instance for that provider and pairs with the corresponding [tutorial](../../../tutorials/aws/index.md), which walks through provisioning the infrastructure it assumes. Treat the sample as a starting point and tailor it to your environment.

### Customize and configure[​](./index.md#customize-and-configure "Direct link to Customize and configure")

Edit the downloaded `kaleidoplatform.yaml` file and replace the placeholder values (e.g., `@CLUSTER_DOMAIN@`, `@CLUSTER_CSI@`) with environment-specific values.

Review the [Configuration](../../configuration/overview/index.md) section to tailor the Instance to your needs — ingress management, encryption providers, object storage, network policies, pod scheduling, resource limits, and more. In particular, if you want the Instance to bootstrap without logging in to the platform to perform the initial configuration, configure the necessary [`seed` configurations](../../configuration/bootstrapping/index.md).

### Image pull secrets (if required)[​](./index.md#image-pull-secrets-if-required "Direct link to Image pull secrets (if required)")

The Instance runs its Pods with the `default` ServiceAccount for the various microservices within the Kaleido Platform. If an [image pull secret](https://kubernetes.io/docs/tasks/configure-pod-container/pull-image-private-registry/) is required to access a custom OCI registry and software image mirrors, create a custom ServiceAccount and grant it access to the necessary Secret:

```
---apiVersion: v1kind: ServiceAccountmetadata:  name: kaleidoplatformimagePullSecrets:  - name: regcred---apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  serviceAccount:    name: kaleidoplatform  # ... other configuration
```

## Deploy the platform[​](./index.md#deploy-the-platform "Direct link to Deploy the platform")

> For Red Hat OpenShift, add the service account to the "nonroot" group: `oc adm policy add-scc-to-user nonroot system:serviceaccount:$OC_PROJECT:kaleidoplatform`

Deploy the platform by applying the custom resource to the cluster:

```
kubectl apply -f kaleidoplatform.yaml
```

## Monitor instance deployment[​](./index.md#monitor-instance-deployment "Direct link to Monitor instance deployment")

Wait for the Kaleido platform to become ready:

```
kubectl wait --for=condition=ready instance/kaleidoplatform --timeout=15m
```

Expected output:

```
instance.platform.kaleido.io/kaleidoplatform condition met
```

Watch pods being created:

```
kubectl get pods -l kaleido/instance-name=kaleidoplatform -w
```

These are the core microservices powering the Kaleido Platform's access management, UI, resource creation, and other crucial functions:

- `kaleidoplatform-am-*` - Access Manager
- `kaleidoplatform-apigw-*` - API Gateway
- `kaleidoplatform-sm-*` - Service Manager
- `kaleidoplatform-ui-*` - UI Server
- `kaleidoplatform-nats-*` - NATS messaging

Wait for all pods to show `Running` status.

---

## Accessing the platform[​](./index.md#accessing-the-platform "Direct link to Accessing the platform")

Get the platform URL from the ingress host:

```
kubectl get ingress kaleidoplatform -o jsonpath='{.spec.rules[0].host}'
```

Output: `*.kaleidoplatform.<DOMAIN>` Access URL: `https://account1.kaleidoplatform.<DOMAIN>/`

Sign in with a user from your [OIDC identity provider](../../security/oidc/overview/index.md). If you followed a tutorial that deploys the sample in-cluster Keycloak, retrieve its generated admin credentials with:

```
echo "Username: $(kubectl get secret keycloak-kaleido-admin -n kube-system -o jsonpath='{.data.username}' | base64 -d)"echo "Password: $(kubectl get secret keycloak-kaleido-admin -n kube-system -o jsonpath='{.data.password}' | base64 -d)"
```

---

## Troubleshooting[​](./index.md#troubleshooting "Direct link to Troubleshooting")

### Pods not starting[​](./index.md#pods-not-starting "Direct link to Pods not starting")

Check pod events:

```
kubectl describe pods -l kaleido/instance-name=kaleidoplatform
```

Common issues:

- Image pull errors (verify registry configuration)
- Database connection errors (verify PostgreSQL secret and connectivity)
- OAuth configuration errors (verify OAuth secret)

### Instance condition not ready[​](./index.md#instance-condition-not-ready "Direct link to Instance condition not ready")

Check instance status:

```
kubectl describe instance kaleidoplatform
```

Look at the `Status` section for error messages and conditions.

### Database migration errors[​](./index.md#database-migration-errors "Direct link to Database migration errors")

Check Service Manager logs for database migration issues:

```
kubectl logs -l kaleido/instance-name=kaleidoplatform,app.kubernetes.io/component=servicemanager --tail=100
```

For persistent issues, contact Kaleido support.

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Access the platform UI at the URL above to begin using the Kaleido Platform.
- Tailor the Instance to your needs in [Configuration](../../configuration/overview/index.md).
