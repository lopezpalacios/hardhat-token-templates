---
title: "Istio service mesh"
source: https://docs.kaleido.io/software/tutorials/istio
scraped_at: 2026-07-24T12:52:08.893Z
---

# Istio service mesh

## Overview[​](./index.md#overview "Direct link to Overview")

By default, the Kaleido Platform integrates with configured PKI and ingress controllers to allow ingress traffic to the platform and to secure pod-to-pod communication using mTLS.

When Istio is used, these responsibilities are delegated to the service mesh:

| Concern | Default (no Istio) | With Istio |
| --- | --- | --- |
| **Ingress** | Platform-managed `Ingress` resources | Istio `Gateway` + `VirtualService` resources |
| **mTLS** | Platform-managed certificates | Istio automatic mTLS (SPIFFE certificates) |
| **Network isolation** | Platform-managed `NetworkPolicy` resources | Istio `PeerAuthentication` + `AuthorizationPolicy` |

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

Before configuring Istio for the platform:

- Kubernetes cluster is running (see [Infrastructure](../../administration/infrastructure/overview/index.md))
- [cert-manager](../../administration/security/tls-certificates/cert-manager/index.md) is installed
- An OIDC identity provider is configured (see [OIDC](../../administration/security/oidc/overview/index.md))
- A DNS record is available for the platform domain (wildcard is preferred for dynamic provisioning but not required)

Set cluster domain and namespace:

```
export CLUSTER_DOMAIN=my-cluster.myparent.mycompany.comexport NAMESPACE=default
```

---

## Step 1: Install Istio[​](./index.md#step-1-install-istio "Direct link to Step 1: Install Istio")

Install Istio using the official Helm charts. The following steps are cloud-agnostic and work on any Kubernetes distribution.

### Add the Istio Helm repository[​](./index.md#add-the-istio-helm-repository "Direct link to Add the Istio Helm repository")

```
helm repo add istio https://istio-release.storage.googleapis.com/chartshelm repo update
```

### Install Istio base (CRDs)[​](./index.md#install-istio-base-crds "Direct link to Install Istio base (CRDs)")

```
export ISTIO_VERSION=1.28.3helm upgrade --install istio-base istio/base \  -n istio-system --create-namespace \  --version $ISTIO_VERSION --wait
```

### Install Istiod (control plane)[​](./index.md#install-istiod-control-plane "Direct link to Install Istiod (control plane)")

```
helm upgrade --install istiod istio/istiod \  -n istio-system \  --version $ISTIO_VERSION \  --set global.proxy.autoInject=enabled \  --wait
```

### Install Istio Ingress Gateway[​](./index.md#install-istio-ingress-gateway "Direct link to Install Istio Ingress Gateway")

```
helm upgrade --install istio-ingressgateway istio/gateway \  -n istio-system \  --version $ISTIO_VERSION \  --set service.type=LoadBalancer
```

### Enable sidecar injection[​](./index.md#enable-sidecar-injection "Direct link to Enable sidecar injection")

Label the platform namespace so that all pods automatically receive an Istio sidecar:

```
kubectl label namespace $NAMESPACE istio-injection=enabled --overwrite
```

### Verify Istio installation[​](./index.md#verify-istio-installation "Direct link to Verify Istio installation")

```
kubectl wait --for=condition=available deployment/istiod -n istio-system --timeout=120skubectl wait --for=condition=available deployment/istio-ingressgateway -n istio-system --timeout=120s
```

---

## Step 2: Configure Istio mTLS[​](./index.md#step-2-configure-istio-mtls "Direct link to Step 2: Configure Istio mTLS")

Create a namespace-scoped `PeerAuthentication` policy. Use `PERMISSIVE` to allow both mTLS and plaintext (recommended when external services like databases or identity providers communicate with the platform without sidecars), or `STRICT` to reject all non-mTLS traffic:

```
kubectl apply -f - <<EOFapiVersion: security.istio.io/v1beta1kind: PeerAuthenticationmetadata:  name: default  namespace: $NAMESPACEspec:  mtls:    mode: PERMISSIVE  # or STRICT if all communicating services have sidecarsEOF
```

> **Note**: The policy is set in the platform namespace, not `istio-system`, to scope it to platform workloads only. `STRICT` mode requires that all services communicating with the platform have Istio sidecars -- otherwise those connections will be rejected.

---

## Step 3: Create TLS certificate for the Gateway[​](./index.md#step-3-create-tls-certificate-for-the-gateway "Direct link to Step 3: Create TLS certificate for the Gateway")

The Istio Gateway requires a TLS certificate to terminate HTTPS traffic. The certificate must be stored as a Kubernetes `Secret` in the `istio-system` namespace, covering both the base domain and wildcard. The secret name must match the `credentialName` in the Gateway configuration (Step 4):

- `kaleidoplatform.<CLUSTER_DOMAIN>`
- `*.kaleidoplatform.<CLUSTER_DOMAIN>`

The certificate can be provisioned using any method (cert-manager, vault, manual upload, etc.). The Gateway configuration in the next step references the secret by name.

**Example using cert-manager:**

```
kubectl apply -f - <<EOFapiVersion: cert-manager.io/v1kind: Certificatemetadata:  name: kaleidoplatform-gateway-cert  namespace: istio-systemspec:  secretName: kaleidoplatform-external-tls  duration: 8760h    # 1 year  renewBefore: 720h   # 30 days  subject:    organizations:      - "<YOUR_ORGANIZATION>"  commonName: "*.kaleidoplatform.$CLUSTER_DOMAIN"  dnsNames:    - "kaleidoplatform.$CLUSTER_DOMAIN"    - "*.kaleidoplatform.$CLUSTER_DOMAIN"  issuerRef:    name: <ISSUER_NAME>        # e.g. letsencrypt-prod, selfsigned-ca    kind: ClusterIssuer         # or IssuerEOFkubectl wait --for=condition=Ready certificate/kaleidoplatform-gateway-cert \  -n istio-system --timeout=120s
```

---

## Step 4: Create the Istio Gateway[​](./index.md#step-4-create-the-istio-gateway "Direct link to Step 4: Create the Istio Gateway")

The `Gateway` defines how external traffic enters the mesh. It terminates TLS using the certificate created above:

```
kubectl apply -f - <<EOFapiVersion: networking.istio.io/v1beta1kind: Gatewaymetadata:  name: kaleido-gateway  namespace: istio-systemspec:  selector:    istio: ingressgateway  servers:    - port:        number: 443        name: https        protocol: HTTPS      tls:        mode: SIMPLE        credentialName: kaleidoplatform-external-tls      hosts:        - "kaleidoplatform.$CLUSTER_DOMAIN"        - "*.kaleidoplatform.$CLUSTER_DOMAIN"    - port:        number: 80        name: http        protocol: HTTP      hosts:        - "kaleidoplatform.$CLUSTER_DOMAIN"        - "*.kaleidoplatform.$CLUSTER_DOMAIN"EOF
```

---

## Step 5: Create VirtualServices[​](./index.md#step-5-create-virtualservices "Direct link to Step 5: Create VirtualServices")

`VirtualService` resources route traffic from the Gateway to the platform services:

```
kubectl apply -f - <<EOF---# API Gateway: handles all subdomain traffic (accounts, IDP, APIs)apiVersion: networking.istio.io/v1beta1kind: VirtualServicemetadata:  name: kaleido-apigw  namespace: $NAMESPACEspec:  hosts:    - "*.kaleidoplatform.$CLUSTER_DOMAIN"  gateways:    - istio-system/kaleido-gateway  http:    - route:        - destination:            host: kaleidoplatform-apigw.$NAMESPACE.svc.cluster.local            port:              number: 5000---# UI: handles the base domainapiVersion: networking.istio.io/v1beta1kind: VirtualServicemetadata:  name: kaleido-ui  namespace: $NAMESPACEspec:  hosts:    - "kaleidoplatform.$CLUSTER_DOMAIN"  gateways:    - istio-system/kaleido-gateway  http:    - route:        - destination:            host: kaleidoplatform-ui.$NAMESPACE.svc.cluster.local            port:              number: 7001EOF
```

---

## Step 6: Configure DNS[​](./index.md#step-6-configure-dns "Direct link to Step 6: Configure DNS")

Point the wildcard domain to the Istio Ingress Gateway's external IP:

```
kubectl get svc istio-ingressgateway -n istio-system \  -o jsonpath='{.status.loadBalancer.ingress[0].ip}'
```

If using [ExternalDNS](https://github.com/kubernetes-sigs/external-dns), annotate the gateway service for automatic DNS record creation:

```
kubectl annotate service istio-ingressgateway -n istio-system \  "external-dns.alpha.kubernetes.io/hostname=*.kaleidoplatform.$CLUSTER_DOMAIN,kaleidoplatform.$CLUSTER_DOMAIN" \  --overwrite
```

Otherwise, create DNS records manually:

| Record | Type | Value |
| --- | --- | --- |
| `*.kaleidoplatform.<CLUSTER_DOMAIN>` | A | `<GATEWAY_IP>` |
| `kaleidoplatform.<CLUSTER_DOMAIN>` | A | `<GATEWAY_IP>` |

---

## Platform configuration reference[​](./index.md#platform-configuration-reference "Direct link to Platform configuration reference")

The steps above set up Istio as the connectivity layer. The settings below are applied when [installing the operator](../../administration/installation/operator/index.md) and [creating the platform Instance](../../administration/installation/instance/index.md) during installation.

### Operator Helm values: disable platform-managed network policies[​](./index.md#operator-helm-values-disable-platform-managed-network-policies "Direct link to Operator Helm values: disable platform-managed network policies")

To turn off the platform-managed network policies and cede network isolation responsibility to Istio, omit `networkpolicies` from the operator's `enabledOptions`:

```
# kaleido-values.yaml (operator Helm chart values)operator:  configYaml: |    enabledOptions:      - assetplatform      - nodebank      # networkpolicies omitted - Istio handles network isolation
```

Pass this file when [installing the operator](../../administration/installation/operator/index.md) with `helm upgrade --install ... -f kaleido-values.yaml`.

> Note: This setting goes in the **operator Helm values file** (e.g., `kaleido-values.yaml`), not the `Instance` CR.

See [Network policies](../../administration/configuration/network-policies/index.md#istio-service-mesh) for more details.

### Instance: delegate ingress and mTLS to Istio[​](./index.md#instance-delegate-ingress-and-mtls-to-istio "Direct link to Instance: delegate ingress and mTLS to Istio")

When Istio handles ingress and mTLS, disable both in the `Instance` spec:

```
# In the kaleidoplatform.yaml Instance manifestspec:  # Disable platform-managed mTLS (Istio handles it)  mtls:    enabled: false  # Disable platform-managed ingress (Istio Gateway handles it)  ingress:    enabled: false    hosts:      - host: "*.kaleidoplatform.<CLUSTER_DOMAIN>"        type: Platform
```

> **Note**: The `ingress.hosts` field is still required even when `ingress.enabled: false`. The platform uses the host value internally for generating URLs and OAuth redirect URIs.

---

## Verifying Istio mTLS[​](./index.md#verifying-istio-mtls "Direct link to Verifying Istio mTLS")

After the platform is running, verify that mTLS is active between services.

### Check sidecar injection[​](./index.md#check-sidecar-injection "Direct link to Check sidecar injection")

All platform pods should show `2/2` in the READY column (application container + Istio sidecar):

```
kubectl get pods -n <NAMESPACE> -l kaleido/instance-name=kaleidoplatform
```

### Check SPIFFE certificates[​](./index.md#check-spiffe-certificates "Direct link to Check SPIFFE certificates")

Each sidecar should have a valid SPIFFE identity certificate:

```
istioctl proxy-config secret <POD_NAME> -n <NAMESPACE>
```

Expected output shows `ACTIVE` certificates with `VALID CERT = true`:

```
RESOURCE NAME     TYPE           STATUS     VALID CERT     SERIAL NUMBER        NOT AFTER                NOT BEFOREdefault           Cert Chain     ACTIVE     true           ...                  ...                      ...ROOTCA            CA             ACTIVE     true           ...                  ...                      ...
```

### Check mTLS in traffic[​](./index.md#check-mtls-in-traffic "Direct link to Check mTLS in traffic")

Verify that actual traffic between services uses mutual TLS by checking Envoy metrics:

```
kubectl exec <POD_NAME> -n <NAMESPACE> -c istio-proxy -- \  curl -s localhost:15000/stats | grep 'connection_security_policy.mutual_tls' | head -5
```

Any output with non-zero counts confirms mTLS is active. The metric lines will show `source_principal` and `destination_principal` as SPIFFE identities (e.g., `spiffe://cluster.local/ns/<namespace>/sa/kaleidoplatform`).

---
