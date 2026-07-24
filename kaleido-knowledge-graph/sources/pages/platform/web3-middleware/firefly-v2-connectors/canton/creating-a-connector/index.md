---
title: "Creating a Canton connector"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton/creating-a-connector
scraped_at: 2026-07-23T16:10:06.301Z
---

# Creating a Canton connector

This guide covers the Canton-specific steps for creating a FireFly v2 Canton connector that targets a Canton participant node. Once created, the connector exposes the participant's ledger through HTTP APIs and event streams.

For the shared steps and concepts that apply to every connector — stacks, configuration profiles, and connector resources — see [Getting started with connectors](../../getting-started-with-connectors/index.md).

## Before you begin[​](./index.md#before-you-begin "Direct link to Before you begin")

You need a running Canton participant node to connect to. Create your Canton [chain infrastructure](../../../../chain-infrastructure/cantonnodes/overview/index.md) first, following the [Getting started](../../../../chain-infrastructure/cantonnodes/getting-started/index.md) guide, so the participant node is available in your environment.

## Create the connector[​](./index.md#create-the-connector "Direct link to Create the connector")

1. Select **Create Web3 Middleware** to start the guided experience, and choose the **FireFly v2 connectors** product.
2. Select the **Canton** ecosystem. To connect to a participant node running as Chain Infrastructure in the current environment, select your Canton stack. To connect to a participant node hosted elsewhere, follow the **external node** options and provide its connectivity details.
3. Review the summary of the new stack and click **Create**.

## Configure connector resources[​](./index.md#configure-connector-resources "Direct link to Configure connector resources")

Once the stack has been created, click **Configure connector**. The wizard guides you through creating the connector resources, including the standard `canton` API used for protocol-level operations such as DAR upload and contract queries, and the **configuration profiles** that control how the connector behaves.

For Canton, the configuration profile sets up the **contract event listener** — how the connector subscribes to ledger updates from your participant node and streams contract events back to your application. The key Canton-specific attributes are:

| Attribute | Description |
| --- | --- |
| `filters.parties` | Party identifiers to monitor. If empty, the connector listens to all parties on the participant. In multi-party systems, include every party involved to ensure complete archive tracking. |
| `filters.templateIds` | Template IDs for server-side filtering, in `#PackageName:Module:Entity` format. Leave empty to receive events for all templates. |
| `filters.interfaceIds` | Interface IDs for server-side filtering, in `#PackageName:Module:Entity` format. Returns events for any template implementing the given interfaces. |
| `fromCurrentOffset` / `fromOffset` | Where the stream starts: from the current ledger position (skipping history) or from a specific ledger offset. |
| `includeCreatedEventBlob` | Whether created events include the `createdEventBlob`, the cryptographic proof of contract creation required for disclosed contracts in cross-participant exercises. |
| `stream.pollTimeout` / `stream.channelBufferSize` / `stream.batchSize` | Streaming and throughput tuning for how events are buffered and batched between Canton's gRPC stream and the workflow engine. |

For the full set of fields, defaults, and an example payload, see the [Canton Contract Events Conf In](../reference/cantoncontracteventsconfin/index.md) reference.

Review the resources to be created and click **Create**. The connector is now ready to use.

For more on the standard and generated APIs the connector exposes, see [APIs](../apis/index.md).

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

With the connector created, continue with the [Getting started with Canton](../../../../using-the-platform/getting-started/getting-started-canton/index.md) quickstart to upload a DAR, generate a custom API, and exercise contract choices.
