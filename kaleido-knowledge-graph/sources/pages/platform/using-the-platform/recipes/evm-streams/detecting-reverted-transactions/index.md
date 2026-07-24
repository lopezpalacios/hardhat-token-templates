---
title: "Detecting reverted transactions"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/evm-streams/detecting-reverted-transactions
scraped_at: 2026-07-23T16:09:44.820Z
---

# Detecting reverted transactions

Detect failed (reverted) transactions originating from a specific signing key. This configuration combines block tracing with error ABI definitions to identify and decode revert reasons for transactions sent by your address. If the ABI is successfully used to decode the revert reason, a non-null `decodedError` will be provided in the transaction event payload. A JSONata transform filter on `receipt.status` ensures only failed transactions are delivered to the event processor. This is useful for monitoring operational health and surfacing actionable error details from on-chain failures.

### Stream API example[​](./index.md#stream-api-example "Direct link to Stream API example")

```
{  "eventSource": {    "type": "handler",    "handler": {      "name": "evmTransactions",      "provider": "${EVMCONNECTOR_SERVICE_ID}",      "config": {        "abi": [          {            "type": "error",            "name": "ERC20InsufficientAllowance",            "inputs": [              { "name": "spender", "type": "address" },              { "name": "allowance", "type": "uint256" },              { "name": "needed", "type": "uint256" }            ]          },          {            "type": "error",            "name": "ERC20InsufficientBalance",            "inputs": [              { "name": "sender", "type": "address" },              { "name": "balance", "type": "uint256" },              { "name": "needed", "type": "uint256" }            ]          }        ],        "fromBlock": "0",        "enableBlockTrace": true,        "traceFilters": [          {            "addresses": ["0x1234567890123456789012345678901234567890"],            "excludeTo": true          }        ]      }    },    "transform": {      "filter": {        "jsonata": "$boolean(data.receipt.status = \"0x0\")"      }    },    "eventProcessor": {      "type": "handler",      "handler": {        "name": "revert-detector",        "provider": "custom-provider"      }    }  }}
```

### Settings descriptions[​](./index.md#settings-descriptions "Direct link to Settings descriptions")

| Field | Description |
| --- | --- |
| `abi` | Error ABI definitions for known revert reasons. When a transaction fails, the connector attempts to decode the `revertReason` from the receipt using these definitions and populates the `decodedError` field in the event payload. |
| `fromBlock` | Set to `"0"` to scan from genesis and detect all historical failures. |
| `enableBlockTrace` | Enables trace-based filtering via `trace_block` / `trace_filter` JSON-RPC methods. Required when using `traceFilters`. |
| `traceFilters` | Filters applied to block trace output. Unlike log filters, trace filters match on the call-level participants rather than emitted events, and include both successful and failed transactions. |
| `traceFilters[].addresses` | The signing key address that originated the transactions to monitor. This is the EOA, not a contract address. |
| `traceFilters[].excludeTo` | When `true`, only matches transactions where the address is the sender (`from`), not the receiver. This ensures you only capture transactions your key initiated, not transfers received. |
| `transform.filter.jsonata` | A JSONata expression evaluated against each event payload. Only events where the expression returns `true` are dispatched. Here, `receipt.status = "0x0"` selects only reverted transactions. |
