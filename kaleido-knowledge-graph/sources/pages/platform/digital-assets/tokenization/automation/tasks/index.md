---
title: "Tasks"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/automation/tasks
scraped_at: 2026-07-23T16:09:21.581Z
---

# Tasks

Tasks are a configurable construct used within the Kaleido platform that contain a series of steps that return some kind of result. Steps inside of a task are run sequentially, perform a single action, and can return some data. Tasks allow you to automate your processes using a mix of configurable on-chain and off-chain data.

## Overview[​](./index.md#overview "Direct link to Overview")

Tasks are a sequential collection of 1 or many steps. Each step can perform a single action, examples actions include HTTP requests, FireFly requests, JSONata templating, etc. Once a step has been invoked and the processing is complete, it will return a status code, and can return some data. The status code of the invocation will be `Continue`, `Error`, or `Return`. The data that is returned from the invocation of the step will be stored into the context of the task.

### Programming model[​](./index.md#programming-model "Direct link to Programming model")

#### Task context[​](./index.md#task-context "Direct link to Task context")

During the processing of a task, there is a data store that contains the outputs of all of the steps within the task. Contained with the data store is a mapping for each of the steps in the task, along with its invocation result, and the data which it returned. Steps within the orchestrated task are able to access data that is stored in the context. In this way, steps can access the data that is output from the invocation of other steps.

#### Skip[​](./index.md#skip "Direct link to Skip")

When designing a task you can optionally configure a `skip` parameter, this is a JSONata expression that when evaluated determines before invocation if the step should be skipped or carry on to be invoked. The provided JSONata expression can reference the task context to conditionally invoke specific steps based on output data from other steps in the task.

When a `skip` parameter is provided, if the template resolves to boolean `true` the step will not be invoked. If the template resolves to any other value, the step will be invoked.

#### Error condition[​](./index.md#error-condition "Direct link to Error condition")

If a JSONata expression for `errorCondition` is provided, once the step has been invoked and a response code has come back, the `errorCondition` expression will be evaluated. If the expression resolves to `false` the step will be treated as if no error has occurred and will continue on as normal. If the expression resolves to anything other than `false`, the result will be treated as an error message and processing of the task will halt with an error result.

#### Stop condition[​](./index.md#stop-condition "Direct link to Stop condition")

When steps are invoked, they can return some data and a response code. If a JSONata expression for `stopCondition` is provided, once the step has been invoked and a response code has come back, the provided JSONata expression is evaluated. If the expression resolves to boolean `false`, the task continues as normal to the next step, if the expression resolves to boolean `true`, the task will not process any further steps and will return from the task without invoking any other steps.

#### Data encoding[​](./index.md#data-encoding "Direct link to Data encoding")

Each step produces some output data which is stored in the task invocation context. To indicate the type of the data being produced, the step has a `contentType` property which can be set to any mime type. The actual output data is encoded in a way that is suitable for storing in a JSON context, and that encoding is controlled by the `jsonEncoding` property. Valid values for `jsonEncoding` are `base64`, `utf8`, `hex`, and `json`.

#### Task output[​](./index.md#task-output "Direct link to Task output")

When a task has been invoked, it returns a JSON payload which is the output of the task. Contained within this payload are 2 important fields, `data` and `info`. Each step in a task will return its own output object containing `data` and `info` fields. When the task has completed, the overall output of the task is considered to be the `data` and `info` fields from the last step in the task.

The `data` field contains the primary output of the step (for instance, for the convert image step, this is the converted image), contained in the JSON encoding that is specified in the options of the step. The `info` field is always a JSON object containing additional information about the invocation of that step, for instance for the HTTP invoke step, the `info` object contains information about the returned headers, and status code.

#### Variable values[​](./index.md#variable-values "Direct link to Variable values")

All steps within a task have one or more configurable options that can be defined using a JSONata expression. Any expression can reference one or more **variables** from a **variable set** associated with the current task. To reference a variable value the JSONata expression uses the `$variables.` prefix followed by the path to the variable. For example the variable named `hostname` is referenced by the value `$variables.hostname`. For more information see [variables](../variables/index.md).

### Step samples[​](./index.md#step-samples "Direct link to Step samples")

See [this document](../steps/index.md) for a list of the types of steps that are available and detailed information about each of them. All of the steps can be used in conjunction with the `skip` and `stopCondition` parameters described above, and have access to the context of the task at runtime.
