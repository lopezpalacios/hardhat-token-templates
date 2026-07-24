---
title: "Canton Contract Events Conf In"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/reference/cantoncontracteventsconfin
scraped_at: 2026-07-23T16:10:08.158Z
---

# Canton Contract Events Conf In

Configuration for the `cantonContractEvents` stream factory. Controls which ledger events to subscribe to, how to filter them, and tuning parameters for the internal event pipeline. See [Event Streams](../../streams/index.md) for usage details.

### Example[​](./index.md#example "Direct link to Example")

```
{    "fromCurrentOffset": false,    "fromOffset": 0,    "includeCreatedEventBlob": true,    "filters": {        "parties": [            "alice::1220abc123def4567890deadbeefcafef00dbabe1234567890abcdef123456789"        ],        "templateIds": [            "1220deadbeef1234567890cafebabe1234567890abcdef1234567890deadbeefabcd:Iou:Iou"        ],        "interfaceIds": [            "1220facefeed1234567890abcdef1234567890deadbeef1234567890face1234abcd:Splice.Api.Token.HoldingV1:Holding"        ]    },    "stream": {        "pollTimeout": "5s",        "channelBufferSize": 1000,        "batchSize": 100    },    "userId": "test-admin-user"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `fromCurrentOffset` | If true, start monitoring from the current ledger position, skipping all historical events. When enabled, the starting offset field is hidden. Defaults to false. | `bool` |
| `fromOffset` | Starting ledger offset for the event stream. Defaults to 0. | `int64` |
| `includeCreatedEventBlob` | Whether to include `createdEventBlob` in created events. The blob is a cryptographic proof of contract creation required for disclosed contracts in cross-participant exercises. Defaults to true. | `bool` |
| `filters` | Server-side event filtering by party, template, and interface identifiers. All filters are applied server-side via the Ledger API — no client-side filtering is performed. | [`CantonContractEventsFilters`](./index.md#cantoncontracteventsfilters) |
| `stream` | Streaming and throughput tuning parameters. | [`CantonContractEventsStream`](./index.md#cantoncontracteventsstream) |
| `userId` | User ID for Ledger API authentication. Defaults to `test-admin-user`. | `string` |

## CantonContractEventsFilters[​](./index.md#cantoncontracteventsfilters "Direct link to CantonContractEventsFilters")

| Field Name | Description | Type |
| --- | --- | --- |
| `parties` | Party identifiers to monitor. Each entry is a single party identifier. If empty, listens to all parties on the participant. In multi-party systems, include all parties involved in contracts to ensure complete archive tracking. | `string[]` |
| `templateIds` | Template IDs for server-side event filtering. Each entry is a single template identifier in `#PackageName:Module:Entity` format (colon-separated components). Leave empty to receive events for all templates. | `string[]` |
| `interfaceIds` | Interface IDs for server-side event filtering. Each entry is a single interface identifier in `#PackageName:Module:Entity` format (colon-separated components). Returns events for any template implementing the given interfaces. Leave empty for no interface filtering. | `string[]` |

## CantonContractEventsStream[​](./index.md#cantoncontracteventsstream "Direct link to CantonContractEventsStream")

| Field Name | Description | Type |
| --- | --- | --- |
| `pollTimeout` | Idle timeout — how long to wait for events before returning an empty batch to allow checkpoint advancement. Defaults to 5s. | `FFDuration` |
| `channelBufferSize` | Internal event channel buffer capacity. The connector bridges Canton's server-push gRPC stream into the engine's pull-based poll model via a buffered channel. Increase for high-throughput deployments where the ledger produces events faster than the engine consumes them. When full, events are dropped (see `canton_events_dropped_total` metric). Defaults to 1000. Minimum 1. | `int` |
| `batchSize` | Maximum number of events to return per poll cycle. Defaults to 100. | `uint64` |
