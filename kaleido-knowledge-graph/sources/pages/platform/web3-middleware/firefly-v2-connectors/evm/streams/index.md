---
title: "Event Streams"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/evm/streams
scraped_at: 2026-07-23T15:55:24.072Z
---

# Event Streams

> **Recipes:** For practical implementation examples — smart contract events, ERC-20 indexing, USDC on public networks, reverted transactions, and native ETH transfers — see [EVM event streaming](../../../../using-the-platform/recipes/evm-streams/smart-contract-events/index.md) in Guides & tutorials.

The EVM connector supports listening for data from the blockchain and delivering it to your applications. Transactions produce a rich set of data on EVM blockchains: event logs emitted by smart contracts, native ETH transfers during internal calls, revert reasons on failures, and decoded function inputs. The connector lets you subscribe to this data and receive it reliably as it happens on-chain.

## Stream factories[​](./index.md#stream-factories "Direct link to Stream factories")

The connector provides two stream factories:

### Transaction events[​](./index.md#transaction-events "Direct link to Transaction events")

Indexes transactions from each block and delivers decoded event data matching your filter criteria. Each event payload contains the full transaction context: block info, receipt, decoded event logs, decoded errors, and optionally native ETH transfer traces.

**Configuration type:** `evmTransactions`

Transactions are filtered using log filters (matching on smart contract events) and/or trace filters (matching on call-level from/to addresses). The `eventMode` setting controls how decoded events are included in the output. See the [configuration reference](../reference/evmtransactioneventsconfig/index.md) for the full set of options, and [stream recipes](../../../../using-the-platform/recipes/evm-streams/smart-contract-events/index.md) for worked examples.

### Block events[​](./index.md#block-events "Direct link to Block events")

Emits the latest block header whenever a new block is detected. The connector maintains a background listener (via WebSocket `newHeads` subscription or polling fallback) and delivers a single event per poll cycle containing the block number, hash, and parent hash.

**Configuration type:** `evmBlocks`

**Key settings:**

| Option | Description |
| --- | --- |
| `minWait` | Minimum time to wait before returning, even if a new block arrives earlier. Acts as a debounce for fast chains (default: 500ms). |
| `maxWait` | Maximum time to wait for a new block before returning with no events (default: 5s). |

**Use cases:**

- **Confirmation tracking** — Used internally by the submission flow to know when new blocks are available for confirmation checks
- **Chain monitoring** — Applications can subscribe to know when new blocks are mined
- **Triggering periodic checks** — Wake up workflows to check chain state

## Stream types[​](./index.md#stream-types "Direct link to Stream types")

When creating a stream from these factories, you choose the stream type based on how you want to process events:

| Stream type | Use case |
| --- | --- |
| `event_stream` | Deliver events to your application for processing |
| `correlation_stream` | Match events to waiting transactions (used for confirmations) |
| `transaction_dispatch` | Automatically create transactions in response to events |

Events are delivered reliably with at-least-once semantics. Your application must acknowledge receipt before the stream advances its checkpoint.
