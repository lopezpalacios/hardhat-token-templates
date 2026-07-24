---
title: "Accounts"
source: https://docs.kaleido.io/platform/kaleido-platform/key-concepts/accounts
scraped_at: 2026-07-23T15:54:12.784Z
---

# Accounts

Accounts are the administrative security domains of the Kaleido platform.

Every resource created within an [instance](../instances/index.md) is created in the context of an Account.

- [Services](../services/index.md)
- [Runtimes](../runtimes/index.md)
- [Network configurations](../networks/index.md)
- [Environments](../environments/index.md)
- [Users and Groups](../users/index.md)
- [Applications](../applications/index.md)

## Account Identity Provider[​](./index.md#account-identity-provider "Direct link to Account Identity Provider")

The most important item of configuration on an account, is the [Identity Provider](../identity-providers/index.md) that authenticates administrative users of the system.

## The seed account[​](./index.md#the-seed-account "Direct link to The seed account")

When provisioned, each Instance comes with a "seed" account that is pre-configured by the DevOps tooling to allow the system to be functional.

As a result of its mode of its creation, this account is special in that it is the "root" account for all other child accounts. It can be edited, like any account on the platform - but if you wish to delete it, please contact support for assistance.

You can use this account directly, or you can use this seed account to create one or more [Child Accounts](./index.md#child-accounts) to contain your resources.

## Child accounts[​](./index.md#child-accounts "Direct link to Child accounts")

Every account, apart from the seed account, is initially created as a child of another account.

This facilitates some convenience during account creation:

- An [identity provider](../identity-providers/index.md) created by the parent account can be shared with the child account, so that the same set of users can be granted permissions in both accounts.
- The parent account retains the ability to modify the Identity Provider configuration, until the first administrator has successfully logged into the child account.

## Account creation[​](./index.md#account-creation "Direct link to Account creation")

Management of accounts is performed in the account management section of the Kaleido platform UI, located in the user menu under the avatar in the Platform header.

Under "Manage accounts" sub-section select "Create account" to create a new account. This new account will be a child of the current account you are signed into.

A new account requires:

- **name** - unique to the Kaleido platform instance
- **hostname** - unique within this Kaleido platform instance
- **first user email** - the email that will identify the first user of this account, by default the values for the user who is creating the account in the UI are set, but these can be changed to a different user. Optionally the **first user subject** (OIDC Subject identifier) can be provided that uniquely identifies the user. The subject for the associated user can be found in your OIDC provider.
- **identity provider** - an existing [Identity Provider](../identity-providers/index.md)

Optionally a policy can be provided for the validation of the access token when a user attempts to authenticate with the account. This a Rego policy that takes the access token claims as input and produces a true / false output defining whether the access token should be accepted or not. For more information see [identity validation policy](../identity-providers/index.md#identity-validation-policy).

To define an identity validation policy, check the **Define policy to validate the identity of a user in the account** option to then author the policy on the next step when creating the account. For more information on policy authoring see [policy authoring](../policy-authoring/index.md).

> Any account created with an identity validation policy will enforce that policy any time a user tries to authenticate with that account. This includes the first user identified for the account. If the policy that is authored determines that the first user is not valid when attempting to log into the account, then that user will be denied access. If this happens then no users will be able to access the account until the first user is able to gain access. To resolve this situation one of a number of options are available, for example:
>
> - update the account's identity validation policy to be more permissive for the first user so that they are able to login and onboard further users into the account, or remove the policy entirely. The policy can always be subsequently updated to be more restrictive.
> - work with the administrators of your OpenID provider for the account to ensure the first user is able to access the account.
> - recreate the account with a different first user who has permission to the account based upon the policy.

### Bootstrap application[​](./index.md#bootstrap-application "Direct link to Bootstrap application")

When creating a new account via the API (such as with our [Terraform provider](https://github.com/kaleido-io/terraform-provider-kaleido)), it is possible to specify a bootstrap [applcation](../applications/index.md) to be created for the account:

```
{  # ... other account properties ...  "bootstrapApplication": {    "name": "bootstrap-application",    "oauth": {      "issuer": "https://issuer.example.com",      "jwksEndpoint": "https://jwks.example.com",      "caCertificate": "-----BEGIN CERTIFICATE-----\nMIIDCTCCAfGgAwIBAgIJA..." # optional, for private certificate authorities securing the JWKS endpoint    },    "validationPolicy": "..." # recommended, for custom validation of the OAuth token claims for additional security  }}
```

This application will be granted administrator privileges upon creation of the account, and must leverage [OAuth authentication](../applications/index.md#identity-provider-oauth--jwt) to access the API. It is intended to be used by Infrastructure as Code (IaC) tools to immediately bootstrap the account with additional resources such as [environments](../environments/index.md), [groups](../users/index.md#groups), and less privileged [applications](../applications/index.md).

See [our Terraform provider examples](https://github.com/kaleido-io/terraform-provider-kaleido/tree/main/examples/platform_account_bootstrap) for more information on how to use this feature.
