[Home](README.md) / Console map

# Console and UI map

“Kaleido Console” is not one unambiguous surface. The current Platform
documentation describes three primary user interfaces and several
service-specific UIs:

| Surface | Primary audience | Responsibility |
| --- | --- | --- |
| Kaleido ID at `console.kaleido.io` | Organization owners/admins and support users | Organization membership, entitlements, documentation, and support access |
| Kaleido Platform administration UI | Platform/account administrators, developers, operators | Accounts, environments, stacks, services, runtimes, access, endpoints, and configuration |
| Business Operations Center | Business/custody operators | Wallets, omnibus structures, balances, transfers, and asset operations |
| Service-specific UI | Developers/operators | OpenAPI/Swagger explorers, Block Indexer UI, and individual service dashboards |

The first two have separate identity/access lifecycles. Adding a person to Kaleido ID does not by itself add them to a Platform Account.

Source: [Adding users](sources/pages/platform/kaleido-platform/access-management/adding-users/index.md).

The earlier `/baas` pages also call their managed Organization/Consortium/
Environment dashboard the **Kaleido Console**. Its menus create nodes,
application credentials, and member/utility services under a different
resource model. This chapter labels those routes **BaaS Console** rather than
pretending they are current Platform paths.

## Surface graph

```mermaid
flowchart LR
  KID["Kaleido ID / console.kaleido.io"]
  PUI["Platform admin UI"]
  BOC["Business Operations Center"]
  SUI["Service UI / OpenAPI"]
  API["Platform and Service APIs"]

  KID -->|"organization entitlement / launch context"| PUI
  PUI -->|"launch"| BOC
  PUI -->|"open endpoint / dashboard"| SUI
  PUI -. "all lifecycle operations also programmable" .-> API
  BOC -->|"uses Digital Assets services"| API
  SUI -->|"calls one service endpoint"| API
```

## Delivery-model view of the UI

| Context | User-facing management | Infrastructure-facing management |
|---|---|---|
| Current Kaleido-hosted Platform | Kaleido ID, Platform administration UI, Business Operations Center, service UIs and APIs | Operated by Kaleido |
| Customer-operated Kaleido Software | The same logical Platform UI/API surfaces, exposed through customer-configured DNS, ingress, OIDC, and TLS | Helm-installed CRDs/operator plus an `Instance` CR; generated Service/Runtime resources are reconciled by the operator |
| Earlier managed BaaS | BaaS Console and Admin API over Organization/Consortium/Membership/Environment resources | Managed-service maintenance controls described by the BaaS corpus |

Customer-operated infrastructure does not turn Kubernetes into the normal
product-user interface. Platform consumers still use the Platform UI and APIs;
platform operators use Helm/Kubernetes to install and operate the control
plane. See [Self-hosting and operations](self-hosting-and-operations.md).

## Primary navigation paths

| Goal | Documented UI path | Programmatic alternative | Notes |
| --- | --- | --- | --- |
| Add organization member | Kaleido ID → **Organization Management** → **Manage Users** → **ADD USER** | Not documented in this corpus | Kaleido ID Owner/Admin role required |
| Add Platform user | Platform UI → **Access Management** → Users/groups | Platform API | Separate from Kaleido ID; Account Identity Provider controls authentication |
| Manage Applications | Top-right lock icon → **Applications** | Platform API | Lock icon is visible only to Account administrators |
| Create/manage API key | **Applications** → application row → **API keys** → **Create API key** | Platform API | Secret is displayed once; authentication uses HTTP Basic |
| Grant Service access | Service instance → **Access** → **Applications** or user groups | Platform API | Application grants may include REST path/method rules |
| Manage child Accounts | Avatar/user menu → **Manage accounts** → **Create account** | Platform API / Terraform | API creation can include an OAuth bootstrap Application |
| Create first Environment | Account dashboard → **Create environment** | Platform API / Terraform | Existing context: global Environment selector → **Add a new environment** |
| Create Chain Infrastructure | Environment dashboard → **Create Chain Infrastructure** | Platform API / Terraform | Wizard creates Network Configuration, node, and selected Gateway/Indexer services |
| Create Web3 Middleware | Environment dashboard → **Create Web3 Middleware** | Platform API / Terraform | Choose current v2 connectors or original FireFly v1.x |
| Create Digital Assets | Environment dashboard → **Create Digital Assets** → **Tokenization** or **Custody** | Platform API / Terraform | Custody flow selects a Tokenization stack |
| Create Smart Contract Manager | **Environment resources** → **Services** → **Create service** → **Contract manager** | Platform API | It is not automatically created by the standard v2 middleware wizard |
| Inspect Service URLs | Service → **Endpoints** | `GET /api/v1/environments/{env}/services/{service}` | Returns endpoint types, URLs, and OpenAPI locations where supplied |
| Open generated connector API | Web3 Middleware stack → **APIs** → API → **OpenAPI UI** | Generated REST/OpenAPI endpoint | API is backed by connector flows and Workflow Engine |
| Open Platform OpenAPI | Top-right **i** button | `https://<account-hostname>/api/v1/index.html` | Another API Gateway page says **Configurations** tab; see conflicts below |
| Launch custody operations | Environment dashboard → **operations and resources** → **launch** | Wallet Manager/Asset Manager APIs | Opens Business Operations Center |

Sources: [Account creation](sources/pages/platform/kaleido-platform/key-concepts/accounts/index.md), [platform setup concepts](sources/pages/platform/using-the-platform/platform-setup/intro-and-concepts/index.md), [Application management](sources/pages/platform/kaleido-platform/access-management/applications/index.md), [Service access](sources/pages/platform/kaleido-platform/access-management/services/index.md), [Platform API reference](sources/pages/platform/developer-reference/api-reference/index.md), and the [omnibus-wallet recipe](sources/pages/platform/using-the-platform/recipes/omnibus-wallets/index.md).

## Stack creation wizards

### Chain Infrastructure

From an Environment dashboard, **Create Chain Infrastructure** starts the guided flow. The Besu “start a new blockchain” example creates:

- A Chain Infrastructure stack.
- A Besu Network Configuration.
- At least one Besu node.
- An optional EVM Gateway.
- An optional Block Indexer.

Advanced options are available in the wizard, but the documentation recommends sensible defaults for a first deployment. The EVM Gateway used by internal middleware and a BAF Gateway used by external applications are distinct stack patterns.

Source: [Create Chain Infrastructure](sources/pages/platform/using-the-platform/platform-setup/create-chain-infrastructure/index.md).

### Web3 Middleware v2

The current path is:

1. Environment dashboard → **Create Web3 Middleware**.
2. Choose **FireFly v2 connectors**.
3. Select the Chain Infrastructure stack/ecosystem.
4. Name and create the stack.
5. The platform creates a Workflow Engine, ecosystem connector, and a Key Manager if one does not already exist.
6. Select **Configure connector**.
7. Review/edit configuration profiles.
8. Create the configuration profiles, connector flows, chain-standard API, and chain-standard stream.

Afterward, custom/contract APIs and streams appear under the middleware stack. Their OpenAPI UI is the developer-facing API Console.

Source: [Create Web3 Middleware](sources/pages/platform/using-the-platform/platform-setup/create-web3/index.md).

### Web3 Middleware v1.x

The alternative wizard is **Create Web3 Middleware → Hyperledger FireFly v1.x**. The documented EVM example creates:

- Transaction Manager.
- Hyperledger FireFly service/namespace.
- Key Manager if one does not exist.

Optional FireFly features and bindings can add private-data or shared-storage components. Keep this UI route separate from v2: its APIs, event model, and transaction backend are different.

Source: [Create Web3 Middleware: v1.x](sources/pages/platform/using-the-platform/platform-setup/create-web3/index.md#create-a-v1x-web3-middleware).

### Digital Assets

The Digital Assets wizard has two branches:

| UI choice | Creates | Required/selected relationship |
| --- | --- | --- |
| **Create Digital Assets → Tokenization** | Tokenization stack + Asset Manager | None in the minimal setup |
| **Create Digital Assets → Custody** | Custody stack + Wallet Manager | Selects/binds a Tokenization stack for asset model, balances, and operation detection |

Smart Contract Manager is a complementary Service created separately under **Environment resources → Services**. It is not a third Digital Assets stack type.

Source: [Create Digital Assets](sources/pages/platform/using-the-platform/platform-setup/create_digital_assets/index.md).

## Product-to-Console map

| Product/capability | Administrative home | Operational/developer surface |
| --- | --- | --- |
| Chain Infrastructure | Chain Infrastructure stack; Environment resources | Node/Gateway endpoint views; Block Indexer UI |
| FireFly v2 connectors | Web3 Middleware stack | APIs, Transactions, Streams, OpenAPI UI |
| FireFly v1.x | Web3 Middleware stack / FireFly Service | FireFly Configuration/OpenAPI UI, REST, and WebSocket |
| Workflow Engine | Environment Services or owning middleware stack | Workflows, transactions, streams, stream factories |
| [HTTP Connector](firefly-v2-deep-dive.md#http-connector) | API-first Service creation/configuration; no complete Console wizard is documented | `request` workflow-stage handler and `httpBatch` event-stream processor |
| [Kafka Connector](firefly-v2-deep-dive.md#kafka-connector) | API-first Service creation/configuration; no complete Console wizard is documented | Outbound `kafka.producer.<topic>` event-stream handlers |
| Key Manager | Service or owning stack | Keystores, folders/keys, permissions, Service OpenAPI |
| Smart Contract Manager | Environment resources → Services | Builds, actions, deployments/APIs/listeners |
| Asset Manager | Tokenization stack | Data model, indexing, query/reporting, Automation/Tasks/Listeners |
| Wallet Manager | Custody stack | Wallet/custody configuration; Business Operations Center |
| Hosted Provider | Environment Services → Artifact Registry, Provider Proxy, and the created Provider Service | Registry holds the image; Provider Proxy → Providers creates/routes/monitors the Provider Service |
| Platform API | Top-right **i** according to API reference | Swagger at `/api/v1/index.html` |
| Service API | Service → **Endpoints** | Endpoint-specific REST/WS/RPC/OpenAPI/UI |

Service labels and menus can vary with release and entitlement. Treat the Platform API and returned Service `endpoints` object as the machine-readable authority for available resources and URLs.

Sources: [service endpoint catalog](sources/pages/platform/developer-reference/api-reference/index.md), [API Gateway](sources/pages/platform/kaleido-platform/apigateway/index.md), and [Services](sources/pages/platform/kaleido-platform/key-concepts/services/index.md).

## Earlier BaaS Console map

These routes are preserved for the managed BaaS generation:

| BaaS capability | Archived Console route or surface |
|---|---|
| Business network | Organization → Consortium → Environment dashboard |
| Blockchain node | Environment → add/provision node; node details expose RPC, WebSocket, and service endpoints |
| Application credential | Environment membership/application-credential management; credential protects node/member-service ingress |
| Member or utility service | Environment → **+ ADD** → **Add Services**; ownership rules differ by service type |
| EthConnect / REST API Gateway | Node or gateway dashboard → uploaded ABI / generated instance API / Swagger |
| Event Stream | Node/service dashboard → event subscriptions, Webhook or WebSocket delivery, status and logs |
| On-Chain Registry | Environment services → Registry dashboard and Address Book |
| App2App / Document Store | Member service dashboard, destination directory, send/receive operations |
| Managed Wallet / HD Wallet / CloudHSM | Member service dashboard and API |

The exact labels are release-sensitive, and many pages also give an Admin API
equivalent. See [Managed BaaS](managed-baas.md) for ownership, authentication,
and service semantics.

## Application and access navigation

The Platform UI access route starts at the lock icon:

1. Create an Application and choose API key or OAuth.
2. If using API keys, open the Application row and generate one or more expiring keys.
3. Open each target Service → **Access** → **Applications**.
4. Grant full use or a REST path/method ruleset.
5. For dynamic Service-to-Service actions, grant the original Application the required access to both Services.

Stack access can grant a group or Application access to the services dedicated to a Stack. Account administrator Applications have full Platform and Service access and should be reserved for automation that truly manages infrastructure.

See [Applications and access](applications-and-access.md) for authentication and authorization semantics.

Sources: [Applications UI](sources/pages/platform/kaleido-platform/access-management/applications/index.md), [Service access UI](sources/pages/platform/kaleido-platform/access-management/services/index.md), and [Stack access](sources/pages/platform/kaleido-platform/key-concepts/stacks/index.md#stack-access-management).

## Business Operations Center

The Business Operations Center is the business-facing custody/asset experience, not the Platform administration UI. The documented launch route is:

> Environment dashboard → **operations and resources** → **launch**

The omnibus-wallet recipe then navigates through omnibus wallets, virtual accounts, deposit accounts, custody wallets, balances, and transfers. Administrative configuration—connector APIs, keys, Asset Manager tasks/listeners, and wallet definitions—still occurs in the Platform UI.

Source: [Omnibus-wallet recipe](sources/pages/platform/using-the-platform/recipes/omnibus-wallets/index.md).

## API-first alternatives

Everything in the setup guide is intended to be programmable:

- **Platform API** manages Accounts, Environments, Stacks, Services, Runtimes, Network Configurations, access, and lifecycle.
- **Service APIs** manage each Service’s domain resources.
- **Terraform provider** is the documented infrastructure-as-code route.
- `GET /api/v1/environments/{environment-id}/services` discovers all Service endpoints.
- OpenAPI/Swagger is generated for the Platform API and many Service APIs.

The Kafka and HTTP integration pages primarily document Platform API creation/configuration and Service APIs rather than a complete Console wizard. Absence of a documented UI path should not be interpreted as absence of the capability.

Sources: [Infrastructure as code](sources/pages/platform/developer-reference/infrastructure-as-code/index.md), [Platform APIs](sources/pages/platform/developer-reference/api-reference/index.md), [Kafka Connector configuration](sources/pages/platform/web3-middleware/firefly-v2-connectors/kafka/configuration/index.md), and [HTTP Connector](sources/pages/platform/web3-middleware/firefly-v2-connectors/http/index.md).

## Documentation conflicts and UI caveats

| Conflict or ambiguity | Safe interpretation |
| --- | --- |
| Platform API reference says top-right **i** button; API Gateway page says **Configurations** tab | Use the direct `/api/v1/index.html` URL or current UI endpoint metadata; menu placement is release-sensitive |
| Older Stacks text says FireFly is at the center of every middleware stack | Apply only to the v1 generation; the current v2 wizard creates Workflow Engine + connector |
| Product/architecture images show services and labels not in the current catalog | Treat artwork as conceptual or earlier-generation, not a literal menu or deployment list |
| Some service pages describe UI steps; others only API creation | Model both as interfaces to the same resource lifecycle, not as separate products |
| “Console” can mean Kaleido ID, Platform UI, Business Operations Center, or OpenAPI UI | Always qualify the surface in procedures |
| BaaS pages and current Platform pages both say “Console” | Label the generation; do not apply a BaaS Organization/Consortium route to a current Account/Stack deployment |
| `using-the-platform/developers/*` and `developer-reference/*` duplicate API material | Prefer the newer, fuller textual page where they differ and retain the direct live OpenAPI endpoint |

## Related reading

- [Product and capability map](product-map.md)
- [Platform resource model](platform-resource-model.md)
- [Applications and access](applications-and-access.md)
- [Self-hosting and operations](self-hosting-and-operations.md)
- [Managed BaaS](managed-baas.md)
- [Chain Infrastructure and Besu](chain-infrastructure-and-besu.md)
- [Key management](key-management.md)
- [Smart contracts](smart-contracts.md)
- [Digital Assets and directory integration](digital-assets-and-directory.md)
- [Source and evidence map](source-map.md)
- [Complete source catalog](source-catalog.md)
