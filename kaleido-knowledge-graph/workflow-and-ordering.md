[Home](README.md)

# Workflow and ordering

Kaleido’s current ordering system is the **Workflow Engine**, its asynchronous executors, sequenced subflows, connector flows, and chain-specific allocation handlers. The documentation archive contains no current or FireFly v1 service named **Order Manager**.

```text
API or event
  → workflow operation
  → admission
  → workflow executor
  → optional sequenced subflow
  → sequence executor
  → queue-reducer context
  → connector handlers
  → blockchain
```

The earlier component with the closest product-level name is **Transaction Manager**, but it belongs to the separate FireFly v1 architecture. It is not an alias for the current Workflow Engine.

Sources: [Workflow Engine](sources/pages/platform/web3-middleware/workflowengine/index.md) · [Runtime model](sources/pages/platform/web3-middleware/workflowengine/runtimemodel/index.md) · [FireFly v1 Transaction Manager](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/overview/index.md)

## “Order Manager” terminology resolution

Use “Order Manager” as a question that routes to the correct documented mechanism:

| Ordering question | Current answer | Original FireFly v1 answer |
|---|---|---|
| Where are durable requests queued? | Workflow Engine asynchronous executor | Transaction Manager database and transaction engine |
| What orders all calls to one EVM signing account? | Sequence executor selected by `sequenceMap` | One transaction engine per signing address |
| What allocates the next EVM nonce? | EVM connector `assign-nonce` stage using reduced sequence state | Enterprise transaction handler within Transaction Manager |
| What prevents concurrent UTXO reuse? | The caller preselects every input and signing key; a sequenced subflow and queue reducer can coordinate application reservations, but the standard BTC flow does not perform general coin selection | Chain-specific FireFly v1 connector behavior |
| What controls throughput and fairness? | Executor policy, active/paged executors, suspend/resume, bulk actions | Transaction-engine controller and thread-pool/fairness settings |
| What determines the next business step? | Stage or event handler | Transaction processor state machine |

Ordering is not one universal queue. It is scoped by workflow, sequence identifier, connector rules, and ultimately the target ledger’s own ordering/finality model.

The earlier BaaS EthConnect/REST API Gateway also documents nonce management
for horizontally scaled applications and a reliable Kafka-backed asynchronous
submission path. That is another historical answer to an ordering question,
not a product named “Order Manager” and not a current Workflow Engine
sequence.

Sources: [Subflows and sequences](sources/pages/platform/web3-middleware/workflowengine/subflows/index.md) · [EVM nonce management](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/nonce-management/index.md) · [FireFly v1 transaction management](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/transactionmanagement/overview/index.md) · [BaaS EthConnect](sources/pages/baas/kaleido-services/ethconnect/introduction/index.md)

## Workflow, state, and provider model

A Workflow Engine **workflow** is a runnable, configured deployment of a workflow definition and version. The definition describes operations, stages, events, subflows, constants, and configuration requirements. Deployment bindings select the actual provider handlers, deployed subflows, and configuration profiles for an environment.

| Construct | Role |
|---|---|
| Operation | Entry point of type `synchronous`, `asynchronous`, or `subflow` |
| Stage | Current position of a transaction; typed `pending`, `success`, or `failure` |
| Stage handler | External code that evaluates a stage and returns state updates and a transition |
| Event handler | External code that evaluates a transaction event |
| Subflow | Reusable workflow operation embedded inside another workflow |
| Workflow transaction | Durable or in-memory execution instance with operation, status, state, and sequence history |
| Workflow Provider | Handler implementation connected over WebSocket; a connector or Hosted Provider service can supply it |
| Workflow deployment binding | Maps a logical handler, subflow, or configuration name to a deployed instance |

All application processing runs in handlers outside the Workflow Engine process. The engine maintains transaction state, supplies batches of evaluations, persists asynchronous work, and coordinates re-evaluation. A handler can return:

- a new stage or subflow;
- RFC 6902 JSON Patch state updates; and
- events or triggers that cause later evaluation.

The complete state can be reconstructed by replaying ordered updates. Handlers—not a static arrow list in the workflow document—choose transitions, so custom handler behavior is part of the real control-flow definition.

Sources: [Flow model](sources/pages/platform/web3-middleware/workflowengine/flowmodel/index.md) · [State model](sources/pages/platform/web3-middleware/workflowengine/statemodel/index.md) · [Workflow reference](sources/pages/platform/web3-middleware/workflowengine/reference/workflow/index.md)

[![Official Workflow Engine flow model](sources/assets/docs.kaleido.io/platform/assets/images/flow_model-a4d08192b133dff56561dc97c5e90073.png)](sources/assets/docs.kaleido.io/platform/assets/images/flow_model-a4d08192b133dff56561dc97c5e90073.png)

*Official flow model showing synchronous/asynchronous operations, stages, events, handlers, subflows, providers, and configuration profiles. [Source page](sources/pages/platform/web3-middleware/workflowengine/flowmodel/index.md).*

## APIs are workflows

Current connector APIs are generated or deployed interfaces over Workflow Engine operations:

```text
HTTP API operation
  → JSON-schema validation
  → optional admission subflow
  → workflow transaction
  → API-specific stages
  → connector subflow
  → chain-specific handlers
```

Connector flows package reusable chain behavior such as validation, key resolution, fee calculation, signing, submission, and confirmation. API flows expose business- or contract-specific operations and bind to connector subflows instead of duplicating them.

The three operation modes have materially different reliability:

| Mode | Execution | Persistence | Appropriate use |
|---|---|---|---|
| `synchronous` | Inline with caller | Memory only; abandoned on timeout | Queries and short calculations |
| `asynchronous` | Admission inline, then background executor | Durable until success or failure | Transactions and long-running business processes |
| `subflow` | Invoked from a parent workflow | Shares the durable parent execution context | Reusable connector or policy logic |

An asynchronous API should receive a business `idempotencyKey`. Convenience “wait” APIs are sync-over-async views; they do not turn the underlying durable transaction into a synchronous operation.

Sources: [Connector APIs](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/apis/index.md) · [Subflow operation model](sources/pages/platform/web3-middleware/workflowengine/subflows/index.md) · [Transaction runtime](sources/pages/platform/web3-middleware/workflowengine/runtimemodel/index.md)

## Executor and sequence hierarchy

### Workflow-scoped executors

An asynchronous transaction first belongs to an executor scoped to its workflow unless it is assigned directly to a sequence. Submission order is preserved in that executor. Admission occurs before asynchronous dispatch and is commonly used to validate input and resolve signing keys.

### Sequence-scoped executors

When a transaction enters a subflow, its caller can supply a `sequenceMap`. The resulting identifier moves execution to a sequence-scoped executor. Transactions assigned to that sequence are ordered by assignment time. On leaving the subflow, execution delegates back to the workflow executor.

Common sequence scopes are:

- EVM: one `(chainId, fromAddress)` context;
- account-based DLT: one submitter/account sequence;
- UTXO: a context in which in-flight coin/state allocations must be visible; and
- a business-defined serialized resource where concurrent processing is unsafe.

A transaction can pass through multiple sequences during its lifecycle; its record exposes `currentSequence` and sequence history.

Sources: [Async executors](sources/pages/platform/web3-middleware/workflowengine/runtimemodel/index.md#async-executors) · [Sequenced subflows](sources/pages/platform/web3-middleware/workflowengine/subflows/index.md#sequenced-subflows) · [Transaction reference](sources/pages/platform/web3-middleware/workflowengine/reference/transaction/index.md)

## `sequenceMap` and queue reducers

`sequenceMap` chooses the sequence for the scope of a subflow. It does more than serialize handler calls: it lets a stage see a compact aggregate of transactions ahead of the current transaction.

A `queueReduce` has:

1. an `initializer` JSONata expression over the current transaction; and
2. a `reducer` JSONata expression applied in order to every in-flight transaction ahead, carrying an accumulator.

This provides just enough cross-transaction context without passing every complete transaction state into every handler:

| Ledger model | Reducer question |
|---|---|
| Account / nonce | What is the highest nonce already allocated ahead, and is each predecessor far enough through the pipeline? |
| UTXO | Which coins or states have already been earmarked by earlier in-flight transactions? |
| Business serialization | Which resource IDs, limits, or reservations are already committed ahead? |

Queue reducers are supported only inside sequenced subflows. They observe Workflow Engine state, not an infallible global view of external transactions, mempools, or another transaction manager.

Sources: [Queue reducers](sources/pages/platform/web3-middleware/workflowengine/subflows/index.md#queue-reducers) · [Flow-model queue reduce](sources/pages/platform/web3-middleware/workflowengine/flowmodel/index.md#queue-reduce)

## EVM nonce management

For EVM, the pages agree that one sequence groups a signing address on one
network/chain, but they disagree on the literal key:

| Archived page | Documented `sequenceMap` |
|---|---|
| EVM flows and connector-flow architecture | `public_address:network` |
| EVM nonce management | `chainId:fromAddress` |

These are semantically the same grouping dimensions, but the names and order
are not a compatible literal encoding. Treat the representation as
version-sensitive and inspect the deployed submission workflow's
`sequenceMap` before constructing identifiers or operating a sequence.

Initialization queries `eth_getTransactionCount(address, "pending")`; that
result is already the next available initial nonce, not a nonce to increment
again. Once the engine has prior allocations in the sequence, the
`assign-nonce` stage uses the highest previously allocated nonce plus one. The
assigned value is immutable for that Workflow Engine transaction.

The `previousTxnsCondition` configuration trades throughput against gap risk:

| Policy | Wait for predecessors to be… | Throughput | Main risk profile |
|---|---|---|---|
| `requireNonce` | assigned a nonce | Highest | A later signing/pre-submit failure can leave a gap after many higher nonces are allocated |
| `requireSigned` | signed | High | Reduces signing-related gaps; recommended by the page for most production use |
| `requireSubmitted` | sent to a node | Lower | Reduces mempool gaps, but submission is not acceptance or mining |
| `requireCompleted` | confirmed on-chain | Lowest | One-at-a-time behavior per address; lowest gap risk |

### Failure and recovery map

| Failure point | Nonce consequence | Response |
|---|---|---|
| Before allocation | No nonce committed | Fail or retry without affecting the sequence |
| After allocation, before submission | Possible missing nonce | Repair the gap; do not renumber later transactions |
| Submitted but not progressing | Same nonce remains committed | Resubmit/reprice a replacement with the same nonce |
| Reverted or out of gas on-chain | Nonce consumed normally | Continue with the next nonce |
| Same address used outside the engine | Managed view may be invalid | Unsupported interference; diagnose and repair manually |

To fill a real gap, the documentation recommends submitting a zero-value native
transfer from the address to itself for each missing nonce. The EVM API also
exposes per-transaction recovery controls under `options.nonceAllocation`:
`useNonceGap` requests a gap nonce, and combining it with `attemptGapFill`
requests automatic generation of the self-transfer. Use these only after
comparing the next on-chain nonce with managed allocations; gap filling is
recovery, not a normal parallel submission path.

The critical invariant is **one nonce authority per address per chain**. A current connector, direct wallet, FireFly v1 Transaction Manager, and separate application must not independently allocate from the same EOA.

Sources: [EVM nonce management](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/nonce-management/index.md) · [EVM API options](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/apis/index.md#nonce-allocation-options) · [EVM connector flows](sources/pages/platform/web3-middleware/firefly-v2-connectors/evm/flows/index.md) · [Connector-flow architecture](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/connector-flows/index.md)

## Event correlation and transaction dispatch

Ordering and events meet in two current patterns.

### Correlation

A stage handler can return a trigger that registers interest in an event topic. A correlation stream matches future events to that trigger, records a durable transaction event or supplies an ephemeral one, and re-evaluates the workflow’s event handler. Confirmation tracking is the canonical example: block events wake many pending transactions so each can reconsider finality or resubmission.

The trigger and stream must exist before the event. When the remote side already knows the Workflow Engine transaction ID, post a transaction event directly instead of relying on correlation.

### Transaction dispatch

A `transaction_dispatch` stream processor maps a source event through a JSONata `transactionTemplate` to:

- workflow and operation;
- input data; and
- idempotency key.

It then submits a new asynchronous transaction. This is the current primitive for “chain-A event starts chain-B action,” but it does not itself provide cross-chain atomicity.

Sources: [Event-stream processors](sources/pages/platform/web3-middleware/workflowengine/event-streams/index.md#event-processors) · [Workflow events](sources/pages/platform/web3-middleware/workflowengine/flowmodel/index.md#events) · [Cross-chain composition](cross-chain.md)

## Configuration profiles and deployment bindings

Workflow definitions refer to logical configuration requirements. At deployment, bindings resolve them to concrete resources:

| Binding | Separates workflow source from… |
|---|---|
| Handler binding | Provider instance and registered handler name |
| Subflow binding | Deployed workflow that implements the logical subflow |
| Configuration-profile binding | Stored, schema-validated behavior configuration |

A configuration profile conforms to a **config type** JSON Schema. Multiple profiles of one type can represent mainnet/testnet, conservative/high-throughput, or different confirmation and fee policies. A binding can be static or use a JSONata mapping over transaction, state, and constants to choose a profile dynamically; a static profile can remain as fallback.

This layering lets the same workflow version run with environment-specific providers and operating policy without embedding credentials or deployment IDs in the definition.

Sources: [Configuration profiles and bindings](sources/pages/platform/web3-middleware/workflowengine/flowmodel/index.md#configuration-profiles) · [Config Profile reference](sources/pages/platform/web3-middleware/workflowengine/reference/configprofile/index.md) · [Workflow binding reference](sources/pages/platform/web3-middleware/workflowengine/reference/workflow/index.md)

[![Official connector configuration profiles](sources/assets/docs.kaleido.io/platform/assets/images/connector_config_profiles.drawio-19caeb8a71144eea966fb5a253ab8ef7.svg)](sources/assets/docs.kaleido.io/platform/assets/images/connector_config_profiles.drawio-19caeb8a71144eea966fb5a253ab8ef7.svg)

*Official profile precedence: ecosystem defaults, reusable typed profiles, flow instances, and per-transaction overrides. [Source page](sources/pages/platform/web3-middleware/firefly-v2-connectors/connector-architecture/configuration/index.md).*

## Executor policy, scale, and operational control

The engine runs many executors in parallel. When the active-executor limit is reached, others are paged out and receive scheduling windows. An executor without pending work is inactive.

**Executor policy** is an ordered, first-match list of JSONata rules over executor type and identifier. A rule can set:

- maximum in-flight transactions;
- handler evaluation timeout;
- inactive rescan interval;
- event-batch size;
- retry parameters;
- maximum evaluation failures or state updates; and
- labels used for operational grouping.

Policy is resolved when an executor is created and stored on it. Editing policy does not retroactively change existing executors; resetting an executor’s stored settings to `null` forces re-evaluation. Labels then support bulk suspend, resume, and reconfiguration, while individual sequence executors can also be controlled directly.

Suspension stops new progress; it does not undo a transaction already submitted to a blockchain. Prioritizing an administrator address at the executor level also cannot change the ledger’s already-accepted nonce order.

Sources: [Runtime model and executor policy](sources/pages/platform/web3-middleware/workflowengine/runtimemodel/index.md) · [Executor Policy reference](sources/pages/platform/web3-middleware/workflowengine/reference/executorpolicy/index.md)

## Retry, inspection, and manual intervention

A transaction can remain `pending` legitimately while awaiting confirmations, approval, or a scheduled retry. A handler error is retried with exponential backoff and exposed as `currentError`; because the handler did not produce a valid update, the failure is not itself a normal state update.

Useful inspection surfaces are:

- transaction overview and subflow selector;
- `GET /transactions/{id}`;
- `GET /transactions/{id}/updates`; and
- `GET /transactions/{id}/trace`.

The trace reconstructs workflow, subflow, stage, state, reducer state, and transaction events at each point. An administrator can post a state update, transition, event, or trigger to a stuck transaction, but only within the currently executing workflow/subflow and its valid stage names. This is an advanced repair mechanism; an invalid manual transition can compound the original problem.

Sources: [Workflow troubleshooting](sources/pages/platform/web3-middleware/workflowengine/troubleshooting/index.md) · [State model](sources/pages/platform/web3-middleware/workflowengine/statemodel/index.md)

## Earlier BaaS transaction ordering

The BaaS transaction plane exposes overlapping responsibilities through a
different stack:

```text
application
  → generated EthConnect / REST API Gateway endpoint
  → synchronous HTTP or asynchronous Kafka request
  → nonce and concurrency management
  → node or CloudHSM signing route
  → submission
  → receipt store / event subscription
```

- EthConnect abstracts ABI encoding and JSON-RPC, allocates nonces so
  horizontally scaled callers can share a signing account, and can buffer
  bursts through its Kafka-backed request/reply path.
- CloudHSM can intercept `eth_sendTransaction`, use the `from` address to
  choose a customer-held key, sign off platform, and submit the resulting raw
  transaction. Its REST API Gateway integration reuses the managed ordering
  path.
- BaaS Event Streams sequence observed events relative to a node and persisted
  checkpoint; that observation order is not the same as transaction nonce
  order.

Preserve pending requests, reply topics, receipts, signing-account ownership,
nonce authority, and event checkpoints when moving from BaaS. API retries
must not cause both the old gateway and a current EVM connector to own the
same address/chain nonce sequence.

Sources: [EthConnect](sources/pages/baas/kaleido-services/ethconnect/introduction/index.md) ·
[receipt store](sources/pages/baas/kaleido-services/ethconnect/receipt-store/index.md) ·
[CloudHSM](sources/pages/baas/kaleido-services/cloudhsm/introduction/index.md) ·
[BaaS event sequencing](sources/pages/baas/kaleido-platform/full-stack/events/index.md)

## Original FireFly v1 Transaction Manager

FireFly v1 uses a separate service and processing hierarchy:

```text
FireFly v1 namespace
  → Transaction Manager
  → transaction-engine controller
  → one transaction engine per signing address
  → one transaction processor per transaction
  → EVM gateway or external JSON-RPC
```

| FireFly v1 component | Responsibility |
|---|---|
| Transaction-engine controller | Schedules signing-address engines, bounds the thread pool, and applies fairness |
| Transaction engine | Owns one signing address; polls, sequences an in-flight queue, coordinates balance, and optionally auto-fuels |
| Transaction processor | Per-transaction stage machine for gas, signing, submission, receipt, confirmation, retry, and persistence |

The FireFly v1 Transaction Manager offers suspend, update, and resume
operations for managed transactions and configurable event indexing and
finality. These concepts resemble current executors and connector flows, but
the resources, APIs, configuration, and lifecycle are not interchangeable.

Sources: [FireFly v1 overview](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly-v1-overview/index.md) · [Transaction management](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/transactionmanagement/overview/index.md) · [Transaction engine controller](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/transactionmanagement/transactionenginecontroller/index.md) · [Transaction engine](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/transactionmanagement/transactionengine/index.md) · [Transaction processor](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/transactionmanagement/transactionprocessor/index.md)

[![Official FireFly v1 transaction-management architecture](sources/assets/docs.kaleido.io/platform/assets/images/transactionhandleroverview-3564af3fd27db64765d01cd2c4157169.png)](sources/assets/docs.kaleido.io/platform/assets/images/transactionhandleroverview-3564af3fd27db64765d01cd2c4157169.png)

*Official **FireFly v1** view of the Transaction Controller & Sequencer, per-address engines, nonce slots, processors, persistence, confirmations, and event checkpoints. This is the nearest documented ancestor to the requested “Order Manager” concept; it is not the current v2 Workflow Engine. [Source page](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/transactionmanagement/overview/index.md).*

## Console paths

| Task | Console or API path |
|---|---|
| Submit through a generated API | Connector stack → **APIs** → API → **OpenAPI UI** |
| Inspect current work | Web3 Middleware stack → **Transactions** → transaction overview |
| Follow nested execution | Transaction overview → subflow drop-down |
| Inspect exact state history | Transaction API → `/transactions/{id}/updates` or `/trace` |
| View or operate executors | Workflow Engine → **Executors** |
| Suspend/resume a group | Executors → **Bulk action** → label filter |
| Suspend/resume one sequence | Executor action menu or `/executors/sequence/{identifier}/suspend` and `/resume` |
| Configure new-executor behavior | `/executors/policy` |
| Tune connector behavior | Connector stack → **Configure connector** → configuration profiles |
| Inspect earlier BaaS submissions | BaaS REST API Gateway / EthConnect dashboard and receipt APIs |
| Operate a FireFly v1 transaction | FireFly v1 Transaction Manager → managed transaction → suspend/update/resume |

Sources: [Invoking a connector](sources/pages/platform/using-the-platform/getting-started/invoke-connector/index.md) · [Workflow troubleshooting UI](sources/pages/platform/web3-middleware/workflowengine/troubleshooting/index.md) · [Executor operations](sources/pages/platform/web3-middleware/workflowengine/runtimemodel/index.md#prioritizing-and-suspending-executors) · [FireFly v1 manual operations](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/transactionmanagement/overview/index.md#manual-operations-on-managed-transactions)

## Knowledge-graph relationships

```text
ConnectorAPI --EXPOSES--> WorkflowOperation
Workflow --INSTANCE_OF--> WorkflowDefinition
Workflow --BINDS--> ProviderHandler
Workflow --BINDS--> ConfigProfile
WorkflowTransaction --EXECUTES--> WorkflowOperation

WorkflowExecutor --QUEUES--> WorkflowTransaction
SequencedSubflow --SELECTS_WITH--> sequenceMap
SequenceExecutor --ORDERS--> WorkflowTransaction
QueueReducer --SUMMARIZES--> TransactionsAhead

EVMSequence --IDENTIFIED_BY--> ChainId + FromAddress
EVMNonceAllocator --READS--> QueueReducerState
EVMNonceAllocator --COMMITS--> Nonce

CorrelationStream --MATCHES--> TransactionTrigger
TransactionDispatchStream --CREATES--> WorkflowTransaction

BaaSEthConnect --ALLOCATES--> EVMNonce
BaaSEthConnect --PERSISTS_RESULT_IN--> ReceiptStore
BaaSCloudHSM --SIGNS_FOR--> BaaSEthConnect

FireFlyV1 --BINDS_TO--> TransactionManagerV1
TransactionManagerV1 --OWNS--> TransactionEngineController
TransactionEngineController --SCHEDULES--> SigningAddressTransactionEngine
SigningAddressTransactionEngine --COORDINATES--> TransactionProcessor
```

## Evidence cautions

- “Order Manager” is a requested conceptual label, not a documented Kaleido service.
- Workflow submission order, sequence-executor order, mempool order, block order, and finality order are related but not identical.
- A sequence is only authoritative for transactions managed by that Workflow Engine context. Direct wallet or external-manager activity can invalidate EVM nonce assumptions.
- Once an EVM nonce is allocated, treat it as committed. Reassigning later nonces is not a supported recovery strategy.
- `requireSubmitted` means sent to a node, not accepted, mined, successful, or finalized.
- A successful admission subflow proves pre-validation only; later signing, submission, and finality can still fail.
- A synchronous workflow operation is not durable and should not be used for blockchain submission.
- Updating executor policy affects new executors unless existing stored settings are explicitly reset.
- Current Workflow Engine and original FireFly v1 Transaction Manager share concepts but are separate generations.

## Related reading

- [Connectors and transactions](connectors-and-transactions.md)
- [Events and integrations](events-and-integrations.md)
- [Cross-chain and interoperability](cross-chain.md)
- [FireFly v2 deep dive](firefly-v2-deep-dive.md)
- [Managed BaaS](managed-baas.md)
- [Home](README.md)
