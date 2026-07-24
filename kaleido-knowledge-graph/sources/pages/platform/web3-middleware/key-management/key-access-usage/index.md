---
title: "Key access and usage"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/key-access-usage
scraped_at: 2026-07-23T15:55:48.951Z
---

# Key access and usage

There are multiple factors to be considered when working with keys in a key manager service. These include:

- controlling how external requests are identified when accessing the Kaleido platform API
- extracting any context about an identity to make use for subsequent tasks in the platform
- controlling access to the API of an individual service
- providing permission based access to the actions that can be performed on keys within a key manager
- configuring how keys are created within a keystore in a key manager

> Note: only the last two items are specific to key manager services, all other items are applicable to all services in the platform.

The [Identity mapping recipe](../../../using-the-platform/recipes/identity-mapping/index.md) illustrates how these items can be combined into a single scenario.

#### Additional key manager access considerations

As highlighted in the identity mapping recipe scenario, performing actions on keys (such a key resolution and creation) can be achieved without the need to provide direct access to any key manager APIs. It is perfectly valid though to perform key management using a key manager API. For example, perhaps an external Web 2.0 application needs to perform key resolution separately to submitting transaction requests to a key manager. It is important to consider how access should be configured to key manager APIs (or any service API), particularly when access is concerned with resources such as keys.

There are 2 areas of access control that can be configured for a key manager service:

- service access
- keystore permissions

If you want to control which users and applications are able to perform certain actions on certain keys, then this is achievable using just keystore permissions. Keystore permissions however are only able to enforce a subset of actions on keys, those being `resolve`, `sign`, `create`, and `delete`. They are unable to enforce an action like `read` on keystores and keys, for example where an API request is to:

- get the details about a single key
- list all keys within a single keystore
- list all the keystores within a single key manager

Any specific access needs to be controlled at the API surface area of a key manager with the use of one or more service access.

For example, when a user logs into a Web 2.0 application they need to be able to view the details about their own key, or a new key is created when it does not yet exist. In an extension to the [Identity mapping recipe](../../../using-the-platform/recipes/identity-mapping/index.md) the requirement is that **Application A** can resolve keys in keystore **app_a_keystore** on **Key manager A**'s API. But that application should not to be able to access resources a user doesn't have permission to access, otherwise a user could have visibility of keys that they do not own. Access can be enforced by creating a service access permission that is configured:

- for service **Key manager A**
- for application **Application A**
- with a ruleset:
- that can only call `GET` action
- is for any key on the path `/api/v2/resolve/`

this can be achieved with the given ruleset:

```
[  {    "resource": {      "matches": "/api/v2/resolve/*"    },    "actions": ["GET"]  }]
```

Service access to the key manager has been configured to allow only key resolution, ensuring only the resolve API is exposed. Additionally keystore permissions can be used if there is a requirement to control the permissiveness of a resolve request, for example validating the identity context of a user to ensure they are only allowed to resolve or create their own key.
