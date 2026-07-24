---
title: "Access management"
source: https://docs.kaleido.io/platform/kaleido-platform/access-management/introduction
scraped_at: 2026-07-23T16:09:26.182Z
---

# Access management

Access management is the linchpin of controlling access within the Kaleido platform. It functions as the gatekeeper, defining who can access specific resources and operations.

You have the option to leverage a Kaleido provisioned SSO service, configurable to an enterprise's specifications or bring your own existing OIDC compliant SSO provider. The flexibility in SSO options allows Kaleido to provide a safe and secure platform while also integrating with pre-existing procedures for user onboarding and group management.

The following platform resources are fundamental to access management in the platform:

- **User** - an individual user of the platform that is mapped to an identity to the OIDC SSO provider for a platform account.
- **User group** - a logical grouping of one of or more users used to define the access permission of the users in that group.
- **Application** - a construct that provides programmable external access to the platform.
- **API key** - a secret identifier for an application that permits platform and resource API access.
- **Account access policy** - a policy for defining permission for a user group or application to administer resources in the platform API.
- **Stack access** - an permission for a user group or application to a single stack resource.
- **Service access** - an permission for a user group or application to a single service resource.

For more information on access management refer to the following topics:

- [Access control model](../access-control-model/index.md)
- [Users and groups](../users/index.md)
- [Applications](../applications/index.md)
- [Account access](../account-access/index.md)
- [Stack access](../../key-concepts/stacks/index.md#stack-access-management)
- [Service access](../services/index.md)
- [SSO](../sso/index.md)
- [Keycloak](../keycloak/index.md)
