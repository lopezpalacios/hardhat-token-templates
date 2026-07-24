---
title: "Okta"
source: https://docs.kaleido.io/software/administration/security/oidc/okta
scraped_at: 2026-07-24T12:51:55.464Z
---

# Okta

Configure Okta as the OIDC identity provider for the platform. Okta issues JWT access tokens and supports OIDC discovery, so configuration is straightforward; for the general model see the [overview](../overview/index.md).

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

- An Okta org where you can create an application.
- Permission to create an OIDC app integration.

---

## Create the application[​](./index.md#create-the-application "Direct link to Create the application")

1. In the Okta Admin console, create a new **App integration** → **OIDC - OpenID Connect** → **Web Application**.
2. Set the redirect URIs:

| Setting | Value |
| --- | --- |
| Sign-in redirect URI | `https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>/oauth/callback` |
| Sign-out redirect URI | `https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>/oauth/postlogout` |
3. Under **Grant type**, enable **Authorization Code** and **Refresh Token** (the refresh token grant backs the `offline_access` scope).
4. Record the **Client ID** and **Client secret**.

Okta issues JWT access tokens from an **authorization server**. The `default` custom authorization server (or one you create) provides the discovery document used below: `https://<OKTA_DOMAIN>/oauth2/<AUTH_SERVER_ID>/.well-known/openid-configuration`, for example `https://<OKTA_DOMAIN>/oauth2/default/.well-known/openid-configuration`.

---

## Create the platform Secret[​](./index.md#create-the-platform-secret "Direct link to Create the platform Secret")

Okta supports OIDC discovery, so provide the discovery URL and let the platform resolve the endpoints:

```
apiVersion: v1kind: Secretmetadata:  name: kaleidoplatform-oauth  namespace: ${NAMESPACE}stringData:  clientID: "<CLIENT_ID>"  secret: "<CLIENT_SECRET>"  scopes: "openid profile email offline_access"  redirectURI: "https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>/oauth/callback"  oidcConfigURL: "https://<OKTA_DOMAIN>/oauth2/<AUTH_SERVER_ID>/.well-known/openid-configuration"
```

- **`offline_access`** in `scopes` is required for the platform to obtain refresh tokens from Okta.
- Use the authorization server's discovery URL (commonly `.../oauth2/default/...`), not the org-level one, so the access token is a JWT the platform can validate.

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
