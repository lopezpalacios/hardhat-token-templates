---
title: "Identity mapping"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/identity-mapping
scraped_at: 2026-07-23T15:54:41.334Z
---

# Identity mapping

Govern access to signing keys to control which users of connected applications can assume which on chain identities.

[![Identity mapping](../../../../../assets/docs.kaleido.io/platform/assets/images/identity-mapping-7bdd47162c2a539a643beb3addfeec05.png)](https://docs.kaleido.io/platform/assets/files/identity-mapping-7bdd47162c2a539a643beb3addfeec05.png/)

- OIDC provider authenticates user and application
- OIDC provider issues OAuth token to application, containing context about the user, the application and the OIDC provider
- Application presents OAuth token to Key Manager with request to sign a blockchain transaction with a particular signing key
- Key manager evaluates keystore permission policy to decide whether the signing key can be accessed

<details>
<summary>Good for</summary>

- Fine grained access control to multiple signing keys
- Handling mapping for large number of SSO users dynamically to avoid admin costs and potential for error that would result from attempts to synchronise Kaleido platform with identity providers list of users

</details>

<details>
<summary>Works well with</summary>

- EIP-712 signing
- Transaction management
- HD Wallets
- Identity mapping

</details>

<details>
<summary>Prerequisites &amp; corequisites</summary>

- Key management
- OAuth / OIDC integration

</details>

<details>
<summary>Consider alternatives if</summary>

- Access control requirement are coarse grained (e.g. a given application is granted access to all keys in a given set of keystores) then service level access may be good enough.

</details>

## Implementation notes[​](./index.md#implementation-notes "Direct link to Implementation notes")

- Define custom policies for authorizing SSO users who interact with the platform via an external application.
- Build a custom identity context from available OIDC and platform information to identify each SSO user.
- Enforce access controls on external applications at a platform service and API level.
- Define custom policies for accessing and using signing keys, using information from a user's identity context.

## Preparation[​](./index.md#preparation "Direct link to Preparation")

#### Background

Identity mapping is an advanced access control mechanism, and is useful in scenarios where fine-grained control over platform resources is required, or where large amounts of SSO users need to be dynamically mapped to sets of privileged actions on those resources.

It may not be needed in situations where access control requirements are coarse-grained, such as those where an application is granted access to all resources in a particular parent (in which case service-level access controls may suffice).

#### Pre-requisites

An OIDC provider must be configured and available. If a basic provider is needed for testing, [Keycloak](https://www.keycloak.org/getting-started/getting-started-docker) may be a suitable standalone option.

A key manager with at least one keystore must be configured on the platform. Keys may be pre-provisioned (but may also be generated dynamically).

## Usage[​](./index.md#usage "Direct link to Usage")

The following transaction signing scenario uses identity mapping to achieve fine grained access to signing keys.

#### Scenario

There is a Web 2.0 application, external to the Kaleido platform, that needs to send requests to the API of the service named **Service A**. That request will require the signing of a transaction with some key that resides in the key manager service named **Key Manager A**. There are multiple constructs involved when handling such a request in the Kaleido platform. The following diagram highlights some of the key components involved:

[![Kaleido platform overview](../../../../../assets/docs.kaleido.io/platform/assets/images/keymanagementoverview-5064337e8fcd569eb617a426da2a7200.png)](https://docs.kaleido.io/platform/assets/files/keymanagementoverview-cb6db8615b0d1c85e9a66d474cc2c52d.png/)

#### The Kaleido platform API

Any request to a service in the Kaleido platform will be received by the platform's [API Gateway](../../../kaleido-platform/apigateway/index.md). A request will need to present an authentication header that contains the credential to be authenticated by the platform (for OAuth based authentication this will typically be an access token). For this scenario that credential has been obtained from an external SSO system that an external user has already authenticated with.

### Step 1: Application identity and validation[​](./index.md#step-1-application-identity-and-validation "Direct link to Step 1: Application identity and validation")

For any inbound request into the Kaleido platform, the platform will attempt to identify a validated matching [application](../../../kaleido-platform/access-management/applications/index.md).

In our scenario there is only one application, **Application A**, that is to be used to perform signing requests using **Key manager A**. Thus any signing requests must be able to successfully identify as **Application A**. Identifying as any other application in the platform will mean access will not be granted when attempting to perform signing using **Key manager A**.

Any application of type OAuth can be configured with an additional policy known as **identity validation policy**. The result of evaluating this policy determines whether the presented access token is deemed valid when being authenticated by that application. The use of an identity validation policy might be considered when wanting to enforce that access tokens must present a set of specific claims to be able to validate as that application.

The following policy requires that the `azp` claim in the access token needs to be the value `<azp_value>` for it to successfully validate as **Application A**:

```
package application_a_validationdefault allow := falseis_valid_azp(azp) := azp == "<azp_value>"allow {	is_valid_azp(input.azp)}
```

> **Action** Start to create an OAuth application with the necessary OIDC configuration selecting both:
>
> - Define policy to validate the identity of the application
> - Define policy to output an identity context for the application
>
> On the Identity validation step update the Validation policy to be the policy above.
>
> In the policy replace `<azp_value>` with the clientID or applicationID of the OIDC client (application) as registered in the SSO system. In some cases, this can be a value chosen by the SSO administrator (e.g. KeyCloak) but in other cases (e.g. Microsoft Entra ID), it is a system generated unique identifier. In either case, you will need your SSO administrator to provide you with the correct value to use for the application you intend to authorize with this policy.

For more information see [Identity Validation Policy](../../../kaleido-platform/key-concepts/identity-providers/index.md).

### Step 2: Propagating identity context[​](./index.md#step-2-propagating-identity-context "Direct link to Step 2: Propagating identity context")

Once an inbound request has successfully identified as an application in the Kaleido platform, it is possible to extract contextual information about the identity that can be used to make further policy based decisions. This is achieved through specifying **identity context mapping policy** for that application. Such policy might be considered when certain claims must be true to allow access to other parts of the platform. For example the access token must present a certain value for a claim for it to be able to perform certain actions on a resource.

This scenario requires the following values, one of which is related to the identity:

- a static value `<keystore_name>` for the keystore name as it is the only keystore that **Application A** has access to
- the subject claim `sub` in the access token to be used as `key_name` that this authenticated identity will have permission to use

this can be achieved with the following identity context mapping policy:

```
package application_a_identity_contextkeystore_name = "<keystore_name>"key_name = input.sub
```

> **Action** For the application under creation, on the Identity context step update the Identity context mapping policy to the policy above.
>
> In the policy replace `<keystore_name>` with the name of the keystore that the application has been given access to.
>
> With the application fully configured, create the new application.

For more information see [Identity context mapping policy](../../../kaleido-platform/key-concepts/identity-providers/index.md).

### Step 3: Service access[​](./index.md#step-3-service-access "Direct link to Step 3: Service access")

For applications that do not have account administrator privileges, access to the API of a service must be defined through the use of a **service access permission**. A service access permission grants an application access to a service, with a ruleset defining the service API access that the application has.

**Application A** will require sufficient access to **Service A** for it to be able to access the API path it will send requests to. This needs to be:

- any endpoint on the API path `/api/v1/<api-path>/` of **Service A**
- only `POST` actions

The following ruleset allows for such access:

```
[  {    "resource": {      "matches": "/api/v1/<api-path>/**"    },    "actions": ["POST"]  }]
```

> **Action** For any services that will be sent external API requests, create a new service access permission for those services allowing access for applications whose identity will be assumed when accessing the platform.
>
> Replace `<api-path>` with the api path that the application will need to call.
>
> For example if Service A is a FireFly service, the service access could be to allow an application to call a particular contract api so that it is able to invoke the api for a deployed smart contract.
>
> A contract api with the name `erc20-contract-api`, `<api-path>` would be replaced with `/apis/erc20-contract-api` to give a final `matches` value of `/api/v1/apis/erc20-contract-api/**`.

For more information see [Services](../../../kaleido-platform/access-management/services/index.md).

### Step 4: Keystore permissions[​](./index.md#step-4-keystore-permissions "Direct link to Step 4: Keystore permissions")

Once an application has been authenticated with any extracted identity context, and access to the requested API path of **Service A**'s API permitted, the request is then routed to **Service A**'s API.

Such a request may involve needing to perform a signing request, where a service invokes a key manager's API to be able to:

- resolve the identity of a key that will sign the transaction
- perform the signing of the transaction with a resolved key

Key managers in the Kaleido platform can be configured to offer additional access control points for users and applications beyond service access API rules. This is achieved by enabling fine grained permissions on the configuration of a key manager. With fine grained permissions a key manager's access enforcement points will always prevent certain actions being performed unless there is a **keystore permission** in place that permits it.

For this scenario **Key manager A** has been configured with fine grained access, thus for any key resolution and signing requests to be permitted there must exist a keystore permission that will grant access when the associated policy evaluates to `allow = true`.

The policy for a keystore permission can be as permissive or restrictive as required. This scenario requires a permission that will only allow:

- permission to perform the actions `sign`, `resolve` or `create` (create permission will be needed for any potential key creation - additionally see the [key creation recipe](../../../web3-middleware/key-management/keycreation/index.md))
- for access to a single key per end user based on values available in the identity context

this can be achieved with the following keystore permission policy:

```
package application_a_keystore_permissionimport rego.v1default allow := falseis_valid_action(action) := action in ["resolve", "sign", "create"]is_valid_keystore(input_keystore, allowed_keystore) := input_keystore == allowed_keystoreis_valid_key(input_key, allowed_key) := input_key == allowed_keyis_valid_key_paths(input_key_paths, allowed_key_paths) := count(input_key_paths) == count(allowed_key_paths)allow if {    is_valid_action(input.action)    is_valid_keystore(input.identity_context.keystore_name, input.keystore.name)    is_valid_key(input.identity_context.key_name, input.key.name)    is_valid_key_paths([], input.key.keyPaths)}
```

For example if the access token that has been validated as **Application A** has a `sub` claim of `user_12345` (using the identity context mapping policy from Step 2), then the keystore permission would only permit `resolve`, `sign` or `create` actions on a key with the KeyURI of `kld:///keystore/app_a_keystore/key/user12345`. All other actions on that key (e.g. `delete`), and all actions on any other key would be denied permission.

> **Action** For any key manager that needs to have fine grained access control enforced, create a new keystore permission for those services updating the Decision policy to the policy above.

For more information see [Keystore permissions](../../../web3-middleware/key-management/permissions/index.md).
