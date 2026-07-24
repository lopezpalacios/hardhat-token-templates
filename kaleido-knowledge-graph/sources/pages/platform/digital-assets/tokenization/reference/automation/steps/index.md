---
title: "Steps"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/reference/automation/steps
scraped_at: 2026-07-23T15:53:55.338Z
---

# Steps

A step is the smallest unit of work within a task. A step can perform a specific action determined by its type, and optionally add data into the context of an invoked task. The step type determines its behaviour with each type requiring a specific set of options to be provided. For exact documentation on the options required for each step type, refer to [this document](./index.md).

Further to a step's type specific options, there are 2 categories of options in a step: control flow options, and encoding options.

### Control flow options[​](./index.md#control-flow-options "Direct link to Control flow options")

#### Skip[​](./index.md#skip "Direct link to Skip")

When building a task you can optionally configure a `skip` parameter. This is a [JSONata](https://jsonata.org/) expression that when evaluated determines if the invocation of the step should be skipped. If the expression evaluates to `true`, then the step will be skipped, whilst any other value means the step will be invoked. The provided JSONata expression can reference the task context to conditionally invoke specific steps based on output data from steps that were performed earlier in the task.

#### Error condition[​](./index.md#error-condition "Direct link to Error condition")

If a JSONata expression is provided for the `errorCondition`, after the step has been invoked and returns a response code, then the `errorCondition` expression will be evaluated. If the expression evaluates to `false` the step will be treated as if no error has occurred and will continue as normal. If the expression evaluates to anything other than `false`, the result will be treated as an error and processing of the task will end with an error result.

#### Stop condition[​](./index.md#stop-condition "Direct link to Stop condition")

When a step is invoked, it can return some output and a response code. If a JSONata expression for `stopCondition` is provided, once the step has been invoked and returned a response the expression is then evaluated. If the expression evaluates to the boolean value `false`, the task continues as normal to the next step. if the expression evaluates to the boolean value true`, the task will not process any further steps and will return from the task without invoking any other steps.

### Encoding options[​](./index.md#encoding-options "Direct link to Encoding options")

Each step produces some output data which is stored in the task invocation context. To indicate the type of the data being produced, the step has a `contentType` property which can be set to any mime type. The actual output data is encoded in a way that is suitable for storing in a JSON context, and that encoding is controlled by the `jsonEncoding` property. Valid values for `jsonEncoding` are `base64`, `utf8`, `hex`, and `json`.

### Example[​](./index.md#example "Direct link to Example")

Specific fields for options, and dynamicOptions are purposely excluded here, as they depend on the type of the step that is being used. For more information about fields required by specific steps, [see the step types documentation](../steptypes/index.md).

```
{  "type": "http_request",  "name": "example",  "options": {},  "dynamicOptions": {},  "jsonEncoding": "json",  "contentType": "application/json",  "skip": "$exists(input.skip)",  "stopCondition": "$exists(input.stop)",  "errorCondition": "$exists(steps.example.data.error)"}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| name | Each step must have a unique name, which is where the outputs will be stored in the context. | string |
| description | An optional description of the role or function of the step. | string |
| type | The step type - determines the options available, the behavior, and the output. | string |
| contentType | Optional mime type to declare the content of the output of this step to downstream steps. Defaults to `application/json`. | string |
| errorCondition | Optional JSONata expression that evaluates to a truthy value if the step has failed, or a falsy value if the step has succeeded. If the expression resolves to a string, that string will be used as the custom error message. | string |
| stopCondition | The output from this step is evaluated against the provided JSONata expression. If the expression evaluates to a boolean value of `true`, the task will exit immediately, if it evaluates to `false`, the next step will be invoked. When used with an error condition that both resolve to `true`, the error will take precedence. | string |
| jsonEncoding | The serialization format to use when embedding the step output into a JSON document. The final resolved jsonEncoding will be stored into the task's context, and can be chosen dynamically by a step using "directOption". | string |
| skip | Specify a condition to dynamically determine if a step will run. Conditions are specified as a JSONata expression. If the expression resolves to a boolean value of `true` the step will be run. | string |
| dynamicOptions | Dynamic properties for a step are resolved at runtime. Specify a single dynamic property as a JSONata expression which will evaluate to a string value. To output multiple dynamic properties, specify an object containing with key name values and JSONata expressions as values. | object |
| options | See individual step reference for information on object contents | object |
