---
title: "Stream factories"
source: https://docs.kaleido.io/platform/web3-middleware/workflowengine/stream-factories
scraped_at: 2026-07-23T15:56:08.159Z
---

# Stream factories

A stream factory provides a template for creating [event streams](../event-streams/index.md) and a scoping of a collection of streams created from that template. Each factory provides guard rails and assistance for stream creation by defining a more precise schema for the stream creation payload than the generic workflow engine `/streams` API offers.

See [Stream Factory](../reference/streamfactory/index.md) for the full field specification.

## Defining a stream factory[​](./index.md#defining-a-stream-factory "Direct link to Defining a stream factory")

> Kaleido provides stream factories out of the box as part of a connector for a particular ecosystem. Defining your own stream factory is an advanced activity.

A stream factory definition specifies the event source type for all streams created from it. The supported event source types are `handler` and `transaction`.

### Handler[​](./index.md#handler "Direct link to Handler")

When the event source type is `handler`:

- The factory specifies the `provider` and `handler` values. These are fixed for all streams created from the factory.
- The factory specifies a **config type** (referenced by `configTypeId`) that includes a JSON Schema describing the handler's configuration input.

The factory can optionally include a `configMapping` and an `inputSchema`. These have an effect on the structure of the stream creation request message when streams are created using that factory.

- The `configMapping` is a [JSONata](https://jsonata.org/) expression that transforms an input, provided on stream creation, into the handler configuration.
- The `inputSchema` is a JSON Schema that describes the expected shape of the input to the mapping.
- When a `configMapping` is present, the input is first validated against the `inputSchema`, then the JSONata mapping transforms it, and the result is validated against the config type schema. This two-stage validation provides strong guardrails for stream creation.
- When no `configMapping` is present, the input is validated directly against the config type schema.

Stream factories can be configured to assist and abstract the configuration of the **event source** part of the stream. The event processor section is specified freely by the user when creating a stream. The same factory can be used with different processor types (correlation, handler, or transaction dispatch).

## The factory-scoped API[​](./index.md#the-factory-scoped-api "Direct link to The factory-scoped API")

For each stream factory, an OpenAPI document is generated that documents a CRUD interface for streams belonging to that factory. The OpenAPI specification is available at:

- `GET /api/v1/stream-factories/{streamFactoryNameOrID}/api/openapi.json`
- `GET /api/v1/stream-factories/{streamFactoryNameOrID}/api/openapi.yaml`

A Swagger UI is also available for interactive exploration of the factory's API. The Swagger UI is available by navigating your browser to `/api/v1/stream-factories/{streamFactoryNameOrID}/api`

The generated API includes endpoints for listing, querying, creating, getting, updating, and deleting streams -- all scoped to the factory. The schema in this generated API is tailored to the specific factory's config type and input schema, making it much more precise and discoverable than the generic `/streams` endpoint.

## Uniqueness prefix[​](./index.md#uniqueness-prefix "Direct link to Uniqueness prefix")

A stream factory can define a `uniquenessPrefix` that is inherited by all streams created from it, unless it is explicitly overriden when the stream is created.

At runtime, this prefix is prepended to event `topic` and `idempotencyKey` values. This provides namespace isolation between streams from different factories or contexts, ensuring that events from one factory's streams do not inadvertently match triggers or idempotency keys intended for another.

## Managing factory streams[​](./index.md#managing-factory-streams "Direct link to Managing factory streams")

Streams created from a factory default to `started: true` unless the caller explicitly sets `started` to `false` in the creation request.

The factory-scoped API supports full lifecycle management of streams belonging to the factory:

- **List and query** streams belonging to the factory
- **Get** a specific stream, including its current checkpoint data
- **Update** a stream (PUT for full update, PATCH for sparse update) -- for example to change the name, description, or started state
- **Delete** a stream from the factory

## Deleting a stream factory[​](./index.md#deleting-a-stream-factory "Direct link to Deleting a stream factory")

Deletion of a stream factory is blocked if there are any streams still belonging to that factory. This protects against accidental removal of a factory that is actively managing streams.

To force deletion, use the `force` query parameter (`?force=true`). This will delete all streams belonging to the factory before deleting the factory itself.
