[Home](README.md) · [Connectors](connectors-and-transactions.md) · [Workflow and ordering](workflow-and-ordering.md) · [Events](events-and-integrations.md) · [FireFly bridge](firefly-bridge.md)

# FireFly v2 deep dive

FireFly v2 is Kaleido's current connector architecture for moving application intent to a blockchain or DLT and moving ledger events back to applications. The connectors are implemented entirely as resources and handlers on the **Workflow Engine**. The engine supplies durable workflow state, execution, ordering, retries, subflows, configuration binding, and event streams; each connector supplies ecosystem-specific transaction and event behavior.

> **Naming boundary:** “FireFly v2 connectors” does not mean “version 2 of the open-source Hyperledger FireFly Core process.” In this archive, FireFly v2 is the connector-and-workflow family described on this page. Hyperledger FireFly v1.x, the earlier BaaS Supernode, and open-source FireFly Core have different service boundaries and object models. See [Four FireFly meanings](#four-firefly-meanings).

Primary sources: [Connectors overview](sources/pages/platform/web3-middleware/firefly-v2-connectors/connectors-overview/index.md) · [Connector architecture](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/overview/index.md) · [Workflow Engine](sources/pages/platform/web3-middleware/workflowengine/index.md)

## Navigate this chapter

- [Architecture and responsibility boundary](#architecture-and-responsibility-boundary)
- [Resource and object model](#resource-and-object-model)
- [API path and execution lifecycle](#api-path-and-execution-lifecycle)
- [Stage, handler, and provider contract](#stage-handler-and-provider-contract)
- [Subflows, sequences, reducers, and executors](#subflows-sequences-reducers-and-executors)
- [Configuration and binding precedence](#configuration-and-binding-precedence)
- [EVM transaction pipeline](#evm-transaction-pipeline)
- [Bitcoin connector](#bitcoin-connector)
- [Canton connector](#canton-connector)
- [Idempotency is not finality](#idempotency-is-not-finality)
- [Streams, checkpoints, and processors](#streams-checkpoints-and-processors)
- [Custom providers, HTTP, and Kafka](#custom-providers-http-and-kafka)
- [Cross-chain composition and its limit](#cross-chain-composition-and-its-limit)
- [Operating and troubleshooting](#operating-and-troubleshooting)
- [Self-hosted Software and CRD mapping](#self-hosted-software-and-crd-mapping)
- [Four FireFly meanings](#four-firefly-meanings)
- [Evidence map](#evidence-map)

## Architecture and responsibility boundary

[![Official FireFly v2 connector architecture](sources/assets/docs.kaleido.io/platform/assets/images/connector_architecture.drawio-1b284857facf0c722c57fcd8f70e20de.svg)](sources/assets/docs.kaleido.io/platform/assets/images/connector_architecture.drawio-1b284857facf0c722c57fcd8f70e20de.svg)

*Official connector architecture: APIs and event streams are workflows around reusable connector flows and provider handlers. [Source page](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/overview/index.md).*

The architecture has two directions:

```text
application → generated/standard API → API workflow
            → connector subflow → chain-specific handlers → ledger

ledger → connector event-source handler → stream checkpoint
       → transform → processor → application or another workflow
```

| Layer | Owns | Does not own |
| --- | --- | --- |
| Application/API Gateway | Caller identity, authorization, HTTP request, business idempotency key | Blockchain ordering or finality |
| API workflow | Typed operation, input/output schemas, synchronous or asynchronous semantics, bindings to reusable subflows | Node protocol details |
| Workflow Engine | Persisted workflow transaction, state updates, retries, executor queues, sequences, subflow stack, stream checkpoints | Private keys or ecosystem RPC implementation |
| Connector provider | Chain-specific validation, assembly, submission, queries, event polling/streaming, finality rules | The caller's business process |
| Key Manager/signing provider | Key resolution and signing inside the configured keystore boundary | Nonce/UTXO ordering or transaction finality |
| Blockchain/DLT | Consensus, inclusion, execution result, ecosystem-specific finality | API retry deduplication |

The connector is therefore neither a node nor a wallet. It is an adapter and set of workflow building blocks between the engine, Key Manager, and chain backend. An EVM connector can use a Kaleido-managed network or an external JSON-RPC endpoint; a Canton connector depends on a participant node; a Bitcoin connector depends on the relevant network interfaces and preselected coins.

Sources: [Connector responsibilities](sources/pages/platform/web3-middleware/firefly-v2-connectors/connectors-overview/index.md) · [External RPC requirements](sources/pages/platform/web3-middleware/firefly-v2-connectors/external-rpc-requirements/index.md) · [Key management](key-management.md)

[![Official Workflow Engine high-level architecture](sources/assets/docs.kaleido.io/platform/assets/images/workflow_engine_high_level-86c814a2e6ed16d3fa3d64120bbb2466.png)](sources/assets/docs.kaleido.io/platform/assets/images/workflow_engine_high_level-86c814a2e6ed16d3fa3d64120bbb2466.png)

*Official Workflow Engine overview: outbound transaction flows and inbound event flows can include policy, custom code, system integration, and human steps. [Source page](sources/pages/platform/web3-middleware/workflowengine/index.md).*

### Connector resources

A connector stack is assembled from:

- **standard APIs**, supplied for common ecosystem operations;
- **custom APIs**, generated from an ABI or DAR, or manually authored as workflows;
- **connector flows**, reusable workflows exposing `subflow` operations;
- **configuration types and profiles**, typed operating policy;
- **stream factories and streams**, event-source templates and running stream instances;
- **providers and handlers**, the processes that perform stage evaluations or source/process events; and
- **Workflow Engine transactions and executors**, the durable runtime state.

This is why “the connector” should not be drawn as one opaque service box. The service hosts provider behavior, while API, workflow, profile, stream, and transaction resources live in or are coordinated by Workflow Engine.

Sources: [Connector architecture resources](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/overview/index.md) · [Workflow flow model](sources/pages/platform/web3-middleware/workflowengine/flowmodel/index.md)

## Resource and object model

```mermaid
flowchart TD
  Definition["Workflow definition<br/>operations, stages, subflows,<br/>events, constants, schemas"]
  Version["Workflow version<br/>named version + definition hash"]
  Workflow["Workflow<br/>runnable deployment + currentVersion"]
  HB["Handler bindings"]
  SB["Subflow bindings"]
  PB["Config-profile bindings"]
  Provider["Provider<br/>registered handlers"]
  Child["Bound child workflow"]
  Profile["Config profile<br/>validated by config type"]
  Transaction["Workflow transaction<br/>operation + status + identity<br/>idempotencyKey + sequences"]
  Update["Ordered state updates<br/>JSON Patch"]
  Executor["Executor<br/>workflow or sequence scope"]
  Factory["Stream factory<br/>typed source template"]
  Stream["Stream<br/>source + transform + processor<br/>checkpoint"]

  Definition --> Version
  Version --> Workflow
  Workflow --> HB --> Provider
  Workflow --> SB --> Child
  Workflow --> PB --> Profile
  Workflow --> Transaction
  Transaction --> Update
  Executor --> Transaction
  Factory --> Stream
  Provider --> Stream
  Stream --> Transaction
```

### Design-time objects

| Object | Role | Important fields or relationships |
| --- | --- | --- |
| **Workflow definition** | Declarative flow document | `operations`, `stages`, `subflows`, `events`, `constants`, `apiOptions`; input/output JSON Schemas and JSONata mappings |
| **Workflow version** | Immutable named packaging of a definition | Belongs to a workflow; has a definition content `hash`; multiple versions can coexist |
| **Config type** | Contract for configuration | Name/version plus OpenAPI-compatible JSON Schema |
| **Stream factory** | Guard-railed stream template | Fixed handler/transaction source type, source config type, optional input schema and JSONata config mapping, uniqueness prefix |

### Deployment objects

| Object | Role | Important fields or relationships |
| --- | --- | --- |
| **Workflow** | Runnable configured instance | Selects `currentVersion`; binds logical handlers, subflows, and profiles to deployed resources; exposes generated API/OpenAPI URLs |
| **Config profile** | Reusable validated values | References one config type; can be statically or dynamically bound |
| **Stream** | Running source-to-processor pipe | Event source, optional transform, processor, initial/current checkpoint, and started/runtime state |

### Runtime objects

| Object | Role | Important fields or relationships |
| --- | --- | --- |
| **Workflow transaction** | Tracked unit of work, not necessarily one ledger transaction | `workflowId`, `operation`, `status`, `idempotencyKey`, submitter identity/context, current/all sequences, labels, `currentError` |
| **State update** | Auditable transition record | Flow/subflow and operation, stack depth, stage/subflow transition, sequence, ordered RFC 6902 patches |
| **Executor** | Queue and scheduling context for async work | Either workflow-scoped or sequence-scoped; carries persisted runtime settings and labels resolved from executor policy |
| **Transaction event/trigger** | Event input to one in-flight transaction | Directly addressed by transaction ID or matched by a correlation topic |

A **workflow transaction** and a **blockchain transaction** are intentionally different objects. One workflow transaction can produce zero ledger transactions, exactly one, or several—for example, an approval may fail before submission, a replacement may use the same EVM nonce, or a composed workflow may submit to multiple ledgers.

Sources: [Workflow Definition reference](sources/pages/platform/web3-middleware/workflowengine/reference/workflowdefinition/index.md) · [Workflow Version reference](sources/pages/platform/web3-middleware/workflowengine/reference/workflowversion/index.md) · [Workflow reference](sources/pages/platform/web3-middleware/workflowengine/reference/workflow/index.md) · [Transaction reference](sources/pages/platform/web3-middleware/workflowengine/reference/transaction/index.md) · [State Update reference](sources/pages/platform/web3-middleware/workflowengine/reference/stateupdate/index.md) · [Config Type](sources/pages/platform/web3-middleware/workflowengine/reference/configtype/index.md) · [Config Profile](sources/pages/platform/web3-middleware/workflowengine/reference/configprofile/index.md) · [Stream Factory](sources/pages/platform/web3-middleware/workflowengine/reference/streamfactory/index.md)

## API path and execution lifecycle

[![Official connector API architecture](sources/assets/docs.kaleido.io/platform/assets/images/connector_api_architecture.drawio-8a5090cfe26c9e3410261f3a5a9569e1.svg)](sources/assets/docs.kaleido.io/platform/assets/images/connector_api_architecture.drawio-8a5090cfe26c9e3410261f3a5a9569e1.svg)

*Official API architecture: standard, generated, and manually defined APIs all resolve to workflows, which bind to reusable connector flows and configuration. [Source page](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/apis/index.md).*

Every deployed API is a workflow with a generated HTTP and OpenAPI surface. Common documented operation paths include:

| API | Example path | Execution |
| --- | --- | --- |
| EVM standard native transfer | `/native/transfer` | Asynchronous |
| EVM standard contract invocation | `/contract/invoke` | Asynchronous |
| EVM standard contract query | `/contract/query` | Synchronous |
| EVM generated ABI API | `send.<function>`, `call.<function>`, `view.<function>` operations | State-changing send is async; calls/views are sync |
| Bitcoin standard transfer | `/coins/transfer` | Sync admission, then asynchronous lifecycle |
| Canton generated DAR API | `/create/<Template>`, `/exercise/<Template>.<Choice>` | Asynchronous |
| Stream factory management | `/api/v1/stream-factories/{name-or-id}/api` | Factory-scoped CRUD/OpenAPI |

The account/environment/service routing prefix is supplied by the Kaleido API Gateway; the table shows the workflow-generated operation portion. Discover the actual service endpoint rather than constructing a hostname by assumption. See [Applications and access](applications-and-access.md#endpoint-discovery).

### Synchronous operation

```text
HTTP request
  → JSON Schema validation
  → workflow executes inline
  → state held in memory only
  → result returned, or execution is abandoned on timeout
```

Use this for reads such as `eth_call` and Canton active-contract queries. It is not suitable for a blockchain submission because there is no durable work record to resume after a caller timeout.

### Asynchronous operation with admission

```text
HTTP request + idempotencyKey
  → operation input-schema validation
  → synchronous admission subflow
       validate protocol input
       resolve key/public identifier
       derive sequence when needed
  → if admission fails: reject; no async transaction committed
  → if admission succeeds: persist transaction and return ftx:... ID
  → queue on workflow/sequence executor
  → run durable background stages across restarts/disconnects
  → success or failure becomes historical/auditable
```

Admission is deliberately **synchronous but not the whole transaction**. It gives immediate feedback before committing durable work or allocating a nonce. The accepted transaction then has four runtime phases:

| Phase | Meaning |
| --- | --- |
| **Admission** | Inline validation/resolution before async dispatch |
| **Queued** | Persisted and ordered, but consuming no active executor slot |
| **In-flight** | Paged into an executor and being evaluated or waiting for events/retry |
| **Historical** | Reached a `success` or `failure` stage; queryable for audit with no execution overhead |

The engine also exposes a convenience “wait for async completion” pattern. That changes how long the client waits; it does not turn the durable transaction into a synchronous in-memory operation.

Sources: [Connector transactions](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/transactions/index.md) · [Connector APIs](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/apis/index.md) · [Runtime model](sources/pages/platform/web3-middleware/workflowengine/runtimemodel/index.md) · [Admission subflows](sources/pages/platform/web3-middleware/workflowengine/subflows/index.md#admission-subflows)

## Stage, handler, and provider contract

The Workflow Engine is a durable coordinator, not a plug-in host for arbitrary business code. The current flow model says all processing happens in handlers **outside** the engine, connected over WebSockets.

```text
workflow definition                deployed workflow
-------------------                -----------------
stage.handler = "logicalSigner" → handlerBinding
stage.inputMap = JSONata            → provider = "key-provider"
event.topicMatch = regex            → providerHandler = "signMulti"
                                     topicPrefix = optional namespace

engine → batch of stage/event evaluations → provider handler
engine ← transition + patches + triggers/events ← handler
```

### Engine-to-handler input

- A stage or event selects a logical handler.
- `inputMap` uses JSONata over `state`, `transaction`, and `constants` to build the smallest handler payload; `fullState` can expose the full state when necessary.
- A bound config profile can be supplied separately from the mapped input.
- The deployment's `handlerBindings` resolve the logical name to a provider instance and registered provider-handler name.
- A handler may be evaluated because the stage changed, a matching event arrived, the engine restarted or paged the executor in, or a stale timeout fired.

### Handler-to-engine result

A successful evaluation can return:

- `stage`: transition to another stage;
- `subflow`: enter a subflow instead;
- `stateUpdates`: RFC 6902 JSON Patch operations;
- triggers that register correlation topics; and/or
- transaction events.

If the response changes stage/subflow or state, the engine records an ordered state update. Replaying those updates reconstructs current state after restart or page-in.

### JSONata and JSON Patch have different jobs

| Mechanism | Where it is used | Result |
| --- | --- | --- |
| JSONata input/output map | Stage input, subflow input/output, dynamic profile selection, sequence map | Derives data from state/transaction/constants |
| JSONata queue reducer | Sequenced subflow | Summarizes transactions ahead in the queue |
| JSONata stream filter/map | Event stream transform | Drops or reshapes event envelopes |
| RFC 6902 JSON Patch | Handler state update | Persisted mutation such as `add`, `replace`, `remove`, `move`, `copy`, or `test` |
| `op: jsonata` state extension | Complex state mutation | Evaluated by the engine, converted to a persisted RFC 6902 `add` |

Discrete JSON Patch operations are preferable when possible: a JSONata state update can materialize a large replacement value in the database.

### Why handlers must be idempotent

The same stage may be evaluated more than once. A restart can occur after a remote side effect but before the state update is committed; a stale retry may intentionally re-enter a stage; an event batch can be redelivered. A side-effecting handler should therefore:

1. derive a stable remote idempotency key from the workflow transaction or business request;
2. record the remote request identifier and timestamps in workflow state;
3. return the same convergent state when the remote action already exists; and
4. never assume one WebSocket delivery equals one invocation for the lifetime of the transaction.

For a slow external operation, the preferred pattern is:

```text
idempotent stage handler → start remote work and persist remote ID
remote completion adapter → POST event directly to workflow transaction ID
event handler → verify result, patch state, transition
```

Correlation streams are better for shared event sources such as new blocks. When the remote system already knows the workflow transaction ID, direct transaction events avoid a race in which the correlation trigger or stream did not exist when the reply arrived.

Sources: [Flow model](sources/pages/platform/web3-middleware/workflowengine/flowmodel/index.md) · [State model](sources/pages/platform/web3-middleware/workflowengine/statemodel/index.md) · [Workflow binding reference](sources/pages/platform/web3-middleware/workflowengine/reference/workflow/index.md)

[![Official Workflow Engine state model](sources/assets/docs.kaleido.io/platform/assets/images/workflow_engine_statemodel-59e54eb4c304b46679f33fcec3eb1376.png)](sources/assets/docs.kaleido.io/platform/assets/images/workflow_engine_statemodel-59e54eb4c304b46679f33fcec3eb1376.png)

*Official state model: handler evaluations produce transitions and append-only state updates from which current transaction state can be reconstructed. [Source page](sources/pages/platform/web3-middleware/workflowengine/statemodel/index.md).*

## Subflows, sequences, reducers, and executors

Subflows package reusable logic. API workflows generally express contract or business operations; connector workflows expose protocol operations such as `resolve`, `submit`, and `query`. A parent definition says which logical subflow operation to call, maps its input, optionally maps a sequence, and maps selected output back into the parent state. The deployment binds that logical reference to a concrete child workflow.

[![Official Workflow Engine subflow and sequence model](sources/assets/docs.kaleido.io/platform/assets/images/workflow_engine_subflows-a8b2d3e757099272a1d08f54fd046d9e.png)](sources/assets/docs.kaleido.io/platform/assets/images/workflow_engine_subflows-a8b2d3e757099272a1d08f54fd046d9e.png)

*Official subflow model: a workflow delegates to a reusable flow and can move temporarily into a sequence-scoped execution context. [Source page](sources/pages/platform/web3-middleware/workflowengine/subflows/index.md).*

### Two executor scopes

| Executor | Queue identity | Use |
| --- | --- | --- |
| **Workflow executor** | Workflow | Default order of async transactions submitted to that workflow |
| **Sequence executor** | Value returned by `sequenceMap` | Ordering domain within one Workflow Engine service/context, shared across parent APIs that invoke the sequenced subflow |

Entering a sequenced subflow delegates from the workflow executor to the sequence executor; exiting delegates back. This is the current answer to most “Order Manager” questions—there is no separately documented current Order Manager service.

### Queue reducers

A queue reducer gives a stage a minimal summary of in-flight transactions **ahead** of the current transaction on the same sequence:

- `initializer` maps the current transaction's state, transaction, and constants into an accumulator;
- `reducer` folds each preceding transaction into that accumulator; and
- only a stage inside a sequenced subflow can use it.

This enables chain-specific allocation without copying every full transaction state into every evaluation:

- EVM: determine which nonces have already been allocated;
- UTXO systems: exclude coins earmarked by earlier transactions; and
- other account ledgers: allocate protocol sequence values in strict order.

### Executor policy and scale

[![Official Workflow Engine executor model](sources/assets/docs.kaleido.io/platform/assets/images/workflow_engine_exec_model-3bb10cf6cbe137d7195743e39ab3a3f2.svg)](sources/assets/docs.kaleido.io/platform/assets/images/workflow_engine_exec_model-3bb10cf6cbe137d7195743e39ab3a3f2.svg)

*Official executor model: durable queues are paged into workflow- or sequence-scoped executors, which batch evaluations across in-flight work. [Source page](sources/pages/platform/web3-middleware/workflowengine/runtimemodel/index.md).*

Many executors run in parallel. When the active limit is reached, others are paged out and receive scheduling windows; an executor with no pending transactions is inactive. Executor policy is an ordered, first-match set of JSONata rules over executor `type` and `identifier`. A rule can set:

- maximum in-flight transactions;
- maximum handler evaluation time;
- inactive rescan interval;
- maximum event batch size;
- database-poll retry;
- maximum evaluation failures;
- maximum updates per transaction for cycle detection; and
- labels for bulk operational actions.

The resolved policy is stored when an executor is created. Changing policy does **not** alter existing executors; reset an executor's stored settings to `null` to force re-evaluation. Labels support bulk suspend, resume, and reconfiguration. Suspension stops new progress but cannot undo a ledger transaction already submitted.

Sources: [Subflows and sequence](sources/pages/platform/web3-middleware/workflowengine/subflows/index.md) · [Runtime model](sources/pages/platform/web3-middleware/workflowengine/runtimemodel/index.md) · [Executor Policy reference](sources/pages/platform/web3-middleware/workflowengine/reference/executorpolicy/index.md) · [Workflow and ordering](workflow-and-ordering.md)

## Configuration and binding precedence

Configuration separates portable workflow logic from environment-specific infrastructure and operating policy.

```text
ecosystem configuration
  RPC endpoint / chain ID / network defaults
        ↓
workflow definition requirement
  logical handler, subflow, config type/name
        ↓
workflow deployment binding
  concrete provider + child workflow + config profile
        ↓
dynamic profile selection, if configured
  JSONata(state, transaction, constants) → profile name/ID
  static profile remains fallback when mapping returns empty
        ↓
per-transaction override
  supported API fields/options take precedence for that request
```

| Level | Typical examples | Change scope |
| --- | --- | --- |
| Ecosystem | RPC endpoint, chain ID, native currency, network defaults | Connector/network |
| Config type | JSON Schema for `evm.gasPricing`, `evm.gasEstimation`, `evm.confirmations`, `evm.submission` | Defines valid shape |
| Config profile | “mainnet-conservative”, “high-throughput”, or testnet values | Reusable across flow deployments |
| Workflow binding | Static profile or dynamic JSONata selection; provider and subflow targets | One runnable workflow |
| Transaction input/options | Fixed nonce, gas, fee fields, confirmation or nonce-allocation options where exposed | One workflow transaction |

Dynamic profile selection is evaluated from transaction/state/constants, optionally with a name prefix. It must return a profile name/ID-compatible string. If it returns empty, the statically bound `configProfileId` can serve as fallback.

> **Precedence is not permission:** an API may expose an override, but the caller still needs platform access to the API and any dynamically selected service dependency. Treat gas caps, confirmation reductions, manual nonces, and alternative signing paths as policy-sensitive inputs.

Sources: [Connector configuration](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/configuration/index.md) · [Flow-model profiles and bindings](sources/pages/platform/web3-middleware/workflowengine/flowmodel/index.md#configuration-profiles) · [Workflow config binding](sources/pages/platform/web3-middleware/workflowengine/reference/workflow/index.md#configprofilebindingtarget)

## EVM transaction pipeline

The EVM submission flow is the clearest complete example of v2 composition.

[![Official EVM connector transaction flow](sources/assets/docs.kaleido.io/platform/assets/images/evm_connector_flow_example-31a38949d1b141f4d1d3f7d8c73427d9.png)](sources/assets/docs.kaleido.io/platform/assets/images/evm_connector_flow_example-31a38949d1b141f4d1d3f7d8c73427d9.png)

*Official EVM connector flow from validation and key resolution through gas, nonce allocation, signing, submission, and confirmation. [Source page](sources/pages/platform/web3-middleware/workflowengine/index.md).*

### Exact documented stage chain

1. **`validate-input`** — validate ABI and construct transaction data, including an `eth_call` dry run.
2. **`resolve-signing-key`** — resolve the API's `key` lookup to a signing identity and `from` address.
3. **`simulate-transaction`** — estimate gas, capture chain ID, and surface early execution failures.
4. **`assign-nonce`** — allocate in the sequence queue.
5. **`calculate-gas-price`** — apply pricing source, format, increment, and cap policy.
6. **`calculate-txn-digest`** — build the EIP-1559 or legacy signable payload.
7. **`create-txn-signature`** — sign through Key Manager.
8. **`build-txn-payload`** — assemble the signed wire transaction.
9. **`submit-and-wait`** — submit, track inclusion/confirmations, and resubmit when policy requires.

The flow exposes:

| Subflow operation | Mode | Boundary |
| --- | --- | --- |
| `resolve` | Synchronous admission | Validate and resolve signer before durable acceptance |
| `submit` | Asynchronous | Allocate nonce, sign, submit, and wait for finality |
| `query` on the separate query flow | Synchronous | `eth_call`, decode, and return without signing/nonce |

Sources: [EVM flows](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/flows/index.md) · [EVM APIs](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/apis/index.md)

### Nonce ordering

The pages agree that the EVM sequence is scoped to one signing address on one
network/chain, but not on its literal encoding:

| Archived page | Documented `sequenceMap` |
| --- | --- |
| EVM flows and connector-flow architecture | `public_address:network` |
| EVM nonce management | `chainId:fromAddress` |

Treat this as a version-sensitive documentation discrepancy. Inspect the
deployed submission workflow definition before constructing a sequence
identifier or using one in operations.

The engine initializes the sequence using `eth_getTransactionCount(address, "pending")`. The `assign-nonce` stage's queue reducer considers allocations ahead, assigns the next unique value, and treats it as immutable.

| `previousTxnsCondition` | Current transaction may receive a nonce when every prior transaction… | Throughput / gap trade-off |
| --- | --- | --- |
| `requireNonce` | has a nonce | Highest parallelism; highest pre-submission gap exposure; documented default |
| `requireSigned` | is signed | Signing failure cannot leave an already allocated following nonce; good parallelism |
| `requireSubmitted` | was submitted to the node | Lower throughput; submission is still not acceptance or finality |
| `requireCompleted` | completed on-chain | One-at-a-time behavior; lowest gap exposure |

Providing a top-level `nonce` bypasses managed allocation. Reserve that for carefully diagnosed recovery; it makes the caller responsible for uniqueness and gaps.

> **Hard invariant—one nonce authority:** exactly one system should allocate nonces for an EOA on a given chain. Do not concurrently use the same address through a v2 connector, v1 Transaction Manager, direct wallet, another connector instance, or custom submitter. External use can spend a nonce unknown to the engine and leave its queue stuck.

If a nonce is allocated but never reaches the mempool, higher nonces cannot
execute. The documented recovery is to identify every missing nonce and
consume it with a zero-value transfer from the address to itself. The EVM API
also exposes `options.nonceAllocation.useNonceGap` to request a gap nonce and
`options.nonceAllocation.attemptGapFill` to auto-generate the self-transfer.
These are explicit recovery controls; never renumber already allocated work.

Source: [EVM flows](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/flows/index.md#sequence-map) · [Connector-flow architecture](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/connector-flows/index.md) · [EVM nonce management](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/nonce-management/index.md) · [EVM API options](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/apis/index.md#nonce-allocation-options) · [Assign Nonce Config](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/reference/assignnonceconfig/index.md)

### Gas, resubmission, and finality

Gas is split into two policies:

| Policy | Controls |
| --- | --- |
| `evm.gasEstimation` | `eth_estimateGas` and a safety `scaleFactor`; skipped when top-level `gas` is provided |
| `evm.gasPricing` | EIP-1559 or legacy format; fixed/oracle/RPC sources; legacy fallback; automatic price increment; price caps |

For EIP-1559, pricing uses `maxFeePerGas` and `maxPriorityFeePerGas`; legacy uses `gasPrice`. A transaction-level value overrides automatic calculation. An oracle response can be transformed with JSONata, and RPC fallback can use `eth_feeHistory` or `eth_gasPrice`.

Confirmation policy specifies:

- `count`: confirmation blocks required **in addition to** the block containing the transaction;
- whether resubmission is enabled; and
- the inactivity `timeout` after which another submission is triggered.

When a submitted transaction stalls, the flow can recalculate price, apply the configured auto-increment and cap, and submit a replacement using the **same nonce**. Submission error matchers classify gas-price, gas-limit, and signature errors and can rate-limit return to their handling stages. A revert or out-of-gas result consumes its nonce normally; it is an on-chain failure, not a nonce gap.

Connector flows are event-reactive: new-block events re-evaluate confirmation state, and the state model permits returning to an earlier stage for resubmission. Finality thresholds must match the target chain: a private IBFT/QBFT Besu network can use different rules from a probabilistic public EVM chain.

Sources: [Gas management](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/gas-management/index.md) · [Confirmation Config](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/reference/confirmationconfig/index.md) · [Submission Config](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/reference/submissionconfig/index.md) · [EVM connector](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/index.md)

## Bitcoin connector

Bitcoin uses UTXOs rather than an account nonce. The standard `/coins/transfer` input expects the caller to have already:

- selected every input outpoint and supplied its transaction ID, output index, value, and script;
- identified the keys authorized to spend those inputs;
- specified receiver output rules; and
- designated a value-less change output for the connector to calculate.

The documented standard flow does **not** perform general wallet coin selection for the caller. Asset Manager indexing can help the application query candidate inputs.

[![Official Bitcoin coin-transfer flow](sources/assets/docs.kaleido.io/platform/assets/images/btc_tx_flow-0caa712f768688878aefc44b275d2e08.png)](sources/assets/docs.kaleido.io/platform/assets/images/btc_tx_flow-0caa712f768688878aefc44b275d2e08.png)

*Official BTC flow: key resolution and validation occur synchronously; fee calculation, assembly, multi-signing, serialization, submission, and monitoring continue asynchronously. [Source page](sources/pages/platform/web3-middleware/firefly-v2-connectors/btc/coin_transfers/index.md).*

| Phase | Stages and behavior |
| --- | --- |
| Synchronous admission | `resolve-keys` uses `signer.resolveMulti`; `validate-tx` verifies the spec, key availability, and multisig thresholds |
| Price and assemble | `calculate-fee-rate` consults market sources; `build-tx-assembly` calculates change and produces signing requests |
| Sign | `signer.signMulti`; can remain asynchronous for cold-wallet signing |
| Serialize and identify | `record-tx-payload` combines signatures and appends the derived transaction ID to `txidList` |
| Submit | `submit-tx-payload`; duplicate-submission classes converge into monitoring |
| Confirm or replace | `monitor` waits for the configured confirmations; a stale interval can loop back to fee calculation for Replace-by-Fee |

Fees are based on satoshis per virtual byte, not transfer value. Output ownership can use P2PKH/P2SH, SegWit, Taproot, explicit redeem scripts, M-of-N multisig, or unspendable null-data outputs. Key/HSM capabilities must match the selected script and signature scheme; Taproot may require capabilities not present in every HSM or MPC backend.

The general sequence/reducer model can protect shared UTXO allocation, but the documented coin-transfer API still requires explicit input preselection. Do not translate EVM nonce assumptions directly to Bitcoin.

Sources: [Bitcoin connector](sources/pages/platform/web3-middleware/firefly-v2-connectors/btc/index.md) · [Coin transfer flow](sources/pages/platform/web3-middleware/firefly-v2-connectors/btc/coin_transfers/index.md) · [Output coin types](sources/pages/platform/web3-middleware/firefly-v2-connectors/btc/outtypes/index.md)

## Canton connector

Canton has a privacy-scoped ledger, DAML templates and choices, an Active Contract Set, and deterministic finality after synchronization and local commit. The participant node remains the trusted holder of that participant's ledger data; the connector does not replace it.

The connector supplies four flow families:

| Flow | Role |
| --- | --- |
| `submissionDirect` | Participant signs for locally hosted `actAs` parties |
| `submissionInteractive` | External Key Manager keys use prepare → sign → execute |
| `query` | Synchronous active-contract queries |
| `dar` | Parse/fetch metadata, upload, and vet DAML archives |

### Direct submission

```text
validateTx
  → recordTxPayload + completion trigger
  → CommandSubmissionService.Submit
  → GetUpdates completion
  → handleTxnConfirmed
```

Use direct mode only when all acting parties are hosted by the connected participant. Those parties use participant-managed signing.

### Interactive external signing

[![Official Canton interactive signing flow](sources/assets/docs.kaleido.io/platform/assets/images/ext-signing-flow-01f728981051ab576318f3177a1eae43.png)](sources/assets/docs.kaleido.io/platform/assets/images/ext-signing-flow-01f728981051ab576318f3177a1eae43.png)

*Official Canton interactive flow for externally managed parties. [Source page](sources/pages/platform/web3-middleware/firefly-v2-connectors/canton/flows/index.md).*

```text
resolve-keys
  → validateTx (key fingerprints must match actAs parties)
  → recordTxPayload + completion trigger
  → InteractiveSubmissionService.PrepareSubmission
  → Key Manager signMulti
  → InteractiveSubmissionService.ExecuteSubmission
  → GetUpdates completion
  → handleTxnConfirmed
```

External parties must be onboarded with their public key in Canton topology and have a matching `canton_fingerprint` public identifier in Key Manager. Documented key specifications include Ed25519, secp256r1, and secp256k1 with their required signing algorithm and format. Private keys stay inside the KMS/HSM boundary.

A generated DAR API produces typed `/create/<Template>` and `/exercise/<Template>.<Choice>` operations. The transaction specification can carry ordered create/exercise commands, `actAs`, `readAs`, a synchronizer, disclosed contracts, and DAR metadata. A `createdEventBlob` lets a participant process a deliberately disclosed contract it could not otherwise see.

Canton's completion signal and deterministic finality differ from an EVM confirmation count. Its contract-event factory consumes the gRPC `GetUpdates` stream and emits created, archived, and exercised events with party/template/interface filtering and an offset checkpoint.

Sources: [Canton connector](sources/pages/platform/web3-middleware/firefly-v2-connectors/canton/index.md) · [Canton flows](sources/pages/platform/web3-middleware/firefly-v2-connectors/canton/flows/index.md) · [Canton APIs](sources/pages/platform/web3-middleware/firefly-v2-connectors/canton/apis/index.md) · [External signing](sources/pages/platform/web3-middleware/firefly-v2-connectors/canton/external-signing/index.md) · [Canton streams](sources/pages/platform/web3-middleware/firefly-v2-connectors/canton/streams/index.md)

## Idempotency is not finality

These guarantees solve different failure domains:

| Concern | Mechanism | What it guarantees | What it does not guarantee |
| --- | --- | --- | --- |
| Client retry | Async API `idempotencyKey` | The same accepted business request is not admitted as a second workflow transaction; a duplicate is rejected | That the chain has accepted or finalized anything |
| Handler retry | Idempotent provider implementation plus persisted remote IDs/state | Re-evaluation converges instead of repeating an external side effect | Consensus finality |
| EVM replacement | Same nonce, repriced signed payload | A stalled nonce can be represented by a more competitive transaction | That every submitted hash will be mined; only one transaction for that nonce can win |
| Stream redelivery | Event-envelope `idempotencyKey` plus consumer deduplication | A consumer can recognize a replay | Exactly-once delivery; streams are at least once |
| Ledger finality | Connector-specific confirmation/completion policy | The workflow decides when the ecosystem's finality rule has been met | API request deduplication |

Use one stable, business-derived idempotency key per intended state change. Do not generate a new key merely because the HTTP response was lost. Retrying with a new key intentionally asks the engine to create new work.

The strongest safe mental model is:

```text
exactly-once admission intent
  + retry-safe/idempotent handlers
  + chain-specific submission and finality tracking
  + at-least-once event delivery with consumer deduplication
```

Sources: [Connector transaction idempotency](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/transactions/index.md#idempotency-keys) · [Workflow runtime model](sources/pages/platform/web3-middleware/workflowengine/runtimemodel/index.md) · [Connector streams](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/streams/index.md)

## Streams, checkpoints, and processors

A stream has exactly three logical parts:

```text
event source → filter/map/prefix transform → event processor
      ↘ checkpoint persisted after successful batch ↗
```

### Sources

- `handler`: a connector/provider polls or subscribes to a blockchain, indexer, or external source;
- `transaction`: internal Workflow Engine transaction events.

A stream factory fixes or constrains the source handler and config type. Its optional input schema and JSONata `configMapping` turn a friendly creation request into validated provider configuration. Factories generate their own scoped CRUD/OpenAPI interface.

### Transform order

1. `filter`: JSONata returns a Boolean over `topic`, `data`, and `idempotencyKey`;
2. `mapping`: JSONata replaces the envelope and can change all three fields; and
3. `uniquenessPrefix`: is applied last.

The two archived pages disagree on its exact scope: the event-stream narrative
describes it as a prefix for `topic`, while the generated stream reference says
it prefixes both `topic` and `idempotencyKey`. Treat this as version-sensitive
and verify the schema/behavior of the deployed Workflow Engine before relying
on the prefixed idempotency key.

A repeatedly invalid filter result blocks the stream rather than silently discarding unknown data. When mapping only `data`, explicitly carry forward `topic` and `idempotencyKey`.

### Processors

| Underlying processor | Connector/UI wording | Behavior |
| --- | --- | --- |
| `handler` | `event_stream` | Batch to a provider handler, such as Hosted Provider, HTTP, or Kafka |
| `correlation` | `correlation_stream` | Match topics to triggers registered by in-flight transactions; persist a transaction event or deliver ephemeral re-evaluation |
| `transaction_dispatch` | `transaction_dispatch` | JSONata `transactionTemplate` creates a new async workflow transaction with workflow, operation, input, and idempotency key |

The generated Stream schema also enumerates `admin_update`, but the narrative
stream documentation does not define its behavior or offer it as a
user-configurable processor. Treat it as an internal/reserved or
version-specific schema value until the deployed API documents otherwise.

Correlation requires the stream and transaction trigger to exist **before** the source event. An ephemeral match is not persisted and is appropriate only when another equivalent event will arrive. Block notifications used for EVM confirmation re-evaluation are the canonical pattern.

### Checkpoint and delivery semantics

The engine streams source events directly to the processor and persists only the source checkpoint, not a second complete event store. A handler source returns events plus its next checkpoint; the engine persists that checkpoint only after the whole batch is processed successfully.

Therefore delivery is **at least once**:

- processor failure leaves the checkpoint unchanged and the batch is retried;
- a restart in the acknowledgement/checkpoint window can replay a batch;
- consumers must deduplicate by event `idempotencyKey`; and
- a processor should acknowledge only after its own durable side effect commits.

Stream runtime state is computed, not persisted: `running`, `stopping`, `stopped`, or `retrying`. Updating a running stream restarts it but keeps its checkpoint. To replay from another position, stop it fully, update the initial position, then reset; resetting while `stopping` returns `409 Conflict`.

EVM supplies transaction-event and block-event factories. Canton supplies a contract-event factory. Their filters and checkpoint types remain ecosystem-specific even though the processing contract is common.

Sources: [Workflow event streams](sources/pages/platform/web3-middleware/workflowengine/event-streams/index.md) · [Stream reference schema](sources/pages/platform/web3-middleware/workflowengine/reference/stream/index.md#eventprocessor) · [Stream factories](sources/pages/platform/web3-middleware/workflowengine/stream-factories/index.md) · [EVM streams](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/streams/index.md) · [Canton streams](sources/pages/platform/web3-middleware/firefly-v2-connectors/canton/streams/index.md)

## Custom providers, HTTP, and Kafka

### Custom/Hosted Providers

Custom code is integrated as a provider handler rather than loaded into the Workflow Engine process. Kaleido's hosted path consists of:

```text
container image
  → OCI Artifact Registry
  → Provider Service runtime
  → automatic registration with one Provider Proxy per environment
  → handler binding or stream handler processor
```

The Provider Proxy discovers providers, routes traffic, and reports `CONNECTED` or `ERROR`. A Provider Service deploys a chosen image tag and JSON configuration. For event processing, create a stream whose processor is `handler` and identify the provider and registered handler. A stream selects one processor, so that Hosted Provider handler does not then continue inline into `transaction_dispatch`. If its logic must start another workflow, the provider must submit an idempotent Workflow Engine transaction itself or write into another explicit pipeline. Stage handlers use the same provider abstraction, although the Hosted Provider product pages emphasize custom event processors.

Keep credentials out of workflow and stream documents. Put them in platform credential/file sets or provider service configuration and give the provider only the service access it requires.

Sources: [Hosted Providers overview](sources/pages/platform/web3-middleware/hosted-providers/overview/index.md) · [Provider Proxy](sources/pages/platform/web3-middleware/hosted-providers/provider-proxy/index.md) · [Provider Service](sources/pages/platform/web3-middleware/hosted-providers/provider-service/index.md) · [Artifact Registry](sources/pages/platform/web3-middleware/hosted-providers/artifact-registry/index.md)

### HTTP Connector

One HTTP Connector instance represents one backend and registers:

- transaction handler `request`, used from a workflow stage; and
- event processor `httpBatch`, used for webhook delivery.

The service owns URL, static headers, Basic or bearer authentication, OAuth 2.0 client credentials, TLS/mTLS, timeouts, throttling, and transport retry. Workflows map method/path/body but do not receive the credentials.

For event batches, the detailed processor reference explicitly acknowledges
`200`, `201`, and `202`; the shorter connector overview says any `2xx`.
Implement receivers around the explicitly enumerated statuses unless the
deployed connector version confirms broader `2xx` handling. Any unacknowledged
status or connection loss causes redelivery, so the receiver must deduplicate
each envelope by `idempotencyKey`.

There are two retry layers:

1. connector-inline HTTP retry, defaulting to `429`; and
2. Workflow Engine stage/stream retry for surviving errors.

Expanding inline retry carelessly can block an executor during repeated network calls.

Sources: [HTTP Connector](sources/pages/platform/web3-middleware/firefly-v2-connectors/http/index.md) · [HTTP configuration](sources/pages/platform/web3-middleware/firefly-v2-connectors/http/configuration/index.md) · [HTTP event processor](sources/pages/platform/web3-middleware/firefly-v2-connectors/http/reference/event-processor/index.md)

### Kafka Connector

The current Kafka Connector is an **outbound producer-only event processor**:

```text
source connector → Workflow Engine stream → kafka.producer.<configured-topic>
                 → Kafka broker → customer consumer
```

Each configured Kafka topic registers one handler named `kafka.producer.<kafka-topic>`. The connector serializes the full event envelope as the message value and uses the envelope's Workflow Engine `topic` as the Kafka message key. It waits for every delivery report in the batch before acknowledging the stream checkpoint.

Important boundaries:

- it does not consume Kafka messages;
- it does not submit inbound Kafka data to Workflow Engine;
- redelivery is at least once, so Kafka consumers must deduplicate;
- the event envelope `topic` is not the destination Kafka topic; and
- TLS, mTLS, SASL, acknowledgements, and partitioner are service configuration.

This connector is also distinct from the hosted Kafka transport used by the earlier FireFly v1 Private Data Manager.

Sources: [Kafka Connector](sources/pages/platform/web3-middleware/firefly-v2-connectors/kafka/index.md) · [Kafka event streams](sources/pages/platform/web3-middleware/firefly-v2-connectors/kafka/event-streams/index.md) · [Kafka configuration](sources/pages/platform/web3-middleware/firefly-v2-connectors/kafka/configuration/index.md) · [FireFly bridge—private data and Kafka](firefly-bridge.md#private-data-and-kafka)

## Cross-chain composition and its limit

Because connector flows share the same workflow substrate, one parent workflow can invoke subflows bound to different connectors. A stream can also dispatch an event from chain A into a workflow that acts on chain B.

```text
chain A event
  → source stream + checkpoint
  → transaction_dispatch with stable idempotency key
  → parent workflow
       ├─ chain A connector subflow
       ├─ policy / HTTP / human step
       └─ chain B connector subflow
```

This gives durable orchestration, state, retry, and audit across connectors. It does **not**, by itself, create:

- an atomic transaction spanning independent ledgers;
- a shared consensus or rollback mechanism;
- cryptographic proof that one chain's event is canonical on another;
- protection against finality-model mismatch or reorganization; or
- automatic compensation after chain A finalizes and chain B fails.

A production cross-chain design still needs an explicit trust/atomicity protocol—such as an HTLC or bridge verification scheme—or carefully designed compensation and reconciliation. Keep each connector's idempotency key, ordering domain, and finality criteria separate. A single Workflow Engine transaction is a coordination record, not a cross-ledger atomic commit.

Sources: [Connector composition](sources/pages/platform/web3-middleware/firefly-v2-connectors/connectors-overview/index.md#extensibility-composing-across-connectors) · [Transaction dispatch](sources/pages/platform/web3-middleware/workflowengine/event-streams/index.md#transaction-dispatch) · [Cross-chain chapter](cross-chain.md)

## Operating and troubleshooting

### First decide whether `pending` is healthy

A transaction can remain `pending` for a long time while waiting for confirmations, an approval, cold signing, or a scheduled retry. Investigate lack of progress rather than age alone.

| Evidence | API/UI | What it tells you |
| --- | --- | --- |
| Transaction | `GET /api/v1/transactions/{id}` | Current workflow/subflow, stage, sequence, status, and `currentError` |
| State updates | `GET /transactions/{id}/updates` | Ordered transitions and JSON patches; which flow node produced each update |
| Trace | `GET /transactions/{id}/trace` | Reconstructed state, reducer state, subflow stack, and events at each step |
| Executor | Workflow Engine **Executors** or executor APIs | Queued/in-flight status, suspension, labels, and resolved runtime settings |
| Provider | Provider Proxy **Providers** | Whether the required handler provider is `CONNECTED` or `ERROR` |
| Stream | `GET` stream | Runtime state and current checkpoint |

### Common diagnoses

| Symptom | Inspect | Likely action |
| --- | --- | --- |
| `currentError` names unavailable provider/handler | Binding and Provider Proxy | Restore provider or correct binding; engine retries with backoff |
| EVM transactions above one nonce stay pending | Sequence, next on-chain pending nonce, prior workflow state | Find external interference or an allocated gap; fill only confirmed missing nonces |
| Repeated EVM replacements | Confirmation activity, gas source/increment/caps | Check RPC health, fee policy, cap, and whether the nonce was spent externally |
| Stream `retrying` | Source/filter/map/processor error | Repair expression or destination; do not advance checkpoint manually |
| Kafka/HTTP duplicate batch | Consumer's idempotency records | Deduplicate and acknowledge only after durable processing |
| Policy edit has no effect | Executor stored settings | Reset settings to `null` to re-resolve policy |
| Transaction exceeds update/failure limit | Trace and custom handler transitions | Find a non-converging handler or stage cycle before raising limits |

A handler error does not create a normal state update because no valid update was returned. It appears as `currentError` and is retried with exponential backoff. This explains why “the last update looks fine” does not prove the next handler is healthy.

### Administrative intervention

`POST /api/v1/transactions/{id}/update` can patch current workflow state, transition to a valid stage, enter a subflow, create triggers, or emit events. It is an advanced recovery tool:

- determine the **currently executing** workflow, which may be a subflow;
- use a stage valid in that exact flow;
- understand reducer and downstream handler invariants; and
- remember that a state edit cannot reverse a transaction already submitted to a ledger.

For streams, stop fully before reset. Updating stream configuration does not change the checkpoint.

Sources: [Workflow troubleshooting](sources/pages/platform/web3-middleware/workflowengine/troubleshooting/index.md) · [Runtime model](sources/pages/platform/web3-middleware/workflowengine/runtimemodel/index.md) · [Event-stream lifecycle](sources/pages/platform/web3-middleware/workflowengine/event-streams/index.md#stream-lifecycle)

## Self-hosted Software and CRD mapping

In self-hosted Kaleido Software, FireFly v2 is enabled at the platform Instance level:

```yaml
apiVersion: platform.kaleido.io/v1alpha1
kind: Instance
spec:
  features:
    additional:
      - feature/v2-middleware
```

This enables creation of Workflow Engine and EVM connector services with Key Manager and policy integration. Custody additionally requires `feature/custody`.

Users and automation normally provision platform **Services** and **Runtimes** through the Kaleido REST API. Service Manager persists that intent and translates it into internal custom resources; the operator reconciles those CRs into long-running Kubernetes workloads. Do not create or edit the internal service/runtime CRs manually in normal operation.

```text
Platform REST API
  → Service Manager database + reconcile queue
  → Service CR + Runtime CR + credential/file Secrets
  → Kaleido operator
  → migration/setup Jobs where required
  → Deployment or StatefulSet
  → ready provider/engine service
```

### Documented v2 component mapping

| Logical component | Service CR | Runtime CR | Workload |
| --- | --- | --- | --- |
| Workflow Engine | `WorkflowEngineService` (`wes`) | `WorkflowEngineRuntime` (`wer`) | StatefulSet |
| EVM Connector | `EVMConnectorService` (`ecs`) | `EVMConnectorRuntime` (`ecr`) | Deployment; `connector-manager` + `evmconnect` containers |
| Bitcoin Connector | `BTCConnectorService` (`btcs`) | `BTCConnectorRuntime` (`btcr`) | Deployment |
| Canton Connector | `CantonConnectorService` (`ccs`) | `CantonConnectorRuntime` (`ccr`) | Deployment |
| Kafka Connector | `KafkaConnectorService` (`kcs`) | `KafkaConnectorRuntime` (`kcr`) | Deployment |
| Key Manager | `KeyManagerService` (`kms`) | `KeyManagerRuntime` (`kmr`) | Deployment |
| Artifact Registry | `ArtifactRegistryService` (`ars`) | `ArtifactRegistryRuntime` (`arr`) | Deployment |
| HTTP Connector | `HTTPConnectorService` | `HTTPConnectorRuntime` | Not stated in the representative orchestration page; runtime schema exposes `deployment` configuration |
| Provider Proxy | `ProviderProxyService` | `ProviderProxyRuntime` | Not stated in the representative orchestration page; runtime schema exposes `deployment` configuration |
| Custom Provider | `ProviderService` | `ProviderRuntime` | Runtime selects the external image; exact generated workload kind is not stated |

The generated Software API reference lists all three additional pairs. In
particular, a `ProviderRuntime` carries the externally defined container image,
while `ProviderService` accepts caller-selected JSON, YAML, XML, TOML, or
opaque configuration. The generated reference does not document short-name
aliases or the resulting workload kind for these six kinds, so neither is
inferred here.

### Service/runtime split

- A Service CR owns configuration, credentials, file references, dependency bindings, and migration lifecycle.
- A Runtime CR owns compute size, placement, storage, replicas where supported, and stopped state.
- One Service references one Runtime; a Runtime may host multiple compatible services.
- A Runtime CR can exist without Pods until a Service is bound.
- Runtime stop or Instance pause scales workloads to zero; these are not per-request Pods.

The operator injects Instance configuration, service JSON, resolved service bindings, credential/file Secrets, generated runtime config, and resource overrides. Key Manager remains the blockchain-signing boundary; platform field-encryption keys and Kubernetes prerequisite secrets are separate concerns.

The Software architecture describes operator reconciliation rather than queue-depth autoscaling for runtime workloads. Plan Workflow Engine executor capacity, provider capacity, PostgreSQL, connector RPC limits, and stream destinations explicitly.

Sources: [Software feature flags](sources/pages/software/administration/configuration/features/index.md#web3-middleware---firefly-v2-workflow-engine) · [Internal orchestration](sources/pages/software/administration/internal-orchestration/index.md) · [Software architecture](sources/pages/software/administration/architecture/index.md) · [Asset Platform API reference](sources/pages/software/api-references/assetplatform-api/index.md) · [Install CRDs](sources/pages/software/administration/installation/crds/index.md) · [Self-hosting and operations](self-hosting-and-operations.md)

## Four FireFly meanings

Do not collapse the following four meanings into one architecture.

### Box 1 — Current Kaleido FireFly v2 connectors

> **Unit:** Workflow Engine plus ecosystem connector services, workflow-backed APIs, connector subflows, profiles, streams, providers, and executors.
>
> **Application contract:** generated OpenAPI operations and asynchronous Workflow Engine transaction IDs.
>
> **Ordering:** sequence executors and ecosystem allocation logic, such as
> network/chain-plus-address nonce queues (the archived pages disagree on the
> literal EVM key encoding).
>
> **Events:** stream factories, checkpointed streams, transforms, and handler/correlation/transaction-dispatch processors.
>
> **Multiparty/private messaging:** not established as a v2 connector primitive in this archive.
>
> **Not this:** a FireFly Core namespace, v1 Transaction Manager, or BaaS Supernode.

Evidence: [current connector overview](sources/pages/platform/web3-middleware/firefly-v2-connectors/connectors-overview/index.md), [connector architecture](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/overview/index.md), and [Workflow Engine](sources/pages/platform/web3-middleware/workflowengine/index.md).

### Box 2 — Current Platform documentation for Hyperledger FireFly v1.x

> **Unit:** a FireFly service/namespace bound to a Transaction Manager and, optionally, Private Data Manager and IPFS, with a default signing key and multiparty configuration.
>
> **Application contract:** FireFly REST/WebSocket APIs, FireFly Interfaces and Contract APIs, listeners, and subscriptions.
>
> **Ordering/submission:** Transaction Manager plus FireFly transaction/operation coordination.
>
> **Events:** FireFly listeners/subscriptions and webhook/WebSocket delivery—not Workflow Engine streams.
>
> **Distinct capability:** multiparty messaging, private-data exchange, data/batch/pin coordination, and network identity.
>
> **Status wording:** the current Platform tree calls it the “original” v1.x orchestration engine and directs readers to next-generation v2 connectors; the snapshot does not label it deprecated.

Evidence: [FireFly v1.x overview](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly-v1-overview/index.md), [FireFly service composition](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly/services/index.md), and [Transaction Manager](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/overview/index.md).

### Box 3 — Archived BaaS FireFly Supernode

> **Unit:** a managed FireFly environment/member bundle containing blockchain node(s), IPFS node(s), FireFly node/Supernode, a System Monitor, and bundled Swagger, Explorer, and Sandbox experiences.
>
> **Application contract:** FireFly operations such as `/broadcast`, `/send`, `/request`, and `/subscribe`, authenticated with membership-bound application credentials.
>
> **Network model:** one or more member Supernodes in an Ethereum- or Fabric-backed multiparty environment; initialization deployed the core FireFly contract and selected a signing identity.
>
> **Data model:** public/private messages, tokens, contracts, network organizations/nodes, and on-/off-chain events.
>
> **Not this:** the current Workflow Engine connector stack. The “Supernode” packaging belongs to the archived `/baas` documentation tree.

Evidence: [BaaS FireFly usage](sources/pages/baas/using-kaleido/quick-start-firefly/firefly-usage/index.md), [creating a Supernode](sources/pages/baas/using-kaleido/quick-start-firefly/first-firefly/index.md), and [BaaS FireFly architecture](sources/pages/baas/kaleido-platform/firefly/index.md).

### Box 4 — Open-source Hyperledger FireFly Core

> **Unit:** the open-source FireFly Core application and its plugin interfaces, deployed by each member as part of a multiparty system.
>
> **Application contract:** namespace-scoped APIs for identities, messages/data, tokens, contracts, blockchain operations, and subscriptions.
>
> **Core model:** messages and data are batched and pinned; FireFly transactions correlate external operations; plugins connect blockchain, database, data exchange, shared storage, tokens, and identity.
>
> **Deployment boundary:** Core does not itself equal Kaleido's account/environment API Gateway, Console, Service Manager, managed Key Manager, BaaS Supernode bundle, or v2 Workflow Engine. Kaleido offerings can package or integrate it.
>
> **Version boundary:** do not interpret “FireFly v2 connector” as a Core major-version object or API compatibility claim.

Evidence incorporated locally: [BaaS FireFly plugin/core architecture](sources/pages/baas/kaleido-platform/firefly/index.md#pluggable-architecture), [current Platform FireFly introduction](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly/firefly-intro/index.md), and the standalone [FireFly bridge](firefly-bridge.md#what-prior-firefly-research-contributes).

### Exact comparison matrix

| Question | Current v2 connectors | Platform FireFly v1.x | Archived BaaS Supernode | Open-source FireFly Core |
| --- | --- | --- | --- | --- |
| Primary runtime | Workflow Engine + connector/provider services | FireFly service + Transaction Manager and optional services | Managed member bundle around FireFly nodes | FireFly Core process plus plugins |
| Primary work object | Workflow transaction + state updates | FireFly transaction + operations | FireFly multiparty messages/transactions through Supernode APIs | Namespace objects, messages/data/batches/pins, transactions/operations |
| Chain abstraction | Connector flows | Transaction Manager/blockchain connector | Bound Ethereum/Fabric node and orchestration components | Blockchain plugin/connector |
| Contract API | ABI/DAR-generated or custom workflow API | FFI + Contract API | Supernode FireFly APIs and managed contract tooling | FFI/Contract API |
| Event abstraction | Source + transform + processor + checkpoint | Listener + subscription | Bundled node streams plus Explorer/Sandbox | Listener/subscription and event interfaces |
| Ordering | Workflow/sequence executors and reducers | Transaction Manager plus FireFly coordination | FireFly/event sequencing inside managed bundle | Core batching/pinning and plugin-specific blockchain ordering |
| Private multiparty data | No direct equivalent established | Private Data Manager + FireFly | Built-in public/private messaging and IPFS | Core multiparty/private-data model plus plugins |
| “Order Manager” product | None documented | Transaction Manager is closest named component | No separate Order Manager documented | Internal managers/plugins, not a product named Order Manager |

See [FireFly bridge](firefly-bridge.md) for the v1/v2 translation and [Terminology and evidence](terminology-and-evidence.md) for ambiguous product names.

## Evidence map

| Topic | Best local primary source |
| --- | --- |
| Connector purpose and current naming | [Connectors overview](sources/pages/platform/web3-middleware/firefly-v2-connectors/connectors-overview/index.md) |
| Connector resource architecture | [Connector architecture](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/overview/index.md) |
| Standard/custom APIs | [Connector APIs](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/apis/index.md) |
| Sync vs async and idempotency | [Connector transactions](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/transactions/index.md) |
| Stages, events, bindings, profiles | [Flow model](sources/pages/platform/web3-middleware/workflowengine/flowmodel/index.md) |
| Durable state | [State model](sources/pages/platform/web3-middleware/workflowengine/statemodel/index.md) |
| Executors and policy | [Runtime model](sources/pages/platform/web3-middleware/workflowengine/runtimemodel/index.md) |
| Admission, sequence, queue reducers | [Subflows and sequence](sources/pages/platform/web3-middleware/workflowengine/subflows/index.md) |
| Streams and processors | [Workflow event streams](sources/pages/platform/web3-middleware/workflowengine/event-streams/index.md) |
| EVM stages, nonce, gas | [EVM flows](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/flows/index.md) · [Nonce](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/nonce-management/index.md) · [Gas](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/gas-management/index.md) |
| Bitcoin stages | [BTC coin transfer](sources/pages/platform/web3-middleware/firefly-v2-connectors/btc/coin_transfers/index.md) |
| Canton direct/interactive flows | [Canton flows](sources/pages/platform/web3-middleware/firefly-v2-connectors/canton/flows/index.md) |
| HTTP and Kafka | [HTTP](sources/pages/platform/web3-middleware/firefly-v2-connectors/http/index.md) · [Kafka](sources/pages/platform/web3-middleware/firefly-v2-connectors/kafka/index.md) |
| Custom providers | [Hosted Providers](sources/pages/platform/web3-middleware/hosted-providers/overview/index.md) |
| Operator/CRD mapping | [Software internal orchestration](sources/pages/software/administration/internal-orchestration/index.md) |
| FireFly generation boundary | [FireFly v1.x overview](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly-v1-overview/index.md) · [BaaS FireFly](sources/pages/baas/kaleido-platform/firefly/index.md) |

## Related graph routes

- [Connectors and transactions](connectors-and-transactions.md) — broader connector and application-access map
- [Workflow and ordering](workflow-and-ordering.md) — focused ordering, nonce, executor, and recovery map
- [Events and integrations](events-and-integrations.md) — streams, custom handlers, webhooks, Kafka, and other event products
- [Key management](key-management.md) — signer resolution, keystores, HSM/KMS, and custody boundaries
- [Smart contracts](smart-contracts.md) — Smart Contract Manager versus generated execution APIs
- [Cross-chain](cross-chain.md) — composition, HTLC, and Canton interoperability patterns
- [Self-hosting and operations](self-hosting-and-operations.md) — ownership boundaries, deployment models, observability, and operational controls
- [FireFly bridge](firefly-bridge.md) — v1/v2/open-source concept translation

---

[Home](README.md) · [Relationships](relationship-index.md) · [Diagram index](diagram-index.md) · [Source map](source-map.md)
