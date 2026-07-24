---
title: "Configuration"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/http/configuration
scraped_at: 2026-07-23T15:55:25.659Z
---

# Configuration

Create and configure an HTTP connector service through the platform API. This assumes the workflow engine is already running.

## Creating the service[​](./index.md#creating-the-service "Direct link to Creating the service")

Create an HTTP connector service by calling the platform services API:

**`POST /api/v1/environments/{envId}/services`**

```
{  "type": "HttpConnectorService",  "name": "httpconnect",  "runtime": { "id": "{runtimeId}" },  "config": {    "url": "https://api.example.com/api/v1/ingest",    "headers": {      "x-routing-key": "blockchain-events"    },    "requestTimeout": "30s",    "retry": {      "enabled": true,      "count": 5    },    "oauth": {      "enabled": true,      "tokenURL": "https://idp.example.com/realms/main/protocol/openid-connect/token",      "authType": "client_secret_basic",      "scopes": ["api.write"],      "clientId": "my-client-id",      "clientSecret": { "credSetRef": "oauthSecret" }    }  },  "credSets": {    "oauthSecret": {      "type": "key",      "key": {        "value": "my-client-secret"      }    }  }}
```

The `config` object owns the single backend connection. That covers the URL, authentication, TLS, retry, throttling, and timeouts. Streams and workflows reference the service only by its handler names. Credentials never appear in stream or workflow definitions.

## Config reference[​](./index.md#config-reference "Direct link to Config reference")

### Root configuration (`config`)[​](./index.md#root-configuration-config "Direct link to root-configuration-config")

| Field | Type | Description | Required | Default |
| --- | --- | --- | --- | --- |
| `url` | `string` | Default URL for requests. Workflows and event transforms can supply a path relative to this, or replace it entirely with a full URL (including a protocol prefix such as `https://`) | Yes | — |
| `headers` | `object` | Static headers added to every request | No | — |
| `auth` | `object` | HTTP basic auth: `{ "credSetRef": "<name>" }` referencing a `basic_auth` credential set | No | — |
| `tls` | `object` | TLS settings for the backend connection (see below) | No | disabled |
| `oauth` | `object` | OAuth 2.0 client-credentials injection (see below) | No | disabled |
| `requestTimeout` | `string` | Per-request timeout (duration) | No | `"30s"` |
| `connectionTimeout` | `string` | TCP connect timeout (duration) | No | `"30s"` |
| `retry` | `object` | HTTP-level retry settings (see below) | No | enabled |

> For a static bearer token, set an `Authorization` header in `headers`. A static `Authorization` header (or `auth` basic auth) and `oauth` are mutually exclusive. Setting both leaves the service **pending**. The connector rejects the combination at startup and never becomes ready.

### TLS client configuration (`config.tls`)[​](./index.md#tls-client-configuration-configtls "Direct link to tls-client-configuration-configtls")

TLS to the backend uses X.509 file references. Each field is a `fileRef` to a file in a named file set, in the form `#<fileSet>.<file>` (see the [examples](./index.md#examples)).

| Field | Type | Description |
| --- | --- | --- |
| `ca` | `object` | CA certificate for verifying the backend. `{ "fileRef": "#<fileSet>.<file>" }` |
| `cert` | `object` | Client certificate (for mTLS to the backend). `{ "fileRef": "#<fileSet>.<file>" }` |
| `key` | `object` | Client private key (for mTLS to the backend). `{ "fileRef": "#<fileSet>.<file>" }` |

Supply only `ca` for a backend with a private CA; supply all three for mutual TLS.

### OAuth client authentication (`config.oauth`)[​](./index.md#oauth-client-authentication-configoauth "Direct link to oauth-client-authentication-configoauth")

When enabled, the connector runs the OAuth 2.0 **client credentials** grant against `tokenURL`, caches the token, and injects `Authorization: Bearer <token>` into every backend request. It refreshes the token ahead of expiry (see [`config.oauth.cache`](./index.md#oauth-token-caching-configoauthcache)). A backend `401` triggers a one-time forced refresh and retry, the safety net for a revoked or unexpectedly-expired token. The same token serves both event-batch deliveries and `request` actions.

| Field | Type | Description | Default |
| --- | --- | --- | --- |
| `enabled` | `boolean` | Enable OAuth 2.0 client-credential injection | `false` |
| `tokenURL` | `string` | Token endpoint of the identity provider | — |
| `authType` | `string` | Client authentication method: `"client_secret_basic"`, `"client_secret_post"`, or `"tls_client_auth"` | `"client_secret_basic"` |
| `scopes` | `string[]` | Scopes to request | — |
| `clientId` | `string` | OAuth client identifier. Public (not a secret), and required for every grant type | — |
| `clientSecret` | `object` | The client secret for `client_secret_basic` / `client_secret_post` grants: `{ "credSetRef": "<name>" }` referencing a `key` credential set whose `value` is the secret. Omit for `tls_client_auth` | — |
| `tls` | `object` | TLS settings for the **token endpoint** connection, same shape as `config.tls`. For `tls_client_auth`, the `cert`/`key` here are the OAuth client credential | — |
| `cache` | `object` | Access-token cache tuning (see below) | defaults |

The `authType` values are the standard OAuth / [RFC 8705](https://www.rfc-editor.org/rfc/rfc8705) method names and are kept verbatim:

| `authType` | Credential | How it is presented |
| --- | --- | --- |
| `client_secret_basic` | client ID + secret | HTTP basic auth on the token request |
| `client_secret_post` | client ID + secret | Form fields in the token request body |
| `tls_client_auth` | X.509 client certificate | Mutual TLS on the token endpoint connection (`oauth.tls.cert`/`key`), with `clientId` in the request body |

### OAuth token caching (`config.oauth.cache`)[​](./index.md#oauth-token-caching-configoauthcache "Direct link to oauth-token-caching-configoauthcache")

The token is cached and refreshed **ahead of expiry** so backend requests never block on a fetch. Expiry is treated as opaque. The connector relies on the token endpoint's `expires_in` rather than inspecting the token. Two knobs tune this:

| Field | Type | Description | Default |
| --- | --- | --- | --- |
| `ttl` | `string` | Maximum cache lifetime before refresh, capped by the token's own `expires_in` (duration) | `"1h"` |
| `refreshAhead` | `string` | How far before the effective expiry to refresh; automatically widened to a third of the lifetime when that is larger (duration) | `"5m"` |

The **effective lifetime** is the smaller of `ttl` and the token's `expires_in`. The token refreshes once within `refreshAhead` of that expiry, but never with less than a third of its lifetime remaining. So it is always refreshed by two-thirds of the way through. For example, with `ttl: 1h` and `refreshAhead: 30s`, a token living 15m refreshes at 10m.

> **If the token endpoint omits `expires_in`** the connector has no lifetime signal and falls back to `ttl` alone. Set `ttl` at or just below the token's real lifetime so it refreshes before expiring; otherwise the only recovery is the forced refresh on a backend `401`.

### In-line retry (`config.retry`)[​](./index.md#in-line-retry-configretry "Direct link to in-line-retry-configretry")

This is **HTTP-level** retry, distinct from the workflow engine's own stage retry. It is enabled by default but scoped to rate limiting. Only a `429` is retried here, smoothing over a momentary rate limit before the response mapping classifies the result. Everything else is left to the response mapping and the engine's stage retry, including `5xx` and network errors. A network error produces no response, so this transport-level retry never fires on it; the connector surfaces it to the engine, which retries the stage on its own backoff.

| Field | Type | Description | Default |
| --- | --- | --- | --- |
| `enabled` | `boolean` | Retry failed requests with exponential backoff | `true` |
| `count` | `int` | Maximum retries per request | `5` |
| `initWaitTime` | `string` | Initial backoff (duration) | `"250ms"` |
| `maxWaitTime` | `string` | Maximum backoff (duration) | `"30s"` |
| `errorStatusCodeRegex` | `string` | Only retry response status codes matching this regular expression. A network error produces no response, so it is not retried here; it surfaces to the engine's stage retry | `"^(429)"` |

These retries are transport-level and block the single in-flight delivery while they run. Once they are exhausted, the batch or `request` fails back to the workflow engine, which applies its own redelivery / stage-retry on top.

### Request throttling (`config.throttle`)[​](./index.md#request-throttling-configthrottle "Direct link to request-throttling-configthrottle")

A service-level rate limit toward the backend, shared across event-batch deliveries and `request` actions. It is not configurable per transaction-handler invocation.

| Field | Type | Description | Default |
| --- | --- | --- | --- |
| `requestsPerSecond` | `int` | Sustained request rate limit toward the backend | disabled |
| `burst` | `int` | Burst allowance above the sustained rate | — |

## Updating the service[​](./index.md#updating-the-service "Direct link to Updating the service")

Update an existing service's configuration:

**`PUT /api/v1/environments/{envId}/services/{serviceId}`**

The request body is the same shape as the create call. Fields not provided are left unchanged.

## Examples[​](./index.md#examples "Direct link to Examples")

### Minimal (no auth)[​](./index.md#minimal-no-auth "Direct link to Minimal (no auth)")

```
{  "type": "HttpConnectorService",  "name": "httpconnect",  "runtime": { "id": "{runtimeId}" },  "config": {    "url": "https://internal-api.example.com/events"  }}
```

### Mutual TLS to the backend[​](./index.md#mutual-tls-to-the-backend "Direct link to Mutual TLS to the backend")

```
{  "type": "HttpConnectorService",  "name": "httpconnect",  "runtime": { "id": "{runtimeId}" },  "config": {    "url": "https://partner-api.example.com/v2/ingest",    "tls": {      "ca":   { "fileRef": "#backendTls.ca" },      "cert": { "fileRef": "#backendTls.cert" },      "key":  { "fileRef": "#backendTls.key" }    }  },  "fileSets": {    "backendTls": {      "name": "backendTls",      "files": {        "ca":   { "type": "pem", "data": { "text": "-----BEGIN CERTIFICATE-----\n...\n-----END CERTIFICATE-----" } },        "cert": { "type": "pem", "data": { "text": "-----BEGIN CERTIFICATE-----\n...\n-----END CERTIFICATE-----" } },        "key":  { "type": "pem", "data": { "text": "-----BEGIN RSA PRIVATE KEY-----\n...\n-----END RSA PRIVATE KEY-----" } }      }    }  }}
```

### OAuth 2.0 with an mTLS client grant[​](./index.md#oauth-20-with-an-mtls-client-grant "Direct link to OAuth 2.0 with an mTLS client grant")

The OAuth client authenticates to the token endpoint with a client certificate instead of a secret. This is `tls_client_auth`, the mutual-TLS method from [RFC 8705](https://www.rfc-editor.org/rfc/rfc8705). The `oauth.tls` certificate is presented during the handshake and `clientId` is sent in the request body. No secret is involved.

```
{  "type": "HttpConnectorService",  "name": "httpconnect",  "runtime": { "id": "{runtimeId}" },  "config": {    "url": "https://api.example.com/v1/ingest",    "oauth": {      "enabled": true,      "tokenURL": "https://idp.example.com/oauth2/token",      "authType": "tls_client_auth",      "clientId": "httpconnect-prod",      "scopes": ["ingest"],      "tls": {        "ca":   { "fileRef": "#oauthTls.ca" },        "cert": { "fileRef": "#oauthTls.cert" },        "key":  { "fileRef": "#oauthTls.key" }      }    }  },  "fileSets": {    "oauthTls": {      "name": "oauthTls",      "files": {        "ca":   { "type": "pem", "data": { "text": "..." } },        "cert": { "type": "pem", "data": { "text": "..." } },        "key":  { "type": "pem", "data": { "text": "..." } }      }    }  }}
```
