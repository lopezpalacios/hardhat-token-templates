---
title: "Install the platform operator"
source: https://docs.kaleido.io/software/administration/installation/operator
scraped_at: 2026-07-24T13:16:28.004Z
---

# Install the platform operator

Deploy the Kaleido Platform operator using Helm to manage the lifecycle of your platform instance and components.

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

Before installing the operator, ensure:

- [CRDs are installed](../crds/index.md)
- Kubernetes cluster access with appropriate permissions
- Images [verified and mirrored](../../accessing-software/index.md) to your private registry

> **Note**: See [RBAC permissions](../rbac/index.md) if you are installing with a non-admin user.

## Install the options RBAC[​](./index.md#install-the-options-rbac "Direct link to Install the options RBAC")

The operator chart only grants the operator's ServiceAccount the core permissions it always needs. The [operator options](./index.md#operator-options) and controller integrations — Ingress, cert-manager, NetworkPolicies, PodDisruptionBudgets, ExternalDNS, and Traefik CRDs — each require additional Roles, which are packaged separately in the `platform-operator-options-rbac` chart. Install it into the same namespace before the operator, granting the rules to the ServiceAccount the operator chart will create (`<release>-platform-operator`, e.g. `kld-platform-operator` for a release named `kld`):

```
export NAMESPACE=defaultexport KALEIDO_VERSION=26.7.0-p14832helm upgrade -i kld-options-rbac -n ${NAMESPACE} \  oci://kaleidoio.jfrog.io/platform/platform-operator-options-rbac-helm \  --version $KALEIDO_VERSION \  --set serviceAccount.name=kld-platform-operator
```

By default the chart enables the Roles for Ingress, cert-manager, NetworkPolicies, and PodDisruptionBudgets. Toggle the values to match the options you enable — for example `--set externalDNS.enabled=true` when using the `externaldns` option, or `--set traefikIngress.enabled=true` when using the `traefik-ingress` option. To review exactly what is granted per release, see [RBAC permissions](../rbac/index.md#discover-the-rbac-for-a-release).

## Prepare operator configuration[​](./index.md#prepare-operator-configuration "Direct link to Prepare operator configuration")

Download the cloud-specific `kaleido-values.yaml` file for your environment:

- **AWS** [`kaleido-values.yaml`](../../../../../assets/docs.kaleido.io/software/assets/files/kaleido-values-f6aa03110ce4cc7205fd7794ee1a2f06.yaml)
- **Azure** [`kaleido-values.yaml`](../../../../../assets/docs.kaleido.io/software/assets/files/kaleido-values-13eb56f71c918899828bd35650bf386b.yaml)
- **Google Cloud** [`kaleido-values.yaml`](../../../../../assets/docs.kaleido.io/software/assets/files/kaleido-values-f1cb5329395ca5cbabab36688ec248f1.yaml)
- **Alibaba Cloud** [`kaleido-values.yaml`](../../../../../assets/docs.kaleido.io/software/assets/files/kaleido-values-d6ab57736108236bc80c9e7ba2315db5.yaml)
- **Red Hat OpenShift** [`kaleido-values.yaml`](../../../../../assets/docs.kaleido.io/software/assets/files/kaleido-values-8909e1ca80058390a5a54201ce4df0ef.yaml)

Replace `<YOUR-REGISTRY>` with your private container registry URL (e.g., AWS ECR, Azure ACR, GCP Artifact Registry).

## Install the operator[​](./index.md#install-the-operator "Direct link to Install the operator")

Set your target namespace and Kaleido version:

```
export NAMESPACE=defaultexport KALEIDO_VERSION=26.7.0-p14832
```

Install the operator using Helm:

```
helm upgrade -i kld -n ${NAMESPACE} \  oci://kaleidoio.jfrog.io/platform/platform-operator-helm \  --version $KALEIDO_VERSION \  --values ./kaleido-values.yaml
```

## Verify operator installation[​](./index.md#verify-operator-installation "Direct link to Verify operator installation")

Wait for the operator pod to be ready:

```
kubectl wait --for=condition=ready pod \  -l control-plane=controller-manager \  -n ${NAMESPACE} \  --timeout=120s
```

Expected output:

```
pod/kld-platform-operator-controller-manager-xxxxx-xxxxx condition met
```

Check operator pod status:

```
kubectl get pods -n ${NAMESPACE} -l control-plane=controller-manager
```

Expected output:

```
NAME                                                       READY   STATUS    RESTARTS   AGEkld-platform-operator-controller-manager-xxxxx-xxxxx       2/2     Running   0          2m
```

---

## Troubleshooting[​](./index.md#troubleshooting "Direct link to Troubleshooting")

### Operator pod not starting[​](./index.md#operator-pod-not-starting "Direct link to Operator pod not starting")

Check for image pull errors:

```
kubectl describe pod -n ${NAMESPACE} -l control-plane=controller-manager
```

Common issues:

- Image pull secret not configured
- Registry URL incorrect in values file
- Images not mirrored to private registry

### Operator logs show errors[​](./index.md#operator-logs-show-errors "Direct link to Operator logs show errors")

View full operator logs:

```
kubectl logs -n ${NAMESPACE} -l control-plane=controller-manager -c manager --tail=200
```

Check for:

- CRD installation issues
- RBAC permission errors
- Configuration errors in `kaleido-values.yaml`

---

## Operator configuration[​](./index.md#operator-configuration "Direct link to Operator configuration")

The operator Helm chart exposes configuration for both the operator pod itself and the platform behavior it manages.

### Pod settings[​](./index.md#pod-settings "Direct link to Pod settings")

Control the operator Deployment's scheduling, resources, and security via the `controllerManager` values:

```
controllerManager:  replicas: 1  nodeSelector: {}  tolerations: []  topologySpreadConstraints: []  podAnnotations: {}  podLabels: {}  podSecurityContext:    fsGroup: 65534    runAsNonRoot: true    seccompProfile:      type: RuntimeDefault  manager:    resources:      requests:        cpu: 10m        memory: 64Mi      limits:        cpu: 500m        memory: 1Gi    containerSecurityContext:      allowPrivilegeEscalation: false      readOnlyRootFilesystem: true      capabilities:        drop: [ALL]    imagePullPolicy: IfNotPresent
```

> **OpenShift**: Set `podSecurityContext: null` and `containerSecurityContext: null` to remove the defaults and let OpenShift's Security Context Constraints (SCCs) manage UID/GID assignment and capabilities.

For production, consider:

- Setting `topologySpreadConstraints` or `nodeSelector` to pin the operator to control-plane nodes
- Increasing `replicas` with leader election (enabled by default) for operator HA
- Adjusting `resources` if managing a large number of runtimes

### Container registry[​](./index.md#container-registry "Direct link to Container registry")

Set the default registry used to pull all platform and runtime images:

```
operator:  configYaml: |-    defaultRegistry: "<YOUR-REGISTRY>"    defaultPullPolicy: IfNotPresent    imageOverrides: {}
```

- **`defaultRegistry`**: base registry URL for all platform images (e.g. `123456789.dkr.ecr.us-east-2.amazonaws.com`)
- **`defaultPullPolicy`**: Kubernetes image pull policy (`IfNotPresent`, `Always`, `Never`)
- **`imageOverrides`**: per-image overrides keyed by component suffix, useful for air-gapped or split-registry deployments

### Operator options[​](./index.md#operator-options "Direct link to Operator options")

Feature flags that enable optional platform capabilities. Set via the `enabledOptions` list in the operator config:

```
operator:  configYaml: |-    defaultRegistry: "<YOUR-REGISTRY>"    defaultPullPolicy: IfNotPresent    enabledOptions:      - networkpolicies      - poddisruptionbudgets      - prometheus
```

| Option | Description |
| --- | --- |
| `networkpolicies` | Creates NetworkPolicy resources for platform microservices and runtimes, restricting ingress/egress traffic. See [Network policies](../../configuration/network-policies/index.md). |
| `istio` | Adapts platform services for an Istio service mesh, such as setting explicit protocol hints on TCP ports. Recommended alongside `networkpolicies`. See [Network security](../../security/network-security/index.md#with-istio). |
| `traefik-ingress` | Lets the operator manage Traefik custom resources (TLSOption, Middleware, ServersTransport), required when the instance's ingress controller is Traefik in native CRD mode. See [Ingress management](../../configuration/ingress-management/index.md). |
| `externaldns` | Lets the operator manage ExternalDNS DNSEndpoint resources for the platform's hostnames. See [ExternalDNS](../../infrastructure/dns/externaldns/index.md). |
| `poddisruptionbudgets` | Creates PodDisruptionBudget resources for network node runtimes (`maxUnavailable: 1`), protecting against voluntary disruptions during cluster maintenance. See [High availability](../../operations/hadr/high-availability/index.md). |
| `prometheus` | Registers ServiceMonitor CRDs and creates monitors for the operator, enabling Prometheus-based metrics scraping. See [Metrics](../../configuration/metrics/index.md). |
| `cert-manager-disabled` | Disables cert-manager integration. The operator will not create Certificate resources for mTLS. Use when providing pre-signed certificates or when cert-manager is not installed. See [Self-managed certificates](../../security/tls-certificates/self-managed/index.md). |
| `database-management-disabled` | Disables automatic PostgreSQL database provisioning. The operator will not create databases for services — administrators must pre-create them. Services specify their database name explicitly via their CR spec. See [Database](../../infrastructure/database/overview/index.md). |
| `api-runtime-limits` | Enables per-runtime API rate limiting in the API gateway, enforcing request rate and connection limits based on the runtime's configured size. |
| `api-account-limits` | Enables per-account API rate limiting in the API gateway, enforcing global request rate (2000 req/s) and connection limits (1000) per tenant account. |
| `sysctls` | Sets safe kernel sysctls on platform pods. Recommended only on Kubernetes 1.32 or later. |
| `disable-instance-validation` | Disables the operator's pre-flight validation of the Instance spec and referenced Secrets. The `PrerequisitesInstalled` condition reports `ValidationDisabled` and no longer blocks the Instance from becoming ready. |
| `rosetta` | Enables compatibility for Apple Silicon / ARM nodes running x86 images under Rosetta emulation - for KinD only. Adds writable `/tmp` volumes to node runtimes that require it. |

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Proceed to [Create platform instance](../instance/index.md).
