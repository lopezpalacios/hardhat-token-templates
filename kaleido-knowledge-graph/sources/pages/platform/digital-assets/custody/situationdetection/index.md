---
title: "Situation detection"
source: https://docs.kaleido.io/platform/digital-assets/custody/situationdetection
scraped_at: 2026-07-23T15:53:45.632Z
---

# Situation detection

The Asset Management Service provides the orchestration engine required to detect complex scenarios, beyond simple indexing.

There are cases where multiple on-chain and off-chain events and actions, are required across multiple parties in a decentralized system, to complete a business transaction.

A few illustrative examples are are follows:

### Bridging and Interoperability[​](./index.md#bridging-and-interoperability "Direct link to Bridging and Interoperability")

Running a *trusted bridge* between two blockchains where it is critical to:

- Reliably detect events from each blockchain, using different rules on finality and confirmations
- Reliably coordinate off-chain policy decisions, checks and balances, and business logic
- Execute off-chain actions exactly once
- Trigger blockchain transactions reliably to progress bridging data flows according to a protocol

### Multi-party workflow[​](./index.md#multi-party-workflow "Direct link to Multi-party workflow")

Many decentralized solutions require multiple actors to perform multiple blockchain transactions in the correct sequence, in order to achieve immediate digital settlement of a blockchain backed transaction.

- The processing involved in each of these steps might include data and confirmation that is outside of the blockchain.
- Steps might need to be performed within certain time windows, with different transaction keys
- Multiple signatures might need to be collected off-chain, or on-chain, to complete individual steps

### On-chain / off-chain data coordination and privacy[​](./index.md#on-chain--off-chain-data-coordination-and-privacy "Direct link to On-chain / off-chain data coordination and privacy")

The reality in most enterprise decentralized solutions is that much of the data required to perform a business transaction exists off of the immutable shared ledger of the blockchain.

It is common to use a `hash` or `content reference` to refer to these data from blockchain transactions, and within signatures, without writing the data to the blockchain directly.

- Much of this data will never leave the core systems of individual enterprises established as the cores systems of record over many decades
- There are technologies such as Hyperledger FireFly Messages that help coordinate the transfer and hash pinning of these data
- There are privacy patterns such as Confidential UTXO, and Zero-Knowledge Proofs (ZKP) that allow the masking of almost all data from the blockchain, while retaining the blockchain as the source of truth for enforcement of complex logic

In these cases the storage, management, and multi-party flow of confidential data off-chain is as critical to the operation of the decentralized system. As much so as the on-chain execution of logic and state machine within the smart contract, as business transactions cannot complete without both on-chain and off-chain data being processed.

## Workflow Engine[​](./index.md#workflow-engine "Direct link to Workflow Engine")

The Asset Manager Service provides constructs to allow multiple different sources of events to be coordinated together within an orchestration engine.

[![Situation detection using activities](../../../../../assets/docs.kaleido.io/platform/assets/images/situation_detection-61e94911221c7b36e3fd40deb078e4fa.jpg)](https://docs.kaleido.io/platform/images/situation_detection.jpg/)

> See [Activities](../../tokenization/reference/events-activities/activity/index.md) for more information
