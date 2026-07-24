---
title: "Executor Policy"
source: https://docs.kaleido.io/platform/web3-middleware/workflowengine/reference/executorpolicy
scraped_at: 2026-07-23T15:56:04.047Z
---

# Executor Policy

Executor policy is an ordered list of rules for choosing runtime settings when a new workflow engine executor is created and has no stored settings yet. Each entry has a matcher and the executor settings fields to apply. All policies are evaluated in order and only the first match is used.

### Example[​](./index.md#example "Direct link to Example")

```
{    "updated": "2020-01-02T03:04:05Z",    "policies": [        {            "description": "High throughput for shared transaction management account",            "matcher": {                "jsonata": "type = 'sequence' and identifier = 'account1'"            },            "maxInflight": 1000,            "maxEvaluationTime": "30s",            "inactiveRescanInterval": "15s",            "maxEventBatchSize": 200,            "maxUpdatesPerTxn": 250        },        {            "description": "Default for other executors",            "matcher": {                "jsonata": "true"            },            "maxInflight": 200,            "maxEventBatchSize": 50        }    ]}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `updated` | Time the policy was last updated (null if never configured) | [`FFTime`](../simpletypes/index.md#fftime) |
| `policies` | List of policies that will be matched in order against a new executor when created. Only settings from the first match are stored onto the executor, and other settings will be picked up from defaults | [`ExecutorPolicyEntry\[\]`](index.md#executorpolicyentry) |

## ExecutorPolicyEntry[​](./index.md#executorpolicyentry "Direct link to ExecutorPolicyEntry")

| Field Name | Description | Type |
| --- | --- | --- |
| `description` | Description of the reason for this policy | `string` |
| `matcher` | Match against the 'type' and 'identifier' of the executor when it is created | [`ExecutorPolicyEntryMatcher`](./index.md#executorpolicyentrymatcher) |
| `maxInflight` | Maximum number of transactions to be actively processed concurrently by the executor | `int` |
| `maxEvaluationTime` | Maximum duration of any one handler evaluation when processing batches from the executor | `FFDuration` |
| `inactiveRescanInterval` | Period on which an active executor will revalidate the inflight queue and consider idle shutdown, if no changes are detected in events or scheduled by inflight transactions | `FFDuration` |
| `maxEventBatchSize` | Maximum number of transaction events to process per evaluation loop | `int` |
| `pollRetry` | Retry configuration used by the executor when querying the database for evaluation work to perform | [`RetryConfig`](./index.md#retryconfig) |
| `maxEvalFailures` | Maximum number of evaluation failures to allow before transactions are marked failure. Unset/null for indefinite | `int` |
| `maxUpdatesPerTxn` | Maximum number of state updates for any individual transaction, for cycle detection (blocks further executions once threshold is breached) | `int64` |
| `labels` | The labels to apply to a matching executor on creation | `` |

## ExecutorPolicyEntryMatcher[​](./index.md#executorpolicyentrymatcher "Direct link to ExecutorPolicyEntryMatcher")

| Field Name | Description | Type |
| --- | --- | --- |
| `jsonata` | JSONata match expression, which must return boolean true for the entry to match | [`JSONataExpression`](./index.md#jsonataexpression) |

## JSONataExpression[​](./index.md#jsonataexpression "Direct link to JSONataExpression")

## RetryConfig[​](./index.md#retryconfig "Direct link to RetryConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `initialDelay` | Initial retry delay duration, such as '250ms' | `FFDuration` |
| `maximumDelay` | Maximum retry delay duration, such as '30s' | `FFDuration` |
| `factor` | Exponential back-off retry factor, such as 2.0 | `float64` |
