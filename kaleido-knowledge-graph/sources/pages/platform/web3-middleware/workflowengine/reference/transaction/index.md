---
title: "Transaction"
source: https://docs.kaleido.io/platform/web3-middleware/workflowengine/reference/transaction
scraped_at: 2026-07-23T15:56:06.019Z
---

# Transaction

A transaction in the workflow engine

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "ftx:abcde12345",    "idempotencyKey": "business-identifier-abc",    "position": 0,    "created": "2020-01-02T03:04:05Z",    "updated": "2020-01-02T03:04:05Z",    "workflowId": "flw:abcde12345",    "operation": "operation1",    "status": "pending",    "currentSequence": "sequence1",    "sequences": [        "sequence1"    ],    "labels": {        "label1": "value1"    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | The unique ID of the resource | [`KID`](../simpletypes/index.md#kid) |
| `idempotencyKey` | The idempotency key to prevent duplication of the resource | `string` |
| `position` | The relative position of the resource in the local database | `int64` |
| `created` | The time the resource was created | [`FFTime`](../simpletypes/index.md#fftime) |
| `updated` | The time the resource was updated | [`FFTime`](../simpletypes/index.md#fftime) |
| `workflowId` | The ID of the workflow | [`KID`](../simpletypes/index.md#kid) |
| `operation` | The operation within the workflow driven by this transaction | `string` |
| `status` | The status of the transaction | `"pending"` `"success"` `"failure"` |
| `currentSequence` | The current sequence the transaction is executing under | `string` |
| `identity` | The identity of the submitter of the transaction | `string` |
| `identityContext` | Identity context (if available) from the submitter of the transaction | [`JSONAny`](../simpletypes/index.md#jsonany) |
| `currentError` | If the workflow has an active engine, and is in a retry condition, then this will contain details of the last error | [`TransactionErrorInfo`](./index.md#transactionerrorinfo) |
| `sequences` | List of all sequences that the transaction has executed under during its lifecycle so far | `string[]` |
| `labels` | Additional string labels that can be used to filter transactions | `` |

## TransactionErrorInfo[​](./index.md#transactionerrorinfo "Direct link to TransactionErrorInfo")

| Field Name | Description | Type |
| --- | --- | --- |
| `error` | The error returned for the current stage | `string` |
| `provider` | The provider that hosts the handler for the current stage (if resolved) | `string` |
| `handler` | The handler name for the current stage (if resolved) | `string` |
| `workflowId` | The ID of the workflow handling the current stage, which might be a subflow | [`KID`](../simpletypes/index.md#kid) |
| `stage` | The current stage | `string` |
| `evalType` | The type of evaluation performed - stage or event |  |
| `time` | The time the last error was generated | [`FFTime`](../simpletypes/index.md#fftime) |
