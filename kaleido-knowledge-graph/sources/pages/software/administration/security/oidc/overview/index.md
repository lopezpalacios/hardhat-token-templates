---
title: "OIDC identity provider"
source: https://docs.kaleido.io/software/administration/security/oidc/overview
scraped_at: 2026-07-24T12:51:56.684Z
---

# OIDC identity provider

The platform requires an OpenID Connect (OIDC) identity provider to authenticate the first administrative user into the seed (root) account. Additional identity providers can be added later through the platform, per account or application.

The sample tutorials provide an in-cluster Keycloak server for the seed provider. To use your own, supply its OAuth client details in a Secret:

```
apiVersion: v1kind: Secretmetadata:  name: kaleidoplatform-oauthstringData:  clientID: "kaleido-platform"  secret: "***"  redirectURI: "https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>/oauth/callback"  # Optional: override the default requested scopes ("openid profile email")  scopes: ""  oidcConfigURL: ""  # Alternatively, set the endpoints individually and omit oidcConfigURL:  jwksURI: ""  uri: ""        # login or authorization endpoint  issuerURI: ""  tokenURI: ""  logoutURI: ""  userInfoURI: ""
```

> Provide either `oidcConfigURL` for auto-discovery, or the individual `*URI` endpoints. If `oidcConfigURL` is set, the individual endpoints are ignored.

The instance references this Secret when seeding the identity provider; see [Bootstrapping the seed account](../../../configuration/bootstrapping/index.md).

## Public client[​](./index.md#public-client "Direct link to Public client")

The platform defaults to, and recommends, a confidential client. To seed a public client instead, set `clientType: public` and omit the secret; the platform then authenticates with PKCE using the `S256` challenge:

```
apiVersion: v1kind: Secretmetadata:  name: kaleidoplatform-oauthstringData:  clientID: "kaleido-platform"  clientType: "public"  redirectURI: "https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>/oauth/callback"  oidcConfigURL: ""
```

## Custom CA[​](./index.md#custom-ca "Direct link to Custom CA")

If the identity provider's TLS certificate is signed by a private CA, add it so the platform trusts the provider when calling it over TLS:

```
apiVersion: v1kind: Secretmetadata:  name: kaleidoplatform-oauthstringData:  # ... client fields above  caCertificate: |    -----BEGIN CERTIFICATE-----    ...    -----END CERTIFICATE-----
```

## Provider guides[​](./index.md#provider-guides "Direct link to Provider guides")

- [Keycloak or generic OIDC](../keycloak/index.md)
- [Okta](../okta/index.md)
- [Azure Entra ID](../azure-entraid/index.md)
- [Google Identity](../google-identity/index.md)

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Configure the seed identity provider and account: [Bootstrapping the seed account](../../../configuration/bootstrapping/index.md).
