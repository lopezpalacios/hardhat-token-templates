---
title: "Azure Entra ID"
source: https://docs.kaleido.io/software/administration/security/oidc/azure-entraid
scraped_at: 2026-07-24T12:51:54.727Z
---

# Azure Entra ID

Configure Azure Entra ID (formerly Azure Active Directory) as the OIDC identity provider for the platform.

Entra ID needs specific handling so that the access token the platform receives is a **JWT issued for your application** rather than an opaque Microsoft Graph token. This page covers that configuration; for the general model see the [overview](../overview/index.md).

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

- An Azure tenant where you can register an application.
- Permission to create an app registration and a client secret.

See [Register an application with the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app).

---

## Register the application[​](./index.md#register-the-application "Direct link to Register the application")

1. Create an app registration in your tenant.
2. Under **Authentication**, add a **Web** platform and set the redirect URIs:

| Type | URI |
| --- | --- |
| Redirect URI | `https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>/oauth/callback` |
| Front-channel logout / post-logout redirect URI | `https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>/oauth/postlogout` |
3. Under **Certificates & secrets**, generate a **client secret** and record its value.
4. Under **Manifest**, set `"requestedAccessTokenVersion": 2` so the access token is issued as a v2 JWT rather than an opaque token.

> Use the **v2.0** endpoints throughout (`https://login.microsoftonline.com/<TENANT_ID>/v2.0/...`). The platform requires a JWT access token, which the v2 endpoints plus `requestedAccessTokenVersion: 2` provide.

---

## Create the platform Secret[​](./index.md#create-the-platform-secret "Direct link to Create the platform Secret")

Entra ID does not work with OIDC auto-discovery for this flow, because the `<APPLICATION_CLIENT_ID>/.default` scope — required so the token is audienced to your application and not Microsoft Graph — means the user-info endpoint cannot be used for online verification. Set the individual v2 endpoints manually and omit `oidcConfigURL` and `userInfoURI`:

```
apiVersion: v1kind: Secretmetadata:  name: kaleidoplatform-oauth  namespace: ${NAMESPACE}stringData:  clientID: "<APPLICATION_CLIENT_ID>"  secret: "<CLIENT_SECRET>"  scopes: "openid profile email offline_access <APPLICATION_CLIENT_ID>/.default"  redirectURI: "https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>/oauth/callback"  issuerURI: "https://login.microsoftonline.com/<TENANT_ID>/v2.0"  uri: "https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/authorize"  tokenURI: "https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/token"  jwksURI: "https://login.microsoftonline.com/<TENANT_ID>/discovery/v2.0/keys"  logoutURI: "https://login.microsoftonline.com/<TENANT_ID>/oauth2/v2.0/logout"
```

- **`scopes`** must include `<APPLICATION_CLIENT_ID>/.default` so the access token is issued for your application as a verifiable JWT, and `offline_access` so the platform can obtain refresh tokens.
- **`uri`** is the authorization (login) endpoint.
- Setting `oidcConfigURL` would make the platform ignore the individual endpoints, so leave it unset for Entra ID.

Apply the Secret:

```
kubectl apply -f kaleidoplatform-oauth-secret.yaml
```

---

## Reference in the platform instance[​](./index.md#reference-in-the-platform-instance "Direct link to Reference in the platform instance")

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  oauth:    name: kaleidoplatform-oauth
```

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

Proceed to [Platform installation](../../../installation/overview/index.md).
