---
title: "Identity lifecycle management via SCIM"
source: https://docs.kaleido.io/platform/kaleido-platform/access-management/scim
scraped_at: 2026-07-23T15:54:06.891Z
---

# Identity lifecycle management via SCIM

SCIM ([System for Cross-domain Identity Management](https://www.rfc-editor.org/rfc/rfc7644)) enables your identity provider (IdP) to automatically provision, update, and de-provision users and groups in an application - closing the identity lifecycle and authorization gaps between OIDC and SAML.

When SCIM is enabled, your IdP becomes the source of truth for user identity — user accounts are created on first assignment and deactivated on removal without requiring manual administration from within the Kaleido platform.

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

> In order to enable SCIM integation with your identity provider, please contact Kaleido support.

Before configuring SCIM, ensure:

1. **Platform SCIM toggle is enabled** — the Kaleido platform must have SCIM activated by an administrator. Contact Kaleido Support to enable SCIM in your platform.
2. **Account SCIM is enabled** — the target account must have SCIM enabled (see [enabling SCIM](./index.md#enabling-scim)).
3. **A bearer token is available** — the IdP authenticates to the Kaleido platform via a long-lived OAuth 2.0 Bearer token (in our case, an API key). See [Creating a bearer token](./index.md#creating-a-bearer-token).
4. **SCIM and JIT are mutually exclusive** — accounts with User JIT (just-in-time provisioning) enabled cannot simultaneously enable SCIM.

## Enabling SCIM[​](./index.md#enabling-scim "Direct link to Enabling SCIM")

You can enable SCIM for an account via the UI or the Kaleido platform API.

To enable SCIM via the UI:

Note: UI support for SCIM enablement is coming soon. In the meantime, use the API method below.

To enable SCIM via the API, send a `PATCH` request to the account endpoint using a platform admin token. Replace `{accountId}` with your account's ID (e.g. `a:abc123`):

```
curl -X PATCH "https://api.kaleido.dev/api/v1/accounts/{accountId}" \  -H "Authorization: Bearer <platform-admin-token>" \  -H "Content-Type: application/json" \  -d '{"scimEnabled": true}'
```

A successful response returns the full account object. Confirm that `scimEnabled` is `true` in the response:

```
{  "id": "a:abc123",  "name": "my-account",  "scimEnabled": true,  ...}
```

Warning: If the account has `userJITEnabled: true`, the request will be rejected. You must disable JIT before enabling SCIM.

Once SCIM is enabled, all user and group management for that account will be handled via your IdP. The regular user/group API endpoints within the platform account will reject any future modifications to these resources.

## Creating a bearer token[​](./index.md#creating-a-bearer-token "Direct link to Creating a bearer token")

SCIM endpoints authenticate with a platform API key passed as a Bearer token. To create one:

1. In the Kaleido platform console, click **Account Resources** . Alternatively, click your account name (e.g. "account1") → **Account management**. Under "Access", click **Applications** then **Create application**.
2. Give it a name (e.g. "Okta SCIM"), grant it **account administrator** permissions, and choose **API Keys** as the authentication mode.
3. After saving, open the application, click the **API keys** tab, and click **Create API key**.
4. Set an appropriate expiry (longer-lived keys are preferable for stable SCIM integrations) and click **Generate**.
5. Copy the generated value — it is shown only once. This is your bearer token value.

Use the key in the `Authorization` header of every SCIM request:

```
Authorization: Bearer <api-key-value>
```

See [Applications](../applications/index.md) for more detail on application and API key management.

## SCIM Endpoint[​](./index.md#scim-endpoint "Direct link to SCIM Endpoint")

The SCIM base URL for your account is:

```
https://{account-hostname}/scim/v2
```

Where `{account-hostname}` is the hostname assigned to your Kaleido platform account (e.g. `myorg.kaleido.dev`). All SCIM requests must include an `Authorization: Bearer <token>` header.

## Supported SCIM Resources[​](./index.md#supported-scim-resources "Direct link to Supported SCIM Resources")

The Kaleido platform represents two types of entities as SCIM resources: **Users** and **Groups**. These map directly to platform users and permission groups within an account.

When your IdP pushes a change (e.g. assigning a user to an application), the Kaleido platform SCIM server translates that into the appropriate platform API operation — creating a user, adding them to a group, or deactivating them on removal. You cannot manage these objects in the platform directly while SCIM is enabled.

The following sections describe the SCIM attributes that the platform reads and stores. Attributes not listed here are silently accepted without error but are not persisted. See [Supported attributes](./index.md#supported-attributes) for the full list.

### Users[​](./index.md#users "Direct link to Users")

| Attribute | SCIM field | Required | Notes |
| --- | --- | --- | --- |
| Login identifier | `userName` | Yes | Mapped to internal `sub`; typically an email address or IdP subject |
| Display name | `displayName` | No | Sanitized before storage — see below |
| Email | `emails[].value` | No | Only the first `primary: true` email is stored |
| Active status | `active` | No | Supports activation (`true`) and deactivation (`false`); defaults to `true` on create |
| IdP identifier | `externalId` | No | Stored as `scimExternalId`; also synced to `sub` for OIDC correlation |

**Display name format:** The platform applies the following rules to `displayName` before storing it:

- Valid characters are letters (`a-z`, `A-Z`), digits (`0-9`), dots (`.`), underscores (`_`), and hyphens (`-`). All other characters are stripped.
- Spaces are converted to dots (e.g. `Alice Smith` → `Alice.Smith`).
- Leading and trailing dots, underscores, and hyphens are trimmed.
- The value is truncated to 64 characters.
- If `displayName` is not provided, `name.formatted` or `name.givenName`+`name.familyName` are used as a fallback; if none are present, `userName` is used instead.
- If the value is entirely invalid characters (all stripped, result empty), the original input is stored as-is.

#### Supported Operations[​](./index.md#supported-operations "Direct link to Supported Operations")

- `POST`
- `GET`
- `PUT`
- `PATCH` (add/replace/remove)
- `DELETE`
- `LIST` with filter

**Note:** When a deactivated user is re-provisioned via `POST /Users` with the same email, the platform automatically reactivates the existing user instead of creating a duplicate. This is the expected behavior when a user is removed from an IdP application and later re-added.

#### Admin user protection[​](./index.md#admin-user-protection "Direct link to Admin user protection")

Users with administrative privileges are protected from deactivation and deletion via SCIM. This prevents accidental lockout scenarios where an IdP might deactivate or remove an account administrator from the platform account if it matches an email address with an existing user.

If your IdP attempts to deactivate or delete an admin user, the SCIM server will return a `403 Forbidden` error:

```
{  "schemas": ["urn:ietf:params:scim:api:messages:2.0:Error"],  "status": "403",  "detail": "Cannot deactivate or delete an admin user via SCIM"}
```

**Important considerations:**

- SCIM can still update other attributes (e.g., `displayName`, `emails`) on admin users. This will only prevent deactivation and deletion.
- If you need to deactivate an admin user, first remove their admin privileges via the Kaleido platform API or console, then retry the SCIM operation.
- When enabling SCIM on an account with existing admin users, ensure those users are either:
- Using email addresses that will not be provisioned by your IdP, or
- Intentionally managed by your IdP (in which case they are protected from deactivation).
- To avoid conflicts, consider creating a dedicated platform admin account with an internal email address (e.g., `platform-admin@internal.yourorg.com`) that is not managed by your IdP.

### Groups[​](./index.md#groups "Direct link to Groups")

| Attribute | SCIM field | Required | Notes |
| --- | --- | --- | --- |
| Group name | `displayName` | Yes | Same sanitization rules as user display names |
| Members | `members[].value` | No | Kaleido platform user KIDs (e.g. `u:abc123`) |

#### Supported Operations[​](./index.md#supported-operations-1 "Direct link to Supported Operations")

- `POST`
- `GET`
- `PUT` (full replace)
- `PATCH` (add/replace/remove members, replace displayName)
- `DELETE`
- `LIST` with filter

## Filter support[​](./index.md#filter-support "Direct link to Filter support")

Filters follow SCIM syntax (`attr eq "value"`) with `and` combining multiple clauses:

| Resource | Filterable attributes |
| --- | --- |
| Users | `userName`, `externalId`, `displayName` |
| Groups | `displayName` |

Only the `eq` operator is supported. Unsupported operators (e.g. `co`, `sw`, `gt`) return a `400 invalidFilter` error.

## Test provisioning[​](./index.md#test-provisioning "Direct link to Test provisioning")

Once your IdP is configured, you can verify the integration is working by issuing SCIM requests directly with `curl` using a Kaleido platform API key with account administrator privileges. However, this is only recommended for testing and troubleshooting. In production, only your IdP should be trusted with an API key to use the Kaleido platform SCIM APIs.

**Check connectivity (service provider config):**

```
curl -s "https://{account-hostname}/scim/v2/ServiceProviderConfig" \  -H "Authorization: Bearer <your-token>" | jq .
```

**List current users:**

```
curl -s "https://{account-hostname}/scim/v2/Users" \  -H "Authorization: Bearer <your-token>" | jq '[.totalResults, (.Resources[]? | {id, userName, active})]'
```

**Manually provision a test user:**

```
curl -s -X POST "https://{account-hostname}/scim/v2/Users" \  -H "Authorization: Bearer <your-token>" \  -H "Content-Type: application/json" \  -d '{    "schemas": ["urn:ietf:params:scim:schemas:core:2.0:User"],    "userName": "test.user@example.com",    "displayName": "Test User",    "emails": [{"value": "test.user@example.com", "primary": true}],    "active": true  }' | jq '{id, userName, active}'
```

**Deactivate a user (simulate IdP removal):**

```
curl -s -X PATCH "https://{account-hostname}/scim/v2/Users/{userId}" \  -H "Authorization: Bearer <your-token>" \  -H "Content-Type: application/json" \  -d '{    "schemas": ["urn:ietf:params:scim:api:messages:2.0:PatchOp"],    "Operations": [{"op": "replace", "path": "active", "value": false}]  }' | jq '{id, userName, active}'
```

**List groups:**

```
curl -s "https://{account-hostname}/scim/v2/Groups" \  -H "Authorization: Bearer <your-token>" | jq '[.totalResults, (.Resources[]? | {id, displayName, members: (.members | length)})]'
```

## Configuring Okta[​](./index.md#configuring-okta "Direct link to Configuring Okta")

### Application setup[​](./index.md#application-setup "Direct link to Application setup")

The Kaleido platform supports two integration paths in Okta. Choose the one that matches your use case:

- **Existing SAML/OIDC application:** Add SCIM provisioning to an existing app.
- **Dedicated SCIM app (recommended):** Use Okta's pre-built SCIM 2.0 application template.

#### Using the SCIM 2.0 application template[​](./index.md#using-the-scim-20-application-template "Direct link to Using the SCIM 2.0 application template")

This is the simplest path for a new SCIM integration. The template is pre-configured for header-based bearer token authentication, which is what the platform uses.

1. In the Okta Admin Console, go to **Applications → Browse App Catalog**.
2. Search for **"SCIM 2.0 Test App (Header Auth)"** and click **Add Integration**.
3. Give the app a name (e.g. "Kaleido SCIM") and click **Next**.
4. Select **SAML 2.0** and accept the default values in the **Sign-on Options** step by clicking **Done**.
5. Open the application, go to the **Provisioning** tab, and click **Integration** under "Settings".
6. Check **Enable API Integration** and set:
- **Base URL:** `https://{account-hostname}/scim/v2`
- **API Token:** `Bearer <your-token>`
- Check **Import Groups**.
7. Click **Test API Credentials** — Okta will call `/ServiceProviderConfig` to verify connectivity. You should see a success message. If not, verify that the API Token field starts with ` Bearer  ` (note the trailing space).
8. Click **Save**.
9. Under **Provisioning → To App**, enable:
- **Create Users**
- **Update User Attributes**
- **Deactivate Users**
10. Click **Save**.

#### Adding SCIM to an existing SAML/OIDC app[​](./index.md#adding-scim-to-an-existing-samloidc-app "Direct link to Adding SCIM to an existing SAML/OIDC app")

1. Open the app, navigate to **Provisioning → Configure API Integration**.
2. Follow steps 5–9 above.

### Attribute mapping (Okta → Kaleido)[​](./index.md#attribute-mapping-okta--kaleido "Direct link to Attribute mapping (Okta → Kaleido)")

Okta sends these attributes by default; the SCIM server maps them as follows:

| Okta attribute | SCIM field | Stored in Kaleido |
| --- | --- | --- |
| `login` | `userName` | `sub` |
| `displayName` | `displayName` | `name` |
| `email` | `emails[0].value` | `email` |
| `externalId` | `externalId` | `scimExternalId`, `sub` |

### Group push (Okta)[​](./index.md#group-push-okta "Direct link to Group push (Okta)")

Okta uses `PATCH` for group membership changes. Both of Okta's integration types are supported:

- **Okta Integration Network (OIN) apps** — pre-built integrations from Okta's app catalog. These use `PATCH` with a `members[value eq "..."]` filter path to remove individual members.
- **App Integration Wizard (AIW) custom apps** — integrations you build yourself using Okta's wizard. These use `PUT /Groups/{id}` to fully replace the group's member list on each change.

To push groups from Okta, navigate to **Push Groups** within your application and select the groups you want to sync. For more information, see the [Okta documentation](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-enable-group-push.htm).

## Configuring Microsoft Entra ID[​](./index.md#configuring-microsoft-entra-id "Direct link to Configuring Microsoft Entra ID")

### Enterprise application setup[​](./index.md#enterprise-application-setup "Direct link to Enterprise application setup")

1. In the [Azure portal](https://portal.azure.com/), navigate to **Azure Active Directory → Enterprise applications**.
2. Click **New application** and choose your app (or create a custom app for SCIM).
3. Under **Provisioning**, set the **Provisioning Mode** to **Automatic**.
4. Under **Admin Credentials**, set:
- **Tenant URL:** `https://{account-hostname}/scim/v2`
- **Secret Token:** `<your-bearer-token>`
5. Click **Test Connection** to verify.
6. Expand **Mappings** to review attribute mappings.
7. Set **Provisioning Status** to **On** and save.

### Provisioning behavior (Entra)[​](./index.md#provisioning-behavior-entra "Direct link to Provisioning behavior (Entra)")

Entra ID uses the following patterns — all are handled by the Kaleido SCIM server:

| Action | Entra behavior | Kaleido response |
| --- | --- | --- |
| Assign user | `POST /Users` | User created |
| Unassign user | `PATCH active: false` | User deactivated |
| Delete user (tenant) | `DELETE /Users/{id}` | User deleted |
| Re-assign user | `POST /Users` (same email) | User reactivated |
| Push group | `POST /Groups`, then `PATCH` members | Group created with members |
| Remove member | `PATCH remove` with value array | Member removed |

### Attribute mapping (Entra → Kaleido)[​](./index.md#attribute-mapping-entra--kaleido "Direct link to Attribute mapping (Entra → Kaleido)")

Entra typically sends both `displayName` and separate `name.givenName`/`name.familyName` fields. The Kaleido platform stores a single display name — it uses `displayName` when present, and falls back to combining given and family name if `displayName` is absent. The individual `name.givenName` and `name.familyName` fields are not stored separately; if your Entra mapping sends them alongside `displayName`, they are accepted without error but have no effect on the stored value.

## Supported attributes[​](./index.md#supported-attributes "Direct link to Supported attributes")

The following attributes are actively read, validated, and stored by the Kaleido SCIM server:

| SCIM field | Resource | Required | Notes |
| --- | --- | --- | --- |
| `userName` | User | Yes | Used as the login identifier (`sub`) |
| `displayName` | User, Group | Yes (Group) / No (User) | Sanitized before storage; see display name rules above |
| `emails[].value` | User | No | Only the first `primary: true` email is stored |
| `active` | User | No | Controls whether the user can log in |
| `externalId` | User | No | Stored as `scimExternalId` for IdP correlation |
| `members[].value` | Group | No | Kaleido platform user KIDs |

Any SCIM attribute not listed above is accepted without error but is not persisted. This means your IdP can send a full SCIM payload (including standard fields like `phoneNumbers`, `addresses`, `title`, or Enterprise User extension attributes) and provisioning will still succeed; those fields simply have no effect in the Kaleido platform.

## Extending with custom resources[​](./index.md#extending-with-custom-resources "Direct link to Extending with custom resources")

The SCIM specification supports custom resource types and schema extensions via custom URNs (e.g. `urn:myorg:scim:schemas:extension:CustomResource:2.0`). This allows organizations to model domain-specific entitie (i.e. project memberships, roles, entitlements,etc.) as first-class SCIM resources. However, Kaleido's SCIM server currently supports the core `User` and `Group` resource types only. Custom resource types and schema extensions are not supported at this time.

## Disabling SCIM[​](./index.md#disabling-scim "Direct link to Disabling SCIM")

To stop IdP-driven provisioning and return to manual user management set `scimEnabled: false` on the account:

```
PATCH /api/v1/accounts/{accountId}{  "scimEnabled": false}
```

Disabling SCIM does not delete existing users or groups. This action removes the SCIM-managed restriction, which will permit manual modifications to Users and Groups within the platform account. Re-enabling SCIM later will re-impose this restriction.
