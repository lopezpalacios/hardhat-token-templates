---
title: "Organizations and Users"
source: https://docs.kaleido.io/baas/using-kaleido/orgs-and-users
scraped_at: 2026-07-24T12:50:12.586Z
---

# Organizations and Users

Every user of Kaleido gets their own Kaleido Organization and can add other users/administrators to that organization.

> You named your Kaleido Organization when you signed up for Kaleido, but you can change it. If you don't remember applying an arbitrary name, your org will default to "My Company Organization."

As your organization's owner, you are the sole administrator who can add/remove users, manage billing details, or upgrade to a different plan level.

You also have the ability to create "sub-orgs" beneath your parental/root organization. Sub-orgs are unilaterally owned and controlled by the parent organization and offer a unified administrative domain over multiple separate sets of resources. By default, the billing for the sub-org will initially be rolled up into the root organization. If necessary, the ownership CAN be transferred after the fact, and the sub-org can be detached from its association for separate management and billing administration. See below for more information on organization management and sub-orgs.

## Managing your organization[​](./index.md#managing-your-organization "Direct link to Managing your organization")

- Click the user icon in the lower lefthand corner of the console
- Select "Manage Orgs"

![Manage Orgs](../../../../assets/docs.kaleido.io/baas/assets/images/manage_orgs-d2a1711b2de6c0cc685106276cf7da29.png)

- Beneath your org name, click "Manage Organization"
- This will take you to the management dashboard

![Click Manage](../../../../assets/docs.kaleido.io/baas/assets/images/click_manage_organization-21f3d92a9ddc51c10c83684812aa21fd.png)

> If you have been invited to other organizations, you will see them listed here too. In the below screenshot, the user is the Example Network org owner and has been invited as a co-administrator to the Test org.

![Multiple Orgs](../../../../assets/docs.kaleido.io/baas/assets/images/multiple_orgs-b7e0d558be816310f0451cdd164a8444.png)

## Adding users to your organization[​](./index.md#adding-users-to-your-organization "Direct link to Adding users to your organization")

You can add additional users to your organization, so that when they log in with their *own email*, they will be able to access the Kaleido resources (consortia, environments, nodes, and services) owned by your organization. This is a useful approach for scenarios where an organization benefits from a shared workspace for collaboration and iteration.

- Click the "Manage Users" tab in the lefthand navigation
- Click the "ADD USER" button in the upper righthand portion of the screen
- Use the email address bound with the user's Kaleido account.

![Add User](../../../../assets/docs.kaleido.io/baas/assets/images/add_user-7353b00b276f843b7198fcc36f58f28a.png)

- You can remove users at any time from your organization. Simply click the dropdown ellipsis next to their email address and select "Delete User"
- Only the organization owner can invite and remove users.
- Only the organization owner can initiate subscription upgrades/downgrades.

## Sub Orgs[​](./index.md#sub-orgs "Direct link to Sub Orgs")

- Click "Dashboard" in the lefthand navigation to access your organization management portal
- Click "Create Sub Org" within the "Relationships" modal

![Create Sub Org](../../../../assets/docs.kaleido.io/baas/assets/images/create_sub_org-d550dc64207e210e4abd9cd5b32cb2ef.png)

- Input a name for the new organization
- If you are the owner of multiple root organizations, use the dropdown to select the desired org. (Ownership of organizations can be transferred in certain circumstances, and sub-orgs can also be detached after the fact. As a result, there is potential to be the owner of multiple root organizations.)
- Optionally use the Advanced Settings dropdown to modify the sub-org's Home region and/or the contact email associated with it.

![Create Sub Org Details](../../../../assets/docs.kaleido.io/baas/assets/images/create_sub_org_details-d684b33636fba5762fe0bff5e0b5ef60.png)

- Click CREATE to provision the new sub-org
- Upon success, you will see a notification screen with the option to change the current plan or deploy resources

![Sub Org Created](../../../../assets/docs.kaleido.io/baas/assets/images/new_sub_org_created-042c8b0c2e537218133bdfa5e47bb08d.png)

### Managing a Sub Org[​](./index.md#managing-a-sub-org "Direct link to Managing a Sub Org")

- Use the org switcher dropdown in the upper right-hand portion of the screen to switch to a sub-org

![Switch Org Dropdown](../../../../assets/docs.kaleido.io/baas/assets/images/switch_org_dropdown-5220998a09c0b097305dde1613993fe1.png)

- You can also use the lefthand navigation within your organizational management portal

![Switch Org](../../../../assets/docs.kaleido.io/baas/assets/images/switch_org-1f0b6159dde65490ad45dabf8728f3ef.png)

- Subscription and Billing - use this to alter plans or see current and forecasted billing
- Manage Users - use this to add or remove users
- Security - optionally enforce or remove multi-factor authentication on the sub-org
- Settings - use this to change the name, transfer ownership or alter the associated email

Once you are operating under the context of the sub-org, you can proceed to deploy and manage resources in the same fashion as you would for your root organization(s).
