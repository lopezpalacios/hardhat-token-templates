---
title: "Adding users"
source: https://docs.kaleido.io/platform/kaleido-platform/access-management/adding-users
scraped_at: 2026-07-23T16:09:25.265Z
---

# Adding users

Kaleido has two distinct layers for user access, and a new user may need to be added to one or both depending on what they need to do.

**Kaleido ID** is the identity layer for the Kaleido console at [console.kaleido.io](https://console.kaleido.io/). It controls who can log into the console to view entitlements, access documentation, raise support tickets, and manage their organization's membership. This is where you start when onboarding any new user.

**The Kaleido platform** has its own separate access control model, managed independently of Kaleido ID. The platform can be configured to use Kaleido ID as its identity provider, or integrated with your organization's own IdP. Platform access is covered in the [access management](../introduction/index.md) documentation.

## Adding a user to Kaleido ID[​](./index.md#adding-a-user-to-kaleido-id "Direct link to Adding a user to Kaleido ID")

Users with the **Owner** or **Admin** role in your organization can add new members.

1. Log in to [console.kaleido.io](https://console.kaleido.io/).
2. On the right-hand navigation, select **Organization Management** under your organization
3. Select "Manage Users" in the left hand menu of the subsequent page
4. Click **ADD USER** in the top-right corner.
5. Enter the new user's email address and assign them a role — **Admin** grants the ability to add and manage users, while **User** provides standard access.
6. Click **Save** to send the invitation.

The new user will receive an email to complete their registration. Once they have logged in, they will have access to the console and any applications associated with your organization's entitlements.

## Adding a user to the Kaleido platform[​](./index.md#adding-a-user-to-the-kaleido-platform "Direct link to Adding a user to the Kaleido platform")

If the user also needs access to the Kaleido platform — for example, to manage environments, deploy services, or interact with platform APIs — a platform administrator must add them separately.

Platform user management is handled through the **Access Management** section of the platform UI. Refer to [Users and groups](../users/index.md) for step-by-step instructions, including how to assign roles, create user groups, and scope access to specific services.

> A user must have a Kaleido ID account before they can be authenticated against the platform if Kaleido ID is configured as the platform's identity provider.
