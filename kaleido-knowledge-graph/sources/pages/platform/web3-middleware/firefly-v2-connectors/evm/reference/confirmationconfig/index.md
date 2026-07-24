---
title: "Confirmation Config"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/reference/confirmationconfig
scraped_at: 2026-07-23T15:55:14.661Z
---

# Confirmation Config

### Example[​](./index.md#example "Direct link to Example")

```
{    "count": 10,    "resubmission": {        "enabled": true,        "timeout": "5m0s"    }}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `count` | The number of confirmation blocks that must be mined in addition to the block a transaction is mined in before considering a transaction final | `uint64` |
| `resubmission` | Configuration for resubmission of transactions | [`ResubmissionConfig`](./index.md#resubmissionconfig) |

## ResubmissionConfig[​](./index.md#resubmissionconfig "Direct link to ResubmissionConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `enabled` | Whether to enable resubmission | `bool` |
| `timeout` | The maximum duration to wait for new transaction confirmations before attempting automatic resubmission. If no additional confirmations are observed within this period, a new transaction submission will be triggered. Leave unset to disable automatic resubmission based on confirmation inactivity. | `FFDuration` |
