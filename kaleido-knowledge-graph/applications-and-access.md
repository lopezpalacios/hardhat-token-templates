[Home](README.md) / Applications and access

# Applications, API ingress, and access control

An external program connects to Kaleido as an **Application** principal. It presents either an API key with HTTP Basic authentication or an OAuth/JWT bearer token; the API Gateway maps that credential to the Application, evaluates its grants, and routes the request to the Platform API or a Service Endpoint.

A Kaleido Application is an access-control object, not the business application itself and not an end-user/customer record.

Sources: [Application concepts](sources/pages/platform/kaleido-platform/key-concepts/applications/index.md), [Application management](sources/pages/platform/kaleido-platform/access-management/applications/index.md), and [authentication reference](sources/pages/platform/developer-reference/authentication-and-authorization/index.md).

## Request path

```mermaid
sequenceDiagram
  participant U as End user / system
  participant A as External application
  participant G as Kaleido API Gateway
  participant P as Application principal
  participant S as Platform API or Service
  participant D as Dynamically bound Service

  U->>A: Business action
  A->>G: Request + Basic API key or Bearer JWT
  G->>P: Resolve credential and identity context
  G->>G: Check Account / Stack / Service access
  G->>S: Route over internal mTLS
  opt Dynamic Service binding
    S->>G: Call target as original principal
    G->>G: Re-check access to target Service
    G->>D: Route authorized call
    D-->>S: Result
  end
  S-->>A: Response or asynchronous operation ID
```

Every external hostname terminates at the API Gateway. This remains true for a dedicated Service hostname and for an EVM Gateway: the Service Runtime is not directly exposed as ingress.

Source: [API Gateway](sources/pages/platform/kaleido-platform/apigateway/index.md).

[![Official Kaleido API Gateway request path](sources/assets/docs.kaleido.io/platform/assets/images/api-gateway-71b43873246a9ec36f99726fce98d655.png)](sources/assets/docs.kaleido.io/platform/assets/images/api-gateway-71b43873246a9ec36f99726fce98d655.png)

*Official ingress sequence: hostname resolution, authentication, authorization, and routing to platform APIs, UI, or service runtimes. [Source page](sources/pages/platform/kaleido-platform/apigateway/index.md).*

## Principal model

| Principal/concept | Authenticated by | Receives access as | Use |
| --- | --- | --- | --- |
| Platform User | Account OIDC Identity Provider | User, normally through Group membership | Human administration/development |
| Application using API keys | Generated Kaleido API key | Application | Server integration, automation, controlled machine access |
| Application using OAuth | External issuer’s signed JWT | Application, optionally with mapped end-user identity context | Federated application and end-user authorization |
| Account administrator Application | API key or OAuth | Application with administrator access | Infrastructure automation; should be isolated from business traffic |
| Business client/customer | External application directory | Not a native Kaleido principal unless explicitly modeled into OAuth context/policy | Customer identity and business ownership |

An end user of an OAuth-authenticated application does not need to be created as a Platform User. Identity-context mapping can propagate selected JWT claims into fine-grained Service policies while the request still authenticates to one Application.

Sources: [Applications](sources/pages/platform/kaleido-platform/key-concepts/applications/index.md) and [Identity Providers](sources/pages/platform/kaleido-platform/key-concepts/identity-providers/index.md).

[![Official application identity-to-key mapping](sources/assets/docs.kaleido.io/platform/assets/images/identity-mapping-7bdd47162c2a539a643beb3addfeec05.png)](sources/assets/docs.kaleido.io/platform/assets/images/identity-mapping-7bdd47162c2a539a643beb3addfeec05.png)

*Official identity-mapping flow from an authenticated application user through service and Key Manager policy to a blockchain action. [Source page](sources/pages/platform/using-the-platform/recipes/identity-mapping/index.md).*

## Authentication

### API keys

An Application can own multiple expiring API keys. On creation, Kaleido shows the generated value once and stores verification material rather than a retrievable plaintext secret.

The request uses HTTP Basic authentication:

```text
Authorization: Basic base64(<api-key-name>:<generated-api-key-value>)
```

Recommended rotation sequence:

1. Generate a second key.
2. Deploy it to every instance of the external application.
3. Verify traffic has moved.
4. Delete the old key.

Deleting a key causes subsequent calls with it to receive `401`; it cannot be recovered. Separate credential storage and short, intentional expiry are therefore part of the external application’s design.

Sources: [API keys](sources/pages/platform/kaleido-platform/key-concepts/applications/index.md#api-keys), [Applications UI](sources/pages/platform/kaleido-platform/access-management/applications/index.md#api-keys), and [authentication reference](sources/pages/platform/developer-reference/authentication-and-authorization/index.md).

### OAuth and JWT

For OAuth Applications, Kaleido is the **resource server**, not the component that runs the login/token flow. The external application obtains an access token and sends:

```text
Authorization: Bearer <access-token>
```

The token must be a JWT. Kaleido validates its signature and expiry using a JWKS supplied by URL or static upload. Configuration can use the Account’s OAuth settings, explicit issuer/audience/JWKS values, or an OIDC configuration URL.

Important matching rules:

- Issuer/audience combinations **should** identify one Application; use
  additional claims and an identity-validation policy where issuer/audience
  alone cannot disambiguate them.
- If a token nevertheless passes validation for multiple OAuth Applications,
  Kaleido grants the access configured for the first match by creation date
  (**oldest first**). This fallback materially affects authorization and must
  not be treated as a safe application-selection strategy.
- If configured, the audience matches a single exact audience.
- Tokens with multiple audiences match only Applications with no configured Audience; use a Rego identity-validation policy if those claims still need inspection.
- If Audience is omitted, any otherwise-valid token from the configured Issuer can match, so a validation policy is often prudent.
- Identity-context mapping policy can emit selected claim-derived context for downstream Service policy.

Sources: [Application OAuth setup](sources/pages/platform/kaleido-platform/access-management/applications/index.md#oauth), [SSO/token validation](sources/pages/platform/kaleido-platform/access-management/sso/index.md), and [policy authoring](sources/pages/platform/kaleido-platform/key-concepts/policy-authoring/index.md).

## Authorization layers

The Platform access model combines a resource, an action, and an access level:

| Access level | Meaning |
| --- | --- |
| `administrator` | Full administration in the applicable Account scope |
| `use` | Full use of the granted Stack or Service |
| `fine-grained` | Explicit REST resource/path and HTTP-method rules |
| `access-policy` | Policy evaluated by the Service while fulfilling an API request |

These layers must remain distinct:

1. **Platform resource access** controls whether the principal can see or manage Accounts, Environments, Stacks, Services, Runtimes, Network Configurations, and access resources.
2. **Service API access** controls whether it can call a Service, optionally restricted by REST paths/methods.
3. **In-Service policy** controls the action after the request reaches the Service—for example, Key Manager keystore `resolve`, `sign`, `create`, or `delete` policy.
4. **EVM BAF policy** can further constrain RPC method, contract address, signing key, deployment, log address, or event topic.

Sources: [Access-control model](sources/pages/platform/kaleido-platform/access-management/access-control-model/index.md), [Service access](sources/pages/platform/kaleido-platform/access-management/services/index.md), and [Key Manager permissions](sources/pages/platform/web3-middleware/key-management/permissions/index.md).

### Platform API eligibility

The access-control documentation permits Platform API access when a User/Application has at least one of:

- Account administrator access.
- `use` access to a Stack.
- `use` access to a Service.

Fine-grained Service API access alone does not imply general Platform API access. Actual Platform resource operations are then evaluated against the relevant resource-specific access rules.

Source: [Access-control model: Platform API](sources/pages/platform/kaleido-platform/access-management/access-control-model/index.md#platform-api-access).

### Stack and Service grants

Stack access is convenient when an integration needs the services dedicated to one solution stack. Direct Service access is narrower and can be:

- Full `use`.
- Fine-grained REST rules.
- A Service-specific access policy.

Fine-grained REST rules match URL paths and HTTP methods. `*` matches one path segment and `**` can match multiple segments. Name-or-ID path choices matter: a rule written with a resource name will not automatically authorize a request that uses its ID in that segment.

An empty ruleset (`[]`) grants no REST API paths; an omitted ruleset grants full Service API access.

Source: [Service access](sources/pages/platform/kaleido-platform/access-management/services/index.md).

### WebSocket caveat

The current documentation does not support fine-grained path/action policy on WebSockets. Once an Application has WebSocket access to a Service, it has the whole WebSocket surface for that Service. Use a separate Service/Application, minimize the Service grant, or terminate/filter events in a controlled backend when tenant isolation requires a narrower stream.

Source: [Service access](sources/pages/platform/kaleido-platform/access-management/services/index.md).

## Service bindings and caller identity

Services can call other Services in two ways:

| Dependency | Example | Caller grant needed |
| --- | --- | --- |
| Static binding | FireFly → Transaction Manager; Besu node → Network Configuration; Block Indexer → Gateway/node | Administrator configures both; runtime caller normally needs access only to the front Service |
| Dynamic binding | Contract Manager action → selected FireFly; Asset Manager task → selected connector/FireFly | Original User/Application identity is rechecked; it needs access to both Services |

For a dynamic binding, grant only the target paths and methods the action requires. Contract Manager’s documented FireFly rules cover contract deployment, API/listener creation, status, key resolution, and operation status—not all FireFly APIs.

Static binding is also a lifecycle relationship: the dependent Service cannot be deleted until the binding is removed.

Sources: [Service bindings](sources/pages/platform/kaleido-platform/key-concepts/services/index.md#bindings) and [Service access dependencies](sources/pages/platform/kaleido-platform/access-management/services/index.md).

## Endpoints and network protection

### Endpoint discovery

Service Endpoints can be discovered through:

```text
GET /api/v1/environments/{environment-id}/services
GET /api/v1/environments/{environment-id}/services/{service-id}
```

Common Endpoint types include REST, WebSocket, JSON-RPC, JSON-RPC WebSocket, GraphQL, gRPC/Ledger API, Service UI, IPFS gateway, and IPFS API. Each Service returns only the types it implements.

Default path-based form:

```text
https://<account>.<instance-zone>/endpoint/<environment>/<service>/<endpoint>
```

Selected Endpoints can also use a dedicated hostname. The hostname still routes through the API Gateway.

Sources: [API Gateway: Service Endpoints](sources/pages/platform/kaleido-platform/apigateway/index.md#service-endpoints) and [Platform endpoint URLs](sources/pages/platform/developer-reference/endpoints/index.md).

### mTLS

A dedicated Service hostname can require a client certificate signed by an Account-configured endpoint CA. mTLS strengthens client/channel authentication but does not replace the Application credential and authorization model unless the Service documentation explicitly says so.

Internal API Gateway-to-Runtime routing is also protected with mutual TLS, but that is platform infrastructure rather than a credential an external application manages.

Sources: [Service endpoint hostnames](sources/pages/platform/kaleido-platform/key-concepts/services/index.md#endpoint-hostnames) and [Endpoint mTLS certificates](sources/pages/platform/kaleido-platform/key-concepts/endpoint-mtls-certificates/index.md).

## Application connection patterns

| Pattern | Recommended entry point | Identity model | Notes |
| --- | --- | --- | --- |
| Platform automation / Terraform | Platform API | Dedicated administrator or bootstrap OAuth Application | Separate from transaction-serving Applications |
| Server-side business application | Wallet Manager, Asset Manager, generated connector API, or Service API | Narrow Application; API key or OAuth | Keep signing behind Key Manager/connector rather than exporting private keys |
| Browser/mobile dApp | Dedicated BAF EVM Gateway or controlled backend | OAuth Application/end-user context where available | Browser wallet may sign locally; BAF policies should restrict RPC |
| Enterprise Web3 SDK | EVM Gateway JSON-RPC/WS | Dedicated Application | Supported patterns include common Web3 libraries; use a separate external-facing BAF Gateway |
| Event consumer | HTTP/Kafka stream output or the selected service-specific WebSocket | Dedicated consumer Application and/or external broker credentials | Use that interface's documented guarantee: Workflow stream handlers are at least once, while other WebSocket semantics vary |
| Business Operations Center user | Business Operations Center via Platform launch | Human identity and Digital Assets access | Separate from API-only customer directory records |

For EVM, the documented production pattern separates an internal Gateway for middleware from an external BAF Gateway. Middleware should not be statically bound to a BAF instance that expects an external Application identity.

Sources: [Web3 developer reference](sources/pages/platform/developer-reference/web3/index.md), [EVM Gateway overview](sources/pages/platform/chain-infrastructure/evmgateways/overview/index.md), and [Blockchain Application Firewall](sources/pages/platform/chain-infrastructure/evmgateways/baf/index.md).

## Authentication across delivery models and generations

Do not copy credentials between these models:

| Context | Control-plane identity | Data/service-plane identity | Boundary |
|---|---|---|---|
| Current Platform, hosted or Software | Account user or Application; Applications use API key or OAuth/JWT | The same authorized Application identity is evaluated by API Gateway and Service grants | Self-hosting changes who operates OIDC, ingress, and TLS, not the logical Application resource |
| Earlier managed BaaS | Organization Admin API key controls consortium/environment resources | Environment- and Membership-scoped application credential protects node and member-service ingress | Admin API key and application credential are different secrets with different blast radii |
| BaaS BAF | Admin configures mappings/rules; external caller presents app credential or trusted JWT | BAF maps the credential or claims to tenant context and evaluates JSON-RPC policy | The BaaS BAF policy model and current Platform BAF/EVM Gateway resources are generation-specific |

The BaaS application credential uses HTTP Basic Auth and can be combined with
regional node/service endpoint URLs. It is bound to a Membership and
Environment, so another member's credential is not a general consortium
administrator token. BaaS Admin API keys instead authorize Organization-level
resource management.

Sources: [BaaS application
credentials](sources/pages/baas/developers/app/credentials/index.md) · [BaaS
Admin API keys](sources/pages/baas/developers/automation/api-keys/index.md) ·
[regional endpoint
URLs](sources/pages/baas/developers/app/regional-endpoint-urls/index.md) ·
[BaaS BAF authentication](sources/pages/baas/kaleido-services/baf/introduction/index.md) ·
[Software OIDC](sources/pages/software/administration/security/oidc/overview/index.md)

## Console workflow

1. Platform UI → top-right lock → **Applications**.
2. **Create application** and choose administrator status and API key or OAuth authentication.
3. For API keys: open Application → **API keys** → **Create API key**; securely save the one-time value.
4. For OAuth: configure issuer/audience/JWKS or Account/OIDC discovery and optional validation/context policies.
5. Open each target Service → **Access** → **Applications**.
6. Add the Application with `use` or a path/method ruleset.
7. If using a dynamic binding, repeat for the target Service.
8. Discover the final URLs under Service → **Endpoints**.

Source: [Console map](console-map.md), based on [Application management](sources/pages/platform/kaleido-platform/access-management/applications/index.md) and [Service access](sources/pages/platform/kaleido-platform/access-management/services/index.md).

## Security invariants

- Keep infrastructure-administrator Applications separate from business/API Applications.
- Treat an Application API key as a password; Kaleido cannot recover it.
- Validate issuer, audience, and additional JWT claims intentionally.
- Use identity-context mapping only with OAuth/JWT; API keys cannot carry per-end-user context.
- A REST ruleset does not narrow the Service WebSocket surface.
- Dynamic Service calls require access to both the front and target Services.
- Account administrators bypass narrower Service-use boundaries and, for Key Manager, keystore permission policy.
- Application credentials, Service integration Credential Sets, signing keys, and endpoint mTLS certificates are different resource types.
- Do not use a Kaleido Application as the customer directory; map business identity externally and pass only authorized context/resource references.

## Related reading

- [Product and capability map](product-map.md)
- [Platform resource model](platform-resource-model.md)
- [Console and UI map](console-map.md)
- [Key management](key-management.md)
- [Connectors and transactions](connectors-and-transactions.md)
- [Events and integrations](events-and-integrations.md)
- [Digital Assets and directory integration](digital-assets-and-directory.md)
- [Managed BaaS](managed-baas.md)
- [Self-hosting and operations](self-hosting-and-operations.md)
- [Source and evidence map](source-map.md)
- [Complete source catalog](source-catalog.md)
