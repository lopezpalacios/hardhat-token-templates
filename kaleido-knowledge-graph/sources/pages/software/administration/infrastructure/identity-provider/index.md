---
title: "Identity provider"
source: https://docs.kaleido.io/software/administration/infrastructure/identity-provider
scraped_at: 2026-07-24T12:51:39.466Z
---

# Identity provider

The platform authenticates administrative users against an [OpenID Connect (OIDC)](https://openid.net/developers/how-connect-works/) identity provider. At least one provider must be available before installation: it authenticates the first administrative user into the seed account. Additional providers can be added later through the platform, per account or application.

This page covers the identity provider as an infrastructure dependency — what must exist and be reachable. Wiring it into the platform (the OAuth client details, provider-specific guides) is covered in [OIDC identity provider](../../security/oidc/overview/index.md) under Security.

## What you need[​](./index.md#what-you-need "Direct link to What you need")

Any standards-compliant OIDC provider works, for example:

- An existing enterprise identity provider such as Microsoft Entra ID, Okta, Google Identity, or a self-hosted Keycloak.
- An in-cluster provider. The sample tutorials deploy a Keycloak server for evaluation; for production, use your organization's managed provider rather than an in-cluster one.

## Reachability[​](./index.md#reachability "Direct link to Reachability")

The provider participates in browser-based sign-in and in server-side token exchange, so two network paths must work:

- **Users' browsers** must reach the provider's authorization (login) endpoint.
- **The platform**, from inside the cluster, must reach the provider's token and JWKS endpoints. If the provider runs in the cluster, this can use its [internal cluster DNS](../dns/overview/index.md#external-and-internal-dns) name.

The OAuth redirect (callback) URI lives on the platform host you set up under [DNS](../dns/overview/index.md) and [Ingress](../networking/ingress/overview/index.md), for example `https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>/oauth/callback`. If the provider's TLS certificate is signed by a private CA, the platform must be given that CA so it trusts the provider.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Configure the platform's OIDC integration in [OIDC identity provider](../../security/oidc/overview/index.md).
