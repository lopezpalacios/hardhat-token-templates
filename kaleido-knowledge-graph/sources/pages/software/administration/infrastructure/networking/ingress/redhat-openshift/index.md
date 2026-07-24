---
title: "OpenShift Routes"
source: https://docs.kaleido.io/software/administration/infrastructure/networking/ingress/redhat-openshift
scraped_at: 2026-07-24T12:51:41.992Z
---

# OpenShift Routes

Red Hat OpenShift exposes services through [Routes](https://docs.openshift.com/container-platform/latest/networking/routes/route-configuration.html) rather than Ingress objects. When running on OpenShift, set the ingress management mode to `Disable` and expose the API gateway with a secured Route. The platform host is still required so the platform knows the DNS zone it routes within.

## mTLS considerations[​](./index.md#mtls-considerations "Direct link to mTLS considerations")

A Route does not perform mutual TLS between the OpenShift router and the backend, so the platform's automatic mTLS wiring does not apply. Choose one of:

- **Edge-terminated Route**: the router terminates TLS and forwards to the API gateway without mTLS. Disable platform mTLS. This is the simpler option.
- **Passthrough Route**: the router passes TLS through to the API gateway's external TLS endpoint, which lets the platform retain mTLS internally. Recommended when mTLS is required.

## Wildcard Routes[​](./index.md#wildcard-routes "Direct link to Wildcard Routes")

A wildcard Route preserves the platform's dynamic host routing for accounts and service hostnames. The OpenShift router must be configured to allow wildcard Routes. If this is not allowed, a Subject Alternative Name (SAN) certificate covering specific hostnames can be used instead. However, that restricts dynamic creation of accounts and service hostnames without updating the Route and certificate.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Configure the Route and instance settings: [Ingress management](../../../../configuration/ingress-management/index.md).
- For an end-to-end cluster example, see the [Red Hat OpenShift tutorial](../../../../../tutorials/redhat-openshift/index.md).
