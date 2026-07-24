---
title: "BTC Transaction Events Config"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/btc/reference/btctransactioneventsconfig
scraped_at: 2026-07-23T15:54:50.631Z
---

# BTC Transaction Events Config

### Example[​](./index.md#example "Direct link to Example")

```
{    "fromBlock": "latest",    "unfiltered": true,    "requiredConfirmations": 6,    "catchupPageSize": 100,    "batchTimeout": "50ms",    "batchSize": 50,    "batchUTXOSoftLimit": null,    "pollTimeout": "5s"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `fromBlock` | Integer string in decimal or hex, or "latest" to listen from the current head of the blockchain. Default is latest | `string` |
| `unfiltered` | If no filters are specified, this field must be set to true to state that the listener is unfiltered. This is to prevent misconfiguration, as unfiltered listening is an advanced high throughput activity | `bool` |
| `requiredConfirmations` | The number of confirmations to wait for on a transaction before delivering it to the stream. Note for important inbound flows that require monitoring prior to confirmation, you can couple the event stream to a workflow and detect additional confirmations before processing (or discarding) the event | `int` |
| `catchupPageSize` | The number of blocks to query per poll when catching up to the head of the blockchain using server-side event filtering | `int` |
| `batchTimeout` | The maximum time to wait to completely fill a batch once events are available, before dispatching to the event processor | `FFDuration` |
| `batchSize` | The target number of events to dispatch in each batch to the event stream | `int` |
| `batchUTXOSoftLimit` | Threshold at which the indexer stops adding transactions to the current batch based on a count of inputs and outputs. It is a soft limit as the batch may exceed this threshold when it contains a single large transaction. | `int` |
| `pollTimeout` | The maximum time to wait for events to arrive, before returning to the workflow engine to allow the checkpoint to be updated | `FFDuration` |
