---
title: "Subflows and sequence"
source: https://docs.kaleido.io/platform/web3-middleware/workflowengine/subflows
scraped_at: 2026-07-23T15:56:09.718Z
---

# Subflows and sequence

[![Subflows](../../../../../assets/docs.kaleido.io/platform/assets/images/workflow_engine_subflows-a8b2d3e757099272a1d08f54fd046d9e.png)](https://docs.kaleido.io/platform/images/workflow_engine_subflows.png/)

Subflows are a powerful construct in the workflow engine, that allow re-use of a set of packaged logic across many separate workflows.

## API and connector flows[​](./index.md#api-and-connector-flows "Direct link to API and connector flows")

A common usage of subflows is blockchain transaction submission logic. Often it makes sense to split your workflows into two categories:

- Connector flows

Contain subflow operations such as `submit` or `query` that are specific to the blockchain, but not specific to a particular smart contract interface
- API flows

Contain separate operations for each of the functions of a particular smart contract. Might be generated automatically from the smart contract interface definition (such as an Ethereum ABI, or Solana Borsh definition)

## Admission subflows[​](./index.md#admission-subflows "Direct link to Admission subflows")

It is important to give the API consumers of workflows feedback if they submit invalid data for a transaction.

For this purpose a workflow can define an admission subflow in an `asynchronous` operation, which will be run in-line with the API submission of the transaction.

For connector flows the common functions performed in an admission subflow are:

- Validating the input data against the smart contract, token, or SDK interface of the blockchain
- Resolving any keys that need to be used, including obtaining the ecosystem specific identifiers for those keys. These likely will become the sequence identifiers for sequenced subflows run later.

## Sequenced subflows[​](./index.md#sequenced-subflows "Direct link to Sequenced subflows")

The workflow engine allows you, when invoking a subflow, to specify a `sequenceMap` that selects a `sequence` for your transaction to run in for the scope of that subflow.

This allows you to specify an ordering context in the workflow engine, and give context-aware information to your handlers to evaluate.

Most blockchain technologies require the submitter of transactions to determine the ordering context for how those transactions will run on the blockchain.

There are two primary models in the Web3 technology space:

- Account model

You maintain a sequence number, a number used once, or "nonce" that determines the order of the transaction in your own queue as the Externally Owned Account (EOA) owner. When submitting many transactions to the blockchain, you are responsible for tracking the allocation of these numbers "off-chain" as part of your wallet function.
- Unspent Transaction Output (UTXO) model

The states (or coins) in the blockchain are unique and unmodifiable. To know how much balance you have you must add up the value of all the coins that exist. To construct, order, and logically parallelize transactions you must allocate states to transactions. New states pop out of transactions to be used in future transactions.

To stream transactions to a blockchain with any kind of speed, both of these models require you to perform processing in the context of all transactions you are trying to submit to the blockchain (rather than just a single transaction).

## Queue reducers[​](./index.md#queue-reducers "Direct link to Queue reducers")

Transactions in-flight on a sequence might be processing in different stages, and might individually have complex and large state. Passing the state from every transaction, to the evaluation of every stage on every transaction, would be inefficient.

So the workflow engine allows you to define a `queueReduce` function that looks ahead of the given transaction to all in-flight transactions ordered ahead of it, and extract minimal information that it needs.

This reducer function is defined in two parts:

- `initializer` - a JSONata map that runs against the `state`, `transaction` and `constants` of the current transaction, to build a starting point for the reducer function
- `reducer` - a JSONata map that runs individually for each transaction *ahead* of the current transaction in-flight on the sequence, with the `state`, `transaction` and `constants` of that transaction, in addition to an `accumulator` object which is the result of the last function that run

This allows you to solve problems like:

- Account model: Determining if sequence numbers have been assigned to all transactions ahead of you in the queue, so you know what the next sequence number should be (or if you need to query that from the blockchain itself)
- UTXO model: Determining which states/coins have been locked by transactions ahead of you in the queue, so you can exclude them from your coin selection algorithm
