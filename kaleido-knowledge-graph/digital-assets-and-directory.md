[Home](README.md) / Digital Assets and directory integration

# Digital Assets, custody, and client-directory integration

Kaleido Digital Assets has two current capabilities:

- **Tokenization**, implemented by the **Asset Manager**.
- **Custody**, implemented by the **Wallet Manager** and linked to a Tokenization stack.

The scraped documentation does **not** define a first-class Kaleido “Directory” Service, “Client” resource, or “Client Wallet” type. A customer/client directory belongs in the external business application or identity/master-data system. That system maps its client identity to one or more Kaleido custody/data-model resources.

Sources: [Digital Assets overview](sources/pages/platform/digital-assets/overview/index.md), [Digital Assets setup](sources/pages/platform/using-the-platform/platform-setup/create_digital_assets/index.md), [Wallets](sources/pages/platform/digital-assets/custody/wallets/index.md), and a corpus-wide terminology check summarized in this graph.

## Product graph

```mermaid
flowchart LR
  D["External client directory / CRM / core banking"]
  A["External application"]

  subgraph C["Custody / Wallet Manager"]
    W["Wallet"]
    CA["Custody Account = Wallet × Asset"]
    OW["Omnibus Wallet"]
    VA["Virtual Account"]
    DA["Deposit Account"]
    P["Pool / Pool Account"]
    RQ["Request / Operation"]
  end

  subgraph T["Tokenization / Asset Manager"]
    AS["Asset data model"]
    IX["Indexing"]
    Q["Query / reporting"]
    AU["Listeners, tasks, policies"]
  end

  subgraph M["Web3 Middleware"]
    WE["Workflow Engine / connector"]
    KM["Key Manager / keystore"]
  end

  CH["Blockchain / DLT"]

  D -->|"client ID maps to"| W
  D -->|"omnibus client ID maps to"| VA
  A -->|"authorized API"| C
  W --> CA
  OW --> VA
  VA --> DA
  OW --> P
  DA --> W
  P --> W
  RQ --> WE
  W -->|"KMS-backed identity"| KM
  WE --> CH
  CH --> IX
  IX --> AS
  AS --> Q
  AS --> AU
  T --> C
```

Two conceptual boundaries are important:

- The external Directory owns the customer’s business identity and lifecycle.
- The blockchain remains the source of truth for on-chain state; Asset Manager is a high-performance, contextual off-chain index.

[![Official Digital Assets architecture](sources/assets/docs.kaleido.io/platform/assets/images/digital_assets-9f7a405c6e978eed9b654c9703defae9.jpg)](sources/assets/docs.kaleido.io/platform/assets/images/digital_assets-9f7a405c6e978eed9b654c9703defae9.jpg)

*Official Digital Assets path from enterprise applications through tasks, data model, indexing, middleware, keys/wallets, policy, events, and chain transactions. [Source page](sources/pages/platform/digital-assets/overview/index.md).*

## Digital Assets capability map

| Capability | Service | Core resources | Role |
| --- | --- | --- | --- |
| Tokenization | Asset Manager | Assets, collections, pools, NFTs, fragments, addresses, data, transfers, balance changes, activities/events | Normalize and enrich chain/business data |
| Indexing | Asset Manager | Listeners, indexing tasks, bulk upserts | Transform confirmed chain events into the data model |
| Query/reporting | Asset Manager | Collection queries, bulk query, reporting | Serve application-friendly business views |
| Automation/policy | Asset Manager | Listeners, triggers, tasks, steps, variables, Rego policies | React to on-chain/off-chain activity and orchestrate checks/actions |
| Segregated custody | Wallet Manager | Assets, wallets, identifiers, accounts, operations, requests, transfers | Model individually controlled/on-chain client holdings |
| Omnibus custody | Wallet Manager + Asset Manager | Omnibus wallet, virtual accounts, deposit accounts, pools, pool accounts | Pool on-chain assets while maintaining client ownership off-chain |
| Business operations | Business Operations Center | Views over custody and tokenization resources | Business-facing wallet, balance, and transfer workflows |

Sources: [Tokenization overview](sources/pages/platform/digital-assets/tokenization/overview/index.md), [data model](sources/pages/platform/digital-assets/tokenization/datamodel/index.md), [automation](sources/pages/platform/digital-assets/tokenization/automation/overview/index.md), and [Custody overview](sources/pages/platform/digital-assets/custody/overview/index.md).

## Tokenization and Asset Manager

### Data model

Asset Manager supplies a chain-agnostic, extensible off-chain model:

| Object | Meaning |
| --- | --- |
| Asset | Business grouping/definition of tokenized value |
| Collection | Group of related assets or data-model objects |
| Pool | Fungible pool/supply context |
| NFT | Non-fungible token instance |
| Fragment | A unit/holding/fragment associated with an asset model |
| Address | Chain/account identifier with business context |
| Data | Extensible structured data attached to the model |
| Transfer | Movement/mint/burn record derived from a source |
| Balance Change | Ordered delta and before/after balance for an account/address |
| Activity | Business aggregation or ordering context |
| Activity Event | Ordered event inside an Activity |

The data-model overview says every object supports an extensible `info` JSON
document and indexed `labels`, allowing the application to add domain fields
and queryable relationships without redefining the base resource types.
However, the detailed `BalanceChange` reference and example expose neither
field and describe Balance Changes as derived objects created only through a
Transfer. Treat this as a narrative/reference conflict: check the deployed
schema before relying on `info` or `labels` for special generated objects.

The data model can span multiple chains, but “one model” does not imply one global event ordering. Events from separate chains must first be indexed in their own source order and then deliberately correlated or sequenced into Activities.

Sources: [Data model](sources/pages/platform/digital-assets/tokenization/datamodel/index.md), [Activity reference](sources/pages/platform/digital-assets/tokenization/reference/events-activities/activity/index.md), and [Activity Event reference](sources/pages/platform/digital-assets/tokenization/reference/events-activities/activityevent/index.md).

### Indexing and source of truth

Smart contracts and chains emit events optimized for off-chain processing. The archive documents two generation-specific ingestion paths, plus listeners that react after data-model changes:

```text
Current FireFly v2:
confirmed chain event
  → connector event source
  → Workflow Engine stream
  → indexer/provider event processor
  → data-model bulk upsert
  → application query/report/subscription

FireFly v1-backed Asset Manager:
FireFly event engine
  → Asset Manager FireFly Listener
  → Indexing Task and enrichment
  → data-model bulk upsert

After a model write:
data-model event
  → Asset Manager Data Model Listener
  → Task / policy / further action
```

The index augments rather than replaces the chain. It provides fast query, historical/business context, and reporting that a node or contract is not optimized to provide.

Bulk updates expose explicit conflict semantics:

- `create_or_replace`
- `create_or_update`
- `create_or_ignore`
- `create_only`
- `update_only`

Sources: [Asset Manager indexing](sources/pages/platform/digital-assets/tokenization/indexing/index.md), [Asset Manager listeners](sources/pages/platform/digital-assets/tokenization/automation/listeners/index.md), and the [current Hosted Provider ERC-20 indexer recipe](sources/pages/platform/using-the-platform/recipes/hosted-provider-erc20-indexer/index.md).

### Query and reporting

Applications can navigate simple collection-scoped `GET` APIs or use `POST /bulk/query`. The docs identify bulk query as the primary application query API because it can query multiple object types, express nested filters, and resolve relationships by name or ID.

Filtering supports comparison, substring/prefix, null, set-membership, Boolean `or`, labels, pagination, count, and sort. This is where an external application can efficiently resolve Kaleido records carrying its client/customer reference labels.

Sources: [Data query](sources/pages/platform/digital-assets/tokenization/query/index.md) and [reporting](sources/pages/platform/digital-assets/tokenization/reporting/index.md).

### Automation and policy

Asset Manager’s programmable chain is:

```text
Listener or API request
  → trigger
  → versioned task
  → ordered steps
  → policy check / data query-update / Service call / signing or connector action
```

Listeners can consume data-model or chain-originated events. Tasks compose steps; Rego policies enforce assertions such as KYC status, issuance limits, or circulation rules. Async invocations use at-least-once behavior, so callers and task designs must use idempotency.

This automation layer is a feature of Asset Manager, not a separately deployable “Policy Engine,” “Task Manager,” or “Event Hub.”

Source: [Automation and policies](sources/pages/platform/digital-assets/tokenization/automation/overview/index.md).

## Custody and Wallet Manager

Wallet Manager presents a curated resource model over diverse assets and execution backends.

### Core custody resources

| Resource | Definition | Key relationships |
| --- | --- | --- |
| Asset | A store of value on one blockchain/DLT, native or contract-based | Defines identifier type, decimals/units, operations, transfer/index backends |
| Wallet | Identity capable of holding one or more Assets | Resolves public identifiers; can bind signing authority |
| Identifier | Chain-specific public identity such as an EVM address | Wallet may use different identifier types for different Assets |
| Account | Exact combination of one Wallet and one Asset | Represented by the identifier type required by the Asset |
| Operation | Curated business action and JSON schema on an Asset | Maps input to an orchestration backend using JSONata |
| Request | Invocation of one Operation with one Asset and Wallet | Delegated to middleware; should carry an idempotency key |
| Transfer | Indexed movement, mint, or burn | Obtained from the Asset Manager backend rather than duplicated |
| Balance Change | Ordered account delta with before/after values | Derived/indexed in Asset Manager and displayed through custody |

“Custody Account” therefore means **Wallet × Asset**. It is unrelated to a Platform Account and should receive a distinct graph identifier.

Source: [Wallet resource model](sources/pages/platform/digital-assets/custody/wallets/index.md).

[![Official Wallet Manager resource model](sources/assets/docs.kaleido.io/platform/assets/images/wallets_resource_model-ab8153f8e77a210f98bd799d12a86cd1.png)](sources/assets/docs.kaleido.io/platform/assets/images/wallets_resource_model-ab8153f8e77a210f98bd799d12a86cd1.png)

*Official wallet, asset, identifier, account, operation, request, transfer, and balance-change resource model. [Source page](sources/pages/platform/digital-assets/custody/wallets/index.md).*

### Wallet types

The narrative page names two primary types:

| Type | Behavior |
| --- | --- |
| `kms` | Bound to a Key Manager key; Kaleido can request signing through the configured keystore |
| `readonly` | Bound to configured identifiers; balances/history are visible, but Kaleido cannot act with that wallet’s authority |

The API reference additionally defines `multikey`, which supplies a Key URI prefix and default key specification so separate keys can be created/resolved as accounts are added. Treat it as API-supported but note the narrative/reference mismatch.

A Custody Wallet is not a [Key Manager](key-management.md) keystore:

- Wallet = business identity and asset-holding view.
- Keystore = key-provider integration and signing policy boundary.
- Key = cryptographic identity that may back a Wallet.
- The deprecated Key Manager v1 “wallet” API is a third, legacy use of the word.

Sources: [Wallets](sources/pages/platform/digital-assets/custody/wallets/index.md), [Wallet API reference](sources/pages/platform/digital-assets/custody/reference/wallet/index.md), [Key Manager concepts](sources/pages/platform/web3-middleware/key-management/concepts/index.md), and the [deprecated Key Manager v1 wallet API](sources/pages/platform/web3-middleware/key-management/api-reference/index.md).

### Operations and backends

An Asset’s Operation defines:

- JSON input schema.
- `fieldMapping` to extract sortable/filterable `from`, `to`, and `amount`.
- `backendMapping` to produce the connector/FireFly request.
- Backend Service that performs the action.

Wallet Manager does not submit directly to the chain. It delegates Requests to an orchestration backend and queries their status there. Similarly, transfer and balance history comes from an Asset Manager backend.

This separation lets one curated custody API normalize EVM tokens, native assets, Bitcoin, Canton/DAML, Solana-style assets, and bespoke integrations, as long as the required identifiers, operations, and backends are configured.

Source: [Wallet operations and backends](sources/pages/platform/digital-assets/custody/wallets/index.md#operations).

## Client → directory → wallet resolution

### What the current Platform does not provide

No current `/platform` first-class resource is named:

- Directory
- Client
- Customer
- Client Wallet

The earlier BaaS root does document a `Directory` smart contract, Address
Book, and destination **DIRECTORY** UI. Those represent consortium membership,
organizational and subordinate user identities, public profile/destination
certificates, runtimes, and member messaging destinations. They are not a
current client/customer master-data resource or Custody wallet directory.

Do not map an external client directly to a Platform User or Application by default:

- A Platform User is an administrator/developer/operator principal.
- An Application is the integrating software principal.
- A client/customer is business master data owned by the integrating system.

### Recommended external mapping

The external directory should hold the authoritative relationship:

```text
externalClientId
  → custodyModel: segregated | omnibus
  → kaleidoWalletIds[]             # segregated or client-controlled identities
  → kaleidoVirtualAccountIds[]     # omnibus beneficial-owner records
  → kaleidoDepositAccountIds[]     # deposit routing
  → allowedAssetIds[]
  → compliance/policy attributes
```

Kaleido `labels` and `info` fields can repeat a non-sensitive directory reference for fast lookup. They should not become the only authoritative customer record, and raw personal data should be minimized according to the application’s privacy and retention requirements.

[![Official custody and tokenization asset model](sources/assets/docs.kaleido.io/platform/assets/images/asset-model-b671a4e5ca71eeaa84b3399d274204b4.png)](sources/assets/docs.kaleido.io/platform/assets/images/asset-model-b671a4e5ca71eeaa84b3399d274204b4.png)

*Official model linking custody assets, wallets, accounts, transfers, tokenization data, Workflow Engine, connector, and smart contract. The external client-directory mapping remains an application responsibility. [Source page](sources/pages/platform/using-the-platform/recipes/asset-modeling/index.md).*

### Earlier BaaS Registry and Address Book

The BaaS On-Chain Registry is the one explicit Kaleido directory in the full
archive:

```text
Consortium organization/membership + x509 identity
  → Registry utility service
  → Directory smart contract: organization ↔ Ethereum address
       ↳ registered user identities beneath that organization
  → Profile smart contract: public keys / private-tx addresses / destination certificates
  → Address Book and App2App / Document Store destination lookup
```

The Registry CLI can register a user under an established organization and
query users for that parent organization. The returned identity includes user
ID, organization ID, Ethereum owner account, and name/email. It cannot list a
global phonebook of every Registry user. These are BaaS on-chain identity
records—not current Platform Users and not proof of a general customer master
data model.

The service is environment-wide and consortium-oriented. It does not model
retail or institutional clients, beneficial ownership, custody accounts, or
Wallet Manager policy. If a BaaS application used Registry organization/user
identities as business counterparties, migrate that mapping explicitly into
the current application domain rather than relabeling the old contract as a
current Custody Directory.

The Address Book's scope is broader than Registry identity alone:

```text
Membership
  ├─ Runtimes (active/paused nodes and services)
  ├─ Destinations (App2App / Document Store URI + public certificate)
  ├─ Signing accounts
  │    ├─ node accounts
  │    ├─ Managed Wallet accounts
  │    └─ CloudHSM-delegated accounts
  └─ On-chain profile

Environment
  └─ Activity Log (timestamped create/update/delete operations
                   and resource state transitions)
```

The signing-account view includes balances and indexed signed transactions.
It explicitly excludes accounts derived inside an HD Wallet. The Activity Log
is an environment-wide resource-lifecycle audit trail; it is not a smart
contract event stream or an application customer-history ledger.

Sources: [BaaS On-Chain
Registry](sources/pages/baas/kaleido-services/registry/introduction/index.md) ·
[Registry UI](sources/pages/baas/kaleido-services/registry/ui-usage/index.md) ·
[Registry CLI organization/user hierarchy](sources/pages/baas/kaleido-services/registry/cli-usage/index.md#register-a-user-against-the-organization) ·
[Address Book](sources/pages/baas/kaleido-services/address-book/index.md) ·
[Document Store destinations](sources/pages/baas/kaleido-services/document-store/destinations/index.md)

### Pattern A: segregated custody

```text
Client directory record
  → one or more Custody Wallets
  → one Account per Wallet × Asset
  → KMS key or readonly identifier
  → on-chain segregated holdings
```

Use when each client’s holdings should remain separately identifiable on-chain. The external directory may map one client to several Wallets for different entities, purposes, security tiers, or chains.

### Pattern B: omnibus custody

```text
Client directory record
  → Virtual Account (off-chain ownership)
  → Deposit Account (routing; optionally on-chain Wallet/Account)
  → Sweeper
  → central Pool / Pool Accounts (on-chain custody)
```

Use when clients’ economic ownership is tracked off-chain and the custodian pools on-chain value to reduce fees and operational overhead. The Asset Manager is the authoritative off-chain record for virtual-account balances in the documented recipe, while pool wallets hold the actual on-chain assets.

Sources: [Omnibus wallets](sources/pages/platform/digital-assets/custody/omnibuswallets/index.md) and [omnibus-wallet recipe](sources/pages/platform/using-the-platform/recipes/omnibus-wallets/index.md).

## Omnibus resource graph

| Resource | Contains/refers to | Purpose |
| --- | --- | --- |
| Omnibus Wallet | Primary Asset; Virtual Accounts; Pools | Root configuration for one pooled custody model |
| Virtual Account | Omnibus Wallet; transfer/index backend | Off-chain client/beneficial-owner balance |
| Deposit Account | Virtual Account; Asset; optional Wallet/Account/identifier | Deposit route that can be swept into managed assets |
| Pool | Omnibus Wallet; Asset | Logical central store such as deposit, withdrawal, cold, or staking pool |
| Pool Account | Pool; Wallet; resolved Account/identifier | One on-chain shard of the pool |
| Sweeper Task | Listener, connector API, deposit/pool Account, data model | Moves received value to a pool and updates virtual ownership |

One Pool can use several Pool Accounts for performance or risk limits. Deposit Accounts may be on-chain addresses, tag/memo routes, single-use references, or longer-lived destinations depending on the asset ecosystem.

Sources: [Omnibus wallet concepts](sources/pages/platform/digital-assets/custody/omnibuswallets/index.md), [Omnibus Wallet reference](sources/pages/platform/digital-assets/custody/reference/omnibuswallet/index.md), [Virtual Account reference](sources/pages/platform/digital-assets/custody/reference/omnibusvirtualaccount/index.md), [Deposit Account reference](sources/pages/platform/digital-assets/custody/reference/omnibusdepositaccount/index.md), and [Pool Account reference](sources/pages/platform/digital-assets/custody/reference/omnibuspoolaccount/index.md).

## Sweeping and situation detection

Sweeping monitors per-client/per-transaction deposit identifiers, transfers value into a central wallet/pool, and updates the off-chain ownership model. The sample recipe composes:

1. Asset Manager data-model Listener.
2. Sweeper Task.
3. Data-model query to resolve labels/routing.
4. Connector API calls to query balance and transfer.
5. Data-model update for the client’s Virtual Account.

Situation detection builds on Activities and Activity Events to recognize multi-step conditions across independent on-chain and off-chain event sources—for example bridges, multi-party settlement, or workflows where events arrive in different orders. Index source events first, then apply a deliberate aggregation/order rule.

Sources: [Sweeping](sources/pages/platform/digital-assets/custody/sweeping/index.md), [situation detection](sources/pages/platform/digital-assets/custody/situationdetection/index.md), and the [omnibus implementation recipe](sources/pages/platform/using-the-platform/recipes/omnibus-wallets/index.md).

## Business Operations Center

The Business Operations Center is the operational UI for wallet and asset workflows. The documented launch path is:

> Environment dashboard → **operations and resources** → **launch**

The omnibus recipe uses it to navigate from an Omnibus Wallet through a Virtual Account and Deposit Account to the associated Wallet/address, observe transfers, and inspect pooled balances. Platform administrators still configure Services, connector APIs, Key Manager keys, Asset Manager Tasks/Listeners, and access in the Platform admin UI.

Sources: [Omnibus-wallet recipe](sources/pages/platform/using-the-platform/recipes/omnibus-wallets/index.md) and [Console map](console-map.md).

## Access and policy boundaries

| Boundary | Enforced by |
| --- | --- |
| Which integration can call Wallet/Asset Manager | Kaleido Application + Service access |
| Which end-user/client context is accepted | External application and optional OAuth identity-context mapping |
| Which custody operation is exposed | Asset Operation schema and mappings |
| Whether a business rule passes | Asset Manager task/Rego policy |
| Which key can resolve/sign/create/delete | Key Manager Service access + keystore permission |
| Which RPC/contract/action is allowed | Connector profile/flow and optional BAF policy |
| Which current client owns a wallet/virtual account | External Directory, with Kaleido IDs/labels as integration references |

Account administrator access is not an appropriate substitute for business-level client authorization. The external application must check its client-directory permissions before invoking a narrowly granted Kaleido Application.

Sources: [Applications and access](applications-and-access.md), [Asset Manager policy](sources/pages/platform/digital-assets/tokenization/automation/policies/index.md), and [Key Manager permissions](sources/pages/platform/web3-middleware/key-management/permissions/index.md).

## Terminology guardrails

| Ambiguous term | Scoped meaning |
| --- | --- |
| Account | Platform Account; Custody Account (Wallet × Asset); Omnibus Virtual/Deposit/Pool Account; or external customer account |
| Wallet | Custody Wallet; omnibus root; external/browser wallet; deprecated Key Manager v1 wallet; HD-wallet keystore |
| Asset | Custody Asset definition; Asset Manager Asset object; native/tokenized on-chain asset |
| Client | External business/customer identity, not a Kaleido Platform resource |
| Directory | External customer system of record in the current model; BaaS On-Chain Registry `Directory` contract for consortium identity in the earlier model |
| Backend | Orchestration Service for operations or Asset Manager Service for indexed transfers/balances |
| Source of truth | Chain for on-chain state; external directory for customer identity; Asset Manager for its derived/off-chain business model |

## Related reading

- [Product and capability map](product-map.md)
- [Platform resource model](platform-resource-model.md)
- [Console and UI map](console-map.md)
- [Applications and access](applications-and-access.md)
- [Key management](key-management.md)
- [Smart contracts](smart-contracts.md)
- [Connectors and transactions](connectors-and-transactions.md)
- [Events and integrations](events-and-integrations.md)
- [Managed BaaS](managed-baas.md)
- [Source and evidence map](source-map.md)
- [Complete source catalog](source-catalog.md)
