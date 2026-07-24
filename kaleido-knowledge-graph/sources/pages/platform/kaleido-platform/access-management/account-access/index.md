---
title: "Account permissions"
source: https://docs.kaleido.io/platform/kaleido-platform/access-management/account-access
scraped_at: 2026-07-23T15:54:06.083Z
---

# Account permissions

The account platform API contains access management control points for platform resources and each action that can be performed on a resource. Applications and users with account administrator access have full access to all resources and actions within the platform API of an account, whilst others can receive some limited access to platform API resources through service and stack use access.

Account access policies enable precise control of user and application access to platform API resources, allowing for:

- More granular control of access to platform API resources.
- Resource specific context can be used to scope access by account, environment, stack or specific sub resources.
- Control access to perform specific platform API actions including logs and metrics, as well as read, list, create, delete and update actions.
- The ability for OAuth applications to control behaviour dynamically per end user based on values available in that [application’s identity context](../../key-concepts/identity-providers/index.md).

The permissions derived from account access policy are combined with access derived from service and stack use access permissions.

## Creating and editing account access policies[​](./index.md#creating-and-editing-account-access-policies "Direct link to Creating and editing account access policies")

Account access permissions apply to a single application or user group and are defined using [Rego policies](https://www.openpolicyagent.org/docs/latest/policy-language/). For more information on policy authoring see [Policy Authoring](../../key-concepts/policy-authoring/index.md). Policies must return a boolean `allow` value. If `allow` is set to `true` the action will be permitted, otherwise an unauthorized error is returned.

The possible inputs that are available to account permission policies are grouped into the following properties:

- `action` - the action (`input.action`) being performed on the resource, one of:
- `read`, `list` - Enforced when:
- Reading or listing resources through the platform GET APIs.
- `create` - Enforced when:
- Creating a resource through the platform POST/PUT APIs.
- `create`, `update` - Enforced when:
- Updating a resource through the platform PUT APIs.
- Renaming a resource through the platform PUT APIs.
- Stopping or starting a `runtime` or `environment` through the specific platform APIs.
- Adding / Removing sub-resources of the resource through the platform APIs.
- `delete` - Enforced when:
- Deleting a resource through the platform DELETE API.
- `logs` - Enforced when:
- Getting `runtime` logs.
- `metrics` - Enforced when:
- Getting `runtime` metrics.
- `class` - the resource class of the resource on which the action is being performed.
- `environment`
- `stack`
- `network`
- `service`
- `runtime`
- *resource section* - named for the class (above).
- `name` - the name for the resource (if applicable).
- `id` - the id for the resource (if already created).
- `type` - the specific type of the resource (if applicable).
- For example the type of `service` such as `KeyManager`.
- `uri` - the `kld` uri string for the resource.
- `environment` - context about the environment in which the resource is contained (if applicable).
- `name` - the name for the environment.
- `id` - the id of the environment.
- `stack` - context about the stack in which the resource is contained (if applicable).
- `name` - the name for the stack.
- `id` - the id of stack.
- `type` - the type of the stack.
- `product` - the product line of the stack.
- `identity_context` - for applications of type OAuth only, the [identity context](../../key-concepts/identity-providers/index.md) of the application this account permission applies to.

e.g.

```
{  "action": "logs",  "runtime": {    "name": "key-manager",    "id": "r:lcurf1o573",    "type": "KeyManager",    "uri": "kld:///runtimes/r:lcurf1o573"    },  "environment": {    "name": "env1",    "id": "e:v3h9yf357m",  },  "identity_context": {},}
```

## Samples[​](./index.md#samples "Direct link to Samples")

1. Grant an application or user all actions on runtimes, services and network configurations inside one environment and read only access to the environment resource

```
package account_permissionimport rego.v1default allow := falseallow if {  input.class in ["service","runtime","network", "stack"]  input.environment.name == "env1"}allow if {  input.class in ["environment"]  input.action in ["read","list","logs","metrics"]  input.environment.name == "env1"}
```

1. Grant an application or user access to get logs for all runtimes inside two environments

```
package account_permissionimport rego.v1default allow := falseallow if {  input.action in ["logs"]  input.environment.name in ["env1","env2"]}
```

1. Grant an application or user access for specific read-only actions across the whole account.

```
package account_permissionimport rego.v1default allow := falseallow if {  input.action in ["read","list","logs","metrics"]}
```
