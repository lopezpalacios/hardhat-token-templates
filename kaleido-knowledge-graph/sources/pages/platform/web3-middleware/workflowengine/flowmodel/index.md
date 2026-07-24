---
title: "Flow model"
source: https://docs.kaleido.io/platform/web3-middleware/workflowengine/flowmodel
scraped_at: 2026-07-23T15:56:02.481Z
---

# Flow model

[![overview](../../../../../assets/docs.kaleido.io/platform/assets/images/flow_model-a4d08192b133dff56561dc97c5e90073.png)](https://docs.kaleido.io/platform/images/flow_model.png/)

Workflows contain a set of stages that transactions move through, before completing with success or failure.

All processing happens **outside** of the workflow engine in handlers that connect over Websockets.

The workflow maintains the state of the transaction, and delivers batches of evaluations to the handlers.

Different handlers, running in different provider runtimes, can all participate in the same workflow.

Handlers evaluate because either:

- The stage has changed
- An event has occurred
- Engine restart, page-in, or stale timeout

Transitions between stages are determined by handlers. As such workflow documents do not define a fixed set of possible transitions.

## Workflow constructs[​](./index.md#workflow-constructs "Direct link to Workflow constructs")

Workflow documents contain the following constructs.

See [Reference](../reference/workflowdefinition/index.md) for the full specification of a workflow document.

### Operations[​](./index.md#operations "Direct link to Operations")

Every transaction that enters a workflow is associated with an `operation`. There are three types of operation:

- `asynchronous` - the transaction state will be persisted reliably, and the transaction will run until completion in the background.
- `synchronous` - the transaction will run in-line with the requester's API call, and the state will only be held in memory
- `subflow` - designates the operation is for embedding this workflow as a subflow within a parent workflow

### Stages[​](./index.md#stages "Direct link to Stages")

At any point in time a transaction is associated with a single stage in a workflow.

For `pending` stages the transaction is considered in-flight. The workflow engine will keep re-evaluating on that stage, and processing events for the transaction, until the handler moves the transaction onto another stage.

For `success` and `failure` stages the workflow is considered complete. You can define multiple stages of these types with different names, to distinguish between different results.

#### Input Mapping[​](./index.md#input-mapping "Direct link to Input Mapping")

Stages have an `inputMap` that takes a subset of the full transaction state, to be passed to the handler.

These maps are defined in a language called [JSONata](https://jsonata.org/), which provides a friendly syntax for building JSON payloads and includes advanced functions.

A mix of static and dynamic data can be included in the map to configure the behavior of the handler for the stage.

#### Directed handlers[​](./index.md#directed-handlers "Direct link to Directed handlers")

While not formally part of the flow document syntax, it is a common convention for stages to take direction on which stage to transition to after they have completed processing.

> The workflow document itself does not define the order of processing. Stage and event handlers are responsible for transitioning the flow.

Simple stages that perform a piece of processing and result in success or failure, are encouraged to support the following properties on their input:

- `nextStage` - the stage to transition to once complete
- `failureStage` - the stage to transition to on failure
- Handlers should include a state update to `/error` with a failure reason

#### Queue reduce[​](./index.md#queue-reduce "Direct link to Queue reduce")

Some special stages are responsible for assigning order to transactions within a sequence. To do this, they need access to state not just from the current transaction, but an aggregated view of all the transactions ahead of this transaction.

To support this the workflow engine provides a reducer function. Queue reducers are only supported when the transaction is running in a sequenced subflow.

See [Subflows](../subflows/index.md) for more information.

### Events[​](./index.md#events "Direct link to Events")

Transaction events can occur at any time, and are not necessarily related to the current stage of the transaction.

Events are defined in a flow, and assigned to handlers for processing, by matching on the `topic` of the incoming events.

Handlers processing events can be the same handlers as processing stages, or different handlers specific to those events.

The primary patterns of use for events are as follows:

#### Asynchronous request/reply[​](./index.md#asynchronous-requestreply "Direct link to Asynchronous request/reply")

The handler for a stage might submit work to a remote API or system that will be slow to complete. A human approval flow for example.

Once the action has been completed, the workflow needs to be notified so it moves onto the next stage. To do this a Transaction Event is submitted directly to the associated transaction ID, with an appropriate topic.

The connector/adapter for the remote system in this case contains:

1. A stage handler to initiate the work, which generates the request to the remote system.
- This code must be idempotent, as the workflow might re-evaluate the stage multiple times before the completion.
- It is good practice to record the IDs and timestamps of the requests made to the remote system in the transaction state in the workflow.
2. A system-specific way of detecting the completion in the remote system, and extract from that completion the Transaction ID for the transaction waiting for the result.
- The event must be submitted by API to the workflow engine, with the transaction ID

Kaleido uses this pattern for example in:

- Policy engine approval workflows
- Key Management System remote cold signing workflows

#### Triggered re-evaluation[​](./index.md#triggered-re-evaluation "Direct link to Triggered re-evaluation")

Flows can reach a point in their processing where they need to evaluate multiple events from a particular source, to perform a high context decision.

A primary example is blockchain confirmation management. Once a transaction is submitted to a blockchain, it might be necessary to check inclusion in blocks for a period of time until that transaction is considered finalized.

This might take a long time, and potentially require the workflow to submit transactions to the blockchain multiple times (depending on gas economics, or simply because the mempool discarded the transaction).

The workflow engine provides the following constructs to support these scenarios:

- `Event matchers` - the handler for a flow stage can register interest in a particular topic of `correlation` events being continually submitted to the workflow engine by another handler
- From that point, each time a matching event occurs the corresponding event handler will be triggered for the transaction
- The events in this case do not need to target a transaction directly, instead the transactions match the events by topic
- Once the transaction completes, the event matcher is automatically cancelled
- `Ephemeral events` - when registering an event matcher, the handler can choose to reduce overhead on the workflow engine by marking events as `ephemeral`
- Ephemeral events are not persisted, they are only passed to the transaction if it is actively processing
- Use this option when events occur regularly, so if one is missed then a future event will be detected

### Subflows[​](./index.md#subflows "Direct link to Subflows")

A workflow defines how it will invoke other workflows as subflows.

The definition in the calling workflow describes:

- The subflow operation to call
- The input data to pass
- The stage or subflow to transition to on success
- The mapping of the output data back into the transaction state
- An optional mapping of a `sequence` to use for the subflow

For more information see [Subflows](../subflows/index.md).

### Constants[​](./index.md#constants "Direct link to Constants")

Workflow documents can contain static data in the document that is used in multiple mappings.

This avoids repeated content in the flow document.

### Configuration profiles[​](./index.md#configuration-profiles "Direct link to Configuration profiles")

Handlers can have sophisticated and configurable processing.

Rather than needing to pull all of the configuration for a handler into the `inputMap` on the `stage`/`event`, a handler can be provided a configuration profile.

Workflows specify the type of configuration required for the handler. Then the configuration itself is stored separately in the workflow engine.

Configuration profiles types include a JSON Schema, so the workflow engine pre-validates all configuration profiles.

Multiple configuration profiles of the same type can be configured, and be bound to different workflow deployments.

You can also dynamically pick a configuration profile at runtime using a mapping from the transaction input, or the transaction state.

### Bindings[​](./index.md#bindings "Direct link to Bindings")

Bindings are used to provide a separation of concerns between development of workflow documents, and the runtime configuration of a particular environment.

The core workflow document is developed using logical identifiers, which are then bound to specific instances in each deployment.

The following types of bindings are used:

- `Handler bindings` - to map stages and events to runtime instances of handlers, which run in `providers` that connect to the workflow engine and register their available handlers
- `Subflow bindings` - to map subflow definitions to deployed workflow instances
- `Config profiles` - to map required config profiles, to instances of config profiles or dynamic mapping policies
