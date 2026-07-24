---
title: "Workflow engine"
source: https://docs.kaleido.io/platform/web3-middleware/workflowengine
scraped_at: 2026-07-23T16:11:04.490Z
---

# Workflow engine

The Kaleido workflow engine allows Web3 transactions and events to be combined with policy decisions, custom code, system integration, and human workflow into rich automated workflows.

[![overview](../../../../assets/docs.kaleido.io/platform/assets/images/workflow_engine_high_level-86c814a2e6ed16d3fa3d64120bbb2466.png)](https://docs.kaleido.io/platform/images/workflow_engine_high_level.png/)

## Outbound flows[​](./index.md#outbound-flows "Direct link to Outbound flows")

The workflow engine is optimized for submitting transactions to blockchains.

Your applications can reliably stream transactions into the workflow engine, where they are queued, tracked, and submitted with exactly once delivery to the blockchain/DLT.

### Transaction submission[​](./index.md#transaction-submission "Direct link to Transaction submission")

Submitting a transaction to a blockchain or DLT usually requires a number of steps:

- Validating the input data
- Resolving the key, or keys, to use
- Determining the sequence, or selecting and earmarking UTXO states
- Estimating and fueling the transaction with a gas token
- Building a signable transaction payload
- Signing the transaction
- Submitting the transaction to the blockchain
- Tracking / resubmitting the transaction until finalization is achieved

The workflow engine manages the ordering and coordination of these steps, for resilient, efficient, and auditable submission of your blockchain transactions.

Every Web3 technology has a different implementation and ordering of these steps. Different signing algorithms, different approaches to state and sequence management, and different transaction finalization systems.

So each Kaleido connector comes with a pre-built and tunable [subflow](./subflows/index.md) for the workflow engine, which orchestrates the low-level steps needed for submission to that Web3 ecosystem.

[![EVM connector flow example](../../../../assets/docs.kaleido.io/platform/assets/images/evm_connector_flow_example-31a38949d1b141f4d1d3f7d8c73427d9.png)](https://docs.kaleido.io/platform/images/evm_connector_flow_example.png/)

### End-to-end flows[​](./index.md#end-to-end-flows "Direct link to End-to-end flows")

Business requirements then often require additional steps to be coupled to these flows:

- 4-eyes approval processes
- Know your Customer (KYC) checks on participants
- Anti Money Laundering (AML) check
- Know Your Transaction (KYT) checks, including the Travel Rule
- Data enrichment / hash pinning / correlation
- Exception processing
- Liquidity Savings Mechanisms (LSM)

Some of these steps might be implemented as straight through processing, but others might require delaying transactions for long periods of time - minutes or hours.

The Kaleido workflow engine improves on previous generations of Web3 Middleware by allowing these asynchronous process steps to be orchestrated into the same transaction workflow and audit.

### Policy engine[​](./index.md#policy-engine "Direct link to Policy engine")

The Kaleido Custody product provides a policy engine, which integrates policy orchestration and enforcement into your workflows.

The policy engine gathers signed approvals and evidence from humans and systems, to be included in your audit records. Workflow policy can combined with strict policy enforcement in the key management layer (with hot, warm and cold wallets).

[![Kaleido Policy Engine](../../../../assets/docs.kaleido.io/platform/assets/images/policy_engine_high_level-356ca47465dd3aa54caa9c446e01a499.png)](https://docs.kaleido.io/platform/images/policy_engine_high_level.png/)

[Learn more about the policy engine](../../digital-assets/tokenization/automation/policies/index.md)

## Inbound flows[​](./index.md#inbound-flows "Direct link to Inbound flows")

Blockchains are natively asynchronous systems, and require your applications to be built in an event-driven way.

Multiple parties write to the blockchain, and workflows on the blockchain often include event-driven actions by multiple parties as part of an end-to-end business transaction.

So as well as transactions flowing from your applications and users down to the blockchain, you will need to listen to events from the blockchain and perform event-driven processing and indexing.

The most common inbound activities are:

1. Event-driven workflow
- Something happened on the blockchain, which means you need to trigger an action
- Your action might require core-system integration and another on-chain action in the same or different blockchain
2. Transaction confirmation
- It is not recommended to wait for blockchain transactions to be submitted in your application
- Instead you should submit your transactions, and then receive the completion event asynchronously through listening for an event
3. Indexing
- Listening to the events in the order they come from the blockchain, and building a rich-query data model
- See [Indexing](../../digital-assets/tokenization/indexing/index.md)
4. Inbound value flows
- When a blockchain event represents an attempt to transfer tokenized value to you, that you will manage
- May require sweeping into an omnibus account structure, as well as KYC/KYT checks

### Application integration[​](./index.md#application-integration "Direct link to Application integration")

We encourage using the workflow engine to orchestrate your own application logic into your inbound and outbound flows.

There are multiple ways for you to plug in your logic:

1. Use the full Kaleido Workflow Engine SDK to connect to the workflow engine from your application
- Gives full access to all features of the workflow engine programming model.
2. Embed a [Task](../../digital-assets/tokenization/automation/tasks/index.md) into your workflow
- The task is called synchronously as part of your flow - great for calling out to a remote HTTP API
3. Integrate your system via the Policy Manager
- Provides an interface optimized collecting signed evidence and approvals from external systems
