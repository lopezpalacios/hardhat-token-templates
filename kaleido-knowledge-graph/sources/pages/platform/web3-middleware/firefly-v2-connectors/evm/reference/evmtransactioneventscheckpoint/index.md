---
title: "EVM Transaction Events Checkpoint"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/reference/evmtransactioneventscheckpoint
scraped_at: 2026-07-23T15:55:15.420Z
---

# EVM Transaction Events Checkpoint

Represents the indexer's position in the blockchain. Tracks the current block number, a transaction offset within that block (used when a batch boundary falls mid-block), and the current and parent block hashes for chain integrity verification. The parent hash allows the indexer to detect and handle chain reorganizations during catchup and live listening.

### Example[​](./index.md#example "Direct link to Example")

```
{    "currentBlockNumber": 12345,    "currentBlockTxnOffset": 5,    "currentBlockHash": "0xde06542bae6523736776d831758f16ef047f2d7f33c1808374dbc063a04ff820",    "parentBlockHash": "0x7b1bcde1a4197b65311c548d783a60b3ed9cfe725ba6e4e828d3e37450e3eab6"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `currentBlockNumber` | The block number at which event detection should resume after restart | `uint64` |
| `currentBlockTxnOffset` | The number of transactions within the block that have already been dispatched | `int` |
| `currentBlockHash` | The hash of the current block, set when processing needs to restart mid-block | `uint8[]` |
| `parentBlockHash` | The parentHash of the current block, set when processing needs to restart mid-block | `uint8[]` |
