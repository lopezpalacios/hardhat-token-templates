---
title: "Google Identity"
source: https://docs.kaleido.io/software/administration/security/oidc/google-identity
scraped_at: 2026-07-24T12:51:55.176Z
---

# Google Identity

Configure Google as the OIDC identity provider for the platform. Google issues **opaque** access tokens, so the platform verifies them against Google's user-info endpoint, which OIDC discovery configures automatically. For the general model see the [overview](../overview/index.md).

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

- A Google Cloud project where you can create OAuth credentials.

See [Setting up OAuth 2.0](https://support.google.com/cloud/answer/6158849).

---

## Create the OAuth client[​](./index.md#create-the-oauth-client "Direct link to Create the OAuth client")

Create an **OAuth 2.0 Client ID** of type **Web application** with:

| Setting | Value |
| --- | --- |
| Authorized redirect URI | `https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>/oauth/callback` |
| Scopes | `openid`, `profile`, `email` |

Record the **Client ID** (ends in `.apps.googleusercontent.com`) and **Client secret**.

---

## Create the platform Secret[​](./index.md#create-the-platform-secret "Direct link to Create the platform Secret")

Google supports OIDC discovery, which advertises the user-info endpoint the platform needs to verify Google's opaque access tokens:

```
apiVersion: v1kind: Secretmetadata:  name: kaleidoplatform-oauth  namespace: ${NAMESPACE}stringData:  clientID: "<CLIENT_ID>.apps.googleusercontent.com"  secret: "<CLIENT_SECRET>"  scopes: "openid profile email"  redirectURI: "https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>/oauth/callback"  oidcConfigURL: "https://accounts.google.com/.well-known/openid-configuration"
```

Apply the Secret:

```
kubectl apply -f kaleidoplatform-oauth-secret.yaml
```

### Logout support (optional)[​](./index.md#logout-support-optional "Direct link to Logout support (optional)")

Google does not advertise a logout (end-session) endpoint in its discovery document, so to support logging out of the platform UI you must set the endpoints manually instead of using `oidcConfigURL` — including `userInfoURI` (still required to verify the opaque access token) and `logoutURI`:

```
stringData:  clientID: "<CLIENT_ID>.apps.googleusercontent.com"  secret: "<CLIENT_SECRET>"  scopes: "openid profile email"  redirectURI: "https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>/oauth/callback"  issuerURI: "https://accounts.google.com"  uri: "https://accounts.google.com/o/oauth2/v2/auth"  tokenURI: "https://oauth2.googleapis.com/token"  jwksURI: "https://www.googleapis.com/oauth2/v3/certs"  userInfoURI: "https://openidconnect.googleapis.com/v1/userinfo"  logoutURI: "https://accounts.google.com/Logout"
```

> Google's logout signs the user out of **all** Google services, and because it does not support the OIDC end-session endpoint it will not redirect back to the platform UI afterwards.

---

## Reference in the platform instance[​](./index.md#reference-in-the-platform-instance "Direct link to Reference in the platform instance")

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  oauth:    name: kaleidoplatform-oauth
```

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

Proceed to [Platform installation](../../../installation/overview/index.md).
