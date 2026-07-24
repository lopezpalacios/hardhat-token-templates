---
title: "Keycloak / Generic OIDC"
source: https://docs.kaleido.io/software/administration/security/oidc/keycloak
scraped_at: 2026-07-24T12:51:55.240Z
---

# Keycloak / Generic OIDC

Configure Keycloak or any OIDC-compatible identity provider for your Kaleido Platform instance.

---

## Using Keycloak from infrastructure guides[​](./index.md#using-keycloak-from-infrastructure-guides "Direct link to Using Keycloak from infrastructure guides")

If you deployed Keycloak using the [1. Infrastructure prerequisites](../../../infrastructure/overview/index.md) guides, the OAuth secret was automatically created. Your `Instance` should reference:

```
apiVersion: platform.kaleido.io/v1alpha1kind: Instancemetadata:  name: kaleidoplatformspec:  oauth:    name: kaleidoplatform-oauth
```

---

## Using a custom Keycloak instance[​](./index.md#using-a-custom-keycloak-instance "Direct link to Using a custom Keycloak instance")

See [Keycloak Server Administration Guide](https://www.keycloak.org/docs/latest/server_admin/) to configure a client.

### Required client settings[​](./index.md#required-client-settings "Direct link to Required client settings")

| Setting | Value |
| --- | --- |
| Client Protocol | `openid-connect` |
| Access Type | `confidential` |
| Valid Redirect URIs | `https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>/oauth/callback`, `https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>/oauth/postlogout*` |
| Web Origins | `https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>` |

### Create Kaleido Platform secret[​](./index.md#create-kaleido-platform-secret "Direct link to Create Kaleido Platform secret")

```
apiVersion: v1kind: Secretmetadata:  name: kaleidoplatform-oauth  namespace: ${NAMESPACE}stringData:  clientID: "kaleido-platform"  secret: "<CLIENT_SECRET>"  redirectURI: "https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>/oauth/callback"  oidcConfigURL: "https://<KEYCLOAK_HOST>/realms/<REALM>/.well-known/openid-configuration"
```

> **Istio deployments**: If you are using [Istio as a service mesh](../../tls-certificates/istio-service-mesh/index.md), the `tokenURI` must use the internal cluster DNS name of Keycloak (e.g., `http://keycloak.<KEYCLOAK_NAMESPACE>.svc.cluster.local:8080/realms/<REALM>/protocol/openid-connect/token`) rather than the external hostname. The platform exchanges tokens server-side within the cluster, so this traffic should not be routed through the Istio Gateway. Use [manual endpoint configuration](./index.md#option-2-manual-endpoint-configuration) below instead of `oidcConfigURL` so you can set `tokenURI` separately.

---

## Using a generic OIDC provider[​](./index.md#using-a-generic-oidc-provider "Direct link to Using a generic OIDC provider")

### Option 1: OIDC discovery (recommended)[​](./index.md#option-1-oidc-discovery-recommended "Direct link to Option 1: OIDC discovery (recommended)")

```
apiVersion: v1kind: Secretmetadata:  name: kaleidoplatform-oauth  namespace: ${NAMESPACE}stringData:  clientID: "<CLIENT_ID>"  secret: "<CLIENT_SECRET>"  redirectURI: "https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>/oauth/callback"  oidcConfigURL: "<OIDC_DISCOVERY_URL>"
```

### Option 2: Manual endpoint configuration[​](./index.md#option-2-manual-endpoint-configuration "Direct link to Option 2: Manual endpoint configuration")

If your provider doesn't support OIDC discovery, or you need to override individual endpoints (e.g., setting an internal `tokenURI` for [Istio deployments](../../tls-certificates/istio-service-mesh/index.md)):

```
apiVersion: v1kind: Secretmetadata:  name: kaleidoplatform-oauth  namespace: ${NAMESPACE}stringData:  clientID: "<CLIENT_ID>"  secret: "<CLIENT_SECRET>"  redirectURI: "https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>/oauth/callback"  jwksURI: "<JWKS_URL>"  uri: "<AUTHORIZATION_URL>"  issuerURI: "<ISSUER_URL>"  tokenURI: "<TOKEN_URL>"  logoutURI: "<LOGOUT_URL>"
```

> **Istio deployments**: Set `tokenURI` to the internal cluster DNS address of the identity provider (e.g., `http://keycloak.<NAMESPACE>.svc.cluster.local:8080/...`). The remaining URIs (`jwksURI`, `uri`, `issuerURI`, `logoutURI`) should use the external hostname since they are accessed by the browser.

### Private CA certificates[​](./index.md#private-ca-certificates "Direct link to Private CA certificates")

If your oidc provider usea a private CA certificate you will additionally need to provide the valid CA certificate for client side TLS validation:

```
apiVersion: v1kind: Secretmetadata:  name: kaleidoplatform-oauth  namespace: ${NAMESPACE}stringData:  clientID: "<CLIENT_ID>"  secret: "<CLIENT_SECRET>"  redirectURI: "https://idp1.kaleidoplatform.<CLUSTER_DOMAIN>/oauth/callback"  oidcConfigURL: "<OIDC_DISCOVERY_URL>"  caCertificate: |    -----BEGIN CERTIFICATE-----    *** multi line base64 encoded certificate data ***    -----END CERTIFICATE-----
```

### Required OAuth scopes[​](./index.md#required-oauth-scopes "Direct link to Required OAuth scopes")

Ensure your client is configured with: `openid`, `profile`, `email`

---

## Reference in platform instance[​](./index.md#reference-in-platform-instance "Direct link to Reference in platform instance")

Reference the OAuth secret name in your `Instance` spec. Use the name matching your setup:

```
# In your kaleidoplatform.yaml Instance manifestspec:  oauth:    name: kaleidoplatform-oauth  # Keycloak (infrastructure guides or custom)
```

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

Proceed to [3. Platform installation](../../../installation/overview/index.md).
