---
title: "Canton connector"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/canton
scraped_at: 2026-07-23T16:10:05.389Z
---

# Canton connector

The Canton connector enables applications to interact with Canton networks, including the [Canton Network](https://www.canton.network/) backed by the [Global Synchronizer](https://www.canton.network/global-synchronizer), through HTTP APIs with JSON payloads and event streams. Applications can use it to submit transactions, query ledger state, and stream contract events.

To create a Canton connector against your participant node, see [Creating a Canton connector](./creating-a-connector/index.md).

## What is Canton?[​](./index.md#what-is-canton "Direct link to What is Canton?")

[Canton](https://docs.canton.network/) is a privacy-enabled distributed ledger that is programmable through DAML smart contracts.

Unlike blockchain protocols that operate with a single shared ledger that all participants can see and validate, Canton uses a distributed model:

- Each participant has its own ledger and data, managed on a node it trusts.
- Transaction synchronization across participants is coordinated by a mutually trusted synchronizer.
- A Canton network can use a centralized synchronizer operated by a single entity, or a decentralized synchronizer made up of multiple sequencer nodes running BFT consensus among them.
- Each participant node can connect to one or more Canton networks via synchronizers.

This model enables:

- **Privacy by design** — Transactions are visible only to their stakeholders. Multi-party workflows can involve selective disclosure without revealing details to uninvolved parties.
- **Deterministic finality** — Transactions are final once synchronized and committed to the local ledger of a participant. Once committed, they cannot be reversed.
- **DAML smart contracts** — Smart contracts are written in [DAML](https://docs.daml.com/daml/reference/index.html), a functional language designed for distributed ledgers with strong typing, formal verification, and built-in privacy guarantees.
- **Active Contract Set (ACS)** — Each participant maintains its own set of active contracts, updated in real time as transactions occur.
- **UTXO-like model** - Individual contracts are immutable in the sense that an active contract can not be changed. You can only change the active contract set by creating a new contract, or archiving an old one.

## What the Canton connector does[​](./index.md#what-the-canton-connector-does "Direct link to What the Canton connector does")

The Canton connector operator acts as a provider for the Kaleido workflow engine, providing event sources, and transaction handlers:

- **[DAR file processing](./apis/index.md#standard-api-generic-protocol-level-operations)** — Parse DAML archives (DAR files) and extract template metadata from DAML-LF bytecode
- **[API generation](../connector-architecture/apis/index.md#generated-apis)** — Auto-generate REST endpoints from DAML templates with type-safe schemas for each contract and choice
- **[Transaction submission](./flows/index.md#direct-submission-flow)** — Create contracts and exercise choices asynchronously with automatic correlation to completion events. The connector supports multiple commands in one atomic transaction, direct submissions for locally hosted parties, and interactive submissions signed by external parties through the prepare-sign-execute flow.
- **[Contract queries](./flows/index.md#query-flow)** — Query active contracts directly from Canton's StateService with optional point-in-time snapshots
- **[Event streaming](../connector-architecture/streams/index.md)** — Real-time Canton ledger updates via gRPC `GetUpdates` stream with filtering by party and template

The API generation, state management, and transaction orchestration is provided by the [Workflow Engine](../../workflowengine/index.md) of the Kaleido platform. This allows the transaction ordering, submission, confirmation tracking, synchronous/asynchronous signing, and event checkpointing to be handled consistently across all the connectors on the platform.

> In Canton, remember that your local participant node is your private ledger, and stores of your private data. The connector does not replace the role, or reduce importance of maintaining your participant node reliably.

## Canton connector programming concepts[​](./index.md#canton-connector-programming-concepts "Direct link to Canton connector programming concepts")

Canton's programming model is based on DAML (Digital Asset Modeling Language). The Kaleido Canton connector supports the native DAML and Canton constructs exposed by participant nodes.

| Concept | What it is |
| --- | --- |
| DAR (DAML Archive) | A package file containing compiled DAML smart contracts |
| Template | A DAML contract type. A template defines both data, through fields, and behavior, through choices |
| Choice | An action that can be exercised on an existing contract instance, defined as part of the contract template. Choices specify who is authorized to exercise them (controllers), what logic runs, and whether the original contract is archived by the transaction (consuming) or kept active (non-consuming). They can create new contracts and return values. Loosely analogous to a `function` or `method` on an object. |
| Party | An entity, such as a user, organization, or automated service, that can create and act on contracts. Parties can be managed within your participant node and share the key of that node (backed by Kaleido KMS). Or parties can be external and use the Kaleido KMS directly with individual keys for each party |
| Contract | A unique ledger state created from a template. Loosely analogous to an Unspent Transaction Output (UTXO) or "state" on other blockchains. |
| Active Contract Set (ACS) | The set of contracts that are currently active, meaning they have not been archived. Loosely analogous to "unspent" outputs/states on other blockchains |

## Transaction Spec[​](./index.md#transaction-spec "Direct link to Transaction Spec")

Every Canton connector transaction builds up and submits a [Transaction Specification](./reference/transactionspec/index.md), which once complete fully describes all information needed to submit the transaction to your participant node.

The Transaction Specification contains `actAs` parties, an ordered list of `CreateCommand` and `ExerciseCommand` entries, and optional fields for `readAs`, `synchronizerId`, `disclosedContracts`, and DAR `metadata`. When you use a generated API, the connector constructs the spec automatically—you provide only `actAs` and the template-specific arguments.

Which pattern you use depends on your target [workflow](../../workflowengine/flowmodel/index.md): an out-of-the-box flow, or one you [develop yourself](../../workflowengine/index.md#application-integration).

- **Caller-built transactions** — The API caller supplies a complete transaction spec and the workflow submits it. Connector-generated APIs build the spec from your `actAs` parties and template arguments.
- **Workflow-built transactions** — The flow assembles the spec by selecting indexed contracts that satisfy a logical operation.

A common example of workflow-built transactions is a value transfer backed by UTXO-like contract states that carry an amount and an owner (for example, token "coins"). The workflow performs coin selection to gather enough inputs, then builds a transaction spec whose commands authorize spending those coins on the Canton network.

### Direct and interactive submission[​](./index.md#direct-and-interactive-submission "Direct link to Direct and interactive submission")

The Canton connector supports two submission modes that determine how transactions are authorized and signed:

- **Direct submission** — The participant node signs on behalf of the submitting party using its own key. Use this when all `actAs` parties are locally hosted on the participant. You provide `actAs` and `arguments`, and the participant handles signing internally. Managing parties like this simplifies the connector flow by delegating the majority of processing to the participant node. Note that in this mode, multiple parties are secured by the same key.
- **Interactive submission** — The transaction is prepared by the participant node, then signed externally by keys held in the platform's Key Manager (Kaleido KMS), before being submitted to the participant node. Use this when `actAs` includes externally managed parties — parties whose signing keys live outside the participant node. The flow is: prepare → sign externally → execute.

The distinction maps directly to how parties are managed:

- Parties managed **within** your participant node share its signing key → use **direct** submission.
- Parties managed **externally** each with their individual keys → use **interactive** submission.

When generating an API from a DAR, the `signingMode` parameter selects which flow the generated endpoints bind to. See [Flows](./apis/index.md#signing-modes-direct-vs-interactive) for stage-by-stage flow diagrams, and [External signing](./external-signing/index.md) for onboarding requirements and supported key specifications.

### Disclosed contracts[​](./index.md#disclosed-contracts "Direct link to Disclosed contracts")

Canton's privacy model means a party only sees contracts where it is a stakeholder, such as a signatory or observer. Some workflows still need a party to exercise a choice that depends on a contract it has not previously observed.

For example, in a [CIP-56 token](https://github.com/hyperledger-labs/splice/blob/main/token-standard/) workflow, a token holder may need to use a registry-owned `TransferFactory` contract to transfer a `Holding`. The token holder might not be a stakeholder on that `TransferFactory`, so the contract is not part of the holder's participant view.

It would have been impossible for the token holder to be a stakeholder in the transaction when the factory was created. In the Canton privacy model, this would have required every possible token holder to be known up-front at the time the factory was created.

The `disclosedContracts` field solves this by allowing the submitter to include the contract data needed by the DAML engine for that transaction. Each disclosed contract includes a `createdEventBlob`: a base64-encoded serialized contract payload that proves the contract's creation and lets the participant reconstruct it for command interpretation. The blob is typically obtained from an off-ledger channel, such as a registry API.

See [`DisclosedContractInput`](./reference/transactionspec/index.md#disclosedcontractinput) for the full field reference.

## Idempotency[​](./index.md#idempotency "Direct link to Idempotency")

Every submission accepts an optional `idempotencyKey`. Submitting the same key twice returns `409 Conflict`, preventing duplicate transactions. It is important you always use a business-specific idempotency key to identify your transactions, like `"invoice-2026-001"` to ensure exactly-once execution.

See [Idempotency keys](../connector-architecture/transactions/index.md#idempotency-keys) for more details.
