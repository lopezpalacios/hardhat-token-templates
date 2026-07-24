---
title: "API Key Authentication"
source: https://docs.kaleido.io/baas/developers/automation/api-keys
scraped_at: 2026-07-24T12:48:59.054Z
---

# API Key Authentication

The Kaleido administrative APIs are secured by generated API Keys:

- Scoped to a single user acting on behalf of a single Kaleido Organization
- Revoked immediately by deleting the key
- Contain an identifying prefix, and a secret part (after the `-`)
- Secret part is never stored in Kaleido - we keep additional data to verify the keys on each call

> See [APIs & Authentication](../../../using-kaleido/apis/index.md) for details on the difference between administrative and runtime APIs

## Generating API Keys[​](./index.md#generating-api-keys "Direct link to Generating API Keys")

Use the Kaleido console to generate a new API Key, or delete/revoke an existing API Key.

- Login to the console UI
- Click the user icon in the lower left corner
- Click "Profile Settings"
- Use the "API Keys" tab to generate new keys and delete/revoke existing key(s).

![API Keys](../../../../../assets/docs.kaleido.io/baas/assets/images/api_keys_list-0b7bbdf38978d53a4b1ad906cdcbac57.png)

## Sending as a Bearer Token[​](./index.md#sending-as-a-bearer-token "Direct link to Sending as a Bearer Token")

When making an API call, supply the API Key as a Bearer token in the Authorization header:

```
Authorization: Bearer u0jdy2b10s-o8wij8/v9u73rRoRoelHmU2SdZKhtusPsfCNHSvTLBE=
```

For example in curl:

```
APIKEY=u0jdy2b10s-o8wij8/v9u73rRoRoelHmU2SdZKhtusPsfCNHSvTLBE=curl -H "Authorization: Bearer $APIKEY" https://console.kaleido.io/api/v1/orgs
```
