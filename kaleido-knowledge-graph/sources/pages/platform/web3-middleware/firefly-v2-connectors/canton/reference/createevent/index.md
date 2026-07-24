---
title: "Create Event"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/createevent
scraped_at: 2026-07-23T15:54:58.055Z
---

# Create Event

`CreateEvent` holds ledger metadata captured when a contract was first created — the event identifier, transaction identifier, workflow identifier, ledger offset, and record time. It is nested inside [`ActiveContract`](../activecontract/index.md) to give consumers a full picture of when and how a contract came into existence.

### Example[​](./index.md#example "Direct link to Example")

```
{    "eventId": "evt-01HN8JQXBQ8WQ5H9J4V6M0Z7TD",    "transactionId": "tx-01HN8JQXBQ8WQ5H9J4V6M0Z7TE",    "workflowId": "wf-01HN8JQXBQ8WQ5H9J4V6M0Z7TC",    "offset": "000000000000012345",    "timestamp": "2026-04-23T10:15:30Z",    "updateId": "upd-00000000000000000000000000000001",    "completionOffset": "000000000000012345"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `eventId` | Canton event identifier for the create event. | `string` |
| `transactionId` | Canton transaction identifier in which the contract was created. | `string` |
| `workflowId` | Workflow identifier supplied by the submitter, if any. | `string` |
| `offset` | Ledger offset at which the contract became active. | `string` |
| `timestamp` | Record time (synchronizer wall-clock) at which the creation was committed. | `string` |
| `updateId` | Canton update identifier (Ledger API v2) for the creation. | `string` |
| `completionOffset` | Ledger offset at which the creation completed, when different from the active offset. | `string` |
