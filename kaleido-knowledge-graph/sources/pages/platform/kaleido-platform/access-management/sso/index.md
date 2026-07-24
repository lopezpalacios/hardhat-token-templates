---
title: "SSO via OIDC"
source: https://docs.kaleido.io/platform/kaleido-platform/access-management/sso
scraped_at: 2026-07-23T15:54:08.851Z
---

# SSO via OIDC

The Kaleido platform UI requires each account to be associated with an OpenID provider that is used to authenticate and authorize users of the UI via [OIDC](https://openid.net/developers/how-connect-works/).

Optionally, applications can be registered in the Kaleido platform such that their access to the API is also authenticated by validation of access tokens issued by OpenID provider or an OAuth 2.0 JWT issuer.

![SSO](../../../../../assets/docs.kaleido.io/platform/assets/images/sso-80ee14b8f4c70e323a60a93c903bf9b3.png)

In the most common case, the Kaleido platform UI and any connected applications will acquire ID and access tokens that are issued by the same JWT issuer of the OIDC provider. Likewise, most commonly, all accounts will be configured to use the same OpenID provider. Typically, the set of users for a connected application are different from, or at least a much larger superset of, the set of users who have access to the Kaleido platform UI.

It is also possible to register applications that use a different OpenID provider from the Kaleido platform UI and / or different OpenID providers from each other.

Additionally, it is possible to configure each account to use a different OpenID provider to authenticate users of the Kaleido platform UI accessing that account.

## Kaleido platform UI authentication[​](./index.md#kaleido-platform-ui-authentication "Direct link to Kaleido platform UI authentication")

![Console access](../../../../../assets/docs.kaleido.io/platform/assets/images/sso-console-access-9d4755c7a123c1ca4c1e8287d7c8d5af.png)

When authenticating users accessing the Kaleido platform UI, the platform is performing the role of OIDC client as well as the role of relying party (RP).

You must provide 2 pieces of configuration: OIDC Client configuration and Identity Validation.

### OIDC client configuration[​](./index.md#oidc-client-configuration "Direct link to OIDC client configuration")

You must specify details required for the server side of the Kaleido platform UI to interact with the identity provider in order to acquire an ID and access token related to the authenticated user. These client configuration details must match the client registration details entered on, or provided by, the chosen OpenID provider. You will need to work with the administrators of your OpenID provider to register the OIDC Client and then complete its configuration on Kaleido platform.

- **ClientType** - this must be set to either `confidential` or `public`. The Kaleido platform prefers to act as a confidential OIDC client. Note, that PKCE using `S256` code challenges is required for public clients. If you wish to enable PKCE for confidential clients, you can do so by setting the **ConfidentialPKCEEnabled** below.
- **RedirectURI** - this is a URL, provided by Kaleido platform when you define a new OIDC Client and will need to be entered on the OpenID provider registration for the OIDC Client in order for the OAuth authorisation flow to complete securely. This URI is constructed using the DNS Zone of you Kaleido platform instance and a hostname that you assign to the new OIDC Client. For example, if your Kaleido platform instance DNZ zone is `example.com` and you assign the hostname `idp1` to client, then the redirect URI will be `https://idp1.example.com/oauth/callback`.
- **ClientID** - this is a unique identifier for this OIDC Client.
- **ClientSecret** (conditional) - this is a secret value that is used by Kaleido platform to authenticate itself with the OpenID provider when acquiring or refreshing access tokens. This is only required if the OIDC Client type is set to `confidential`.
- **UserInfoURL** - this is a URL that is used for online verification of the access token's validity, and serves as a secondary validation of the information in the ID token. In the case of opaque access tokens, it is required because it is the only form of access token verification since the token is not a JWT and therefore does not contain claims. The platform calls the user info endpoint using the access token as authentication and verifies the response matches the subject ID, the `sub` claim, of the initially returned ID token from the provider.
- **Scopes** - by default, the platform will provide scopes in the format `email openid profile` however this may not be suitable for your OIDC Client. Providing a value for scopes replaces the value the platform would claim by default, at minimum it *must* include `openid profile email` for the platform to be able to function. For some providers you may need to include `offline_access` in order to be able to refresh the (short-lived) access token. This is not required for all providers. For Azure, you will need to include ```${CLIENT_ID}/.default``` in order to ensure that the access token is issued for the OIDC Client registered on Kaleido platform rather than Microsoft Graph (see below).
- **ConfidentialPKCEEnabled** - this is a boolean value that indicates whether the Kaleido platform should use PKCE (Proof Key for Code Exchange) when acquiring access tokens from the OpenID provider. This is only applicable if the OIDC Client type is set to `confidential`, and may be required by your OpenID provider. PKCE is a security measure that helps prevent authorization code interception attacks. PKCE is always used for public clients, so this setting is ignored for OIDC Clients of type `public`. Only `S256` code challenges are supported.
- **IDTokenNonceEnabled** - this is a boolean value that indicates whether the Kaleido platform UI should include a `nonce` in the ID token request. This is a security measure that helps prevent replay attacks. It is recommended to enable this setting for all OIDC Clients.

The typical workflow is:

1. Create a new OIDC Client in the Kaleido platform providing a hostname that is unique within this platform instance. i.e. a hostname that is not being used by any other OIDC Client or any account or service.
2. Copy the **redirect URI** and the **post logout redirect URI** that the Kaleido platform generates for this OIDC Client and provide that to the administrator of your OpenID provider for client registration.
3. The administrator of the OpenID provider will provide you with ClientID the ClientSecret once registration is complete.
4. Enter these values into the OIDC Client configuration on Kaleido platform.

Given that there might be some time-lapse between step 2 and 3, you can save the OIDC Client configuration on Kaleido platform in its incomplete state in the meantime.

### Identity validation[​](./index.md#identity-validation "Direct link to Identity validation")

The platform authenticates and authorizes users based on the ID token and claim validation. The user info response and access token claims may also be validated, depending on the access token type (JWT vs opaque) and the availability of a user info URL.

#### ID tokens[​](./index.md#id-tokens "Direct link to ID tokens")

The following validation checks are performed when the ID token JWT is received during a login or refresh:

- The JWT must have a valid signature signed by the specified issuer. This is validated by comparing the signature to a JWKS that is either provided as an HTTPS URL that serves the JWKS, or by uploading a (static) JWKS in JSON format.
- The JWT has an `iss` claim that matches the expected issuer URI
- The JWT has not expired
- The `sub` claims contains a value that matches one of the users that have been added to the target Kaleido platform account

#### Access token JWTs[​](./index.md#access-token-jwts "Direct link to Access token JWTs")

The following validation checks are performed when the access token is of type JWT:

- The JWT must have a valid signature signed by the specified issuer. This is validated by comparing the signature
- to a JWKS that is either provided as a HTTPS URL that serves the JWKS, or by uploading a (static) JWKS in JSON format.
- The access token has an `iss` claim that matches the expected issuer URI
- The access token has not expired

#### (Opaque) access tokens[​](./index.md#opaque-access-tokens "Direct link to (Opaque) access tokens")

The following validation checks are performed when the access token is opaque to the platform, or if a user info endpoint is discovered or provided:

- A user info endpoint must be available to the platform to be able to call
- The access token is submitted to the user info endpoint and user information is returned
- The `sub` claim of the passed ID token is verified against the response from the user info endpoint

Through usage of the user info endpoint the platform asserts that the token was issued by the associated OIDC, and can assert that the token has not expired.

#### Dynamic validation via policy[​](./index.md#dynamic-validation-via-policy "Direct link to Dynamic validation via policy")

In addition, you may want to specify additional checks. To do so, you may define a Rego policy that takes the ID token claims and optional user info / access token claims as a *login context* input, and produces a true / false output defining whether the login context should be accepted or not. See [Identity validation policy](../../key-concepts/identity-providers/index.md#identity-validation-policy) for more details and Rego samples for login policies.

Example use cases where you might want to provide additional checks:

- To verify that the ID token and/or access token was issued to the expected OIDC Client. The means to assert this is not defined by the OpenID specification but a common convention is that either: a) the `aud` (Audience) claim is set to a single value which is the OIDC Client ID or b) the `aud` (Audience) claim is set to an array of values which contains, among others, the OIDC Client ID *and* the `azp` (Authorized Party) claim is set to a single value which is equal to the OIDC Client ID.
- To verify that the user has not been "off-boarded" via the OpenID provider. For instance, when a user changes departments within a company, they can still authenticate with the same SSO / OpenID system but it is important to ensure that their access to several systems can be revoked at once, without the need to go to each of those systems (including potentially many Kaleido platform accounts) and explicitly remove their access. There are many ways that this could be conveyed, depending on the implementation of a company's OpenID provider. For example, it may be the case that all users of Kaleido platform are expected to be a member of a given `group` defined in the OpenID provider. In this case, there will be a claim in the access token declaring which `groups` the current authenticated user is a member of. If you provide a policy that validates the access token based on this claim, then whenever a user is removed from that group on the OpenID provider system they will be refused access to the Kaleido platform account.

> NOTE: the use of **group** here refers to groups administered on the SSO provider system and is not the same as the User Groups administered on Kaleido platform.

Once the access token for a given user has been validated, their access attempt will undergo authorisation checks based on the User Groups that they have been added to in this Kaleido platform account, and which services those User Groups have been granted access to.

### Tested providers[​](./index.md#tested-providers "Direct link to Tested providers")

Below is a table of tested OpenID providers for authenticating users of accounts, and their noted capabilities:

| Provider | Tested Scopes | ID Token Custom Claims | Access Token Type | Introspection Endpoints | Refresh Tokens Support |
| --- | --- | --- | --- | --- | --- |
| Keycloak | 'openid profile email' | ✅ | JWT | UserInfo Token | ✅ |
| Okta | `openid profile email offline_access` | ✅ | JWT | UserInfo Token | Requires `offline_access` scope |
| Google | `openid profile email` | ❌ | Opaque | UserInfo | ✅ |
| Azure Entra ID (v2) | `openid profile email offline_access ${CLIENT_ID}/.default` | ✅ | JWT | UserInfo (Not Supported) | Requires `offline_access` scope |
| Auth0 | `openid profile email` | ✅ | JWT | UserInfo | ✅ |

See below for more details for providers that require special configuration or have specific limitations.

#### Google[​](./index.md#google "Direct link to Google")

For Google, the access token is opaque and therefore the user info endpoint must be used to verify the access token. The user info endpoint is automatically discovered by the Kaleido platform when the OIDC Client is configured with the `https://accounts.google.com/.well-known/openid-configuration` **OIDC Config URL**.

However, Google does not advertise their logout URL as an OIDC end session endpoint, so you will need to set all the URLs, including the **UserInfo URL** and **Logout URL**, manually if you wish to use support logging out of Google via the Kaleido platform UI.

> **NOTE:** Google logout will log you out of all Google services, not just Kaleido platform. Because it does not support the OIDC end session endpoint, it will not redirect you back to the Kaleido platform UI after logging out.

#### Azure Entra ID[​](./index.md#azure-entra-id "Direct link to Azure Entra ID")

For Azure Entra ID, we recommend using the V2 endpoints defined at `https://login.microsoftonline.com/{tenant}/v2.0/.well-known/openid-configuration`, and setting `"requestedAccessTokenVersion": 2,` within your application registration's manifest. This will ensure that the access token is a JWT and not opaque.

The scope ```${CLIENT_ID}/.default``` is then required to ensure that the access token is issued for the OIDC Client registered on Kaleido platform rather than Microsoft Graph, however it means the user info endpoint will not work for online verification. Be sure to set the **Login URL**, **Logout URL**, **JWKS URL**, and **Token URL** to the V2 endpoints manually, omitting the **OIDC Config URL** and **UserInfo URL**.

## Kaleido platform APIs authentication for external applications[​](./index.md#kaleido-platform-apis-authentication-for-external-applications "Direct link to Kaleido platform APIs authentication for external applications")

![Application access](../../../../../assets/docs.kaleido.io/platform/assets/images/sso-application-access-53780034efd6aaceeb4e1f2195761b69.png)

As mentioned previously, when an OAuth authenticated application is accessing the Kaleido platform API, the application is responsible for acquiring the access token so there is no need to provide any OIDC Client configuration on Kaleido platform for those applications. For OAuth enabled applications, you simply need to define how access tokens should be identified and validated for that application.

### Access token validation[​](./index.md#access-token-validation "Direct link to Access token validation")

In the simplest case, the validation checks are a subset of the default checks performed for Kaleido platform UI access. Namely:

- The access token must have a valid signature signed by the specified issuer. This is validated by comparing the signature
- to a JWKS that is either provided as an https URL that serves the JWKS or by uploading a JWKS in JSON format.
- The access token has an `iss` claim that matches the expected issuer URI
- The access token has not expired

NOTE: that the key difference here is that for access tokens presented by applications, there is no need for the `sub` (Subject) field to match a user that has been added to this Kaleido platform account.

### Matching access to a single application[​](./index.md#matching-access-to-a-single-application "Direct link to Matching access to a single application")

If there are more than one OAuth enabled applications registered on a given account, when a connection is made with an access token, that request must be matched to one of those applications so that the service level access can be enforced. Each application may be granted access to a different set of services so it is essential that each request can be matched to exactly one application. For this reason, it is strongly recomended to use additional claims such as `aud` and `azp` to uniquely identify which application was issued each access token. This is not necessary if there is only one application registered in the account.

If there are more than one application and the access token for a given request passed the validation checks for more than one of them, then it will be granted access as defined for the first application (as sorted in date of created, oldest first).

The `aud` claim of an access token may be a single value or a list of values (per [RFC 7519](https://datatracker.ietf.org/doc/html/rfc7519#section-4.1.3)). How a token with multiple audiences is handled depends on whether the application configures an **Audience**:

- An application that configures a specific **Audience** is matched only by tokens whose `aud` claim is exactly that single value. A token that carries more than one audience is *not* matched to such an application.
- An application that does not configure an **Audience** is matched regardless of how many audiences the token carries.

If you need an application to accept tokens that carry multiple audiences - and to scrutinise those audiences, for example to reject a token that also carries an audience you do not trust - leave the **Audience** unset and inspect the full `aud` claim in an [identity validation policy](../../key-concepts/identity-providers/index.md#policies-for-applications). The policy receives the complete `aud` claim.
