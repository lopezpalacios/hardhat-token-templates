---
title: "Users"
source: https://docs.kaleido.io/platform/kaleido-platform/access-management/users
scraped_at: 2026-07-23T16:09:27.143Z
---

# Users

## User Onboarding[​](./index.md#user-onboarding "Direct link to User Onboarding")

When onboarding new users, administrators follow a two part process. Users must be added to both their OIDC provider and to the Kaleido platform. Failing to do either of these parts will result in the user being unable to authenticate successfully to the Kaleido platform.

### Adding users to the Kaleido platform[​](./index.md#adding-users-to-the-kaleido-platform "Direct link to Adding users to the Kaleido platform")

The Kaleido platform allows you to add and manage users of the platform while scoping access to specific services. When adding a new user you have the option to designate them as either an account administrator or a regular user. Administrators have full access to administer the platform for their organization and full access to all services and environments within an account. Regular users should be added to one or more **User Groups**, granting them access to a scoped list of services that the user group has access to. For more information on adding groups to services see [Service Access](../services/index.md)

#### Adding a user to Keycloak[​](./index.md#adding-a-user-to-keycloak "Direct link to Adding a user to Keycloak")

If you are using a Kaleido's preferred managed SSO service, Keycloak, and you are the administrator for your organization, follow the instructions [on this page](../keycloak/index.md) to first add a user to Keycloak. Once that is complete, return here to instructions to add a user to the Kaleido platform.

If you have questions about how to add a user to a different SSO provider managed by Kaleido on your behalf, please reach out to Kaleido support either by opening a ticket or emailing [support@kaleido.io](mailto:support@kaleido.io) so that we can assist you.

#### Adding a user to an Kaleido platform account[​](./index.md#adding-a-user-to-an-kaleido-platform-account "Direct link to Adding a user to an Kaleido platform account")

To begin managing users, open the Access Management panels by clicking on the lock icon in the top right of your screen. Select **Users** from the navigation menu on the resulting page.

If this is the first time adding any users to this instance of the platform, you will notice that the table is already populated with the current user. This is because the first user to log in to the platform with valid credentials is automatically added as an account administrator user. All other users need to be added explicitly.

To add users, click **Add user**.

![Add User](../../../../../assets/docs.kaleido.io/platform/assets/images/usertable-1d8b72cfdbfefb12b08d5a89cc554ff6.png)

When adding users to the platform you will need to provide the details that are associated with the user entry in your OpenID Connect (OIDC) provider managing the users for the platform.

You need to provide the user **email address** that identifies that user.

Optionally you can provide the OIDC **subject** identifier that uniquely idenitifies the user you are adding. The subject for the associated user can be found in your OIDC provider.

Choose whether or not you want to delegate this user as an account administrator. This will give them full access to all platform capabilities and access to all services in the account. If you decide not to delegate them as an account administrator, then their access will be determined based on which user groups they are added to.

It is possible to assign a user as an account administrator and also add them to groups. The group membership in this case is disregarded because it does not grant any additional access over what is already granted by being assigned account administrator. However, it can be useful to do this when you need to assign a user as an account administrator on a temporary basis. They would retain the same group membership during that time so that reverting back is as simple as unchecking the account administrator option.

Once you have added the information about the user, click **Next**.

![Add to group](../../../../../assets/docs.kaleido.io/platform/assets/images/addusertogroup1-61c46cb3eabd52dce633aaf3bf864b10.png)

You can add the user to multiple groups and can create new groups if needed. You must add the new user to at least one group unless you are adding them as an account administrator. The screen will show the list of groups that you have selected. Currently the list is empty so click **Select**.

![Select group](../../../../../assets/docs.kaleido.io/platform/assets/images/selectgroups1-2703822d837417bd09f9f7b7e23deeb2.png)

If you have already created groups, they will appear here for selection. Otherwise you will need to create a group. To do so, click **Create user group**.

![Create user group](../../../../../assets/docs.kaleido.io/platform/assets/images/creategroup1-e147dc7700537067638c91a90f2d82f0.png)

Enter a name for the group and click **Create** to take you back to the group selection screen where you should see the new group that you created.

![Select group2](../../../../../assets/docs.kaleido.io/platform/assets/images/selectgroups2-90751488fe7416a420e436f52a8e6c42.png)

Repeat these steps to add more groups, if necessary. Select all groups that you want to add the new user to.

![Select group4](../../../../../assets/docs.kaleido.io/platform/assets/images/selectgroups4-757233fab23912672278cd43dd363e22.png)

Click Select and review the list of groups that the new user is being added to. Click **Select** to change the selection or **X** to remove group(s) from the selection.

![Add user1](../../../../../assets/docs.kaleido.io/platform/assets/images/adduser2-f7f11f2fd7bbb7ec2a4a3ebd71a30908.png)

When you are ready, click **Add**.

![Users Table 2](../../../../../assets/docs.kaleido.io/platform/assets/images/usertable-1d8b72cfdbfefb12b08d5a89cc554ff6.png)

Once a user is added, they can then login to the platform with the access and permissions granted.

### Creating and deleting groups[​](./index.md#creating-and-deleting-groups "Direct link to Creating and deleting groups")

As well as creating groups in-line while adding users, you can also manage groups by clicking on the **User groups** section of the secondary navigation.

![Groups](../../../../../assets/docs.kaleido.io/platform/assets/images/groupstable-deef698fce56f06f8954351eb851e56f.png)

Creating a group from here is a very similar process as described in the **Adding Users** section with the exception than in this case, you have the option of adding multiple users to the group while creating the group.

![Select users](../../../../../assets/docs.kaleido.io/platform/assets/images/selectusers1-9f97d09711be4232e97db57dc3d15cca.png)

Use the drop down box to optionally select one or more users to be added to your new group.

![Select users2](../../../../../assets/docs.kaleido.io/platform/assets/images/selectusers2-59ec8530bc2976e84cc139387b94e50a.png)
