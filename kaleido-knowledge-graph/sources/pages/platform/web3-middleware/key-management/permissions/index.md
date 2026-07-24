---
title: "Keystore permissions"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/permissions
scraped_at: 2026-07-23T16:10:57.050Z
---

# Keystore permissions

Key manager services can be configured to offer additional access management control points beyond the service access API rules that all services offer. Enabling fine grained permissions allows for:

- More granular control when an API call may result in behaviour that goes beyond REST API CRUD semantics. e.g.
- Submitting a transaction to a FireFly service where the signing key is provided as a key URI may result in that key being created in the key manager service if it doesn’t already exist.
- A PUT key API call may result in the key name being changed, which has knock on effects for name based access management.
- The ability for OAuth applications to control behaviour dynamically per end user based on values available in that [application’s identity context](../../../kaleido-platform/key-concepts/identity-providers/index.md).

When fine grained permissions are enabled the enforcement points will always prevent an action taking place for a user (through user group membership) or application unless there is a policy that allows the action. This means that for key manager services that are already in use, care needs to be taken to create any required permissions **before** enabling fine-grained permissions.

> Note: Keystore permissions do not apply to users (through user group membership) or applications that have account administrator privileges.

## Creating and editing keystore permissions[​](./index.md#creating-and-editing-keystore-permissions "Direct link to Creating and editing keystore permissions")

Keystore permissions apply to a single application or user group and are defined using [Rego policies](https://www.openpolicyagent.org/docs/latest/policy-language/). For more information on policy authoring see [Policy Authoring](../../../kaleido-platform/key-concepts/policy-authoring/index.md). Policies must return a boolean `allow` value. If `allow` is set to `true` the action will be permitted, otherwise an unauthorized error is returned.

The possible inputs that are available to keystore permission policies are grouped into the following properties:

- `action` - the action (`input.action`) being performed on the key, one of:
- `resolve`: Enforced when mapping to a key from a provided key identity (one of either its ID, URI, or an associated public identifier).
- `sign`: Enforced when signing a transaction with a key.
- `create` - Enforced when:
- Creating a key through the key manager service POST/PUT APIs.
- Creating a key as part of key resolution.
- Renaming a key, as it is equivalent to deleting a key with the old name and creating a key with the new name.
- `delete` - Enforced when:
- Deleting a key through the key manager service DELETE API
- Renaming a key, as it is equivalent to deleting a key with the old name and creating a key with the new name.
- `key` - context about the key to which the action is being performed on:
- `name` - optional name for the key.
- `id` - the id of the key (if it already exists).
- `keyHandle` - the key handle identifier for the key (if it already exists).
- `attributes` - optional attributes for the key.
- `spec` - the specification of the key.
- `keyPaths` - an optional array of key path segments to represent the location (folders) to the key in the keystore, each key path segment has a `name` and a determined `index`.
- `address` - the ethereum address of the key. To support v1 of keystore permission policies, **deprecated** and not recommended for usage in keystore permission policies.
- `path` - the path (now know as `keyHandle`) identifier for the key. To support v1 of keystore permission policies, **deprecated** and not recommended for usage in keystore permission policies.
- `uri` - the v1 spelling of the key URI for the key. To support v1 of keystore permission policies, **deprecated** and not recommended for usage in keystore permission policies.
- `keystore` - context about the keystore to which the key resides within:
- `name`- the name for the keystore
- `id` - the id for the keystore
- `type` - the type of the keystore
- `identity_context` - for applications of type OAuth only, the [identity context](../../../kaleido-platform/key-concepts/identity-providers/index.md) of the application this keystore permission applies to.
- `wallet` - context about the keystore to which the key resides within. To support v1 of keystore permission policies the following inputs are still provided but **deprecated** and not recommended for usage in keystore permission policies:
- `name` - the name for the keystore
- `id` - the id for the keystore
- `type` - the type of the keystore

e.g.

```
{  "action": "sign",  "key": {    "name": "dev_key_one",    "id": "k:lcurf1o573",    "keyHandle": "m/44'/60'/1'/0/0",    "attributes": {      "label": "Used for testing dev",      "path": "m/44'/60'/1'/0/0"    },    "spec": "secp256k1",    "keyPaths": [      {        "index": 0,        "name": "dev_keys"      }    ],    "address": "0xb4edbb4afa23d8b2feaf6e58d5c74bfccbcf9194", //deprecated    "path": "m/44'/60'/1'/0/0",  //deprecated    "uri": "kld:///keystore/test/key/dev_keys/dev_key_one"  //deprecated  },  "keystore": {    "name": "test",    "id": "w:v3h9yf357m",    "type": "hdwallet"  },  "identity_context": {},  "wallet": {  //deprecated    "name": "test",     "id": "w:v3h9yf357m",    "type": "hdwallet"  }}
```

## Samples[​](./index.md#samples "Direct link to Samples")

1. Grant an application or user full access to a single statically defined key `kld:///keystore/test/key/dev_keys/dev_key_one`

```
package keystore_permissiondefault allow := falseallow {  input.key.name == "dev_key_one"  input.keystore.name == "test"  input.key.keyPaths[0].name == "dev_keys"}
```

1. Grant an OAuth application full access to a single key per end user based on values available in the identity context.

```
package keystore_permissiondefault allow := falseallow {  input.key.name == input.identity_context.user  input.keystore.name == input.identity_context.organization}
```

1. Grant an OAuth application access to all keys but restrict the actions that can performed based on a role that is available in the identity context.

```
package keystore_permissionimport future.keywords.ifdefault allow := falseallow if input.action == "resolve"allow {  input.identity_context.role == "editor"  input.action == "sign"}allow {  input.identity_context.role == "admin"  input.action == "create"}allow {  input.identity_context.role == "admin"  input.action == "delete"}
```
