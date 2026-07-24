---
title: "Variables"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/automation/variables
scraped_at: 2026-07-23T15:53:52.224Z
---

# Variables

Asset managers provide the ability to create and manage user-defined values know as **variables**. When a variable is referenced in the configuration of a task, it is evaluated to its associated value when that task is invoked. The benefits of using variables in tasks include:

- keeping sensitive or secret data values out of task configuration
- reducing the need to update the configuration of a task as it moves through a DevOps pipeline
- sharing common values between multiple tasks

For example, consider an HTTP request step in a task that needs to send an authorization header to authenticate with the url for the request. The authorization header value is defined as a JSONata expression that references a variable that holds that value. Using a variable means that the potentially sensitive authorization header is not in the configuration of the task, and reduces the likelihood of that value from being seen when that task is invoked.

## Variable management[​](./index.md#variable-management "Direct link to Variable management")

Variables are managed by an asset manager through the use of **variable sets**. A variable set is a single set of variables defined as a valid JSON object. A variable set has the following properties:

- A unique **name** to identify the variable set
- An optional **description**
- A **classification** type of the variables, set to one of the following:
- **visible**: all variables in the variable set are not considered to be secret. When a task references this variable set, and the full context is returned in the response of a task invocation, all occurrences of variables will be visible.
- **redacted**: variables in the variable set should be redacted when they occur in the context of any task invocation response. When a task references this variable set and the full context is returned in the response of a task invocation, all exact occurrences of variables in the context will be redacted (no redaction takes place on the output of any step or task result).
- **secret**: variables in the variable set are considered to be secret. When a task references this variable set then the response of a task invocation will never return the full context to prevent variables that are secret from being visible (no redaction takes place on the output of any step or task result). Furthermore when updating the classification of an existing variable set that has a classification of secret, a new variables value must be provided.
- A **variables** value that must be a valid JSON object of variables with values that can be referenced by a task. This allows for any valid JSON that can be deeply nested in structure whilst having any value and type.

## Creating variable sets[​](./index.md#creating-variable-sets "Direct link to Creating variable sets")

Management of variables in the Kaleido platform UI is located on the **Configuration** of any asset manager under the **Variables** tab. When creating a new variable set provide a name, optional description, set a classification, and define the set of variables for that variable set.

![Variable set create](../../../../../../assets/docs.kaleido.io/platform/assets/images/variable-set-create-277fb14cb99e31036f9c4f03065e0bcf.png)

If using the asset manager API, variable sets are managed using the `/variable-sets` API. For example creating a variable set with the:

- name **test_system_variables**
- classification **secret**
- one variable named **apiKey** with the value **testSystemApiKey**

a **PUT** request is sent to the `/secrets/test_system_variables` path on the asset manager REST endpoint with the following request body:

```
{  "description": "Variables for the test system",  "classification": "secret",  "variables": {    "apiKey": "testSystemApiKey"  }}
```

## Updating variable sets[​](./index.md#updating-variable-sets "Direct link to Updating variable sets")

A variable set can be updated by providing new values for any of its properties. When the `classification` property of a variable set is updated from a current value of `secret` to either `visible` or `redacted`, a new `variables` value must also be provided. It is only possible to update the entire `variables` value, and not a single value at a path under the `variables` object.

## Using variables[​](./index.md#using-variables "Direct link to Using variables")

The scope of where a variable set can be used is bound to the asset manager within which it was created. To be able to use a variable in a task, then the following must be true:

- The task configuration references that variable correctly
- Any invocation of that task must also identify the variable set that contains that variable

### Referencing a variable[​](./index.md#referencing-a-variable "Direct link to Referencing a variable")

Variables can be referenced by any part of a task's configuration in the following locations:

- the value of the **Template** field for a **JSONata template** step
- the value of the **Function** field for a **JavaScript** step
- the value of the **EJS template** field for a **EJS template** step
- the following control flow options for any step:
- `errorCondition`
- `skip`
- `stopCondition`
- Any additional options for any steps that are defined using JSONata (known as `dynamicOptions`)

> For more information on step options see [steps](../../reference/automation/steps/index.md).

All variables are referenced in any JSONata expression through the use of a `$variables.` prefix followed by the path to the variable. When referencing variables in either a JavaScript step's Function field or EJS template step's EJS template field, the prefix is `variables.`.

For example the header for a HTTP request step can reference a variable rather than harcoding the value in the configuration:

```
steps:  - dynamicOptions:      headers: '{ "Authorization": $variables.authheader }'    name: get_resources    options:      method: GET      url: https://kld.endpoint.com/resources    type: http_request
```

### Invoking tasks with variables[​](./index.md#invoking-tasks-with-variables "Direct link to Invoking tasks with variables")

When a task references a variable, the invocation of that task must also identify the variable set where that variable resides in order for the reference to resolve to the variable's value. How the variable set is identified depends on the type of the task invocation.

A task can be invoked by one of the following invocation types:

- performing a single **task invocation** using the asset manager API `/invocations` or the Kaleido platform UI
- being invoked from a **Create task invocation** step in a task
- being invoked from a **FireFly listener** or **Data model listener**

To use a variable set for any of these invocation types then the task must be associated with that variable set before being invoked. This can be achieved by setting the variable set for the task. In the Kaleido platform UI select a variable set when either creating or updating a task. Select an existing variable set or create a new variable set to use.

Once a variable set is defined for a task, any subsequent invocations of that task or version of that task will be invoked with that variable set. Any reference to variables will use the variable values of that variable set.

A task's variable set can be updated to a different variable set, or be updated to have no variable set.

> Note that any update of task's variable set, or to the task's variable set variables will have an immediate effect. Any in-flight and subsequent task invocations will use the updated variable set and its variables.

### Inline task invocation[​](./index.md#inline-task-invocation "Direct link to Inline task invocation")

In the Kaleido platform UI when authoring a task using the task builder the current configuration of the task can be invoked to faciliate evaluating the behaviour of a task, known as inline task invocation. Similarly as for other task invocations, the variable set must be set before evaluating any current task configuration that referenced variables.
