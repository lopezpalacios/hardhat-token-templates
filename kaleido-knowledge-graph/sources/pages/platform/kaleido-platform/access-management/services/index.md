---
title: "Services"
source: https://docs.kaleido.io/platform/kaleido-platform/access-management/services
scraped_at: 2026-07-23T15:54:07.326Z
---

# Services

Every service in the Kaleido platform can be configured with permissable access control, that grants a user group or an application permission to access a service.

User groups and applications that have account administrator privileges have full **use** permission to a service. This permits full use of the service in the platform including the entirety of the service's API.

For non-administrators a **use** permission can be granted by creating a specific access permission to the service. For applications it is possible to refine API access down to specific API paths, HTTP Methods, that is more fine-grained than **use** permission.

Refer to the access control model for [services](../access-control-model/index.md#services) and [service API](../access-control-model/index.md) in the platform for more information.

The term service is the generic term for an individual

- Smart contract manger
- Key manager
- Asset manager
- EVM gateway
- Transaction manager
- Block indexer
- Hyperledger FireFly
- Private data manager
- IPFS node
- Hyperledger Besu node

Only users or applications that are account administrators are able to manage access to a service, by creating a service access permission.

Begin managing access to a service by navigating to that service instance and click **Access** on the navigation menu.

On the user groups tab, you can add user groups to grant them access to this service.

Similarly, on the applications tab, you can add applications.

When adding an application, you have the option of refining the access to specific API paths. This is achieved by providing a ruleset as a JSON array of rules that each grant access to some part of that endpoint's API surface area.

For example, to grant access to retrieve a list of all contract interfaces and to invoke any method on any of those contract interfaces, but not provide any other access to the other FireFly APIs (such as listing operations, transactions etc..), you would provide JSON array such as the following:

```
[  {    "resource": {      "matches": "/api/v1/apis/**"    },    "actions": ["POST", "GET"]  },  {    "resource": {      "matches": "/api/v1/apis"    },    "action": "GET"  }]
```

Refer to [Dynamic bindings and fine grained permissions](../../key-concepts/services/index.md#dynamic-bindings-and-fine-grained-permissions) for further examples.

Wildcards can be specified on the `matches` field.

- `*` matches any value for the current URL segment
- `**` matches any number of URL segments

For example:

- `/api/v1/foo/*` will match `/api/v1/foo/bar` but will not match `/api/v1/foo/bar/quz`
- `/api/v1/foo/*/baz` will match `/api/v1/foo/bar/baz` but will not match `/api/v1/foo/bar/quz/baz`
- `/api/v1/foo/**/baz` will match `/api/v1/foo/bar/baz` and will also match `/api/v1/foo/bar/quz/baz`
- `/api/v1/ba*` will match `/api/v1/bar` and will also match `/api/v1/baz` but will not match `/api/v1/bar/quz`
- `/api/v1/ba**` will match `/api/v1/bar` and will also match `/api/v1/baz` and will also match `/api/v1/bar/quz`

`action` can be provided to specify a single HTTP verb or `actions` can be provided to specify an array of HTTP verbs.

API endpoints accept `name` or `id` in the path parmeters. Access will only be granted to an API call if the path specified matches the resource pattern specified in the access control policy. If the `matches` property of the `resource` for the policy rule specifies name (or a wildcarded partial) then the access will only be granted for HTTP requests that specify `name`. Similarly, if the `matches` property specifies `id` then access will only be granted for HTTP request that provide `id`. This rule applies on a per URL segment basis. It is possible to mix `id` and `name` on a single request for different resources in a containment hierarchy. For example, a pattern of `/api/v2/keystores/my-keystore/key/d4634f0d-427d-4ac9-aab4-86cc8c7f6988` would grant access to any HTTP request that provided the correct `name` for the keystore and the correct `id` for the key.

If no ruleset is provided, then the application has full access to all API endpoints exposed by that service.

If the following empty ruleset is provided

```
[]
```

then the application has no access to API endpoints.

NOTE: currently it is not possible to specify fine grained permissions on web sockets. An application has full access to websockets for a given service even when fine-grained permissions are specific for API endpoints.

Services can call each other. Access rules depend on the nature of these relationships. Roughly speaking there are 2 types of dependency:

- *Static dependency* is when one service is configured with a reference to one or more other services. For example, a FireFly service is configured with a reference to a Transaction Manager. This is a static dependency.
- *Dynamic dependency* is when a user of one service, performs an action on that service where they provide a reference to another service. For example, when creating a `Deploy Action` on a Contract manager service, you provide the name of a FireFly service. That reference is only used to perform that specific action and is not an inherent binding between the services. This is a dynamic dependency.

In the case of static dependencies, an account administrator user must configure each service and the relationship between them. Once that has been established, in order to use the dependant service (i.e. the FireFly service in the example above), a user or application must be granted permission to that service but they do not necessarily need access to the dependency service (the Transaction manager in the example above).

In the case of dynamic dependencies, the user (or application) who instigates the action that causes one service to call the other, must have access to both services.

**Stacks**

For configuring access to stacks and the resources within them, please see [stack access management](../../key-concepts/stacks/index.md#stack-access-management).
