---
title: "Ingress"
source: https://docs.kaleido.io/software/administration/infrastructure/networking/ingress/overview
scraped_at: 2026-07-24T12:51:41.668Z
---

# Ingress

An [Ingress](https://kubernetes.io/docs/concepts/services-networking/ingress/) is the Kubernetes object that defines how external HTTP and HTTPS traffic is routed to in-cluster services by host and path. An ingress controller is the component that implements those rules, usually fronted by a cloud load balancer; the cluster must run one for Ingress objects to take effect.

External traffic reaches the platform through an ingress controller that routes to the API gateway. Only the API gateway needs to be reachable from the controller; all other routing happens inside the instance's mutually authenticated network.

## Host routing[​](./index.md#host-routing "Direct link to Host routing")

The platform routes by host and path. A single, preferably wildcard, subdomain — the **platform host**, such as `*.kaleidoplatform.<CLUSTER_DOMAIN>` — lets the platform route to accounts and service endpoints as they are created, without changing the Ingress for each one.

A wildcard host is strongly preferred. Without it, an Ingress and a matching DNS record must be created for every account and identity provider hostname, which prevents self-service creation of accounts and services. The platform host is always required, even when the platform does not manage the Ingress, because it defines the DNS zone the platform routes within and is used to generate service URLs and OAuth redirect URIs.

The DNS records that resolve these hostnames to the ingress address — wildcard or per-host — are covered in [DNS](../../../dns/overview/index.md), and must use the same platform host configured here.

## The two kinds of ingress[​](./index.md#the-two-kinds-of-ingress "Direct link to The two kinds of ingress")

- **Main ingress**: the hosts configured in the `Instance` `spec.ingress.hosts` array routing to the API gateway. It covers accounts, path-based service routing, and service hostnames that do not require external mTLS.
- **Dynamic service-hostname ingresses**: when a service endpoint is given a dedicated hostname that enforces external mTLS, or exposes gRPC, the platform creates a dedicated ingress for that hostname automatically, wiring the client certificate authority and backend protocol. This is supported for NGINX, HAProxy, and Traefik.

## Management modes[​](./index.md#management-modes "Direct link to Management modes")

The platform can manage the main ingress for you, or leave it to you:

- **`Reconcile`** (default): the platform creates and maintains the ingress.
- **`Ignore`**: the platform leaves existing ingress resources alone; you manage them.
- **`Disable`**: the platform removes any ingress it previously created for the instance, for when an external mechanism handles ingress (OpenShift Routes, an Istio gateway).

The platform host must be provided in every mode. The fields and examples are in [Ingress management](../../../../configuration/ingress-management/index.md).

## Required controller features[​](./index.md#required-controller-features "Direct link to Required controller features")

At minimum, the controller must route a host to the API gateway and terminate TLS using Server Name Indication (SNI). The platform's full routing model also relies on:

- **Wildcard hosts**, for dynamic account and service routing.
- **Client certificate verification and HTTPS backends**, for service hostnames that enforce external mTLS.
- **gRPC (HTTP/2) backends**, for services that expose gRPC endpoints.

The supported controllers below provide these, and the platform configures them automatically.

## Supported controllers[​](./index.md#supported-controllers "Direct link to Supported controllers")

The platform applies the correct annotations for the controller you select, so use `Reconcile` with a supported controller wherever possible:

- **[HAProxy](https://haproxy-ingress.github.io/)** is fully auto-wired: internal mTLS to the API gateway on the main ingress, and external mTLS and gRPC on dynamic service-hostname ingresses.
- **Traefik** (v3) is supported two ways:
- *NGINX-compatibility mode* — run Traefik with its NGINX-provider enabled and select the NGINX controller, reusing the NGINX annotations with no additional permissions. Useful for migrating from NGINX to Traefik as [Ingress NGINX is now retired](https://kubernetes.github.io/ingress-nginx/user-guide/nginx-status/).
- *Native mode* — select the Traefik controller, enable the Traefik integration, and grant the platform the additional permissions for Traefik's custom resources, so it can manage the `Middleware`, `ServersTransport`, and `TLSOption` resources. See [Ingress management](../../../../configuration/ingress-management/index.md).
- **Other controllers**, such as the AWS Load Balancer Controller (ALB), are supported by setting the ingress class and annotations yourself. The platform does not auto-wire external mTLS for these; disable platform mTLS or follow the controller's own mTLS guidance.

For any controller, consult its upstream documentation for installation and the meaning of its annotations.

## Ingress annotations[​](./index.md#ingress-annotations "Direct link to Ingress annotations")

Annotations on the main ingress pass through to the controller. Use them for integrations such as automatic DNS records and certificate issuance, and for controller settings such as global rate limiting and TLS cipher suites. They are also where you configure controllers the platform does not auto-wire, for example ALB listeners and certificates. See [Ingress management](../../../../configuration/ingress-management/index.md) for examples.

## Per-host controls on a wildcard domain[​](./index.md#per-host-controls-on-a-wildcard-domain "Direct link to Per-host controls on a wildcard domain")

When the platform manages a wildcard ingress, you can additionally create your own ingress for a specific account or non-mTLS service hostname under that domain, routing it to the API gateway, to apply per-host controls the wildcard ingress does not, such as rate limiting, IP allowlists, or per-host cipher suites.

Service hostnames that require external mTLS are managed by the platform automatically and should not be duplicated this way. See [Ingress management](../../../../configuration/ingress-management/index.md) for an example.

## When to self-manage[​](./index.md#when-to-self-manage "Direct link to When to self-manage")

Set the management mode to `Disable` and handle external access yourself when:

- Using **Red Hat OpenShift**, where secured Routes expose the platform. See [OpenShift Routes](../redhat-openshift/index.md).
- Using an **Istio gateway**, which handles both ingress and mTLS. See [Istio gateway](../istio-gateway/index.md).
- Preferring a small number of hosts and security requirements to avoid wildcard DNS records and TLS certificates

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Configure [DNS](../../../dns/overview/index.md) for the platform host.
