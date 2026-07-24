---
title: "Keycloak"
source: https://docs.kaleido.io/platform/kaleido-platform/access-management/keycloak
scraped_at: 2026-07-23T16:09:26.287Z
---

# Keycloak

## On-boarding documentation for Kaleido platform[​](./index.md#on-boarding-documentation-for-kaleido-platform "Direct link to On-boarding documentation for Kaleido platform")

### Initial setup[​](./index.md#initial-setup "Direct link to Initial setup")

If you have elected to use Kaleido's preferred OIDC provider, Keycloak, the primary administrator for the Kaleido platform will receive an email from Kaleido prompting them to set their password. This is their new admin password and the username is their email.

### Adding users to the Kaleido platform instance[​](./index.md#adding-users-to-the-kaleido-platform-instance "Direct link to Adding users to the Kaleido platform instance")

Using your admin credentials, log into Keycloak. ![Login](../../../../../assets/docs.kaleido.io/platform/assets/images/login-a05baaebe0b72e5dbdf59b3eeb763a2d.png) Click the button `Add user` ![Add User](../../../../../assets/docs.kaleido.io/platform/assets/images/kcadduser-3a64c1cccd44e3fe0de5526945a8a3a5.png) Click on the `Username` field and enter a valid email address as the username. ![User Details](../../../../../assets/docs.kaleido.io/platform/assets/images/kcuserdetails-cc3ee78b77e91343e608820cbd190ee6.png) Provide the user's email address. This address is the address which will be used to set the user's password. Provide a first and last name in the appropriate fields. Click `Save`. For enhanced security, you can chose to select `Configure OTP` in the `Required user actions` field.

> `Configure OTP` will prompt the user to set up MFA with Google Authenticator to log in to Kaleido platform.

When returned to the user's `Details` page, click on the `Credentials` tab and the `Credential reset`. ![Reset Credentials](../../../../../assets/docs.kaleido.io/platform/assets/images/kccredentialreset-22ba928f564ad4106eb83d390142e7ef.png) Click on the ` Reset Actions ` drop-down list and choose `Update Password` ![Reset Credentials](../../../../../assets/docs.kaleido.io/platform/assets/images/kccredentialreset2-41f575f9e7fc572d164b572d764f003e.png) This will prompt the user on initial login to define a password when they login for the first time. Click `Send email` which will send the new user an email prompting them to setup MFA (if configured) and update their password. This email will come from [support@kaleido.io](mailto:support@kaleido.io). Once they have changed their password, they will have finishing setting up their user credentials. Once the user has been added to Keycloak, create a user for them in Kaleido platform with the appropriate role. Documented steps to do this are available [here](../users/index.md). Users will have access to the Platform once the steps above are completed.

For questions about how to manage users in Keycloak please reach out to Kaleido support either by opening a ticket or emailing [support@kaleido.io](mailto:support@kaleido.io) so that we can assist you.
