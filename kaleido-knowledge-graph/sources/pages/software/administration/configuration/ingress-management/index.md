---
title: "Ingress management"
source: https://docs.kaleido.io/software/administration/configuration/ingress-management
scraped_at: 2026-07-24T12:51:32.602Z
---

# Ingress management

This page configures how the platform manages the main Ingress and integrates with each controller, and how to self-manage external access on OpenShift or Istio. For the concepts behind these settings, see [Ingress](../../infrastructure/networking/ingress/overview/index.md).

All settings below are fields of the `Instance` `spec.ingress`, except the self-managed Route and Gateway resources, which are created outside the platform.

## Management modes[​](./index.md#management-modes "Direct link to Management modes")

`spec.ingress.managementMode` controls whether the platform manages the main Ingress:

- `Reconcile` (default): the platform creates and maintains the Ingress.
- `Ignore`: the platform leaves existing Ingress resources alone.
- `Disable`: the platform removes any Ingress it previously created for the instance.

`spec.ingress.hosts` is required in every mode. It defines the DNS zone the platform serves and is used to generate service URLs and OAuth redirect URIs.

## Selecting a controller[​](./index.md#selecting-a-controller "Direct link to Selecting a controller")

`spec.ingress.controller` tells the platform which annotation dialect to emit. It takes the controller's canonical IngressClass identifier:

- `k8s.io/ingress-nginx`
- `haproxy-ingress.github.io/controller`
- `traefik.io/ingress-controller`

When `controller` is unset, the platform infers it from a `className` suffix of `nginx`, `haproxy`, or `traefik`. For an unrecognized controller, no controller-specific annotations are applied and you must set them yourself.

## HAProxy[​](./index.md#haproxy "Direct link to HAProxy")

HAProxy is fully auto-wired. With mTLS enabled, the platform sets the client certificate, certificate authority, and backend protocol annotations on the main Ingress and on dynamic service-hostname ingresses.

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  mtls:    enabled: true    issuer:      name: selfsigned-ca      kind: ClusterIssuer  ingress:    managementMode: Reconcile    className: haproxy    annotations:      # automatic DNS records (optional, with ExternalDNS)      external-dns.alpha.kubernetes.io/hostname: "*.kaleidoplatform.<CLUSTER_DOMAIN>"      # automatic certificate issuance (optional, with cert-manager)      cert-manager.io/cluster-issuer: letsencrypt-prod      # recommended external TLS cipher suites      haproxy-ingress.github.io/ssl-cipher-suites: TLS_AES_128_GCM_SHA256:TLS_AES_256_GCM_SHA384:TLS_CHACHA20_POLY1305_SHA256      haproxy-ingress.github.io/ssl-ciphers: ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256:ECDHE-ECDSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-GCM-SHA384    hosts:      - type: Platform        host: "*.kaleidoplatform.<CLUSTER_DOMAIN>"    tls:      - hosts:          - "*.kaleidoplatform.<CLUSTER_DOMAIN>"        secretName: kaleidoplatform-tls
```

## Traefik[​](./index.md#traefik "Direct link to Traefik")

Traefik v3 is supported two ways.

### NGINX-compatibility mode[​](./index.md#nginx-compatibility-mode "Direct link to NGINX-compatibility mode")

Enable Traefik's `kubernetesIngressNGINX` provider so it translates `nginx.ingress.kubernetes.io/*` annotations, and set the controller to `k8s.io/ingress-nginx`. This reuses the NGINX annotation dialect and requires no additional operator permissions.

```
spec:  ingress:    managementMode: Reconcile    className: traefik    controller: k8s.io/ingress-nginx    hosts:      - type: Platform        host: "*.kaleidoplatform.<CLUSTER_DOMAIN>"
```

### Native mode[​](./index.md#native-mode "Direct link to Native mode")

Set the controller to `traefik.io/ingress-controller`. The platform then manages Traefik's `Middleware`, `ServersTransport`, and `TLSOption` resources for mTLS and gRPC. This requires the `traefik-ingress` operator option to be enabled, with the matching Traefik custom resource permissions granted, when [installing the platform](../../installation/operator/index.md); the platform rejects an instance that targets native Traefik without it.

```
spec:  ingress:    managementMode: Reconcile    className: traefik    controller: traefik.io/ingress-controller    hosts:      - type: Platform        host: "*.kaleidoplatform.<CLUSTER_DOMAIN>"
```

## AWS Load Balancer Controller and other controllers[​](./index.md#aws-load-balancer-controller-and-other-controllers "Direct link to AWS Load Balancer Controller and other controllers")

For a controller the platform does not auto-wire, set the class and annotations yourself. The platform does not configure external mTLS for these; disable platform mTLS or follow the controller's own mTLS guidance.

```
spec:  mtls:    enabled: false  ingress:    managementMode: Reconcile    className: alb    annotations:      alb.ingress.kubernetes.io/listen-ports: '[{"HTTPS": 443}]'      alb.ingress.kubernetes.io/certificate-arn: "arn:aws:acm:<REGION>:<AWS_ACCOUNT_ID>:certificate/<CERTIFICATE_ID>"      alb.ingress.kubernetes.io/ssl-policy: "ELBSecurityPolicy-TLS13-1-2-2021-06"      alb.ingress.kubernetes.io/target-type: ip      external-dns.alpha.kubernetes.io/hostname: "*.kaleidoplatform.<CLUSTER_DOMAIN>"    hosts:      - type: Platform        host: "*.kaleidoplatform.<CLUSTER_DOMAIN>"
```

## Per-host controls on a wildcard domain[​](./index.md#per-host-controls-on-a-wildcard-domain "Direct link to Per-host controls on a wildcard domain")

When the platform manages a wildcard Ingress, you can create your own Ingress for specific account or non-mTLS service hostnames under that domain to apply per-host controls the wildcard Ingress does not, such as rate limiting or IP allowlists. Route it to the `kaleidoplatform-apigw` service on port `5000`.

```
apiVersion: networking.k8s.io/v1kind: Ingressmetadata:  name: example-service-hostname  namespace: default  annotations:    haproxy-ingress.github.io/backend-protocol: https    haproxy-ingress.github.io/limit-connections: "50"    haproxy-ingress.github.io/limit-rps: "100"    haproxy-ingress.github.io/secure-backends: "true"    # internal mTLS to the API gateway: <namespace>/<instance-name>-mtls    haproxy-ingress.github.io/secure-crt-secret: default/kaleidoplatform-mtls    haproxy-ingress.github.io/secure-verify-ca-secret: default/kaleidoplatform-mtls    haproxy-ingress.github.io/secure-sni: kaleidoplatformspec:  ingressClassName: haproxy  rules:    - host: example-service-hostname.kaleidoplatform.<CLUSTER_DOMAIN>      http:        paths:          - path: /            pathType: Prefix            backend:              service:                name: kaleidoplatform-apigw                port:                  number: 5000  tls:    - hosts:        - example-service-hostname.kaleidoplatform.<CLUSTER_DOMAIN>      secretName: example-service-hostname-tls
```

Service hostnames that require external mTLS are managed by the platform automatically and should not be duplicated this way.

## Network policy for the ingress controller[​](./index.md#network-policy-for-the-ingress-controller "Direct link to Network policy for the ingress controller")

When the `networkpolicies` operator option is enabled, `spec.ingress.from` adds a rule allowing the ingress controller to reach the API gateway, regardless of the management mode. See [Network policies](../network-policies/index.md).

```
spec:  ingress:    from:      namespaceSelector:        matchLabels:          kubernetes.io/metadata.name: ingress-haproxy      podSelector:        matchLabels:          app.kubernetes.io/name: haproxy-ingress
```

## Self-managed: OpenShift Routes[​](./index.md#self-managed-openshift-routes "Direct link to Self-managed: OpenShift Routes")

On OpenShift, set `managementMode: Disable` and expose the API gateway with a secured Route. See [OpenShift Routes](../../infrastructure/networking/ingress/redhat-openshift/index.md) for the trade-offs.

### Edge-terminated Route (mTLS disabled)[​](./index.md#edge-terminated-route-mtls-disabled "Direct link to Edge-terminated Route (mTLS disabled)")

```
spec:  mtls:    enabled: false  ingress:    managementMode: Disable    hosts:      - type: Platform        host: "*.kp.<CLUSTER_DOMAIN>"
```

```
oc create route edge -n <PROJECT> \  --service=kaleidoplatform-apigw \  --port=5000 \  --insecure-policy=Redirect \  --wildcard-policy=Subdomain \  --cert=kp-tls.crt --key=kp-tls.key --ca-cert=kp-ca.crt \  --hostname=wildcard.kp.<CLUSTER_DOMAIN>
```

### Passthrough Route (mTLS retained)[​](./index.md#passthrough-route-mtls-retained "Direct link to Passthrough Route (mTLS retained)")

Enable the API gateway external TLS endpoint so the Route can pass TLS through to it while the platform keeps mTLS internally.

```
spec:  mtls:    enabled: true    issuer:      kind: ClusterIssuer      name: selfsigned-ca  ingress:    managementMode: Disable    hosts:      - type: Platform        host: "*.kp.<CLUSTER_DOMAIN>"  platform:    apiGateway:      externalEndpointEnabled: true      externalEndpointTLSSecret: platform-tls-certificate
```

with the following Route:

```
apiVersion: route.openshift.io/v1kind: Routemetadata:  name: kaleidoplatform-apigw  namespace: defaultspec:  host: "wildcard.kp.<CLUSTER_DOMAIN>"  port:    targetPort: 5005  tls:    termination: passthrough    insecureEdgeTerminationPolicy: None  to:    kind: Service    name: kaleidoplatform-apigw    weight: 100  wildcardPolicy: Subdomain
```

## Self-managed: Istio gateway[​](./index.md#self-managed-istio-gateway "Direct link to Self-managed: Istio gateway")

With Istio, set `managementMode: Disable` and disable platform mTLS; an Istio Gateway and VirtualServices route traffic to the API gateway, and the mesh handles mTLS. The platform host is still required.

```
spec:  mtls:    enabled: false  ingress:    managementMode: Disable    hosts:      - type: Platform        host: "*.kaleidoplatform.<CLUSTER_DOMAIN>"
```

with specifically the following Gateway and VirtualService:

```
apiVersion: networking.istio.io/v1beta1kind: Gatewaymetadata:  name: kaleidoplatform  namespace: istio-systemspec:  selector:    istio: ingressgateway  servers:    - port:        number: 443        name: https        protocol: HTTPS      tls:        mode: SIMPLE        credentialName: kaleidoplatform-external-tls      hosts:        - "*.kaleidoplatform.<CLUSTER_DOMAIN>"---apiVersion: networking.istio.io/v1beta1kind: VirtualServicemetadata:  name: kaleidoplatform  namespace: defaultspec:  hosts:    - "*.kaleidoplatform.<CLUSTER_DOMAIN>"  gateways:    - istio-system/kaleidoplatform  http:    - route:        - destination:            host: kaleidoplatform-apigw.default.svc.cluster.local            port:              number: 5000
```

For the full Istio installation, including mTLS and network isolation, see the [Istio tutorial](../../../tutorials/istio/index.md).
