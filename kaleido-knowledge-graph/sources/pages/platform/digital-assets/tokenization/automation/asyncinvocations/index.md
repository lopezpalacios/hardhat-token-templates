---
title: "Async task invocations"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/automation/asyncinvocations
scraped_at: 2026-07-23T16:09:18.826Z
---

# Async task invocations

When you invoke a task over an API, you can choose to run it synchronously in-line with the API, or you can queue it for background processing.

In all cases an [Invocation](../../reference/automation/invocation/index.md) object is created that tracks the execution of the task.

### Worker pool[​](./index.md#worker-pool "Direct link to Worker pool")

For asynchronous invocations a pool of workers is constantly monitoring for the creation of tasks, and dispatches batches of invocations - optimizing database transactions and processing for efficiency.

You can control the number of workers, the maximum size of the batches, and the amount of time to wait for a batch to fill before dispatching it.

### Activity[​](./index.md#activity "Direct link to Activity")

Asynchronous invocations require an `activity` field, which is used by the worker pool to determine whether it is safe to execute tasks in parallel or they must be executed in a strict order.

> Two invocations on the same `activity` will never execute in parallel. Furthermore, all previous invocations on an `activity` must be marked `complete` or `failed` before the next invocation on the same activity will execute.

The `activity` field can optionally refer to a [Activity object](../../reference/events-activities/activity/index.md) to provide grouping of invocations on the same grouping construct as a set of [Activity events](../../reference/events-activities/activityevent/index.md).

However, the `activity` field is just a string and you can supply any ordering context in there.

Consider these two extremes carefully:

1. Every invocation has a unique `activity` (for example it is the same as the `idempotencyKey`)
- All invocations can run in parallel
- If an invocation encounters an error, then any invocation is eligible to be run ahead of the next retry
- This means even with a single worker, error conditions can result in out-of-order execution
2. Every invocation has the same `activity`
- All invocations run sequentially
- If an invocation encounters an error, and retries indefinitely, then **all invocations are blocked**
- The error must be cleared or one of the actions must be used on the [Invocation](../../reference/automation/invocation/index.md) to recover

### Retry[​](./index.md#retry "Direct link to Retry")

By default all invocations retry indefinitely in the case on an error.

The `status` will show `pending`, and the `errorCount` will increase each time an error is encountered - with the `lastErrorText` showing the reason for the last error.

If you instead would like an `invocation` to just run once, and then enter `failed` status, you can control the behavior using a the `retryCondition` field.

> Note the `retryCondition` is a `string` field, evaluated as [JSONata](https://jsonata.org/) expression, so if you wish to disable retry you need to use the string `"false"`.

The `retryCount` is supplied into the task context, so you can use that in your `retryCondition` if you wish to customize the behavior to a limited number of retries.

You can also have selective retry processing, where if the `task` executed up to a particular `state` and got an error code you disable retry processing.

> For cases such as `409 Conflict` detection consider using a `stopCondition` in the `step` fo your `task` to mark your task `complete`, as an alternative to specifying a complex `retryCondition` in each `invocation` of that task.

### Idempotency keys[​](./index.md#idempotency-keys "Direct link to Idempotency keys")

It is very common to want to perform a task exactly once, all the way through to the back-end system that will be integrated with through that task.

Some examples:

- A task that uses Hyperledger FireFly to invoke a blockchain transaction
- A task that creates an event inside of a core system using an API

Task invocations follow an *at least once* delivery model, where they will re-execute in their entirety until they complete with success. This provides reliability for transient errors through retry, and crash fault tolerance in the case of a restart of the runtime.

However, this means that the core systems integrated with the task must be able to de-duplicate requests. So you are required to provide an `idempotencyKey` when creating any Asynchronous Task Invocation.

The platform will prevent you from creating an invocation twice with the same `idempotencyKey` (providing a standard `409 Conflict` HTTP Code on `POST`, which is automatically handled when creating tasks from within tasks). The platform also passes that `idempotencyKey` into your invocation context, so that the task itself can pass it downstream to other systems. For example on the invocation of a blockchain transaction in Hyperledger FireFly.

The `step` must then be configured to accept a `409 Conflict` HTTP status code from the down-stream system.

> A good summary of the operation of idempotency keys in Hyperledger FireFly is [available here](https://hyperledger.github.io/firefly/latest/reference/idempotency/)
