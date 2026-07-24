---
title: "Users and groups"
source: https://docs.kaleido.io/platform/kaleido-platform/key-concepts/users
scraped_at: 2026-07-23T15:54:18.488Z
---

# Users and groups

A user must be created in each account for any user that requires a level of access in the Kaleido platform.

The user is bound to an OAuth **subject** in the Identity and Access Management (IAM) system linked to the account through the [identity provider](../identity-providers/index.md).

However, users are not granted any administrative permissions in the platform by default from the ability to login through the IAM. They must also have a User defined in the [account](../accounts/index.md) to grant them a level of privilege.

## First login user[​](./index.md#first-login-user "Direct link to First login user")

The exception to this rule, is the first user to log into the system after the [Seed Account](../accounts/index.md#the-seed-account) is created.

Because no users, or resources, exist in the account it adopts the first user to log in as an [account administrator](./index.md#account-administrators).

## Inviting users by email or OAuth subject[​](./index.md#inviting-users-by-email-or-oauth-subject "Direct link to Inviting users by email or OAuth subject")

When adding new users to the system, they can be invited by **email** and the access will be provided to a user who logs into the system through the IAM provided with an Open ID Connect (OIDC) identity with that **email** claim.

Or you can specify the OAuth 2.0 **subject** in the invitation, to bind the user directly to the individual entry in your IAM system.

> If you are not confident that your IAM system ensures a correct **email** in access tokens, and you do not have additional restrictions on your Identity Provider configuration such as an `aud`/`azp` verification, then we recommend inviting users by **subject**.

## Account administrators[​](./index.md#account-administrators "Direct link to Account administrators")

Users can be marked as an **Administrator** of the Account. This provides them full access within that that account, as well as the ability to add and remove administrators.

## Groups[​](./index.md#groups "Direct link to Groups")

Users that are not account administrators must be added to one or more **Groups**.

Groups (along with [applications](../applications/index.md)) are assigned permissions in services, and on the core platform API, to perform tasks.

## Access control[​](./index.md#access-control "Direct link to Access control")

The levels of access that can be granted to groups and applications in services, and on the core APIs, are covered in more detail in [access management](../../access-management/introduction/index.md).
