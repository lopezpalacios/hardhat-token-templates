---
title: "Bootstrapping the seed account"
source: https://docs.kaleido.io/software/administration/configuration/bootstrapping
scraped_at: 2026-07-24T12:51:30.575Z
---

# Bootstrapping the seed account

The `Instance` must be "seeded" with an initial [identity provider](../../security/oidc/overview/index.md) and account, defaulting to `idp1` and `account1` respectively. This page covers how to customize that seed and configure automated bootstrap access.

> **NOTE**: Seed settings are applied only on first `Instance` creation. Once the identity provider and seed account exist, they must be changed via the platform UI or API.

## Seed account customization[​](./index.md#seed-account-customization "Direct link to Seed account customization")

To change the name of either the default identity provider or seed account, you can set the `accountName` and `idpName` settings on the `seed` configuration:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  accessControl:    enabled: true    seed:      accountName: example-seed-account      idpName: example-idp
```

Note, if you have disabled [Ingress management](../ingress-management/index.md#management-modes) then you will need to manually create the `Ingress` resource for the platform's account and IDP hostnames and have it match these values if you are not using wildcard hostnames:

```
apiVersion: networking.k8s.io/v1kind: Ingressmetadata:  name: kaleidoplatformspec:  # ...  hosts:    - host: example-seed-account.example.com      # ...    - host: example-idp.example.com
```

## Automated user provisioning[​](./index.md#automated-user-provisioning "Direct link to Automated user provisioning")

You can configure the seed account for automated user provisioning with Just-In-Time (JIT) user provisioning.

### Just-In-Time (JIT) user provisioning[​](./index.md#just-in-time-jit-user-provisioning "Direct link to Just-In-Time (JIT) user provisioning")

When enabled, users are automatically provisioned on first login based on their identity token claims:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  accessControl:    seed:      userJITEnabled: true      validationPolicy: |        package example-validation        default allow := true      userJITDefaultGroup: "example-readers-group"
```

## Bootstrap application configuration[​](./index.md#bootstrap-application-configuration "Direct link to Bootstrap application configuration")

A `bootstrapApplication` creates an account-admin OAuth application in the seed account, enabling IaC automation (e.g. via the [Terraform provider](https://github.com/kaleido-io/terraform-provider-kaleido)). The platform verifies the application's identity by validating JWTs against a configured issuer and JWKS endpoint:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  accessControl:    seed:      bootstrapApplication:        name: example-bootstrap-application        oauth:          issuer: https://example.com          jwksEndpoint: https://example.com/jwks          caCertificate: |            -----BEGIN CERTIFICATE-----            MIID...            -----END CERTIFICATE-----        validationPolicy: |          package example-validation          default allow := true
```

- `issuer` — expected `iss` claim in JWTs
- `jwksEndpoint` — URL to fetch signing keys from
- `validationPolicy` — Rego policy for fine-grained claim validation

The CA certificate for trusting the OIDC/JWKS endpoints can be provided in three mutually exclusive ways:

- `caCertificate`: inline PEM-encoded CA certificate
- `caCertificateRef`: reference to a Kubernetes `Secret` (e.g. one provisioned by cert-manager)
- `caCertificateConfigMapRef`: reference to a Kubernetes `ConfigMap` (e.g. the auto-populated `kube-root-ca.crt`)

For `caCertificateRef` and `caCertificateConfigMapRef`, the `key` field defaults to `ca.crt` if omitted.

### Using a Kubernetes ServiceAccount[​](./index.md#using-a-kubernetes-serviceaccount "Direct link to Using a Kubernetes ServiceAccount")

A common pattern is to use the cluster's [built-in OIDC issuer](https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/#service-account-issuer-discovery) so that a Kubernetes `ServiceAccount` token can authenticate to the platform directly. The following example works on KinD:

```
apiVersion: v1kind: ServiceAccountmetadata:  name: example-kaleidoplatform-bootstrapspec:  automountServiceAccountToken: true---apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  accessControl:    seed:      bootstrapApplication:        name: example-kaleidoplatform-bootstrap        oauth:          issuer: https://kubernetes.default.svc.cluster.local          jwksEndpoint: https://kubernetes.default.svc.cluster.local/openid/v1/jwks          caCertificateConfigMapRef:            name: kube-root-ca.crt            key: ca.crt        validationPolicy: |          package k8s-validation          default allow := false          is_valid_sa(sub) := sub == "system:serviceaccount:default:example-kaleidoplatform-bootstrap"          allow {            is_valid_sa(input.sub)          }
```

The `caCertificateConfigMapRef` points to the auto-populated `kube-root-ca.crt` ConfigMap to trust the API server's internal CA. The `validationPolicy` restricts access to only the named `ServiceAccount`.

### Cloud provider OIDC endpoints[​](./index.md#cloud-provider-oidc-endpoints "Direct link to Cloud provider OIDC endpoints")

OIDC issuer discovery varies by provider. Below are the typical `issuer` and `jwksEndpoint` values — cloud-hosted endpoints are publicly reachable, so `caCertificate` configuration is generally not required:

- [AWS EKS](https://docs.aws.amazon.com/eks/latest/userguide/irsa-fetch-keys.html)
- Example:

```
issuer: https://oidc.eks.us-east-1.amazonaws.com/id/EXAMPLEjwksEndpoint: https://oidc.eks.us-east-1.amazonaws.com/id/EXAMPLE/keys
```
- [Azure AKS](https://learn.microsoft.com/en-us/azure/aks/use-oidc-issuer#enable-the-oidc-issuer-on-an-existing-aks-cluster)
- Example:

```
issuer: https://eastus.oic.prod-aks.azure.com/TENANT_ID/EXAMPLEjwksEndpoint: https://eastus.oic.prod-aks.azure.com/TENANT_ID/EXAMPLE/openid/v1/jwks
```
- [Google GKE](https://cloud.google.com/kubernetes-engine/docs/how-to/service-accounts): The API server acts as an OIDC provider. Use the [OIDC discovery endpoint](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1/projects.locations.clusters.well-known/getOpenid-configuration) to retrieve the issuer and JWKS URI for your cluster.
- Example:

```
issuer: https://container.googleapis.com/v1/projects/PROJECT_ID/locations/LOCATION/clusters/CLUSTER_NAMEjwksEndpoint: https://container.googleapis.com/v1/projects/PROJECT_ID/locations/LOCATION/clusters/CLUSTER_NAME/jwks
```
- Red Hat OpenShift:
- Example:

```
issuer: https://kubernetes.default.svcjwksEndpoint: https://kubernetes.default.svc/openid/v1/jwks
```

- [Bound service account token](https://docs.redhat.com/en/documentation/openshift_container_platform/4.21/html/authentication_and_authorization/bound-service-account-tokens)
- [Determining Cloud Credential Operator mode](https://docs.redhat.com/en/documentation/openshift_container_platform/4.21/html/authentication_and_authorization/managing-cloud-provider-credentials#cco-determine-mode_about-cloud-credential-operator)

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- [Configure RBAC](../../installation/rbac/index.md)
- [Configure features](../features/index.md)
- Review [Operations](../../operations/overview/index.md)
