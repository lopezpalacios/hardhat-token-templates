---
title: "Identity providers"
source: https://docs.kaleido.io/platform/kaleido-platform/key-concepts/identity-providers
scraped_at: 2026-07-23T16:09:28.067Z
---

# Identity providers

Identity providers contain the OAuth 2.0 + Open ID Connect (OIDC) 1.0 verification details required to link a Single Sign-on (SSO) provider to the Kaleido platform.

There are two fundamental types of identity provider: [account](./index.md#account-identity-providers) and [application](./index.md#application-identity-providers).

The identify provider contains configuration to:

- Specify how JSON WebToken (JWT) tokens are verified by the platform
- Configure how an **Authorization Code** OAuth 2.0 flow can be initiated by Kaleido for SSO by retrieving ID, access, and (optionally) refresh tokens
- Require additional JWT Claim verifications against the verified tokens:
- Against the OIDC 1.0 **ID Token** (account providers only)
- Against the OAuth 2.0 **Access Token** (account and application providers)
- Against the OIDC 1.0 **User Info** response (account providers only)
- Extract claims for detailed service-level access policy (application providers only)

## Account identity providers[​](./index.md#account-identity-providers "Direct link to Account identity providers")

Each account has exactly one Identity Provider, which is used to verify all administrative access to the platform against a remote Identity and Access Management (IAM) system.

> Kaleido managed environments provide an instance of Keycloak as a placeholder IAM system. We recommend replacing this with Single Sign-on (SSO) integration to your own OpenID Connect enabled IAM system.

All [Users](../users/index.md) configured in the account are bound to an OAuth **subject** (the `sub` claim in the verified ID token JWT).

Account identity providers must conform to the full Open ID Connect (OIDC) specification, and the Kaleido administration console must be issued with a **Client ID** and **Client Secret** to initiate an **Authorization Code** flow.

## Application identity providers[​](./index.md#application-identity-providers "Direct link to Application identity providers")

When creating an [Application](../applications/index.md) an identity provider can be provided to allow federation of a number of external OAuth 2.0 security domains into the API access of the Kaleido platform.

These application identity providers allow external pools of users to be provided controlled API access to services within an account via an intermediate application, while retaining the original login context of that user.

Service-level access control polices, such as Key Management access policies, can be configured to refine access based on this extracted user context.

The extracted user context is in the form of **claims** extracted from the **Bearer Token** passed into the API of the Kaleido platform, after it has been verified.

## Identity validation policy[​](./index.md#identity-validation-policy "Direct link to Identity validation policy")

When creating an account or application you can optionally specify a policy known as identity validation policy. The result of evaluating the policy determines whether the presented identity authentication context is deemed valid or not when being authenticated by the account or application in question.

A validation identity policy takes the identity authentication context as input and produces a true / false output defining whether the context should be accepted or not. It needs to resolve to a single "allow" boolean true/false result. The identity authentication context differs for accounts, which are concerned users, and applications, which are concerned with the access token claims.

Policies are written in [Rego](https://www.openpolicyagent.org/docs/latest/policy-language/), which is [Open Policy Agent's](https://www.openpolicyagent.org/) policy language.

### Policies for accounts[​](./index.md#policies-for-accounts "Direct link to Policies for accounts")

The following are examples of identity validation policy for accounts, which authenticate users via browser sessions and OIDC logins. The identity authentication context describes the user via various pieces of information. It is a JSON object that contains the following fields:

- `id_token`: The ID token JWT claims that was issued by the OpenID provider.
- `user_info`: **(conditional)** The user info response fields that was returned by the OpenID provider when queried on login. The user info URL must be provided or discovered in order for this field to be present.
- `access_token`: **(conditional)** The access token JWT claims that was issued by the OpenID provider. The access token must be a JWT in order for this field to be present.

See [SSO via OIDC](../../access-management/sso/index.md) for additional details on the authentication and authorization process when integrating with an OpenID provider.

**Example one:**

To verify that the ID token was issued to the expected OIDC client. When the `aud` (**Audience**) claim is set to an array of values which contains, among others, the OIDC Client ID *and* the `azp` (**Authorized Party**) claim is set to a single value which is equal to the OIDC Client ID.

```
package sample_validationimport future.keywords.in# Default to false for the allow result.default allow := false# Function to test if the audience (aud) claim in the token is valid.# If the aud array contains an "sampleAud" entry then return true.is_valid_aud(aud) := "sampleAud" in aud# Function to test if the authorized party (azp) claim in the token is valid.# If the azp is "sampleAzp" then return true.is_valid_azp(azp) := azp == "sampleAzp"# Allow if both the aud and azp claims in the JWT are valid.allow {	is_valid_aud(input.id_token.aud)	is_valid_azp(input.id_token.azp)}
```

**Example two:**

When users of the Kaleido platform can be a member of groups with defined role(s) in their OpenID provider, restrict access to an account based upon their role membership. Their roles claim must contain an expected value to be granted access to the Kaleido platform account.

```
package sample_validationimport future.keywords.in# Default to false for the allow result.default allow := false# Function to test if the roles claim in the token is valid.# If the roles array contains an "developer" entry then return true.is_valid_role(roles) := "developer" in roles# Allow if the realm_access.roles claims in the access token JWT are valid.allow {	is_valid_role(input.access_token.realm_access.roles)}
```

### Policies for applications[​](./index.md#policies-for-applications "Direct link to Policies for applications")

The following is an example of an identity validation policy for applications, which can only authenticate via bearer tokens present in their API requests to the platform. The identity authentication context described is a JSON object that contains the claims from the access token JWT - opaque tokens are not currently supported.

**Example:**

To verify that the access token was issued to the expected OIDC client. When the `aud` (**Audience**) claim is set to an array of values which contains, among others, the OIDC Client ID *and* the `azp` (**Authorized Party**) claim is set to a single value which is equal to the OIDC Client ID.

```
package sample_validationimport future.keywords.in# Default to false for the allow result.default allow := false# Function to test if the audience (aud) claim in the token is valid.# If the aud array contains an "sampleAud" entry then return true.is_valid_aud(aud) := "sampleAud" in aud# Function to test if the authorized party (azp) claim in the token is valid.# If the azp is "sampleAzp" then return true.is_valid_azp(azp) := azp == "sampleAzp"# Allow if both the aud and azp claims in the JWT are valid.allow {	is_valid_aud(input.aud)	is_valid_azp(input.azp)}
```

> **The `aud` claim may be a single value or a list.** Per the [JWT specification](https://datatracker.ietf.org/doc/html/rfc7519#section-4.1.3), the `aud` claim is an array of strings when a token has more than one audience, and may be a single string when it has exactly one. An application that configures an **Audience** is matched only by tokens whose `aud` is exactly that single value; tokens carrying multiple audiences are matched only to applications that configure no **Audience** (see [Access token validation](../../access-management/sso/index.md#matching-access-to-a-single-application)). For those no-audience applications the full `aud` claim is passed to the policy, which is where you scrutinise the audiences. The `in` operator used above evaluates over the array form; if your issuer can emit either shape, write the policy to handle both.

When an application leaves its **Audience** unset it accepts tokens that carry multiple audiences, and because the validation policy receives the complete `aud` claim it can scrutinise those audiences itself. For example, you can *reject* a token that is also intended for an audience you do not trust:

```
package sample_validationimport future.keywords.in# Default to false for the allow result.default allow := false# Allow only when our audience is present AND the token does not also carry an untrusted audience.allow {	"sampleAud" in input.aud	not "untrustedAud" in input.aud}
```

## Identity context mapping policy[​](./index.md#identity-context-mapping-policy "Direct link to Identity context mapping policy")

When creating an application with OAuth based authentication, you can optionally specify a policy known as identity context mapping policy. The purpose of this policy is to output contextual information about the identity that has authenticated with the application. This identity context will propagate with the request and can be used in the making of further policy based decisions in the platform.

An identity context mapping policy takes the access token claims as input and produces some output, typically the mapping of one or more claims from the access token.

Policies are written in [Rego](https://www.openpolicyagent.org/docs/latest/policy-language/), which is [Open Policy Agent's](https://www.openpolicyagent.org/) policy language.

The following is an example of an identity context mapping policy for an OAuth based application.

**Example:** Map from the access token values about the user identity that will be used as inputs to a [keystore permission](../../../web3-middleware/key-management/permissions/index.md) policy decision. The subject claim in the access token is used as the name for the key that this authenticated identity will have permission to use. The keystore name is fixed irrespective of the access token, but will be static for any identity authenticated with this application.

```
package sample_identity_context# Set a value for keystore_name to always be `sample-keystore`keystore_name = "sample-keystore"# Set a value for key_name to be the user subject (sub) in the JWTkey_name = input.sub
```
