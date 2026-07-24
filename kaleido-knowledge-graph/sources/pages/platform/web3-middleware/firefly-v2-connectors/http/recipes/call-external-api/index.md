---
title: "External API via workflow"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/http/recipes/call-external-api
scraped_at: 2026-07-23T15:55:26.417Z
---

# External API via workflow

Use the [`request`](../../reference/handlers/http_request/index.md) action to call a third-party API from a workflow stage. The stage's `inputMap` is JSONata over `{ state, constants, transaction }`, so it shapes the request from workflow state, including other connectors' stage outputs. `responseMapping` then classifies and reshapes the response.

This recipe covers a single straightforward call. Two related recipes go further:

- [Polling an async API](../polling-async/index.md) submits a job, then polls with `wait`.
- [Routing errors](../routing-errors/index.md) uses `errorMap` to retry or transition on specific status codes.

### A basic call[​](./index.md#a-basic-call "Direct link to A basic call")

```
stages:  - description: |      Capture the payment with the provider.    name: capture-payment    handler: http    type: pending    inputMap:      jsonata: |        {            "action": "request",            "request": {                "method": "POST",                "path": "/v2/payments/" & state.input.orderId & "/capture",                "headers": { "x-api-version": "2024-10-01" },                "body": {                    "amount": state.input.amount,                    "currency": "USD",                    "idempotencyKey": "capture-" & state.input.orderId                },                "responseMapping": {                    "200": { "transform": "{ \"captureId\": body.id, \"capturedAt\": body.captured_at }" }                }            },            "nextStage": "record-capture",            "failureStage": "failed",            "outputPath": "/capture"        }
```

The `inputMap` computes the path and body directly from workflow state. There is no extra templating layer.

The `200` rule runs its `transform` and writes `{ "captureId": ..., "capturedAt": ... }` to `/capture/result`. The raw response is always kept at `/capture/response`, so the status code and headers stay available alongside the shaped value. The stage then transitions to `nextStage`, `record-capture`.

You usually only need rules for the responses you reshape. The defaults cover the rest: a `2xx` is `success`, a `5xx` retries, and a `4xx` is a terminal error routed to `failureStage`. [Routing errors](../routing-errors/index.md) shows how to override that per status code.

### Reshaping inputs from other stages[​](./index.md#reshaping-inputs-from-other-stages "Direct link to Reshaping inputs from other stages")

When the request data was produced by other connectors' stages, shape the API's body in the `inputMap`. It is JSONata over the full workflow state, so the mapping into the API's schema lives there:

```
inputMap:      jsonata: |        {            "action": "request",            "request": {                "method": "POST",                "path": "/api/travel-rule/transfers",                "body": {                    "originator": state.signer.publicIdentifiers[0].value,                    "txHash": state.confirmations.txHash,                    "valueWei": state.input.transaction.value                }            },            "nextStage": "notify-complete",            "failureStage": "failed",            "outputPath": "/travelRule"        }
```

### Idempotency[​](./index.md#idempotency "Direct link to Idempotency")

A stage may execute more than once after retries or redelivery, so make the call idempotent at the API level where possible. The `idempotencyKey` body field above does this. When the provider signals a replay with a `409`, route it forward instead of failing. See [idempotency conflicts](../routing-errors/index.md#idempotency-conflicts-409-routed-forward).

Every stage's output has the shape `{ "response": { "statusCode", "headers", "body" }, "result": <transform> }`. A transform's value is read from `<outputPath>/result`, while the raw response stays at `<outputPath>/response`.
