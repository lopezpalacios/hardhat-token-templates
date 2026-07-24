---
title: "Enterprise Login"
source: https://docs.kaleido.io/baas/using-kaleido/enterprise-sso
scraped_at: 2026-07-24T12:50:09.816Z
---

# Enterprise Login

Kaleido offers Single Sign On (SSO) Enterprise support that provides the ability for users to log in using their existing business accounts and maintain your enterprise's security standards.

Kaleido Enterprise SSO is compatible with any OIDC compliant identity provider and is available for accounts on the Kaleido Enterprise plan.

See below for information on setting up Enterprise SSO on Kaleido

## Managing your organization[​](./index.md#managing-your-organization "Direct link to Managing your organization")

- Click the user icon in the lower lefthand corner of the console
- Select "Manage Orgs"

![Manage Orgs](../../../../assets/docs.kaleido.io/baas/assets/images/manage_orgs-d2a1711b2de6c0cc685106276cf7da29.png)

- Beneath your org name, click "Manage Organization"
- This will take you to the management dashboard

![Click Manage](../../../../assets/docs.kaleido.io/baas/assets/images/click_manage_organization-21f3d92a9ddc51c10c83684812aa21fd.png)

> If you have been invited to other organizations, you will see them listed here too. In the below screenshot, the user is the Example Network org owner and has been invited as a co-administrator to the Test org.

![Multiple Orgs](../../../../assets/docs.kaleido.io/baas/assets/images/multiple_orgs-b7e0d558be816310f0451cdd164a8444.png)

## Setting up SSO[​](./index.md#setting-up-sso "Direct link to Setting up SSO")

When you sign up for an account on Kaleido you automatically create your own root organization. In order to set up SSO, you will need to create a Sub Organization. Through the SSO process, this sub org will detach from the original root org and become its own root org.

![SSO Setup](../../../../assets/docs.kaleido.io/baas/assets/images/sso_setup-af09705396b91b8f7c0d873ad611a445.png)

- Click on Security
- In order to set up Single Sign On, Kaleido needs to make a few configurations. Click on the Contact Support button which will open a form to submit a support ticket
- Supply the following information in the ticket:
- Identity Provider URL
- Client ID
- Client Secret key
- The Client Secret Key can also be set via `PATCH` API call to `/orgs/{org_id}/`
- Additionally, you'll need to set your Redirect URL to be `https://console.kaleido.io/*`

Once we've processed the information from the ticket you can log into your environment using SSO. The first user who logs into the environment after SSO set up will automatically be given the role of owner. The ownership can be changed if the person to log in is not the desired owner.
