---
title: "request"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/http/reference/handlers/http_request
scraped_at: 2026-07-23T15:55:28.774Z
---

# request

This action calls an HTTP API from a workflow stage, shaping the request from workflow state and mapping the response back into the workflow.

It integrates existing third-party APIs (compliance screening, pricing oracles, travel-rule messaging, internal line-of-business systems) into flows that also drive other connectors' actions. The stage's `inputMap` (JSONata over workflow state, including other connectors' stage outputs) builds the request and `responseMapping` classifies each response into an outcome (`success`, `wait`, `error`) and optionally reshapes its data (JSONata, like [workflow engine stream transforms](../../../../../workflowengine/event-streams/index.md#transform)).

Everything about a request is supplied in the stage input at invocation time. The connection itself comes from the [service configuration](../../../configuration/index.md). A request invocation may override the URL or path while reusing those connection settings.

The action is currently **JSON-only**: it sends `Accept: application/json` by default (override via a `headers` entry), parses JSON response bodies into navigable values for `responseMapping`, and treats a `2xx` whose body is not JSON as a retryable error. Empty bodies are allowed.

Handler: `http`

Action: `request`

Invocation mode: `PARALLEL` - Each request is evaluated independently. Invocations within the same action are executed concurrently.

### Input[​](./index.md#input "Direct link to Input")

| Field Name | Description | Type |
| --- | --- | --- |
| `action` | `request` | `string` |
| `request` | The request specification (see below) | [`RequestInput`](./index.md#requestinput) |
| `outputPath` | The location to write output to on success | `string` |
| `nextStage` | The stage to transition to on success | `string` |
| `failureStage` | The stage to transition to on a hard failure | `string` |
| `errorMap` | Customization of failure handling | [`ErrorMapEntry\[\]`](index.md#errormapentry) |

Additional fields may be placed on the input by the `inputMap`. They are ignored by the connector.

**RequestInput**

| Field Name | Description | Type |
| --- | --- | --- |
| `method` | HTTP method: `GET`, `POST`, `PUT`, `PATCH`, or `DELETE` | `string` |
| `path` | Path appended to the backend base URL | `string` |
| `url` | Full URL override, replacing the backend base URL + `path` for this invocation. The backend's connection settings (auth, TLS, OAuth, retry, throttle) still apply | `string` |
| `headers` | Additional request headers for this invocation | `object` |
| `query` | Query parameters | `object` |
| `body` | The JSON request body, built by the `inputMap` from workflow state and sent as-is (`Content-Type: application/json`). Omit for body-less requests such as `GET` | `any` |
| `requestTimeout` | Override of the backend's per-request timeout for this invocation (duration) | `string` |
| `responseMapping` | How responses map back into the workflow, keyed by status code. Each value is a single [`ResponseRule`](./index.md#responserule) or an array of them (see below) | `map[string]`[`ResponseRule`](./index.md#responserule) \| [`ResponseRule[]`](./index.md#responserule) |

**ResponseRule**

The keys of `responseMapping` are matched against the response status code. A key is an exact code (`"200"`, `"404"`), a status class (`"2xx"`, `"4xx"`, `"5xx"`), or `"default"`. The most specific match wins (exact, then class, then default).

A matched entry's value is **either a single object or an array of objects**. With an array, each is tried in order and the first whose `condition` is empty or evaluates `true` is applied. A conditionless object is the catch-all and belongs last. This lets you branch on the **body**, not just the status code (e.g. an API that always returns `200` with a `status` field).

A rule classifies the response into one of three outcomes via `outcome`. The connector then hands the engine the corresponding signal and lets the **stage** route it (`nextStage`, `failureStage`, `errorMap`). A rule never names a destination stage itself. There is no `retry` outcome. Whether a failure retries is decided by the status class and the stage's `errorMap` (see [Response handling](./index.md#response-handling)).

> **A condition that doesn't match falls through to the [status default](./index.md#response-handling), never to `wait`.** If a status entry matches but no rule's `condition` fires, and there is no conditionless catch-all, the response is classified by the default table below, exactly as if no entry were given. The trap is success codes. A lone conditioned rule on a `2xx` that doesn't match classifies as `success` and advances to `nextStage`. A stage only waits when you say `wait`. So to keep a stage polling, make `wait` the conditioned rule and add a conditionless catch-all for the terminal case. Never rely on a single conditioned rule to hold the stage.

| Field Name | Description | Type |
| --- | --- | --- |
| `condition` | JSONata predicate over `{ "statusCode": int, "headers": object, "body": any }`. The rule is applied only if it evaluates `true`. Omit for the catch-all. A non-matching condition does **not** hold the stage. It falls through to the status default. A malformed expression is a connector-side validation error. A predicate that errors at runtime is treated as no match | `string` |
| `outcome` | How this response is classified (see [Response handling](./index.md#response-handling)) | `"success"` `"wait"` `"error"` (default `"success"`) |
| `wait` | **Required when `outcome` is `wait`**, and only valid then. A duration after which the engine re-invokes the stage, re-sending the request. This is the basis of polling loops against async APIs. A `wait` does not count toward the stage's retry budget | `string` |
| `transform` | JSONata expression over the same envelope, producing the `result` field of the output (for `success`/`wait`) or of the error data (for `error`). When a `transform` is set the raw `response` envelope is **omitted** — the transform is your chosen projection, so the full envelope is dropped to keep the workflow engine's output state diff small. Without a `transform`, the raw `response` is kept | `string` |

**ErrorMapEntry**

| Field Name | Description | Type |
| --- | --- | --- |
| `messageRegex` | Regular expression to match against the error message | `string` |
| `codeRegex` | Regular expression to match against the error code. For this action that is the **HTTP response status code** (e.g. `404`) | `string` |
| `dataRegex` | Regular expression to match against the JSON serialized error data. For this action that is the `response`/`result` output | `string` |
| `caseSensitive` | If true, the regular expression matches will be case sensitive | `bool` |
| `handling` | Handling when any regex matches - retry on the same stage, or transition to another stage | `"retry"` `"transition"` |
| `stage` | The stage to transition to, for handling=transition | `string` |

### Output[​](./index.md#output "Direct link to Output")

For `success` and `wait` results, an object is written to `outputPath`:

| Field | Description |
| --- | --- |
| `response` | The raw response envelope `{ "statusCode": int, "headers": object, "body": any }` (`body` is the parsed JSON, or `null` for an empty body). Present only when the matched rule has **no** `transform`. |
| `result` | The matched rule's `transform` output. Present only when the rule sets a `transform`. |

The two fields are mutually exclusive: a rule either shapes the response into `<outputPath>/result` (in which case the raw envelope is dropped to keep the output state diff small) or, with no `transform`, leaves the raw status code, headers, and body under `<outputPath>/response`. Error data (`/errorData`) uses the same shape.

### Response handling[​](./index.md#response-handling "Direct link to Response handling")

When no `responseMapping` entry matches, the status code is classified by default:

| Condition | Default outcome | Engine handling |
| --- | --- | --- |
| `2xx` | `success` | Advances to `nextStage` |
| Network error / timeout, `408`, `429`, `5xx` | `error` (transient) | **Retried** by the engine on its own backoff |
| Other `4xx` | `error` (terminal) | Transitions to `failureStage` |

There is no `retry` outcome. An `error` is retried when it is a transient status class (network error, timeout, `408`, `429`, or `5xx`), and is terminal otherwise. The stage's `errorMap` overrides this per status code. `handling: retry` keeps a normally-terminal code retrying, such as a `404` for a resource that is still being created. `handling: transition` makes a normally-retried code terminal, or routes it to a specific stage.

Each outcome maps to a workflow engine evaluation. The connector classifies, and the **stage** routes:

| `outcome` | State written | Stage routing |
| --- | --- | --- |
| `success` | Output at `outputPath` | Transitions to `nextStage` |
| `wait` | Output at `outputPath` | Stays in the stage; the engine re-invokes it (re-sending the request) after `wait`. Not counted as a failure |
| `error` | `/error`, `/errorCode` (the HTTP status), `/errorData` (the `response`/`result` output) | A transient status class is retried in the current stage on the engine's backoff, counting toward the stage's max-failures threshold. Otherwise it transitions to `failureStage`, or the flow's default failure stage. An `errorMap` rule overrides either way |

A connector-side validation problem, such as invalid `request` input, a malformed `condition`, or an unknown `outcome`, is surfaced as a retryable error. Fix the workflow `inputMap` and the engine re-runs the stage. It is not one of the `outcome` values you select.

Routing is the stage's job, not the rule's. To send a particular response somewhere other than `nextStage`/`failureStage`, classify it as `error` (the default for a non-`2xx`) and add an `errorMap` rule that `transition`s on its status code. For example, a `409` that means "already done" can converge forward to a recording stage, and a `403` can go to a `rejected` stage. `errorMap` writes `/error` and `/errorData`, so the response data is still available downstream.

The standard `errorMap` applies on top of the classification (first matching rule wins): `codeRegex` matches the HTTP status, `dataRegex` matches the error data, `messageRegex` matches the error message, and `handling` forces `retry` or a `transition`. Use `responseMapping` to classify and shape data; use `errorMap` to override the retry/fail decision or to route an error to a specific stage.

A network error or timeout is the exception: the request never produced a response, so there is no HTTP status and no body. It is classified transient and retried by the engine on its stage backoff, but it carries no error code and no error data, so no `/errorCode` or `/errorData` is written and only `messageRegex` can match it in an `errorMap` (`codeRegex` and `dataRegex` never will). If the stage's max-failures budget is exhausted before a response is obtained, it becomes terminal and routes to the failure stage.

### Errors[​](./index.md#errors "Direct link to Errors")

| Default handling | Code | Example message |
| --- | --- | --- |
| `Retry` (transient class) / `Transition` (other) | `<HTTP status>` | Error responses carry the backend's status code (e.g. `503`) as the error code, and the `response`/`result` output as the error data. A transient class (`408`/`429`/`5xx`) retries; other codes transition to the failure stage. `errorMap` overrides either way |
| `Retry` | `KA230307` | `2xx` response body was not JSON (retried) |
| `Retry` | `KA2303XX` | `Invalid or missing HTTP method`, `Failed to evaluate responseMapping 'condition'`, invalid `outcome`, and other connector-side validation errors (fix the workflow `inputMap`) |
