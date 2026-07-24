---
title: "Applications"
source: https://docs.kaleido.io/platform/kaleido-platform/access-management/applications
scraped_at: 2026-07-23T16:09:25.325Z
---

# Applications

The Kaleido platform allows you to connect applications and control access granted to those application. Applications may be authenticated by either presenting a valid API key in a basic auth header or by presenting a valid OAuth bearer token.

Applications can be assigned with account administrator permissions, thereby granting full access to the platform administration and full access to all services, or they can be added to services individually, thereby granting them access only to those services.

To begin managing applications, open the Access Management panels by clicking on the lock icon in the top right of your screen. Select **Applications** from the navigation menu on the resulting page.

![Applications Table](../../../../../assets/docs.kaleido.io/platform/assets/images/applicationstable-46d3b2eda1a172e68f1d7b2b1dbadc7f.png)

> You must be logged in as an account administrator user to manage applications. If the current logged in user is not an account administrator, then the lock icon to open access control panels will not be visible in the top right of your screen.

Click the **Create application** button to begin creating an application

![Create application](../../../../../assets/docs.kaleido.io/platform/assets/images/createapplication-00be8c54b9b400947c712f730d0cbabd.png)

Provide a name for the application and choose whether or not to grant account administrator permissions. See account administrator for details of what this enables.

Choose between **API Keys** or **OAuth** based authentication. If you choose API Keys, then you can manage the API keys later. If you choose OAuth then you will see additional configuration options to control how the OAuth tokens are validated.

### OAuth[​](./index.md#oauth "Direct link to OAuth")

Creating an application with OAuth based authentication requires a minimal set of configuration to be provided so that authentication can be performed for that application. One of the following OAuth options need to be chosen:

**Use account OAuth configuration** - Use this option when the OAuth configuration values should be sourced from the Identity Provider of the current account. This is typical if the application will be authenticating users from the same OIDC provider as the account.

**Provide values** - The following values need to be provided with this option:

- **Issuer** - Enter the value that is expected to be present in the `iss` claim of the OAuth token. Consult with the administrator of your OIDC provider to learn what this value should be.
- **Audience** - Typically, with OIDC, the same issuer will sign tokens for many different applications and for many different scopes. The `aud` claim is often used to precisely indicate the intended audience for a given token. You may provide a value for **audience** here. If you do, then only tokens whose `aud` claim matches this value (in addition to the `iss` claim matching the issuer) will be authenticated and assume the permissions that are granted to this application. A token's `aud` claim may contain a single value or a list of values; note that an application which configures an **Audience** is matched only by tokens that carry that exact single audience. See [Access token validation](../sso/index.md#matching-access-to-a-single-application) for how matching works in either case.
- **JWKS** - All OAuth tokens must have a valid signature and an expiry time that is in the future. Signatures are validated using a JWKS (Javascript Web Key Set). You may provide this JWKS either by uploading a JSON file or by specifying a URL that should be used to retreive the JWKS. The former is useful in cases where the OIDC issuer is on a private network. Consult with the administrator of your OIDC provider to find out what option to choose here and what values to provide.

> If you do not provide a value for audience then any valid token that has an `iss` claim matching the **Issuer** field will succesfully be authenticated and will assume the permissions that are granted to this application.

**Provide URL** - The OIDC configuration URL for your OAuth provider, that will be used to source the OAuth configuration for the application.

#### Authenticating with an OAuth application[​](./index.md#authenticating-with-an-oauth-application "Direct link to Authenticating with an OAuth application")

When providing OAuth configuration for an application the resulting Issuer and Audience values must be unique. There must be no other application defined on the Kaleido platform account with the same value for Issuer and Audience. Other applications may have the same value for Issuer and different Audience, or the same Audience and different issuer but the combination of the two must be unique. If Audience has no value, then Issuer must be unique. More information on application validation and matching criteria is outlined in [Access token validation](../sso/index.md#access-token-validation).

The above restriction can be overcome through providing additional policy known as identity validation policy, for the validation of the access token when attempting to authenticate and match with an application. This a Rego policy that takes the access token claims as input and produces a true / false output defining whether the access token should be accepted or not. For more information see [Identity Validation Policy](../../key-concepts/identity-providers/index.md#identity-validation-policy).

> Access tokens that carry more than one audience are matched only to applications that configure no **Audience** - an application that configures an **Audience** accepts only single-audience tokens. To accept multi-audience tokens and still scrutinise the audiences (for example, to reject a token that carries an additional, untrusted audience), leave **Audience** unset and use an identity validation policy. See [Access token validation](../sso/index.md#matching-access-to-a-single-application) for matching behavior and the [application policy examples](../../key-concepts/identity-providers/index.md#policies-for-applications) for how to author such a policy.

To define an identity validation policy, check the **Define policy to validate the identity of the application** option to then author the policy on the next step when creating the application. For more information on policy authoring see [Policy Authoring](../../key-concepts/policy-authoring/index.md).

> When the validation of an access token for a given request matches with more than one application, then the request will be granted access as defined for the first application (as sorted in date of created, oldest first).

#### Propagating user context with an OAuth application[​](./index.md#propagating-user-context-with-an-oauth-application "Direct link to Propagating user context with an OAuth application")

Separately from any authentication configuration for an OAuth application, you can optionally specify a policy known as identity context mapping policy. The purpose of this policy is to output contextual information about the identity that has authenticated with the application. For more information see [Identity context mapping policy](../../key-concepts/identity-providers/index.md#identity-context-mapping-policy).

To define a identity context mapping policy, check the **Define policy to output an identity context for the application** option to then author the policy on the next step when creating the application. For more information on policy authoring see [Policy Authoring](../../key-concepts/policy-authoring/index.md).

## API Keys[​](./index.md#api-keys "Direct link to API Keys")

![Applications Table2](../../../../../assets/docs.kaleido.io/platform/assets/images/applicationstable2-23ff371944cca02a70a5777cc23f75f5.png)

After creating an application, if you had chosen **API Keys** as the Authentication mode, you can then manage API keys by clicking on that application's row in the applications table, then clicking the **API keys** tab.

![API Keys](../../../../../assets/docs.kaleido.io/platform/assets/images/apikeystable0-6ef8b3016645356fe27061fc0198bce0.png)

Click **Create API key** to create a new API key.

![Create API key](../../../../../assets/docs.kaleido.io/platform/assets/images/createapikey-898759d548e33ccf88213348bfbbf85b.png)

Provide a name and expiry time. Expiry cannot be changed later. Once keys have expired, they must be replaced with new API keys. You can create multiple API Keys with different names and expiry times. Name must be unique across all API keys for a given application.

Click **Generate** and your API key will be generated

![Generate API key](../../../../../assets/docs.kaleido.io/platform/assets/images/generateapikey-c2bf02c32d2a3f0efe5108961e595dec.png)

A random value is generated and you must take a copy of this because it can never be retrieved again. You are advised to keep this in a secure location because if any party obtains a copy of this value, they could connect to Kaleido platform APIs and assume the permissions granted to this application.

The Kaleido platform does not store a copy of this value. It stores a salted hash which is used to validate.

To use this API key in a request to the Kaleido platform API, provide a basic authentication header with the name of the API key as the user name and the API key value as the password.

e.g. If using curl with the API key generated above...

```
curl -u "key1:2d94e2dd-de61-4ad8-abdd-0c8b6b01f06bbdf43ee1-46e8-4cc8-a7b0-a474ea4b9c19" ....
```

![API Key table](../../../../../assets/docs.kaleido.io/platform/assets/images/apikeystable-d0b5f6ac7ab13540d4b289f29c2ec7d9.png)

You can review a list of all API keys that have been created for a given application, when they expire, when they were last used and who created them (i.e. which user has seen the generated API key value).

You can delete an API key by clicking on the bin icon. Once an API key has been deleted, all API calls that provide that value in the basic auth header will be rejected with HTTP status `401`. Once deleted, an API key cannot be recreated. You can create a new API key with the same name as before but the API key value (the password part of the basic auth header) will have a new randomly generated value.
