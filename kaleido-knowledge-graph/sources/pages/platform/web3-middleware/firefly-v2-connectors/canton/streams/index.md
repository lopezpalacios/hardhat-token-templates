---
title: "Event streams"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/streams
scraped_at: 2026-07-23T15:55:06.804Z
---

# Event streams

The Canton connector supports listening for ledger updates and delivering them to your applications. Canton transactions produce three types of contract lifecycle events — contract creations, archives, and choice exercises — each carrying the full transaction context: offset, template identity, decoded arguments, and party information. The connector lets you subscribe to these events and receive them reliably as they happen on the ledger.

For background on how event streams work across all connectors, see [Event streams](../../connector-architecture/streams/index.md).

## Stream factory[​](./index.md#stream-factory "Direct link to Stream factory")

The connector provides one stream factory:

### Contract events[​](./index.md#contract-events "Direct link to Contract events")

Subscribes to Canton's gRPC `GetUpdates` stream and delivers decoded contract lifecycle events matching your filter criteria. Each event payload contains the contract identity, decoded arguments, transaction metadata, and optionally the `createdEventBlob` for use with disclosed contracts.

**Configuration type:** `cantonContractEvents`

Events are filtered server-side using party filters (matching on participant party identities), template filters (matching on DAML template IDs), and/or interface filters (matching on DAML interface IDs). When no filters are specified, a wildcard filter captures all events visible to the participant. See the [configuration reference](../reference/cantoncontracteventsconfin/index.md) for the full set of options, and the [Canton indexing recipe](../../../../using-the-platform/recipes/indexing/canton-indexing/index.md) for a worked example.

**Supported event types:**

| Event type | Description | When it occurs |
| --- | --- | --- |
| [`created`](../reference/cantoncontractevent/index.md) | A new contract instance was created on the ledger | Contract creation via `CreateCommand` or as a result of exercising a choice |
| [`archived`](../reference/cantoncontractevent/index.md) | A contract was archived (consumed) | A consuming choice was exercised on the contract |
| [`exercised`](../reference/cantoncontractevent/index.md) | A choice was exercised on a contract | Any choice exercise; includes the choice name, arguments, and whether it was consuming |

Each event is delivered as a [`CantonContractEvent`](../reference/cantoncontractevent/index.md) with full transaction context.

**Filtering:**

Filters are applied server-side by Canton's Ledger API, so only matching events are transferred over the network:

| Filter | Description |
| --- | --- |
| `parties` | Party identifiers to monitor. If empty, listens to all parties on the participant. |
| `templateIds` | Filter by DAML template. Format: `#PackageName:Module:Entity`. Empty = all templates. |
| `interfaceIds` | Filter by DAML interface. Same format. Returns events for any template implementing the given interfaces. |

**Key settings:**

| Option | Description |
| --- | --- |
| `fromOffset` | Ledger offset to start reading from (default: `0`). Ignored if `fromCurrentOffset` is true. |
| `fromCurrentOffset` | If `true`, skip all historical events and start from the current ledger position. |
| `pollTimeout` | Idle timeout before returning an empty batch to allow checkpoint advancement (default: `5s`). |
| `batchSize` | Maximum events per poll cycle (default: `100`). |
| `channelBufferSize` | Internal buffer capacity between the gRPC stream and the poll-based engine. Increase for high-throughput deployments (default: `1000`). |
| `includeCreatedEventBlob` | Include the `createdEventBlob` in created events — a cryptographic proof required for disclosed contracts in cross-participant exercises (default: `true`). |

## Stream types[​](./index.md#stream-types "Direct link to Stream types")

When creating a stream from this factory, you choose the [stream type](../../connector-architecture/streams/index.md#how-streams-work) based on how you want to process events:

| Stream type | Use case |
| --- | --- |
| `event_stream` | Deliver events to your application for processing |
| `correlation_stream` | Match events to waiting transactions (used for confirmations) |
| `transaction_dispatch` | Automatically create transactions in response to events |

Events are delivered reliably with at-least-once semantics. Your application must acknowledge receipt before the stream advances its checkpoint.
