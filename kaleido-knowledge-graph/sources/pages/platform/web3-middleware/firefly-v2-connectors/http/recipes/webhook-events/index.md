---
title: "Webhook event delivery"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/http/recipes/webhook-events
scraped_at: 2026-07-23T15:55:27.220Z
---

# Webhook event delivery

Deliver on-chain events to an external webhook endpoint, with OAuth 2.0 client-credential authentication handled entirely by the connector. The receiving system needs nothing but an HTTPS endpoint that accepts a JSON array and deduplicates on `idempotencyKey`.

### Service configuration[​](./index.md#service-configuration "Direct link to Service configuration")

The HTTP Connector service owns the webhook URL and credentials ([full reference](../../configuration/index.md)):

**`POST /api/v1/environments/{envId}/services`**

```
{  "type": "HttpConnectorService",  "name": "webhook-out",  "runtime": { "id": "${RUNTIME_ID}" },  "config": {    "url": "https://partner.example.com/hooks/chain-events",    "requestTimeout": "15s",    "retry": { "enabled": true, "count": 3 },    "oauth": {      "enabled": true,      "tokenURL": "https://idp.partner.example.com/oauth2/token",      "authType": "client_secret_basic",      "scopes": ["hooks.write"],      "clientId": "kaleido-hooks",      "clientSecret": { "credSetRef": "partnerOAuth" }    }  },  "credSets": {    "partnerOAuth": {      "type": "key",      "key": { "value": "${CLIENT_SECRET}" }    }  }}
```

### Stream API example[​](./index.md#stream-api-example "Direct link to Stream API example")

Route decoded smart contract events to the connector's `httpBatch` handler:

**`PUT /endpoint/{envId}/{wfeSvcId}/rest/api/v1/streams/transfer-webhook`**

```
{  "name": "transfer-webhook",  "eventSource": {    "type": "handler",    "handler": {      "name": "evmTransactions",      "provider": "${EVMCONNECTOR_SERVICE_ID}",      "config": {        "fromBlock": "latest",        "requiredConfirmations": 3,        "abi": [{          "type": "event",          "name": "Transfer",          "inputs": [            { "name": "from", "type": "address", "indexed": true },            { "name": "to", "type": "address", "indexed": true },            { "name": "value", "type": "uint256", "indexed": false }          ]        }],        "logFilters": [{ "eventSignatures": ["Transfer(address,address,uint256)"] }]      }    }  },  "eventProcessor": {    "type": "handler",    "handler": {      "name": "httpBatch",      "provider": "${HTTPCONNECTOR_SERVICE_ID}"    }  },  "started": true}
```

### What the webhook receives[​](./index.md#what-the-webhook-receives "Direct link to What the webhook receives")

Each delivery is one `POST` containing the batch as a JSON array, with a fresh `Authorization: Bearer <token>` injected by the connector and an `X-Firefly-Request-ID` header for correlation:

```
[  {    "idempotencyKey": "evm/3333/block/2274/0x49c4.../tx/0/0xe924...",    "topic": "evm.3333.transactions.0xe924...",    "data": { "decodedEvents": [ { "signature": "Transfer(address,address,uint256)", "data": { "from": "0x...", "to": "0x...", "value": "100" } } ] }  }]
```

Respond `2xx` to acknowledge. Anything else, or a dropped connection, causes redelivery of the whole batch. Deduplicate on `idempotencyKey`.

To slim the payload down before delivery, add a [transform](../../../../workflowengine/event-streams/index.md#transform) to the stream. The JSONata mapping runs in the workflow engine before the connector ever sees the events.
