---
title: "Creating a subscription"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/automation/datamodelsubscription
scraped_at: 2026-07-23T15:53:55.152Z
---

Asset manager provides the ability to subscribe to events from the data model and consume them in your application. The current available transport protocol is Websockets.

# Creating a subscription

To be able to receive events you must first create an asset manager subscription via the REST API.

When creating a new subscription, you give it a name which is how you will refer to it when you connect to it.

You are also able to specify server-side filtering that should be performed against the event stream, to limit the set of events that are sent to your application.

You can create multiple subscriptions for your application, to request different sets of server-side filtering for events. You can then request the asset manager to deliver events for both subscriptions over the same WebSocket.

# Delivery guarantees and workload balancing

As you can configure multiple websockets against the same subscription, an asset manager provides a configuration for distributing events across those websocket connections.

To configure asset manager to load balance the events from your subscription to multiple websocket connections, specify a distribution mode of `load_balance`. This is the default configuration. The load balance distribution mode enables guaranteed delivery of events through acknowledgments. The client needs to acknowledge each batch of events that is delivered before getting the next batch. This acknowledgment applies to the subscription, so when configuring multiple websocket on the same subscription in load balanced mode each websocket connection will acknowledge a different batch.

To configure asset manager to broadcast events to your subscription with best-effort delivery then specify distribution mode of `broadcast`. This will send batch of events to all active websocket connections for that subscription.

# Connect a websocket and start listening to events

The WebSocket URL can be found in the configuration section of the asset manager, for example: `wss://<instance-url>/endpoint/<env-name>/<service-name>/rest/ws`

Each time you connect your WebSocket, you will need to send a start event for the service to start sending events for the subscription as such:

```
{ "type": "start", "stream": "my-subscription" }
```

For the durable subscriptions, you need to send back an acknowledgment message as such:

```
{ "type": "ack", "stream": "my-subscription", "batchNumber": 10 }
```

Notice that we need to include the `batchNumber` that was provided on the incoming message.

Note that the `batchNumber` is simply a correlation ID between the client and the server for as long as the subscription and the WebSocket connection exist.

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "dms:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "type": "websocket",    "name": "my-subscription",    "errorHandling": null,    "batchSize": null,    "batchTimeout": null,    "retryTimeout": null,    "blockedRetryDelay": null,    "websocket": {}}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../../simpletypes/index.md#fftime) |
| `type` | The delivery type for the subscription (webhooks, or websockets) | `"webhook"` `"websocket"` |
| `name` | Unique name for the event stream | `string` |
| `status` | Status information for the event stream |  |
| `initialSequenceId` | Initial sequence ID to begin event delivery from | `string` |
| `topicFilter` | Regular expression to apply to the topic of each event for server-side filtering | `string` |
| `errorHandling` | When an error is encountered, and short retries are exhausted, whether to skip the event or block the stream (default=block) |  |
| `batchSize` | Maximum number of events to deliver in each batch | `int` |
| `batchTimeout` | Amount of time to wait for events to arrive before delivering an incomplete batch | `FFDuration` |
| `retryTimeout` | Short retry timeout before error handling, in case of webhook based delivery | `FFDuration` |
| `blockedRetryDelay` | Amount of time to wait between retries, when a stream is blocked | `FFDuration` |
| `webhook` | Webhook configuration options | [`WebhookConfig`](./index.md#webhookconfig) |
| `websocket` | WebSocket configuration options | [`WebSocketConfig`](./index.md#websocketconfig) |
| `statistics` | Information about the status and operation of the event stream | [`EventStreamStatistics`](./index.md#eventstreamstatistics) |

## WebhookConfig[​](./index.md#webhookconfig "Direct link to WebhookConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `url` | URL to invoke | `string` |
| `method` | HTTP method to use for the HTTP requests | `string` |
| `tlsConfigName` | Name of a TLS configuration to use for this Webhook | `string` |
| `http` | Base client config for the Webhook HTTP requests | [`HTTPConfig`](./index.md#httpconfig) |

## HTTPConfig[​](./index.md#httpconfig "Direct link to HTTPConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `proxyURL` | URL of a proxy server to use for connections | `string` |
| `requestTimeout` | Maximum time any individual request can take | `FFDuration` |
| `idleTimeout` | Time to leave idle connections in the connection pool | `FFDuration` |
| `maxIdleTimeout` | Maximum time to leave idle connections in the connection pool | `FFDuration` |
| `connectionTimeout` | HTTP connection timeout | `FFDuration` |
| `expectContinueTimeout` | Time to wait for the first response from the server after connecting | `FFDuration` |
| `authUsername` | Username for the HTTP/HTTPS Basic Auth header | `string` |
| `authPassword` | Password for the HTTP/HTTPS Basic Auth header | `string` |
| `requestsPerSecond` | Requests per second | `int` |
| `burst` | Burst | `int` |
| `retry` | Whether to automatically retry failed HTTP requests | `bool` |
| `retryCount` | Maximum number of times to retry | `int` |
| `retryInitialDelay` | Time to wait before the first retry | `FFDuration` |
| `retryMaximumDelay` | Maximum time to wait between retries | `FFDuration` |
| `retryErrorStatusCodeRegex` | Regular expression to apply to the status codes of failed request to determine whether to retry | `string` |
| `maxIdleConns` | Maximum idle connections to leave in the connection pool | `int` |
| `maxConnsPerHost` | Maximum connections per host | `int` |
| `maxIdleConnsPerHost` | Maximum idle connections per host | `int` |
| `httpPassthroughHeadersEnabled` | Proxy request ID or other configured headers from an upstream microservice connection | `bool` |
| `headers` | Headers to add to the HTTP call | [`JSONObject`](../../simpletypes/index.md#jsonobject) |
| `tlsHandshakeTimeout` | Maximum time to wait for the TLS handshake to complete | `FFDuration` |

## WebSocketConfig[​](./index.md#websocketconfig "Direct link to WebSocketConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `distributionMode` | Whether to 'broadcast' messages (at most once), or 'load_balance' requests between connections with acknowledgement (at least once) |  |

## EventStreamStatistics[​](./index.md#eventstreamstatistics "Direct link to EventStreamStatistics")

| Field Name | Description | Type |
| --- | --- | --- |
| `startTime` | Time the stream started | [`FFTime`](../../simpletypes/index.md#fftime) |
| `lastDispatchTime` | Time the stream last dispatched a message | [`FFTime`](../../simpletypes/index.md#fftime) |
| `lastDispatchAttempts` | Number of attempts to dispatch the current batch | `int` |
| `lastDispatchFailure` | Error message for the last failure that occurred | `string` |
| `lastDispatchComplete` | Completion status of the last batch |  |
| `highestDetected` | Highest sequence ID detected | `string` |
| `highestDispatched` | Highest sequence ID dispatched | `string` |
| `checkpoint` | Current checkpoint sequence ID | `string` |
