---
title: "Workflow Definition"
source: https://docs.kaleido.io/platform/web3-middleware/workflowengine/reference/workflowdefinition
scraped_at: 2026-07-23T15:56:06.585Z
---

# Workflow Definition

The workflow definition document as described in [Flow model](../../flowmodel/index.md)

### Example[​](./index.md#example "Direct link to Example")

```
{    "operations": [        {            "name": "operation1",            "description": "Example operation",            "type": "asynchronous",            "stage": "stage1",            "stateUpdates": null,            "inputSchema": {                "type": "object"            },            "outputSchema": {                "type": "object"            }        }    ],    "stages": [        {            "name": "stage1",            "type": "pending",            "handler": "handler1",            "inputMap": {                "jsonata": "state.input",                "rego": ""            },            "configProfile": {                "type": "profileType1",                "name": "config1"            }        },        {            "name": "complete",            "type": "success",            "handler": ""        },        {            "name": "failed",            "type": "failure",            "handler": ""        }    ],    "subflows": [        {            "name": "subflow1",            "operation": "subflowOperation1",            "description": "subflow op 1",            "sequenceMap": {                "jsonata": "state.mapped.sequence",                "rego": ""            },            "inputMap": {                "jsonata": "state.forSubflow",                "rego": ""            },            "outputPath": "/subflow1",            "nextStage": "complete",            "errorStage": "failed"        }    ],    "events": [        {            "name": "event1",            "topicMatch": "prefix\\..*",            "handler": "handler1",            "inputMap": {                "jsonata": "state.input",                "rego": ""            }        }    ]}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `categories` | Logical groupings for operations, affecting API paths and OpenAPI tags | [`FlowCategory\[\]`](index.md#flowcategory) |
| `operations` | The operations of the workflow definition | [`FlowOperation\[\]`](index.md#flowoperation) |
| `stages` | The stages of the workflow definition | [`FlowStage\[\]`](index.md#flowstage) |
| `subflows` | The subflows used by this workflow, which must be bound to other flows to invoke | [`FlowSubflow\[\]`](index.md#flowsubflow) |
| `events` | The events that can be handled for this workflow | [`FlowEventHandler\[\]`](index.md#floweventhandler) |
| `constants` | Predefined data that can be combined with the state in the inputMap for any stage | `` |
| `apiOptions` | Options that configure the auto-generated workflow API surface | [`WorkflowAPIOptions`](./index.md#workflowapioptions) |

## FlowCategory[​](./index.md#flowcategory "Direct link to FlowCategory")

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | The name of the category, used as the API path prefix | `string` |
| `displayName` | A human-readable display name for the category, used as the OpenAPI tag | `string` |
| `description` | A description of the category | `string` |

## FlowOperation[​](./index.md#flowoperation "Direct link to FlowOperation")

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | The name of the operation to use when submitting or invoking this operation | `string` |
| `category` | The category to group this operation under, affecting its API path prefix | `string` |
| `alias` | An alternative name for the operation in the API path. If an alias is provided, then it must not be the same as any other operation with the same category property. Given thgat aliases only need to be unique within a category, they can often be shorter and friendlier than the operation name which needs to be unique across the whole workflow. Aliases are used to generate http path segements in workflow APIs and are thus constrained to the same set of allowed characters as operation name i.e. must be 1-64 characters, including alphanumerics (a-zA-Z0-9), dot (.), dash (-) and underscore (_), and must start/end in an alphanumeric. | `string` |
| `description` | Description for the operation | `string` |
| `type` | 'asynchronous' operations are submitted and tracked to completion in the background (use an idempotencyKey to avoid duplication). 'synchronous' operations are invoked in-line and receive results (or timeout/fail) | `"pending"` `"success"` `"failure"` `"asynchronous"` `"synchronous"` `"subflow"` |
| `stage` | The first stage to handle transactions that come into the workflow via this operation | `string` |
| `admissionSubflow` | A subflow containing stages that are invoked synchronous as part of the API to submit an asynchronous workflow, before it is accepted into the engine for processing | `string` |
| `subflow` | A subflow to delegate to for the operation (mutually exclusive with stage) | `string` |
| `stateUpdates` | Array of state JSON patch operations to apply after applying the 'input' before passing the transaction to the first stage | [`PatchOp\[\]`](index.md#patchop) |
| `inputSchema` | OpenAPI compliant JSON Schema for the input payload for this operation | [`JSONAny`](../simpletypes/index.md#jsonany) |
| `outputSchema` | OpenAPI compliant JSON Schema for the output payload of this operation. For synchronous transactions only | [`JSONAny`](../simpletypes/index.md#jsonany) |
| `outputMap` | Map the output (conforming to the outputSchema) from the 'state', 'transaction' and 'constants'. Runs in the context of the final the successful completion stage (errors are handled separately) | [`FlowMapping`](./index.md#flowmapping) |

## PatchOp[​](./index.md#patchop "Direct link to PatchOp")

| Field Name | Description | Type |
| --- | --- | --- |
| `op` | The operation for the JSON Patch (per RFC6902, or 'jsonata') | `"jsonata"` `"add"` `"remove"` `"replace"` `"move"` `"copy"` `"test"` |
| `path` | The path for the JSON Patch operation (per RFC6902) | `string` |
| `from` | The from location for the JSON Patch (per RFC6902) | `string` |
| `value` | The value for the JSON Patch operation (per RFC6902) | [`JSONAny`](../simpletypes/index.md#jsonany) |
| `jsonata` | When the 'op' is 'jsonata' this expression will be evaluated against the transaction before running an 'add' operation with the resulting value | [`JSONataExpression`](./index.md#jsonataexpression) |
| `location` | Patch applies to a non-default state location, such as the 'reducer' state that is made available across flows to run reducer functions across multiple queued transactions | `"workflow"` `"reducer"` |

## JSONataExpression[​](./index.md#jsonataexpression "Direct link to JSONataExpression")

## FlowMapping[​](./index.md#flowmapping "Direct link to FlowMapping")

| Field Name | Description | Type |
| --- | --- | --- |
| `jsonata` | The JSONata mapping of the workflow | `string` |
| `allowEmptyJSONataResult` | If no result is found for the JSONata mapping, then return null rather than failing | `bool` |
| `rego` | The rego mapping of the workflow | `string` |

## FlowStage[​](./index.md#flowstage "Direct link to FlowStage")

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | The name of the stage | `string` |
| `type` | The type of the stage | `"pending"` `"success"` `"failure"` `"asynchronous"` `"synchronous"` `"subflow"` |
| `handler` | The handler of the stage | `string` |
| `fullState` | When true the full 'state' will be passed to the handler, along with any mapped input | `bool` |
| `inputMap` | The map for input data to the handler, supplied the 'state' and 'constants' - required if fullState is not true | [`FlowMapping`](./index.md#flowmapping) |
| `errorRetry` | The error retry of the stage | [`FlowHandlerRetry`](./index.md#flowhandlerretry) |
| `configProfile` | An optional configuration profile to bind to this stage providing dynamically configuration the workflow operation | [`FlowConfigProfileBinding`](./index.md#flowconfigprofilebinding) |
| `defaultFailure` | When a workflow contains multiple failure stages, defaultFailure must be set on exactly one stage to designate it the default | `bool` |
| `queueReduce` | The queue reducer of the stage | [`FlowReducer`](./index.md#flowreducer) |
| `staleRetry` | The stale retry of the stage | [`FlowHandlerRetry`](./index.md#flowhandlerretry) |

## FlowMapping[​](./index.md#flowmapping-1 "Direct link to FlowMapping")

| Field Name | Description | Type |
| --- | --- | --- |
| `jsonata` | The JSONata mapping of the workflow | `string` |
| `allowEmptyJSONataResult` | If no result is found for the JSONata mapping, then return null rather than failing | `bool` |
| `rego` | The rego mapping of the workflow | `string` |

## FlowHandlerRetry[​](./index.md#flowhandlerretry "Direct link to FlowHandlerRetry")

| Field Name | Description | Type |
| --- | --- | --- |
| `disabled` | True if the action is disabled | `bool` |
| `condition` | The condition to retry the action | [`FlowMapping`](./index.md#flowmapping) |
| `tuning` | The tuning for the action retry | [`RetryCalculator`](./index.md#retrycalculator) |

## RetryCalculator[​](./index.md#retrycalculator "Direct link to RetryCalculator")

| Field Name | Description | Type |
| --- | --- | --- |
| `initialDelay` | The initial delay to use for retry tuning | `FFDuration` |
| `maxDelay` | The maximum delay to use for retry tuning | `FFDuration` |
| `factor` | The factor to use for retry tuning | `float64` |

## FlowConfigProfileBinding[​](./index.md#flowconfigprofilebinding "Direct link to FlowConfigProfileBinding")

| Field Name | Description | Type |
| --- | --- | --- |
| `type` | The type of configuration profile that is to be bound to this stage, allowing the stage to know the schema of the data it is supplied in the config profile | `string` |
| `name` | A fixed name for the config profile to bind to the stage. Mutually exclusive with nameMap | `string` |

## FlowReducer[​](./index.md#flowreducer "Direct link to FlowReducer")

| Field Name | Description | Type |
| --- | --- | --- |
| `initializer` | The initializer for the reducer | [`FlowMapping`](./index.md#flowmapping) |
| `reducer` | The reducer for the workflow | [`FlowMapping`](./index.md#flowmapping) |

## FlowMapping[​](./index.md#flowmapping-2 "Direct link to FlowMapping")

| Field Name | Description | Type |
| --- | --- | --- |
| `jsonata` | The JSONata mapping of the workflow | `string` |
| `allowEmptyJSONataResult` | If no result is found for the JSONata mapping, then return null rather than failing | `bool` |
| `rego` | The rego mapping of the workflow | `string` |

## FlowHandlerRetry[​](./index.md#flowhandlerretry-1 "Direct link to FlowHandlerRetry")

| Field Name | Description | Type |
| --- | --- | --- |
| `disabled` | True if the action is disabled | `bool` |
| `condition` | The condition to retry the action | [`FlowMapping`](./index.md#flowmapping) |
| `tuning` | The tuning for the action retry | [`RetryCalculator`](./index.md#retrycalculator) |

## FlowMapping[​](./index.md#flowmapping-3 "Direct link to FlowMapping")

| Field Name | Description | Type |
| --- | --- | --- |
| `jsonata` | The JSONata mapping of the workflow | `string` |
| `allowEmptyJSONataResult` | If no result is found for the JSONata mapping, then return null rather than failing | `bool` |
| `rego` | The rego mapping of the workflow | `string` |

## RetryCalculator[​](./index.md#retrycalculator-1 "Direct link to RetryCalculator")

| Field Name | Description | Type |
| --- | --- | --- |
| `initialDelay` | The initial delay to use for retry tuning | `FFDuration` |
| `maxDelay` | The maximum delay to use for retry tuning | `FFDuration` |
| `factor` | The factor to use for retry tuning | `float64` |

## FlowSubflow[​](./index.md#flowsubflow "Direct link to FlowSubflow")

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | The name of the subflow that can be routed to by operations and handlers in the flow | `string` |
| `operation` | The operation to invoke in the bound workflow when this subflow is invoked | `string` |
| `description` | The description of the subflow | `string` |
| `sequenceMap` | Extract a single 'sequence' string result from the 'state.input', 'transaction' and 'constants'. Usually the identifier of a signing key (externally owned account) for blockchain operations. For asynchronous operations only, to determine the ordering context to schedule processing and track completion. | [`FlowMapping`](./index.md#flowmapping) |
| `inputMap` | Map for the input to pass to the subflow operation | [`FlowMapping`](./index.md#flowmapping) |
| `outputPath` | The JSON Path to write the output from the invoked subflow operation when it completes, for example '/subflow1' | `string` |
| `nextStage` | The stage to route to when the subflow completes successfully. Mutually exclusive with nextSubflow | `string` |
| `nextSubflow` | A subflow to route to when this subflow completes successfully. Mutually exclusive with nextStage | `string` |
| `errorStage` | The state to route to if the subflow completes with failure | `string` |

## FlowMapping[​](./index.md#flowmapping-4 "Direct link to FlowMapping")

| Field Name | Description | Type |
| --- | --- | --- |
| `jsonata` | The JSONata mapping of the workflow | `string` |
| `allowEmptyJSONataResult` | If no result is found for the JSONata mapping, then return null rather than failing | `bool` |
| `rego` | The rego mapping of the workflow | `string` |

## FlowEventHandler[​](./index.md#floweventhandler "Direct link to FlowEventHandler")

| Field Name | Description | Type |
| --- | --- | --- |
| `name` | A descriptive name for the event that can occur in this workflow | `string` |
| `topicMatch` | A regular expression to apply to the topic of a transaction event match it and drive this handler | `string` |
| `handler` | The handler of the stage | `string` |
| `fullState` | When true the full 'state' will be passed to the handler, along with any mapped input | `bool` |
| `inputMap` | The map for input data to the handler, supplied the 'state' and 'constants' - required if fullState is not true | [`FlowMapping`](./index.md#flowmapping) |
| `errorRetry` | The error retry of the stage | [`FlowHandlerRetry`](./index.md#flowhandlerretry) |
| `configProfile` | An optional configuration profile to bind to this stage providing dynamically configuration the workflow operation | [`FlowConfigProfileBinding`](./index.md#flowconfigprofilebinding) |

## FlowMapping[​](./index.md#flowmapping-5 "Direct link to FlowMapping")

| Field Name | Description | Type |
| --- | --- | --- |
| `jsonata` | The JSONata mapping of the workflow | `string` |
| `allowEmptyJSONataResult` | If no result is found for the JSONata mapping, then return null rather than failing | `bool` |
| `rego` | The rego mapping of the workflow | `string` |

## FlowHandlerRetry[​](./index.md#flowhandlerretry-2 "Direct link to FlowHandlerRetry")

| Field Name | Description | Type |
| --- | --- | --- |
| `disabled` | True if the action is disabled | `bool` |
| `condition` | The condition to retry the action | [`FlowMapping`](./index.md#flowmapping) |
| `tuning` | The tuning for the action retry | [`RetryCalculator`](./index.md#retrycalculator) |

## RetryCalculator[​](./index.md#retrycalculator-2 "Direct link to RetryCalculator")

| Field Name | Description | Type |
| --- | --- | --- |
| `initialDelay` | The initial delay to use for retry tuning | `FFDuration` |
| `maxDelay` | The maximum delay to use for retry tuning | `FFDuration` |
| `factor` | The factor to use for retry tuning | `float64` |

## FlowConfigProfileBinding[​](./index.md#flowconfigprofilebinding-1 "Direct link to FlowConfigProfileBinding")

| Field Name | Description | Type |
| --- | --- | --- |
| `type` | The type of configuration profile that is to be bound to this stage, allowing the stage to know the schema of the data it is supplied in the config profile | `string` |
| `name` | A fixed name for the config profile to bind to the stage. Mutually exclusive with nameMap | `string` |

## WorkflowAPIOptions[​](./index.md#workflowapioptions "Direct link to WorkflowAPIOptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `suppressTransactionQuery` | When true, omits routes for querying asynchronous transactions submitted through this API | `bool` |
