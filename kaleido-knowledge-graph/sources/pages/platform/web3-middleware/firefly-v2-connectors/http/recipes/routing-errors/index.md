---
title: "Routing errors"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/http/recipes/routing-errors
scraped_at: 2026-07-23T15:55:28.048Z
---

# Routing errors

A non-`2xx` response is an `error` by default. Whether that error retries or is terminal comes from the status class. A transient class retries, and everything else transitions to the stage's `failureStage`. The transient class is `408`, `429`, and any `5xx`, plus network errors and timeouts.

The stage's `errorMap` overrides this per status code, and it can route an error to any stage, not only a failure stage. Each rule matches the HTTP status as the error code (`codeRegex`), the error data (`dataRegex`), or the message (`messageRegex`). The first matching rule wins. `handling: retry` keeps retrying in the current stage. `handling: transition` moves to `stage`. The connector writes `/error`, `/errorCode`, and `/errorData` for every error, so the response data stays available wherever it is routed.

### `5xx`: retried by default[​](./index.md#5xx-retried-by-default "Direct link to 5xx-retried-by-default")

No configuration is needed. A `503` or `500` is a transient class, so the engine retries the stage on its backoff. Transport-level retry covers only `429`, so a `5xx` reaches the response mapping rather than being retried at the connection. Add an `errorMap` for a `5xx` only when you want to change that, for example to stop retrying and transition to a failure stage.

### `404`: retry a not-ready resource[​](./index.md#404-retry-a-not-ready-resource "Direct link to 404-retry-a-not-ready-resource")

A `404` is terminal by default. When it means "not created yet" because of eventual consistency after a write, make it retry:

```
"errorMap": [    { "codeRegex": "404", "handling": "retry" }]
```

The engine re-invokes the stage on its backoff until the resource appears, or until the stage's max-failures threshold is reached.

### `403`: transition to a rejection stage[​](./index.md#403-transition-to-a-rejection-stage "Direct link to 403-transition-to-a-rejection-stage")

A `403` is terminal by default and would go to `failureStage`. Route it to a specific stage instead:

```
"failureStage": "failed","errorMap": [    { "codeRegex": "403", "handling": "transition", "stage": "rejected" }]
```

### Idempotency conflicts: `409` routed forward[​](./index.md#idempotency-conflicts-409-routed-forward "Direct link to idempotency-conflicts-409-routed-forward")

A stage may execute more than once after retries or redelivery. When the provider signals a replay with a `409` because the work is already done, converge forward to the recording stage rather than failing. A `transition` can target any stage, not just a failure one:

```
"nextStage": "record-capture","errorMap": [    { "codeRegex": "409", "handling": "transition", "stage": "record-capture" }]
```

Combined with an `idempotencyKey` on the request body, this makes replays safe. The first attempt records the capture via `nextStage`, and a replayed `409` converges to the same recording stage.

### Putting it together[​](./index.md#putting-it-together "Direct link to Putting it together")

```
"nextStage": "record-capture","failureStage": "failed","errorMap": [    { "codeRegex": "404", "handling": "retry" },    { "codeRegex": "409", "handling": "transition", "stage": "record-capture" },    { "codeRegex": "403", "handling": "transition", "stage": "rejected" }]
```

Rules are evaluated in order, and the first match wins. Anything not matched falls back to the default. Transient classes retry, and other codes go to `failureStage`.
