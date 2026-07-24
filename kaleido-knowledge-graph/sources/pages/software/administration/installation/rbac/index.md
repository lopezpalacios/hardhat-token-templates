---
title: "RBAC permissions"
source: https://docs.kaleido.io/software/administration/installation/rbac
scraped_at: 2026-07-24T13:16:28.026Z
---

# RBAC permissions

Installing the platform involves two personas with different levels of Kubernetes access:

- **Cluster administrator**: installs the cluster-scoped resources — the [CRDs and validation webhook](../crds/index.md). This requires permission to create CustomResourceDefinition and ValidatingWebhookConfiguration resources, and is done once per cluster.
- **Instance administrator**: installs the [operator](../operator/index.md) and creates the [Instance](../instance/index.md) in a namespace. Everything at this layer is namespace-scoped: the operator chart creates a ServiceAccount with namespaced Roles and RoleBindings for managing Kubernetes workloads and platform custom resources, and the operator in turn creates least-privilege Roles for the core microservices of an Instance (Service Manager, API Gateway).

The user running the operator Helm installation must hold the permissions being granted — Kubernetes does not allow granting permissions you do not have yourself. This page explains how to discover the exact rules each release requires, so a cluster administrator can grant them to the instance administrator ahead of the installation.

---

## Discover the RBAC for a release[​](./index.md#discover-the-rbac-for-a-release "Direct link to Discover the RBAC for a release")

The permissions the operator needs can change between releases, so render them from the Helm charts of the version you are installing rather than relying on a static list. Two charts define them:

- **`platform-operator`**: the core Roles the operator always needs.
- **`platform-operator-options-rbac`**: additional Roles for the [operator options](../operator/index.md#operator-options) and controller integrations you enable — Ingress, cert-manager, NetworkPolicies, PodDisruptionBudgets, ExternalDNS, and Traefik CRDs.

Render the core operator RBAC:

```
export KALEIDO_VERSION=26.7.0-p14832helm template kld \  oci://kaleidoio.jfrog.io/platform/platform-operator-helm \  --version $KALEIDO_VERSION \  --show-only templates/manager-rbac.yaml \  --show-only templates/leader-election-rbac.yaml
```

Render the options RBAC, toggling the options you plan to enable:

```
helm template kld-options-rbac \  oci://kaleidoio.jfrog.io/platform/platform-operator-options-rbac-helm \  --version $KALEIDO_VERSION \  --set serviceAccount.name=kld-platform-operator \  --set externalDNS.enabled=true \  --set traefikIngress.enabled=false
```

Review the rendered Role resources to see every API group, resource, and verb the operator will use. A point-in-time reference is also available as [rbac.yaml](../../../../../assets/docs.kaleido.io/software/assets/files/rbac-e2cd8a0199f592dfe9219940355186c3.yaml), but the charts are the source of truth for the version you install.

---

## Red Hat OpenShift[​](./index.md#red-hat-openshift "Direct link to Red Hat OpenShift")

OpenShift uses the same RBAC rules as any other cluster — the rules rendered above are not OpenShift-specific. The only differences are that the permissions are bound to a named **user** (`@OC_USER@`) rather than to the operator's ServiceAccount, and that a cluster administrator applies them on the installer's behalf. The genuinely OpenShift-specific concern is Security Context Constraints (SCCs), covered in [Install the platform operator](../operator/index.md) and [Create platform instance](../instance/index.md) — not RBAC.

For convenience, two ready-made templates bind the two personas to a user. They are point-in-time snapshots of the same RBAC the charts render, so for a specific release prefer rendering from the charts above and binding the result to your user; use these templates only if you want a prepared manifest:

1. **CRD management permissions** (cluster administrator): [rbac-crds-template.yaml](../../../../../assets/docs.kaleido.io/software/assets/files/rbac-crds-template-dfb1b76d3f08b713f9b3f4fcea208efd.yaml)
2. **Operator management permissions** (instance administrator): [rbac-template.yaml](../../../../../assets/docs.kaleido.io/software/assets/files/rbac-template-99b9e57787b1c49065e524ee4980b5f3.yaml)

Generate the CRD RBAC manifest from the template:

```
cat rbac-crds-template.yaml \  | sed -e 's|@OC_USER@|'$OC_USER'|g' > rbac-crds-$OC_USER.yaml
```

A cluster administrator can then apply the CRD RBAC resources:

```
oc apply -f rbac-crds-$OC_USER.yaml
```

Generate the operator RBAC manifest from the template:

```
cat rbac-template.yaml \  | sed -e 's|@OC_USER@|'$OC_USER'|g' > rbac-$OC_USER.yaml
```

A cluster administrator can then apply the operator RBAC resources:

```
oc apply -f rbac-$OC_USER.yaml
```

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Proceed to [Install the platform operator](../operator/index.md).
