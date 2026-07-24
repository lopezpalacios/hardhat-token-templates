---
title: "Delivery vs. payment"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/dvp/overview
scraped_at: 2026-07-23T15:54:36.984Z
---

# Delivery vs. payment

Synchronize the exchange of multiple assets in an atomic transaction flow.

## Overview[​](./index.md#overview "Direct link to Overview")

Delivery vs. payment (DvP) is a family of settlement processes that require simultaneous receipt of all items by the parties involved in the transaction. Frequently this takes the form of currency being used to pay for financial securities or physical goods, wherein the payment should be received by the seller at the same time that the purchased items are received by the buyer. Many variants exist, and occasionally the terms "payment vs. payment" and "delivery vs. delivery" may be used, depending on the nature of the assets involved.

In all cases, "simultaneous receipt" is the key factor and design goal.

In practicality, most DvP settlements today are not truly simultaneous, but are protected by a combination of trust and agreements between the parties to ensure that the transaction happens either completely, or not at all.

Blockchain technology and digital assets are uniquely positioned to enable true atomic settlement, and thus these processes are an excellent candidate for web3-enabled solutions. This section details the various ways that solutions built on the Kaleido platform can help to orchestrate and secure all of the different variants of delivery vs. payment.

## Variants[​](./index.md#variants "Direct link to Variants")

- [Single chain](../single-chain/index.md): All assets are digital and reside on a single ledger
- [Multi-chain](../multi-chain/index.md): All assets are digital and are spread across two or more ledgers
- [Off-chain (trusted)](../off-chain-trusted/index.md): Some assets are not part of a digital ledger, but all parties have contractually established mutual trust
- [Off-chain (supervised)](../off-chain-supervised/index.md): Some assets are not part of a digital ledger, and transacting parties rely on third parties to enable trust
