---
title: "Polling an async API"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/http/recipes/polling-async
scraped_at: 2026-07-23T15:55:26.417Z
---

# Polling an async API

`wait` re-sends the same request after its duration. Polling is therefore a two-stage pattern. A submit stage creates the job and stashes its ID. A poll stage then re-issues a status `GET` until the job is done. Polling the creation `POST` directly would re-submit the job every interval, so the two stages are kept separate.

```
stages:  # 1) Submit the job; the response carries an ID we stash, then move on to poll.  - name: submit-job    handler: http    type: pending    inputMap:      jsonata: |        {            "action": "request",            "request": {                "method": "POST",                "path": "/v1/jobs",                "body": { "input": state.input },                "responseMapping": {                    "202": { "outcome": "success", "transform": "{ \"jobId\": body.id }" }                }            },            "nextStage": "poll-job",            "failureStage": "failed",            "outputPath": "/job"        }  # 2) Poll the status endpoint; this GET is what re-sends every 30s while running.  #    The submit transform landed at /job/result, so the ID is state.job.result.jobId.  - name: poll-job    handler: http    type: pending    inputMap:      jsonata: |        {            "action": "request",            "request": {                "method": "GET",                "path": "/v1/jobs/" & state.job.result.jobId,                "responseMapping": {                    "200": { "outcome": "success", "transform": "body.result" },                    "202": { "outcome": "wait", "wait": "30s" }                }            },            "nextStage": "done",            "failureStage": "failed",            "outputPath": "/jobResult"        }
```

The submit transform lands at `/job/result`, so the poll stage reads the ID as `state.job.result.jobId`. The raw response of each stage stays at `<outputPath>/response`.

### Branching on the response body[​](./index.md#branching-on-the-response-body "Direct link to Branching on the response body")

The poll stage above relies on the status API returning a distinct code while running (`202`) versus done (`200`). Many APIs instead always return `200` with the state in the body. Use a `condition` to branch on it, with a conditionless catch-all last:

```
"responseMapping": {    "200": [        { "condition": "body.status = 'processing'", "outcome": "wait", "wait": "30s" },        { "condition": "body.status = 'failed'",     "outcome": "error", "transform": "body.error" },        { "outcome": "success", "transform": "body.result" }    ]}
```

The failed case is classified `error`. A `200` is not a transient status class, so it is terminal and transitions to the stage's `failureStage`, or wherever an [`errorMap`](../routing-errors/index.md) rule routes it.

Ordering matters here. The `wait` rule must be the conditioned one, and the completion must be the conditionless catch-all. A condition that doesn't match falls through to the [status default](../../reference/handlers/http_request/index.md#response-handling), where `200` is `success` and the stage advances. So a lone conditioned rule would succeed and advance the moment the job isn't in that state, never holding the stage to poll.

### Polling until data is present[​](./index.md#polling-until-data-is-present "Direct link to Polling until data is present")

Some endpoints return `200` with an empty result while work is pending, for example `[]` until the records exist. An empty body is a normal `2xx` `success` by default, so it advances the stage. To keep polling, hold the stage explicitly on emptiness:

```
"responseMapping": {    "200": [        { "condition": "$count(body) = 0", "outcome": "wait", "wait": "30s" },        { "outcome": "success", "transform": "body" }    ]}
```

The same ordering rule applies. `wait` is the conditioned rule and `success` is the catch-all, so the stage keeps polling until the list has data.
