---
title: "Introduction"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/http
scraped_at: 2026-07-23T15:55:25.652Z
---

# Introduction

The HTTP connector allows you to:

1. Connect any HTTP endpoint into your workflows, to query data, or perform actions
2. Stream events to a HTTP endpoint directly from event streams (webhooks)

Each HTTP connector is configured with one backend configuration: A HTTP endpoint with managed authentication, an optional custom TLS configuration, and tuning.

## Overview[​](./index.md#overview "Direct link to Overview")

The HTTP connector plugs into the workflow engine as a provider, exposing two handlers:

- **Transaction handler** - with a [`request`](reference/handlers/http_request/index.md) action that invokes a HTTP API from a workflow stage.
- **Event processor** - with a [`httpBatch`](./reference/event-processor/index.md) event processor that delivers stream event batches to your HTTP backend.

[![HTTP connector architecture](../../../../../assets/docs.kaleido.io/platform/assets/images/http_connector_architecture.drawio-8d6e576349675a29bb2182f7a8194869.svg)](https://docs.kaleido.io/platform/assets/files/http_connector_architecture.drawio-8d6e576349675a29bb2182f7a8194869.svg/)

Each HTTP Connector service instance should connect to a single backend, particularly if you have authentication configuration, or custom network transport security (TLS or Mutual TLS)

Authentication is part of the configuration, with options for HTTP basic auth, a static bearer token, mutual TLS, and OAuth 2.0 client credentials that are automatically refreshed and managed for you.

Workflows and event streams are bound to the HTTP Connector, and never see credentials. See [configuration](./configuration/index.md) section for reference on configuring transport security and authentication.

## Transaction handler: Workflow actions[​](./index.md#transaction-handler-workflow-actions "Direct link to Transaction handler: Workflow actions")

A workflow stage invokes the [`request`](reference/handlers/http_request/index.md) action with a request shaped from the transaction's state. The `inputMap` builds the HTTP method, path and body to pass to the HTTP backend.

A `responseMapping` can be used to classify the response based on the HTTP status code and response body, and optionally transform the data before it is stored into the transaction state.

See the [`request` handler reference](reference/handlers/http_request/index.md) for the configuration schema to add to your workflows.

See the [recipes](./recipes/call-external-api/index.md) for examples demonstrating common use in workflows to make requests against HTTP endpoints.

## Event processor: Webhooks[​](./index.md#event-processor-webhooks "Direct link to Event processor: Webhooks")

When you configure an event stream to use the HTTP Connector `httpBatch` event processor, the events are passed efficiently to your HTTP backend in batches for processing.

You can use a transform on each individual JSON event payload. The events are then passed to the HTTP backend as a JSON array that must be accepted or rejected as a single batch.

A `2xx` HTTP response code from the backend acknowledges the batch and advances the stream checkpoint. Anything else request redelivery, which is managed with backoff retry.

> Delivery is at-least-once, so the receiving endpoint must be idempotent.

Every event carries an `idempotencyKey` foro deduplication of events.

See the [event processor](./reference/event-processor/index.md) reference for the batch format and stream setup.

See the [recipes](./recipes/webhook-events/index.md) for a webhook example event stream configuration.

## Error handling[​](./index.md#error-handling "Direct link to Error handling")

Failures are handled in two layers:

1. Synchronously within the HTTP Connector as part of the workflow action, or event processor
2. Asynchronously within the workflow engine, per the standard mechanism applied to all workflow actions and event streams

By default only a `429` status code are retried synchronously in-line with processing (1), and all other errors are retried asynchronously (2). You can control this with the `retry` configuration, to include other status codes in the synchronous retry.

> Use caution when including errors in synchronous retry particularly in workflows, as you block processing of the whole executor while performing synchronous retry.

This is the backend's own [retry configuration](./configuration/index.md#in-line-retry-configretry), separate from the workflow engine's stage retry. A `5xx` is deliberately not retried here, so the response mapping sees it and decides. For OAuth backends, a `401` triggers a one-time forced token refresh and retry. That recovers from a revoked or expired token without failing the stage.

Whatever survives is classified by status. A `2xx` succeeds. A non-`2xx` is an error. Transient classes (`408`, `429`, `5xx`) and network errors are retried by the engine on its own stage backoff. Anything else is terminal and routes to a failure stage. The stage's `responseMapping` classifies each response, and its `errorMap` can override the result by status code or response body to keep retrying, route to a failure stage, or converge forward. The [handler reference](reference/handlers/http_request/index.md#response-handling) covers the classification and the [routing errors recipe](./recipes/routing-errors/index.md) shows the common patterns.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- [Configuration](./configuration/index.md) — Backend URL, authentication, TLS, retry, throttling
- [Handler reference](reference/handlers/http_request/index.md) — The `request` transaction handler action
- [Event processor](./reference/event-processor/index.md) — Routing event streams to the backend, and the batch format
- [Recipes](./recipes/call-external-api/index.md) — Worked examples
