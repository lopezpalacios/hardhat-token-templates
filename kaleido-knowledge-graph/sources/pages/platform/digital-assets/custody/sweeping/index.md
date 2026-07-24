---
title: "Sweeping"
source: https://docs.kaleido.io/platform/digital-assets/custody/sweeping
scraped_at: 2026-07-23T16:09:17.876Z
---

# Sweeping

Inbound value flows require multiple steps to audit, verify and deliver assets into long term storage accounts for management.

One primary flow is "sweeping", where per-customer, or per-transaction, accounts/tags are used to receive deposits of assets into an omnibus wallet structure.

![Omnibus wallets](../../../../../assets/docs.kaleido.io/platform/assets/images/custody_sweeper_tasks-349be847a9ae60816d0938aac3d3e975.png)

Kaleido provides an advanced [Workflow Engine](../../../web3-middleware/workflowengine/index.md) as well as low-code [Tasks](../../tokenization/automation/tasks/index.md) to build the logic needed for sweeping function.

In this article we describe the common pattern of sweeping, which is a combination of chained tasks when performed at scale.

## Event stream[​](./index.md#event-stream "Direct link to Event stream")

Blockchain transfer events are detected via event streams, which drive a detection flow.

The detection flow queries the [data model](../../tokenization/datamodel/index.md) to determine if the transfer matches a deposit account that is associated with a virtual account of a customer/investor.

## Virtual account ledger[​](./index.md#virtual-account-ledger "Direct link to Virtual account ledger")

Once matching is performed each inbound-transfer results in creation of

- A transfer that increments a logical balance of the account
- A `fragment` in the virtual account ledger, which is grouped into a `reserve` against the total balance

This allows tracking of the available balance, separate to the logical balance, as well as tracking the individual unit of value of the inbound value flow with an identifier that ties it back to the blockchain transaction.

## Confirmation flow[​](./index.md#confirmation-flow "Direct link to Confirmation flow")

For each `fragment` a separate workflow is then dispatched, which tracks the value until it can be processed safely:

- Collecting the blockchain confirmations required for finality
- Performing any checks, such as Travel Rule integrations, KYT/KYC/AML checks - which can include core system integrations

This might result in the inbound value flow being abandoned, for example due to a re-org in the head of the blockchain.

It might result in the inbound value being quarantined for an extended period of time, for an exception process.

## Sweeper flow[​](./index.md#sweeper-flow "Direct link to Sweeper flow")

Once inbound value becomes confirmed, this is a good trigger point for triggering the sweeper flow.

However, the sweeper flow might have additional triggers. Such as a regular interval.

The sweeper flow queries for inbound value flows (each is a `fragment`) that are confirmed and ready for sweeping.

## Sweeper policy[​](./index.md#sweeper-policy "Direct link to Sweeper policy")

Logic might not perform sweeping immediately. Instead policy on when to perform transactions can depend on the state of the gas economy of the network, the amount of time the value has been waiting for sweeping, and the amount of value that has accrued in the deposit account.

This policy can be encoded in the Kaleido policy management framework, and versioned accordingly. Including enrichment from various sources via the workflow engine.

## Sweep transactions[​](./index.md#sweep-transactions "Direct link to Sweep transactions")

Once sweeping transactions are determined as necessary by the sweeper flow, the state of the fragments are updated again to mark that they have been grouped for sweeping, and the blockchain transactions to perform the sweeping are initiated and tracked to completion.
