---
title: "Applications"
source: https://docs.kaleido.io/platform/kaleido-platform/key-concepts/applications
scraped_at: 2026-07-23T15:54:13.495Z
---

# Applications

An application provides authentication and access control to external applications & integrations connecting to the Kaleido platform using APIs. Applications are granted access separately to [users and groups](../users/index.md).

There are two mechanisms for authenticating applications, using API keys or by identity provider.

## API keys[​](./index.md#api-keys "Direct link to API keys")

API keys are generated strong static keys for authenticating access to the platform, with a configurable expiry.

> Kaleido does not store the API keys, only the mechanism to verify each API key. So once you have generated an API key you must store it, as Kaleido will be unable to provide it to you again.

A single application can have multiple API keys, so that key rotation can be performed through the procedure:

1. Generate a new (second) API key
2. Roll out the new API key to all copies of the application
3. Delete the old API key

## Identity provider (OAuth / JWT)[​](./index.md#identity-provider-oauth--jwt "Direct link to Identity provider (OAuth / JWT)")

An [Identity Provider](../identity-providers/index.md), or generic JWT issuer, can be bound to an application to allow it to federate its own OAuth 2.0 authentication realm into the APIs of the platform.

The OAuth authentication flow is not orchestrated by the Kaleido platform in this case, and there is no need to allocate a separate Client ID and Client Secret to the Kaleido platform.

Instead, Kaleido is simply a **Resource Server** in this scenario. Verifying authenticated requests after the external application has obtained an **Access Token**.

> The end-users of the application do **not** need to be added as administrative users of the Kaleido platform in this case. See [Authorization](./index.md#authorization-based-on-user-context) section below.

The access token must be a JSON WebToken (JWT), and a JSON Web Key Set (JWKS) must be configured in the Identity Provider to allow Kaleido to verify the JWT.

The JWKS can be configured in two ways:

- Dynamically via a JWKS URL
- The IAM endpoint must be available for the Kaleido platform to contact with this approach
- Statically by uploading the JWKS payload (JSON)
- This allows verification to be performed without connectivity to the IAM server (for example, if the IAM server is behind a firewall in a remote network).
- The JWKS must be kept up to date with all the keys (`kid` entries) of all keys that are valid for verifying JWTs

## Admin applications[​](./index.md#admin-applications "Direct link to Admin applications")

Like users, applications can be granted the ability to act as an administrator of the platform. This allows automation scripting to perform administrative actions such as creating [services](../services/index.md), [runtimes](../runtimes/index.md) and [network configurations](../networks/index.md).

> Care should be taken to separate applications with administrative privilege from applications with granular API access to exercise the APIs of individual services.

## Authorization based on user context[​](./index.md#authorization-based-on-user-context "Direct link to Authorization based on user context")

In addition to configuring Role-Based Access Control (RBAC) polices on the APIs of [services](../services/index.md) as with [users and groups](../users/index.md), applications can propagate additional user context to perform fine-grained access control.

> Propagation of user context is only available with Identity Provider based authentication. See [identity providers](../identity-providers/index.md#identity-context-mapping-policy) for more information.
