---
title: "Platform endpoint URLs"
source: https://docs.kaleido.io/platform/using-the-platform/developers/endpoints
scraped_at: 2026-07-23T15:54:22.623Z
---

# Platform endpoint URLs

All resources in the Kaleido platform are managed through the main platform API or an API endpoint for the service that manages a particular resource.

The hostname for those APIs is in the following format:

`[ACCOUNT_NAME].[INSTANCE_SUBDOMAIN]`

> See [Instances](../../../kaleido-platform/key-concepts/instances/index.md) for details on how they relate to platform endpoints.

### Example URLs[​](./index.md#example-urls "Direct link to Example URLs")

- Platform API REST endpoint:
`https://account1.kaleidoplatform.us0.kaleido.com/api/v1`
- Key manager service REST endpoint:
`https://account1.kaleidoplatform.us0.kaleido.com/endpoint/dev-env/keys/rest`
- FireFly service websocket endpoint:
`wss://account1.kaleidoplatform.us0.kaleido.com/endpoint/dev-env/firefly/rest`
- Blockchain service REST endpoint (with dedicated hostname):
`https://besu-block-indexer.kaleidoplatform.us0.kaleido.com/rest`

> See [Platform API](../../../kaleido-platform/apigateway/index.md#platform-api) and [Service Endpoints](../../../kaleido-platform/apigateway/index.md#service-endpoints) for further details on platform endpoints.
