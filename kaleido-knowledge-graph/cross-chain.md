[Home](README.md)

# Cross-chain and interoperability

“Cross-chain” in Kaleido documentation refers to several different mechanisms. They solve different trust and atomicity problems and should be separate nodes in the knowledge graph:

1. **Workflow-composed connector automation**—observe one chain and invoke a connector for another.
2. **Contract protocol across independent ledgers**—for example hashed timelock contract (HTLC) Delivery-versus-Payment.
3. **Earlier BaaS Token Swaps**—a separately named BaaS service/capability for
   HTLC-based trades, including FireFly integration.
4. **Canton-native interoperability**—participants and contracts coordinated across synchronizers through the Canton protocol and Global Synchronizer.

Asset Manager indexing and Activities can supply a unified data view and situation detection across these models, but a view is not itself a bridge or settlement protocol.

Sources: [Connector composition](sources/pages/platform/web3-middleware/firefly-v2-connectors/connectors-overview/index.md#extensibility-composing-across-connectors) · [Multi-chain DvP](sources/pages/platform/using-the-platform/recipes/dvp/multi-chain/index.md) · [BaaS FireFly Token Swaps](sources/pages/baas/kaleido-platform/firefly/index.md#extensible) · [Canton Global Synchronizer](sources/pages/platform/chain-infrastructure/cantonnodes/global-synchronizer/index.md) · [Asset Manager tokenization](sources/pages/platform/digital-assets/tokenization/overview/index.md)

## Model comparison

| Model | Coordination authority | Atomicity source | Main Kaleido components | Main trust boundary |
|---|---|---|---|---|
| Connector workflow | Workflow Engine and custom/business handlers | Application protocol, compensation, or target contracts; not supplied merely by composition | Connectors, event streams, workflows, providers | Operator and handler correctness, source finality rules, destination submission |
| HTLC DvP | Independent smart contracts plus parties revealing a shared secret | Hashlocks, asset escrow, and correctly ordered timelocks | Smart contracts on every chain; APIs/events may automate them | Contract correctness, chain liveness/finality, participants acting before expiry |
| Earlier BaaS Token Swap | Earlier managed Token Swap capability, with documented FireFly integration | Described as HTLC-based atomic swap | BaaS Token Swap service/capability and token contracts | Detailed service API and operational boundary are not present in the captured standalone pages |
| Canton interoperability | Canton participant and synchronizer protocol | Canton cross-domain transaction protocol | Participant nodes, private synchronizers, Global Synchronizer | Canton topology/governance and connected validators/synchronizers |
| Asset Manager aggregation | Off-chain data model and task/event processing | No settlement atomicity; data consistency and idempotent processing only | Indexers, listeners, Tasks, Activities, subscriptions | Indexer correctness and completeness |

Sources: [Workflow Engine](sources/pages/platform/web3-middleware/workflowengine/index.md) · [DvP overview](sources/pages/platform/using-the-platform/recipes/dvp/overview/index.md) · [Canton overview](sources/pages/platform/chain-infrastructure/cantonnodes/overview/index.md) · [Asset indexing](sources/pages/platform/digital-assets/tokenization/indexing/index.md)

## Workflow-composed connectors

All current FireFly v2 connectors use the same Workflow Engine foundation. A custom workflow can invoke subflows from different connector deployments, and an event stream can turn an event into a new workflow transaction.

### Chain-A event → chain-B transaction

```text
chain A
  → connector-A event source
  → Workflow Engine stream checkpoint
  → filter / map / confirmation rule
  → transaction_dispatch or custom event processor
  → durable workflow transaction
  → connector-B submission subflow
  → key resolution and signing
  → chain B
```

The important design choices are:

1. **Source finality**—define when chain A’s event is safe enough to act on.
2. **Stable identity**—derive a destination transaction `idempotencyKey` from the immutable source event identity.
3. **Protocol state**—record whether the event is observed, approved, submitted, confirmed, compensated, or failed.
4. **Destination finality**—do not equate connector acceptance with settlement on chain B.
5. **Reorganization response**—decide what happens if chain A’s observation becomes non-canonical after an early confirmation threshold.
6. **Operator repair**—provide a reviewed path for stuck handlers, key failures, nonce gaps, and partially completed business flows.

`transaction_dispatch` is the simplest event-to-transaction primitive. A
richer workflow is appropriate when the bridge needs policy checks, multiple
observations, proof verification, approvals, or a compensation path. A stream
selects **one** processor, so a Hosted Provider `handler` and
`transaction_dispatch` are alternatives—not two inline phases of one stream.
If provider code must start the destination flow, it must submit its own
idempotent Workflow Engine transaction (or emit into another explicitly
designed pipeline). The archived Hosted Provider feature pages establish that
event-handler role, not a general hosted workflow-stage runtime.

Sources: [Connector composition](sources/pages/platform/web3-middleware/firefly-v2-connectors/connectors-overview/index.md) · [Workflow event processors](sources/pages/platform/web3-middleware/workflowengine/event-streams/index.md#event-processors) · [Workflow subflows](sources/pages/platform/web3-middleware/workflowengine/subflows/index.md) · [Hosted Providers](sources/pages/platform/web3-middleware/hosted-providers/overview/index.md)

### What composition does and does not guarantee

Workflow Engine provides durable state, retry, idempotent admission,
event correlation, an audit trail, and ordered execution **within the
sequence configured by the applicable workflow/subflow and its sequence
key**. It does not impose global ordering across connector deployments,
accounts, or chains. Those are necessary bridge-building primitives. They do
**not**, by themselves:

- prove chain-A state to chain B;
- define a validator, relayer, or quorum trust model;
- make two independent ledger commits simultaneous;
- roll back an irreversible transaction on the other chain; or
- supply an economic security model for wrapped assets.

A “bridge” built only from a trusted handler that sees A and submits B is a **trusted bridge**. That can be valid for a controlled enterprise use case, but it should be documented as such.

Sources: [Workflow Engine inbound and outbound flows](sources/pages/platform/web3-middleware/workflowengine/index.md) · [Situation detection bridge example](sources/pages/platform/digital-assets/custody/situationdetection/index.md)

## Trusted bridge and situation detection

The Asset Manager documentation explicitly models a trusted bridge as a multi-event situation:

- detect events from two blockchains using different finality rules;
- coordinate off-chain checks, policy, and business logic;
- perform off-chain effects once; and
- trigger reliable blockchain transactions that advance the bridge protocol.

An **Activity** is the aggregation anchor. Events from chain A and chain B arrive on separate ordering contexts and may be processed concurrently or in either order. Each source-specific indexer enriches its observation and writes an Activity Event. A separate Activity Event subscription then re-evaluates the complete activity and starts the next task only when the required combination exists.

```text
chain A observation ─→ indexer A ─→ Activity X / event A ┐
                                                         ├→ situation evaluator → idempotent task
chain B observation ─→ indexer B ─→ Activity X / event B ┘
```

The Activity Event topic defaults to `<activity-name>/<event-name>`. A bridge-friendly activity name can include the bridge and transfer identity so one subscription can select the correct population. The next task invocation should use a deterministic `idempotencyKey`; checking only “did the other event arrive?” in the first source handler is unsafe because the handlers run in different ordering contexts.

Sources: [Situation detection](sources/pages/platform/digital-assets/custody/situationdetection/index.md) · [Activity aggregation](sources/pages/platform/digital-assets/tokenization/reference/events-activities/activity/index.md) · [Activity Event](sources/pages/platform/digital-assets/tokenization/reference/events-activities/activityevent/index.md)

## HTLC multi-chain Delivery-versus-Payment

The documented multi-chain DvP pattern deploys a separate smart contract to every ledger holding an asset. Settlement is not strictly simultaneous. It is described as atomic—complete entirely or fail entirely—within stated assumptions and timing constraints.

### Required invariants

For assets on `N` chains:

1. before any asset transfers, assets on the other chains must be locked so that stopping or reversing that trade leg is no longer possible; at least `N - 1` legs must be locked;
2. every party must have an equal ability to withdraw, but only after the trade is suitably locked; and
3. every party must have an equal ability to cancel/refund, but only before any asset transfers.

### Representative HTLC flow

1. Deploy a compatible escrow/HTLC contract on each ledger.
2. The initiator chooses a random secret, publishes only its hash, and initializes the first trade leg with a timelock.
3. Other parties initialize corresponding legs using the same hashlock.
4. Parties transfer or otherwise lock their assets into the contracts.
5. The initiator verifies all required locks and reveals the secret to withdraw a designated leg.
6. The reveal becomes visible to other parties, who use the same secret to withdraw their legs.
7. If the secret is not revealed in time, refund paths unlock the original assets.

Timelocks must be staggered. Assets the initiator receives use the shorter expiry so the initiator must reveal early enough for the other parties to observe the secret and withdraw before their later expiries.

Kaleido’s documented samples cover ERC-20 and ERC-721 HTLC legs. Connector workflows can automate observation and calls, but the contracts, hashlock, escrow, and timers—not the Workflow Engine queue—provide the cross-ledger settlement invariant.

Sources: [DvP overview](sources/pages/platform/using-the-platform/recipes/dvp/overview/index.md) · [Multi-chain DvP constraints and flow](sources/pages/platform/using-the-platform/recipes/dvp/multi-chain/index.md)

[![Official multi-chain DvP sequence](sources/assets/docs.kaleido.io/platform/assets/images/multi-chain-690a25ccb6bab723d7e8670bc40f1d2c.png)](sources/assets/docs.kaleido.io/platform/assets/images/multi-chain-690a25ccb6bab723d7e8670bc40f1d2c.png)

*Official multi-ledger DvP sequence. Its hashlocks, escrow, ordered revelation, and timelocks provide the settlement protocol; Workflow Engine can automate the calls but does not create atomicity by itself. [Source page](sources/pages/platform/using-the-platform/recipes/dvp/multi-chain/index.md).*

### Earlier BaaS Token Swap capability

The earlier BaaS corpus separately records **Token Swaps** as a service and
describes FireFly integration with Kaleido's atomic-swap functionality for
HTLC-based token trades. Its full-stack token overview says HTLC swaps can
trade between token contracts on the same blockchain or across different
blockchains.

This is evidence of a named earlier BaaS capability, not evidence that the
current Platform exposes the same product or that the BaaS service was a
general-purpose bridge. The captured archive has release-note and overview
references but no standalone Token Swap API/operations chapter, so this graph
does not infer its request schema, deployment topology, supported pairs,
recovery procedure, or compatibility with the current DvP recipe.

Sources: [BaaS FireFly extensibility](sources/pages/baas/kaleido-platform/firefly/index.md#extensible) · [BaaS token model](sources/pages/baas/kaleido-platform/full-stack/tokens/index.md) · [BaaS release history](sources/pages/baas/release-notes/release-versions/index.md)

## Off-chain DvP variants

Cross-system settlement can also include assets or evidence outside programmable ledgers:

| Variant | Trust model | Lock/release model |
|---|---|---|
| Trusted | Known counterparties, agreed evidence channel, and dispute process | Digital assets normally remain in escrow until off-chain completion is attested |
| Supervised | Intermediary or notary supplies the missing trust | Intermediary may hold assets; notary may sign on-chain or supply an attestation |

Both can combine on-chain DvP logic with Activity handling. These are interoperability workflows, but not pure chain-to-chain protocols. The correctness claim depends on legal agreements, intermediaries, evidence, and task logic in addition to smart contracts.

Sources: [Trusted off-chain DvP](sources/pages/platform/using-the-platform/recipes/dvp/off-chain-trusted/index.md) · [Supervised off-chain DvP](sources/pages/platform/using-the-platform/recipes/dvp/off-chain-supervised/index.md)

## Canton-native interoperability

Canton is a protocol-level interoperability model, not a connector-mediated EVM bridge.

### Topology

- A **participant node** hosts parties and DAML applications, maintains the contracts visible to them, and signs/submits on their behalf.
- A **private synchronizer** orders and routes confidential transactions among a controlled set of participants.
- One participant can connect to multiple private synchronizers and, subject to topology constraints, a Global Synchronizer.
- The **Global Synchronizer** is a decentralized domain operated by Super Validators and acts as a reference/bridge between private synchronizers.

The documentation says the Global Synchronizer enables cross-domain transactions that are atomic, consistent, and verifiable while preserving privacy. This atomicity is supplied by Canton’s transaction and synchronization protocol, not by observing one finalized EVM event and later submitting an unrelated EVM transaction.

Sources: [Canton overview and core concepts](sources/pages/platform/chain-infrastructure/cantonnodes/overview/index.md) · [Global Synchronizer](sources/pages/platform/chain-infrastructure/cantonnodes/global-synchronizer/index.md) · [Private Synchronizer](sources/pages/platform/chain-infrastructure/cantonnodes/private-synchronizer/index.md)

[![Official Canton topologies on Kaleido](sources/assets/docs.kaleido.io/platform/assets/images/canton-topologies-b3c54d11f4804a6dffe63a94167a1b6b.png)](sources/assets/docs.kaleido.io/platform/assets/images/canton-topologies-b3c54d11f4804a6dffe63a94167a1b6b.png)

*Official participant, Global Synchronizer, private synchronizer, and remote-participant topologies. [Source page](sources/pages/platform/chain-infrastructure/cantonnodes/overview/index.md).*

### Kaleido deployment boundary

Kaleido can provision participant infrastructure that connects to Global Synchronizer DevNet, TestNet, or MainNet and can create private/sandbox synchronizer topologies. Global connectivity requires an allow-listed static public IP and an onboarding/network configuration. Canton Coin controls traffic on Global Synchronizer networks.

The archived docs explicitly say Kaleido does not provision Global Synchronizer **Super Validator** nodes. Those networks and their governance are managed by the Global Synchronizer Foundation and its validator providers. For private synchronizers, participating organizations control synchronizer nodes, governance, connectivity, and signing-key placement.

Sources: [Global Synchronizer connection requirements](sources/pages/platform/chain-infrastructure/cantonnodes/global-synchronizer/index.md) · [Canton topologies on Kaleido](sources/pages/platform/chain-infrastructure/cantonnodes/overview/index.md#using-canton-on-kaleido) · [Private Synchronizer ownership](sources/pages/platform/chain-infrastructure/cantonnodes/private-synchronizer/index.md)

## Asset Manager cross-chain views

Asset Manager’s data model represents assets, pools, addresses, fragments, balances, and transfers across one or many chains. Source-specific indexers translate native events into this common model:

```text
EVM / Canton / other source events
  → connector stream
  → indexer / event processor
  → Asset Manager bulk upsert
  → normalized assets, pools, fragments, transfers
  → cross-chain query and reporting
```

The Canton indexing recipe, for example, maps parties to addresses, contract instances to fragments, creates/archives to transfers, and token identifiers to assets and pools. Similar normalization allows applications to query holdings without directly joining each ledger’s native event model.

Activities add a stateful business-process view over multiple event sources. Omnibus wallet pools can also represent value distributed across chains/DLTs.

These are **projections**. The source ledger remains the source of truth, and an indexer lag, decoding bug, finality choice, or replay can make the off-chain view temporarily or permanently wrong until repaired. A cross-chain balance view must never be presented as proof that an atomic bridge transfer completed.

Sources: [Tokenization data and query model](sources/pages/platform/digital-assets/tokenization/overview/index.md) · [Asset indexing](sources/pages/platform/digital-assets/tokenization/indexing/index.md) · [Canton indexing recipe](sources/pages/platform/using-the-platform/recipes/indexing/canton-indexing/index.md) · [Omnibus multi-chain pools](sources/pages/platform/digital-assets/custody/omnibuswallets/index.md)

## Cross-chain versus FireFly v1 cross-organization exchange

Original FireFly v1 supports secure data exchange among organizations:

```text
organization A Private Data Manager
  → end-to-end encryption
  → Kaleido-hosted Apache Kafka backbone
     or point-to-point mutual-TLS HTTPS
  → organization B Private Data Manager
```

FireFly privacy groups correlate ordered on-chain pins with off-chain messages and data. Separate organizations can run instances in different cloud or on-premise locations and still exchange data.

That is **cross-organization data transport**, not automatically cross-chain asset interoperability:

- Kafka carries encrypted private payloads, not a cross-chain consensus proof.
- HTTPS connects Private Data Managers, not two ledgers.
- Privacy-group ordering can coordinate on-chain and off-chain facts for one multiparty process, but it does not mint, burn, lock, or atomically transfer an asset on another chain.

FireFly v1 data exchange can be one component of a bridge protocol, but the protocol and its settlement/trust rules must still be supplied separately.

Sources: [FireFly v1 Private Data Manager](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/privatedatamanager/privatedata/index.md) · [FireFly v1 data orchestration and privacy groups](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/privatedatamanager/dataorchestration/index.md) · [FireFly v1 overview](sources/pages/platform/web3-middleware/hyperledger-firefly-v1/firefly-v1-overview/index.md)

The earlier BaaS generation supports several protocol families—Enterprise
Ethereum, Fabric, and Corda—and Kafka-backed App2App/Document exchange.
Multi-protocol provisioning is not itself a cross-chain bridge. A BaaS
application still needs an explicit settlement, relay, proof, or trusted
coordination protocol between ledgers. [BaaS multi-protocol
support](sources/pages/baas/kaleido-platform/protocol/multi-protocol-support/index.md) ·
[Managed BaaS](managed-baas.md)

## Architecture decision guide

| Requirement | Start with | Add explicitly |
|---|---|---|
| Trigger an action on B after finalized activity on A | Connector event stream + transaction dispatch/workflow | Confirmation policy, deterministic idempotency, failure/compensation states |
| Operate an enterprise trusted bridge | Workflow-composed connectors + Asset Manager Activity | Relayer trust policy, approvals, reconciliation, supply invariant, key segregation |
| Exchange assets across independent ledgers without trusting one relayer | HTLC DvP where asset/ledger capabilities fit | Audited contracts, compatible escrow, correct timelocks, monitoring and recovery |
| Coordinate DAML contracts across Canton domains | Canton participant connected through appropriate synchronizers | Governance, onboarding, traffic funding, party/key and privacy design |
| Query holdings across EVM and Canton | Connector indexers + Asset Manager | Finality-aware indexing, normalized identities, reconciliation |
| Correlate on-chain state with private inter-enterprise data | FireFly v1 multiparty data exchange if that generation is intentionally used | Clear separation from current connector workflows and from cross-chain settlement claims |

## Console paths

| Task | Console route |
|---|---|
| Create connectors for multiple chains | Repeat **Create Web3 Middleware** → **FireFly v2 connectors** for each chain/ecosystem, then compose the deployed connector subflows in a custom workflow |
| Define event-driven automation | Connector/Workflow Engine stream API → source factory → `transaction_dispatch` or handler processor |
| Inspect a cross-chain workflow | Web3 Middleware stack → **Transactions** → transaction overview and subflows |
| Connect a Canton participant globally | Create Canton Chain Infrastructure → validator network type **Global** → DevNet/TestNet/MainNet → remote Super Validator |
| Create a private Canton topology | Create Canton Chain Infrastructure → synchronizer network → local or remote → synchronizer and participant nodes |
| Configure cross-chain asset projection | Asset Manager → listeners/indexing Tasks and data-model query surfaces |
| Follow HTLC guidance | Local documentation → DvP → **Multi-chain** recipe; deploy the appropriate contract/API per ledger |

Sources: [Getting started with connectors](sources/pages/platform/web3-middleware/firefly-v2-connectors/getting-started-with-connectors/index.md) · [Workflow troubleshooting](sources/pages/platform/web3-middleware/workflowengine/troubleshooting/index.md) · [Canton Global Synchronizer setup](sources/pages/platform/chain-infrastructure/cantonnodes/global-synchronizer/index.md) · [Private Canton setup](sources/pages/platform/chain-infrastructure/cantonnodes/private-synchronizer/index.md) · [Multi-chain DvP](sources/pages/platform/using-the-platform/recipes/dvp/multi-chain/index.md)

## Knowledge-graph relationships

```text
Workflow --INVOKES_SUBFLOW_IN--> ConnectorA
Workflow --INVOKES_SUBFLOW_IN--> ConnectorB
ConnectorA --EMITS--> ChainAEvent
TransactionDispatch --MAPS--> ChainAEvent
TransactionDispatch --CREATES--> ChainBWorkflowTransaction

TrustedBridge --OBSERVES--> ChainA
TrustedBridge --OBSERVES--> ChainB
Activity --AGGREGATES--> ChainAObservation
Activity --AGGREGATES--> ChainBObservation
SituationEvaluator --INVOKES_IDEMPOTENTLY--> BridgeTask

HTLCTrade --HAS_LEG_ON--> LedgerA
HTLCTrade --HAS_LEG_ON--> LedgerB
HTLCTrade --COORDINATED_BY--> Hashlock
HTLCTrade --BOUNDED_BY--> Timelock

CantonParticipant --CONNECTS_TO--> PrivateSynchronizer
CantonParticipant --CONNECTS_TO--> GlobalSynchronizer
GlobalSynchronizer --BRIDGES--> PrivateSynchronizer

Indexer --PROJECTS--> LedgerState
Indexer --WRITES--> AssetManagerDataModel
AssetManagerDataModel --EXPOSES--> CrossChainView

FireFlyV1PrivateDataManager --EXCHANGES_WITH--> RemoteOrganization
FireFlyV1PrivateDataManager --USES_TRANSPORT--> HostedKafka | MutualTLSHTTPS
CrossOrganizationExchange --IS_NOT_EQUIVALENT_TO--> CrossChainSettlement
```

## Evidence cautions

- “Cross-chain workflow” in the connector overview is a composition capability, not a claim of trustless or atomic bridging.
- A source event is delivered at least once; every event-to-transaction mapping needs a deterministic idempotency key.
- Independent chains do not commit simultaneously. HTLC atomicity is conditional on correct locks, secrets, staggered deadlines, liveness, and the stated assumptions.
- A confirmed transaction can still represent a contract-level failure; confirmation, receipt status, and business outcome must be modeled separately.
- Canton cross-domain atomicity is native to Canton’s protocol and topology. Do not generalize it to arbitrary EVM/Bitcoin connector composition.
- The Global Synchronizer is externally governed; Kaleido provisions connecting participant infrastructure, not Global Super Validators.
- Asset Manager provides normalized cross-chain views, not consensus proofs.
- FireFly v1 hosted Kafka is encrypted private-data transport, while the current Kafka Connector is a producer-only event destination. Neither fact alone makes Kafka a blockchain bridge.

## Related reading

- [Connectors and transactions](connectors-and-transactions.md)
- [Events and integrations](events-and-integrations.md)
- [Workflow and ordering](workflow-and-ordering.md)
- [FireFly v2 deep dive](firefly-v2-deep-dive.md)
- [Managed BaaS](managed-baas.md)
- [Home](README.md)
