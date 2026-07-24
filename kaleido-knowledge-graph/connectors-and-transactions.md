[Home](README.md) · [FireFly v2 deep dive](firefly-v2-deep-dive.md) · [Managed BaaS](managed-baas.md)

# Connectors and transactions

Kaleido's current connector architecture turns blockchain-specific protocols into HTTP APIs, reusable transaction flows, and ordered event sources. An application states its intent through a standard or custom API; the Workflow Engine persists and coordinates the work; an ecosystem connector performs the chain-specific steps.

```text
application
  → API Gateway
  → generated or custom connector API
  → Workflow Engine
  → connector flow
  → key resolution and signing
  → blockchain / DLT
```

This chapter describes the current **FireFly v2 connectors** first. The later [FireFly v1 and Transaction Manager](#original-firefly-v1-and-transaction-manager) section covers the separate original architecture. They are related generations, not interchangeable names for the same runtime; the archive does not call v1 deprecated.

Sources: [Connectors overview](sources/pages/platform/web3-middleware/firefly-v2-connectors/connectors-overview/index.md) · [Connector architecture](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/overview/index.md) · [Platform service catalog](sources/pages/platform/kaleido-platform/key-concepts/services/index.md)

[![Official FireFly v2 connector overview](sources/assets/docs.kaleido.io/platform/assets/images/connector_overview.drawio-1701f6af4b89bc0db6acec9a365e8d12.svg)](sources/assets/docs.kaleido.io/platform/assets/images/connector_overview.drawio-1701f6af4b89bc0db6acec9a365e8d12.svg)

*Official connector overview showing business APIs, validate/sign/submit/confirm flows, and the reverse event path from chain listeners to applications. [Source page](sources/pages/platform/web3-middleware/firefly-v2-connectors/connectors-overview/index.md).*

## What a connector owns

A connector has two directions:

| Direction | Connector responsibility |
|---|---|
| Application to chain | Expose standard and custom APIs; prepare, order, sign, submit, retry, and track transactions to finality |
| Chain to application | Detect blocks, transactions, contract logs, or ledger changes; decode and filter them; expose them as event sources |

The connector is not the blockchain node and is not the key store. It binds the Workflow Engine to those systems through named handlers and connector flows. The Workflow Engine supplies durable state, sequencing, retry, and event correlation; the connector supplies ecosystem-specific behavior.

Sources: [Connectors overview](sources/pages/platform/web3-middleware/firefly-v2-connectors/connectors-overview/index.md) · [Connector building blocks](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/connector-flows/index.md) · [Workflow Engine](sources/pages/platform/web3-middleware/workflowengine/index.md)

## Application entry points

### Platform application identity

In Kaleido, an **Application** is an access-control principal for an external application or integration. It is distinct from a human user. It authenticates with either:

- an API key in an HTTP Basic Authorization header; or
- an OAuth bearer JWT verified using issuer, audience, and JWKS configuration.

The API Gateway maps the credential to an Application, checks the access granted to it, and routes the request to the platform API, UI, or service endpoint. No service runtime is directly exposed as ingress.

An Application may be an account administrator, but production integrations should normally receive granular access to only the services and API paths they need. REST permissions can match paths and HTTP methods. Fine-grained WebSocket permissions are not supported: permission to a service's WebSocket currently grants the whole WebSocket surface.

Sources: [Application concept](sources/pages/platform/kaleido-platform/key-concepts/applications/index.md) · [Managing applications](sources/pages/platform/kaleido-platform/access-management/applications/index.md) · [Service access](sources/pages/platform/kaleido-platform/access-management/services/index.md) · [API Gateway](sources/pages/platform/kaleido-platform/apigateway/index.md)

### Service endpoints

The API Gateway supports several service-facing endpoint types:

| Endpoint type | Typical use |
|---|---|
| REST / OpenAPI | Platform resources, Workflow Engine, generated connector APIs, key and asset services |
| WebSocket | Events and long-lived provider connections |
| JSON-RPC over HTTPS | Native EVM calls |
| JSON-RPC over WebSocket | Native EVM calls and notifications |
| GraphQL | EVM query access where exposed |
| gRPC / HTTP proxy | Canton Ledger and administration |

Account-hostname path routing has the form:

```text
https://<account-hostname>/endpoint/<environment>/<service>/<endpoint>
```

A service can also receive a dedicated hostname. External traffic still terminates at the API Gateway. Endpoint URLs can be discovered with:

```text
GET /api/v1/environments/{environment-id}/services
GET /api/v1/environments/{environment-id}/services/{service-id}
```

Sources: [API Gateway endpoint types](sources/pages/platform/kaleido-platform/apigateway/index.md) · [Platform endpoint URLs](sources/pages/platform/developer-reference/endpoints/index.md) · [Platform APIs](sources/pages/platform/developer-reference/api-reference/index.md)

### Direct EVM clients and wallets

Applications can use Web3.js, Ethers.js, Web3j, Nethereum, Web3.py, or another JSON-RPC client. A browser or mobile dApp can colocate its wallet and signing logic, although the documentation says enterprise systems more often put signing behind secured APIs with organization-managed keys.

For an externally accessible Besu network, the recommended topology separates two gateways:

```mermaid
flowchart LR
  App["External Web3 client"] --> APIGW["Platform API Gateway"]
  APIGW --> BAF["BAF EVM gateway"]
  BAF --> PDP["Access Manager / Rego"]
  BAF --> RPC["Routable RPC nodes"]
  Middleware["FireFly / connectors / indexer"] --> Internal["Internal EVM gateway"]
  Internal --> RPC
```

- The internal gateway is for in-cluster middleware and has fine-grained permission enforcement disabled.
- A dedicated Blockchain Application Firewall (BAF) gateway is for external applications.
- The BAF evaluates a Rego policy bound to the caller's Application credential.
- Policies can restrict RPC methods, target contracts, signing keys, deployments, log addresses, and event signatures.
- Middleware must not bind to a BAF gateway because internal callers do not carry an external Application identity.

Sources: [Web3 client libraries](sources/pages/platform/developer-reference/web3/index.md) · [EVM gateway topology](sources/pages/platform/chain-infrastructure/evmgateways/overview/index.md) · [Blockchain Application Firewall](sources/pages/platform/chain-infrastructure/evmgateways/baf/index.md)

## Standard and custom APIs

Connector APIs are the primary FireFly v2 application interface.

### Standard APIs

Standard APIs expose protocol-level operations such as:

- submit a native transaction;
- deploy or call a smart contract;
- query state and balances;
- transfer a native currency or token; and
- perform ecosystem-specific account or asset operations.

### Custom APIs

Custom APIs represent application or contract semantics. They can be:

- generated from an EVM ABI;
- generated from Canton DAR templates and choices; or
- authored manually as Workflow Engine workflows.

A generated contract API gives the application typed, validated operations such as `transfer` or `balanceOf` instead of requiring it to supply raw ABI metadata for every request. A manually authored API can combine multiple connector calls, approvals, policies, transformations, or off-chain integrations behind one domain-specific operation.

Every deployed API is implemented as a workflow:

```text
HTTP operation
  → input-schema validation
  → bound connector subflow
  → chain-specific operation
  → result or asynchronous transaction ID
```

Sources: [Connector APIs](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/apis/index.md) · [Getting started with connectors](sources/pages/platform/web3-middleware/firefly-v2-connectors/getting-started-with-connectors/index.md)

[![Official connector API architecture](sources/assets/docs.kaleido.io/platform/assets/images/connector_api_architecture.drawio-8a5090cfe26c9e3410261f3a5a9569e1.svg)](sources/assets/docs.kaleido.io/platform/assets/images/connector_api_architecture.drawio-8a5090cfe26c9e3410261f3a5a9569e1.svg)

*Official application-to-connector API architecture covering standard, generated, and custom APIs, OpenAPI clients, flows, and configuration profiles. [Source page](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/apis/index.md).*

## Transaction lifecycle

A typical state-changing connector flow performs:

1. input validation;
2. key resolution;
3. sequence or UTXO allocation;
4. gas or fee estimation;
5. signable-payload construction;
6. signing;
7. submission;
8. confirmation/finality tracking; and
9. resubmission or fee adjustment when required.

Connector flows are composed from stages and exposed as subflow operations. APIs bind to those subflows rather than duplicating transaction machinery. This makes validation, sequencing, policy gates, signing, and confirmation behavior reusable across many APIs.

State-changing operations are normally asynchronous. The API accepts the request, returns a Workflow Engine transaction ID, and continues even if the caller disconnects. Read-only queries are usually synchronous. An asynchronous operation can still execute an admission subflow synchronously so invalid requests fail before durable work is accepted.

Use a business-specific `idempotencyKey` on every asynchronous call. Connector APIs use it to prevent a timeout or client retry from creating a second blockchain transaction.

Sources: [Connector flows](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/connector-flows/index.md) · [Connector transactions](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/transactions/index.md) · [Workflow runtime model](sources/pages/platform/web3-middleware/workflowengine/runtimemodel/index.md)

[![Official EVM connector transaction flow](sources/assets/docs.kaleido.io/platform/assets/images/evm_connector_flow_example-31a38949d1b141f4d1d3f7d8c73427d9.png)](sources/assets/docs.kaleido.io/platform/assets/images/evm_connector_flow_example-31a38949d1b141f4d1d3f7d8c73427d9.png)

*Official EVM flow from validation and key resolution through gas, order/nonce assignment, signing, submission, and confirmation. [Source page](sources/pages/platform/web3-middleware/workflowengine/index.md).*

## Current connector families

The current platform service catalog documents these blockchain connector services:

| Connector | Main transaction role | Main event role | Principal native dependency |
|---|---|---|---|
| EVM connector | Contract deployment/invocation, native transfer, gas and nonce management, finality tracking | Blocks, transactions, logs, traces, reverts | EVM JSON-RPC / WebSocket |
| Bitcoin connector | UTXO transaction assembly, fee calculation, signing, submission, replacement, confirmation | Watched transaction/UTXO activity | Bitcoin-compatible RPC/index source |
| Canton connector | DAML create/exercise operations, direct or external signing, deterministic completion | Contract create/archive/exercise updates | Canton Ledger gRPC |

HTTP and Kafka are also called connectors, but their primary role is off-chain integration rather than direct blockchain transaction submission. They are covered in [Events and integrations](events-and-integrations.md).

Sources: [Platform service catalog](sources/pages/platform/kaleido-platform/key-concepts/services/index.md) · [EVM connector](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/index.md) · [Bitcoin connector](sources/pages/platform/web3-middleware/firefly-v2-connectors/btc/index.md) · [Canton connector](sources/pages/platform/web3-middleware/firefly-v2-connectors/canton/index.md)

### EVM

The EVM connector provides contract APIs, deterministic nonce allocation, gas
estimation and pricing policies, submission, replacement, and confirmation
tracking. The EVM flows page serializes its ordering context as
`public_address:network`; the nonce page uses `chainId:fromAddress`. They
describe the same address-plus-network grouping dimensions but not the same
literal order or field names, so the deployed workflow definition must decide
which encoding an operator uses.

The same signing address must not be managed concurrently by another nonce authority. External use of the key can consume a nonce without the Workflow Engine knowing, breaking the managed sequence and potentially requiring manual recovery.

Sources: [EVM flows](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/flows/index.md) · [EVM nonce management](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/nonce-management/index.md) · [Workflow and ordering](workflow-and-ordering.md#evm-nonce-management)

### Bitcoin

The Bitcoin connector begins from selected UTXOs and signing keys, validates the transaction, calculates a market fee rate, builds the output and change set, requests one or more signatures, serializes the payload, submits it, and monitors confirmations. Replace-by-Fee can return the transaction to fee calculation when the fee market changes.

Bitcoin ordering is not an EVM nonce problem. The standard coin-transfer API
requires the caller to preselect every input and signing key; it does not
select or reserve coins for the caller. A custom/application coordination
pattern can use a sequenced subflow and queue reducer to exclude UTXOs already
earmarked by transactions ahead in that engine queue.

Sources: [Bitcoin connector](sources/pages/platform/web3-middleware/firefly-v2-connectors/btc/index.md) · [Bitcoin coin-transfer flow](sources/pages/platform/web3-middleware/firefly-v2-connectors/btc/coin_transfers/index.md) · [Sequenced subflows](sources/pages/platform/web3-middleware/workflowengine/subflows/index.md)

### Canton

The Canton connector exposes Ledger operations through generated HTTP APIs. It supports:

- direct submission for parties hosted by the connected participant;
- `prepareTx` plus `executeTx` for external signing;
- create and exercise commands;
- DAR upload and vetting flows; and
- contract-event streams from Canton's `GetUpdates` gRPC stream.

Workflow Engine provides the common API generation, state, submission orchestration, and event checkpointing, while Canton supplies its own party, privacy, synchronizer, and deterministic-finality model.

Sources: [Canton connector](sources/pages/platform/web3-middleware/firefly-v2-connectors/canton/index.md) · [Canton external signing](sources/pages/platform/web3-middleware/firefly-v2-connectors/canton/external-signing/index.md) · [Canton flows](sources/pages/platform/web3-middleware/firefly-v2-connectors/canton/flows/index.md)

## Configuration and extension points

Connector behavior is layered:

| Layer | Examples |
|---|---|
| API | input schema, synchronous/asynchronous operation, idempotency |
| Connector flow | stages, subflows, custom validation or policy gates |
| Configuration profile | gas pricing, estimation, confirmations, retry, nonce policy |
| Workflow handler binding | logical stage/event handler to a registered Workflow Provider handler |
| Event stream | source filters, transform, checkpoint, processor |

Users can insert or replace stages, compose multiple connector subflows, bind the same API to different flow configurations, and deploy separate mainnet/testnet variants from one API definition. Custom processing runs in handlers registered by providers; it is not arbitrary code loaded into the Workflow Engine process.

Sources: [Connector configuration](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/configuration/index.md) · [Connector flow extensibility](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/connector-flows/index.md) · [Workflow flow model](sources/pages/platform/web3-middleware/workflowengine/flowmodel/index.md)

[![Official connector configuration hierarchy](sources/assets/docs.kaleido.io/platform/assets/images/connector_config_profiles.drawio-19caeb8a71144eea966fb5a253ab8ef7.svg)](sources/assets/docs.kaleido.io/platform/assets/images/connector_config_profiles.drawio-19caeb8a71144eea966fb5a253ab8ef7.svg)

*Official configuration hierarchy from ecosystem defaults through typed profiles to per-transaction overrides. [Source page](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/configuration/index.md).*

## Service bindings and trust boundaries

Kaleido distinguishes:

- **static bindings**, configured between services; and
- **dynamic bindings**, selected in a particular API call.

For a static binding, the caller can use the front service without direct permission to its bound dependency. For a dynamic binding, the API Gateway rechecks the original identity and the caller needs permission to both services. This distinction matters when a contract manager deploys through another service or an Asset Manager task invokes a connector dynamically.

Each service has an isolated security and data context even when several services share a runtime. Credentials and large files required by service integrations are held in separately encrypted credential sets and file sets.

Sources: [Service bindings and credentials](sources/pages/platform/kaleido-platform/key-concepts/services/index.md) · [Service access dependencies](sources/pages/platform/kaleido-platform/access-management/services/index.md)

## Console paths

| Task | Console route |
|---|---|
| Create current connector stack | **Create Web3 Middleware** → **FireFly v2 connectors** → choose ecosystem |
| Connect existing chain infrastructure | Select the Chain Infrastructure stack during connector creation |
| Connect an external node | Choose the external-node option during connector creation |
| Tune generated resources | Connector stack → **Configure connector** → configuration profiles |
| Create typed contract API | Connector stack → **APIs** → **Create API** → **Custom API** |
| Invoke API interactively | API → **OpenAPI UI** |
| Inspect asynchronous work | Web3 Middleware stack → **Transactions** |
| Discover service endpoints | Service → **Endpoints** |
| Manage Application credentials | Top-right lock → **Applications** → application → **API keys** |
| Manage service access | Service → **Access** → **Applications** |

Sources: [Getting started with connectors](sources/pages/platform/web3-middleware/firefly-v2-connectors/getting-started-with-connectors/index.md) · [Invoking a connector](sources/pages/platform/using-the-platform/getting-started/invoke-connector/index.md) · [Managing applications](sources/pages/platform/kaleido-platform/access-management/applications/index.md) · [Managing service access](sources/pages/platform/kaleido-platform/access-management/services/index.md)

## Original FireFly v1 and Transaction Manager

FireFly v1 uses a distinct **Transaction Manager** service as the transaction backend for each FireFly namespace:

```text
application
  → FireFly v1 REST API
  → FireFly namespace
  → Transaction Manager
  → EVM gateway or external JSON-RPC endpoint
  → blockchain
```

The v1 Transaction Manager provides signing, managed submission, polling, confirmation, and blockchain-event detection. A FireFly service is statically bound to a Transaction Manager and can additionally bind a Private Data Manager, IPFS, and a default signing key.

Do not rename this component “Order Manager.” The corpus contains no service with that name. In the current architecture, transaction ordering belongs to Workflow Engine sequences and connector flows; in the original FireFly v1 architecture, the relevant service is Transaction Manager.

Sources: [FireFly v1 overview](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly-v1-overview/index.md) · [Transaction Manager](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/overview/index.md) · [FireFly service bindings](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly/services/index.md)

## Earlier BaaS application-to-chain path

Before the current connector/Workflow Engine model, BaaS documented
EthConnect as its REST API Gateway for Ethereum:

```text
application credential + generated JSON/REST call
  → node or EthConnect gateway API
  → ABI encoding + validation
  → nonce/concurrency management
  → node wallet or CloudHSM signing
  → synchronous HTTP or asynchronous Kafka submission
  → receipt store + BaaS Event Stream
```

Smart Contract Management promotion can publish a gateway API and
address-specific contract-instance APIs across Environment nodes. This
resembles a current generated connector API at the application boundary, but
the internal resources, idempotency history, Kafka request/reply path,
receipts, event subscriptions, and credential scope are not compatible by
name alone.

Sources: [BaaS EthConnect](sources/pages/baas/kaleido-services/ethconnect/introduction/index.md) ·
[REST APIs](sources/pages/baas/kaleido-services/ethconnect/rest-apis/index.md) ·
[receipt store](sources/pages/baas/kaleido-services/ethconnect/receipt-store/index.md) ·
[BaaS Smart Contract Management](sources/pages/baas/kaleido-services/smart-contract-management/introduction/index.md)

## Knowledge-graph relationships

```text
ApplicationPrincipal --AUTHENTICATES_WITH--> APIKey | OAuthJWT
ApplicationPrincipal --GRANTED_ACCESS_TO--> Service
ExternalApplication --CALLS_THROUGH--> APIGateway
APIGateway --ROUTES_TO--> ServiceEndpoint

ConnectorAPI --IMPLEMENTED_AS--> Workflow
ConnectorAPI --BINDS_TO--> ConnectorFlow
ConnectorFlow --EXECUTED_BY--> WorkflowEngine
ConnectorFlow --USES--> KeyManager
ConnectorFlow --SUBMITS_TO--> Blockchain

EVMConnector --USES_PROTOCOL--> JSON-RPC
BitcoinConnector --USES_MODEL--> UTXO
CantonConnector --USES_PROTOCOL--> Canton Ledger gRPC

ExternalWeb3Client --CALLS--> BAFGateway
BAFGateway --EVALUATES_POLICY_IN--> AccessManager
BAFGateway --ROUTES_ALLOWED_CALL_TO--> EVMNode

FireFlyV1 --STATICALLY_BOUND_TO--> TransactionManagerV1
TransactionManagerV1 --CONNECTS_TO--> EVMGateway | ExternalJSONRPC

BaaSEthConnect --GENERATES--> ContractRESTAPI
BaaSEthConnect --SUBMITS_THROUGH--> Node | CloudHSM
BaaSEthConnect --STORES_RESULT_IN--> ReceiptStore
```

## Evidence cautions

- The generic connector overview and the captured Software CRD schema include
  ecosystem examples/types such as Solana that are absent from the current
  hosted prose service catalog. Treat availability as release-, feature-, and
  entitlement-sensitive.
- “Accepted,” “submitted,” “mined,” and “finalized” are separate states. A `202` API response is acceptance into asynchronous processing, not proof of finality.
- Idempotency protects API resubmission; it does not make arbitrary external handler side effects idempotent.
- Only one transaction system should allocate nonces for a given EVM address and chain.
- A direct JSON-RPC client path and a managed connector API path have different custody, retry, ordering, and observability responsibilities.

## Related reading

- [Events and integrations](events-and-integrations.md)
- [Workflow and ordering](workflow-and-ordering.md)
- [Cross-chain and interoperability](cross-chain.md)
- [FireFly v2 deep dive](firefly-v2-deep-dive.md)
- [Managed BaaS](managed-baas.md)
- [Home](README.md)
