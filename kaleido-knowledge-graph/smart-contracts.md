[Home](README.md) / Smart contracts

# Smart contracts

Kaleido's **Smart Contract Manager** is an off-chain artifact and control-plane service. It manages source inputs, compilation metadata, ABI, bytecode, builds, deployment/API actions, and promotion. The contract's bytecode is actually installed and executed by the target blockchain; deployment and upgrade are signed transactions sent through middleware/connectors. Contract Manager must therefore not be modeled as the EVM, a blockchain node, or the transaction engine. [Platform overview](sources/pages/platform/kaleido-platform/kaleido-overview/index.md) · [Smart Contract Management overview](sources/pages/platform/web3-middleware/smart-contract-management/smartcontractmanagement-overview/index.md) · [CI/CD pipeline](sources/pages/platform/web3-middleware/smart-contract-management/ci-cd-pipeline/index.md)

## The smart-contract layer

| Layer | Kaleido component | Responsibility |
| --- | --- | --- |
| Source/build control plane | Smart Contract Manager | Compile supported Solidity inputs or accept precompiled ABI/bytecode; catalog reproducible builds and metadata. |
| API and orchestration | FireFly v2 connector APIs + Workflow Engine, or original FireFly v1 contract APIs | Turn ABI methods into JSON/REST operations, build transaction flows, enforce idempotency/retry/ordering, and create event streams/listeners. |
| Signing | Key Manager and keystore provider | Resolve the deployment/invocation key and produce a signature without requiring the application to hold raw private material. |
| Connectivity | EVM connector and EVM gateway/RPC endpoint | Submit, confirm, query, and stream against a compatible chain backend. |
| Execution/state | Besu or another target blockchain | Execute bytecode, hold contract storage and deployed code, emit logs, and enforce consensus. |
| Historical view | Block indexer and/or Digital Assets indexers | Index transactions/events and decode them using registered ABIs. |

```mermaid
flowchart LR
    Src[Source repository / archive] --> SCM[Smart Contract Manager build]
    CI[Precompiled ABI + bytecode] --> SCM
    SCM --> API[Connector or FireFly API]
    SCM --> Idx[Block indexer ABI catalog]
    API --> Flow[Transaction flow]
    Key[Key Manager] --> Flow
    Flow --> RPC[EVM gateway or external RPC]
    RPC --> Chain[On-chain execution and state]
    Chain --> Events[Logs, receipts, blocks]
    Events --> Idx
```

## Build and artifact model

Smart Contract Manager accepts:

- Solidity imported from a GitHub repository;
- uploaded source archives;
- precompiled ABI and bytecode supplied directly.

A managed build can include a project/version/module path, ABI, bytecode, developer documentation, compiler version, EVM version, optimizer settings, and links to source commit and CI build. The service generates a searchable bytecode digest. This allows a production bytecode package to be traced to the build and source that produced it. [Smart Contract Management overview](sources/pages/platform/web3-middleware/smart-contract-management/smartcontractmanagement-overview/index.md) · [CI/CD pipeline](sources/pages/platform/web3-middleware/smart-contract-management/ci-cd-pipeline/index.md)

[![Official smart-contract CI/CD pipeline](sources/assets/docs.kaleido.io/platform/assets/images/solidity_ci_cd_pipeline-88f47add572b7e25630f33a6ee42f0b3.png)](sources/assets/docs.kaleido.io/platform/assets/images/solidity_ci_cd_pipeline-88f47add572b7e25630f33a6ee42f0b3.png)

*Official Solidity lifecycle from local development and source commits through Smart Contract Manager builds/artifacts to generated APIs, deployment, and promotion. [Source page](sources/pages/platform/web3-middleware/smart-contract-management/ci-cd-pipeline/index.md).*

| Artifact | Downstream use |
| --- | --- |
| ABI | Generate JSON APIs, encode constructor/function inputs, decode calldata and event logs. |
| Bytecode | Deploy the compiled contract and correlate deployed code to a known build. |
| Dev docs | Enrich generated interface/API descriptions and promotion metadata. |
| Compiler/EVM/optimizer metadata | Reproduce the build and verify compatibility with the target EVM fork. |
| Source/build links and commit | Audit provenance. |
| Bytecode digest | Search and correlate a chain's deployed bytecode with a cataloged build. |

The documentation calls managed contracts shared assets visible to permissioned business-network members. Access to the Contract Manager service and to dynamically targeted services still follows platform access rules. A Contract Manager service uses a dedicated runtime (`1:1`). [Smart Contract Management overview](sources/pages/platform/web3-middleware/smart-contract-management/smartcontractmanagement-overview/index.md) · [service/runtime mapping](sources/pages/platform/kaleido-platform/key-concepts/services/index.md)

## Lifecycle

### 1. Develop and test

Kaleido recommends normal source control, CI, and strong local unit testing, using a framework such as Hardhat. Source review and tests remain an engineering responsibility; uploading a build does not prove contract correctness or upgrade safety. [CI/CD pipeline](sources/pages/platform/web3-middleware/smart-contract-management/ci-cd-pipeline/index.md)

### 2. Compile or register artifacts

Either compile imported/uploaded Solidity or register the ABI/bytecode generated by an external pipeline. Record precise compiler, EVM, optimizer, commit, and build metadata. ABI-only registration can enable interaction/decoding, but deployment requires bytecode. [Smart Contract Management overview](sources/pages/platform/web3-middleware/smart-contract-management/smartcontractmanagement-overview/index.md) · [CI/CD pipeline](sources/pages/platform/web3-middleware/smart-contract-management/ci-cd-pipeline/index.md)

### 3. Generate an application API

The current FireFly v2 path and original FireFly v1 path are related but not interchangeable:

| Generation | Current FireFly v2 connector path | Original FireFly v1 path |
| --- | --- | --- |
| Select interface | Create a **Custom API** in the Web3 Middleware stack and select a Contract Manager build. | Convert ABI to a FireFly Interface (FFI), persist the contract interface, then create a contract API. |
| Execution behavior | Select connector flows such as deploy, submit, and query. | FireFly routes expose `/query`, `/invoke`, and deployment behavior backed by its transaction manager. |
| Events | Optionally create a custom stream factory for the API, then create streams. | Create contract listeners/subscriptions and deliver through FireFly event streaming. |
| Address binding | Operations can take a deployment/location as required by the generated API. | An API may omit a location for reusable ABI calls or bind a specific address. |

Sources: [current create/deploy guide](sources/pages/platform/using-the-platform/getting-started/create-and-deploy-contract/index.md), [EVM connector APIs](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/apis/index.md), [FireFly v1 CI/CD example](sources/pages/platform/web3-middleware/smart-contract-management/ci-cd-pipeline/index.md), and [FireFly v1 contract APIs](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly/contract-apis/index.md).

> Examples under `/contracts/interfaces`, `/apis`, and a FireFly namespace describe the original FireFly v1 contract API. Current connector APIs, flows, stream factories, and Workflow Engine are the FireFly v2 architecture. Preserve that version boundary when designing integrations.

### 4. Deploy

Deployment is a blockchain transaction:

1. Select the known build and constructor ABI.
2. Supply constructor inputs and an idempotency key where supported.
3. Resolve an authorized signing key through Key Manager.
4. Encode, sign, submit, and confirm through a connector/RPC backend.
5. Record the resulting contract address and deployment transaction.

The current quickstart uses the custom API's `/deploy/constructor` operation and then obtains `contractAddress` from the connector transaction. The CI/CD guide likewise states that deployment requires a signing key and gas on a non-zero-gas chain. [Create and deploy contract](sources/pages/platform/using-the-platform/getting-started/create-and-deploy-contract/index.md) · [CI/CD pipeline](sources/pages/platform/web3-middleware/smart-contract-management/ci-cd-pipeline/index.md)

Compiler and target network must agree. London enables EIP-1559 transactions, Shanghai enables `PUSH0`, and the genesis `contractSizeLimit` can reject large bytecode. An artifact catalog does not override EVM fork rules. [Besu transaction compatibility](sources/pages/platform/chain-infrastructure/besunodes/transactions/index.md)

### 5. Invoke and query

Generated APIs expose public ABI functions with JSON payloads, avoiding a requirement for every application to embed a heavy Web3 SDK. Query calls read chain state; invoke calls become signed transactions. Connector/workflow configuration supplies reliability semantics such as idempotency, sequencing, retries, confirmation, and event correlation—not Contract Manager itself. [Smart Contract Management overview](sources/pages/platform/web3-middleware/smart-contract-management/smartcontractmanagement-overview/index.md) · [current create/deploy guide](sources/pages/platform/using-the-platform/getting-started/create-and-deploy-contract/index.md)

### 6. Stream and index events

There are two complementary paths:

- **Operational event delivery:** a v2 custom API can create a stream factory from the ABI. Streams then consume contract events through connector/workflow event machinery. Original FireFly v1 uses contract listeners and FireFly event streaming.
- **Historical chain index:** the block indexer indexes transactions and logs. When connected to Contract Manager, it synchronizes ABIs to decode function names/arguments and typed events.

Contract Manager supplies interface knowledge; it is not itself the durable event broker or block-history store. [Create and deploy contract](sources/pages/platform/using-the-platform/getting-started/create-and-deploy-contract/index.md) · [block indexer ABI resolution](sources/pages/platform/chain-infrastructure/blockindexers/running-block-indexers/index.md) · [FireFly v1 contract APIs](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly/contract-apis/index.md)

## Earlier BaaS Smart Contract Management and EthConnect

The BaaS generation has a related but different lifecycle:

```text
GitHub/archive or precompiled ABI + bytecode
  → business-network shared managed contract
  → promote to a BaaS Environment
  → EthConnect / REST API Gateway
  → generated gateway API + contract-instance API
  → node / chain
```

Managed contracts are visible to members of the business network for
collaborative inspection. Promotion makes the artifact available in an
Environment and automatically installs its Gateway API on **every node** in
that Environment. Deployment through a node's REST API Gateway creates an
address-specific instance API. The BaaS Transaction Analyzer also inspected
every deployment transaction: when deployed bytecode matched a known compiled
contract, it published the matching instance API on every Environment node,
including when the deployment was submitted externally rather than through
the Gateway API. EthConnect supplies JSON/REST mapping,
horizontal-concurrency nonce management, optional Kafka-backed asynchronous
submission, receipt tracking, and event subscriptions.

Those BaaS gateway APIs are not current connector workflows, and the BaaS
shared-contract resource should not be assumed object-compatible with current
Contract Manager builds/actions. Preserve ABI, bytecode, compiler metadata,
deployed addresses, signers, generated API consumers, receipts, event
subscriptions, and promotion history when assessing a migration.

Sources: [BaaS Smart Contract
Management](sources/pages/baas/kaleido-services/smart-contract-management/introduction/index.md) ·
[BaaS usage](sources/pages/baas/kaleido-services/smart-contract-management/usage/index.md) ·
[EthConnect](sources/pages/baas/kaleido-services/ethconnect/introduction/index.md) ·
[EthConnect REST APIs](sources/pages/baas/kaleido-services/ethconnect/rest-apis/index.md)

In customer-operated Software, the current logical Contract Manager
Service/Runtime is realized by `ContractManagerService` and
`ContractManagerRuntime` custom resources under the operator. Normal users
still create it through the Platform API/Console; directly editing generated
CRs bypasses Service Manager's PostgreSQL desired state. [Software internal
orchestration](sources/pages/software/administration/internal-orchestration/index.md) ·
[Asset Platform CRD reference](sources/pages/software/api-references/assetplatform-api/index.md)

## Dynamic bindings and access

Contract Manager can dynamically act against multiple same-account services by naming the target service in an API call. The API gateway re-verifies the caller's authentication context between services, so an application needs access to **both** Contract Manager and the target. The service documentation provides fine-grained FireFly v1 examples covering contract deploy actions, APIs, listeners, status, verifier resolution, and operation status. [Service dynamic bindings](sources/pages/platform/kaleido-platform/key-concepts/services/index.md)

This yields separate authorization decisions:

- who can read or create builds;
- who can ask Contract Manager to create an action;
- who can call the target connector/FireFly service;
- who can resolve and sign with the deployment or upgrade key;
- which RPC methods/contracts/signers an external BAF path permits;
- which on-chain role actually authorizes the contract operation.

Passing all platform checks does not bypass on-chain access control.

## Upgradeable contracts

Kaleido documents UUPS, transparent proxy, and beacon proxy patterns:

| Pattern | Upgrade control | Suitable shape |
| --- | --- | --- |
| UUPS / ERC-1822 with ERC-1967 storage | Upgrade logic resides in the implementation. | A proxy that can advance independently; documentation generally recommends UUPS over transparent. |
| Transparent proxy | Upgrade logic/admin is separated into proxy/admin contracts. | Systems already using the transparent administration model. |
| Beacon proxy | Many proxies ask one beacon for the implementation. | Tightly coupled instances upgraded together in one beacon change. |

Upgradability must be designed before first deployment; it cannot simply be retrofitted. A safe lifecycle deploys new implementation bytecode, invokes the authorized proxy/beacon upgrade function, and updates or regenerates the application API to the new ABI. Upgrade keys are especially sensitive because they can change executable behavior. [Upgradeable contracts overview](sources/pages/platform/web3-middleware/smart-contract-management/upgradeable-smart-contract/index.md) · [UUPS recipe](sources/pages/platform/using-the-platform/recipes/upgradeable-smart-contracts/uups/index.md) · [beacon recipe](sources/pages/platform/using-the-platform/recipes/upgradeable-smart-contracts/beacon-proxy/index.md)

The block indexer detects ERC-1967 proxy metadata and resolves an implementation at each transaction's block height when archive state is available. It also recognizes ERC-7936 and ERC-1167. This improves historical decoding but does not itself secure the upgrade. [Proxy contracts](sources/pages/platform/chain-infrastructure/blockindexers/proxy-contracts/index.md)

## Promotion across environments

For dev → test → stage → production:

- promote immutable ABI/bytecode and provenance metadata into each environment's Contract Manager;
- create the corresponding connector/FireFly API version;
- use environment-specific Key Manager stores and deployment/upgrade keys;
- execute deployment/upgrade transactions through the environment's middleware and chain connection;
- verify deployed bytecode with `eth_getCode`, and proxy implementation storage with `eth_getStorageAt`;
- retain transaction, build, source commit, compiler, and API-version correlation.

Kaleido exposes APIs and Terraform for automating artifacts and APIs and points to Workflow Engine for orchestrating on-chain deployment/upgrade transactions. The CI/CD page presents an illustrative approach, not a complete secure software-development lifecycle. [CI/CD pipeline](sources/pages/platform/web3-middleware/smart-contract-management/ci-cd-pipeline/index.md)

## Evidence boundaries and cautions

- The archive does not claim Contract Manager performs formal verification, security audit, source review, or upgrade-layout validation.
- MD5 `bytecodeDigest` is documented as a searchable correlation value; do not elevate it into a modern cryptographic authenticity guarantee.
- GitHub import is a build input, not proof that the referenced source is trusted.
- ABI registration enables decoding/API generation but cannot prove that an arbitrary deployed address runs matching code.
- Generated APIs expose the ABI surface. Application authorization, Key Manager policy, BAF policy, and on-chain roles must constrain that surface.
- Current FireFly v2 connector flows and the original FireFly v1 FFI/contract-API model coexist in the archive; integration designs must name which generation they use.
- A block indexer may not resolve historical proxy implementations when its node lacks archive state.

## Related reading

- [Key management](key-management.md)
- [Chain infrastructure and Besu](chain-infrastructure-and-besu.md)
- [Connectors and transactions](connectors-and-transactions.md)
- [Events and integrations](events-and-integrations.md)
- [Workflow and ordering](workflow-and-ordering.md)
- [FireFly bridge](firefly-bridge.md)
- [FireFly v2 deep dive](firefly-v2-deep-dive.md)
- [Managed BaaS](managed-baas.md)
- [Self-hosting and operations](self-hosting-and-operations.md)
