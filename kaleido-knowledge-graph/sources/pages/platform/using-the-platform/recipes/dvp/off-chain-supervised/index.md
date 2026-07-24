---
title: "Off-chain (supervised)"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/dvp/off-chain-supervised
scraped_at: 2026-07-23T15:54:35.520Z
---

# Off-chain (supervised)

Some assets are not part of a digital ledger, and transacting parties rely on third parties to enable trust

![off-chain-supervised](../../../../../../assets/docs.kaleido.io/platform/assets/images/off-chain-supervised-2bda210b1f9beef34af8ecbf210fefff.png)

## Overview[​](./index.md#overview "Direct link to Overview")

Similar to the "trusted" variant on the previous page, this DvP includes an off-chain or "real world" process as a part of the trade. However, the transacting parties either do not have a sufficient level of trust in each other, or are required (by policy or regulation) to delegate that trust via external parties.

The third parties in this flow may vary, but are frequently some form of:

- **intermediaries** - third parties that hold assets during the course of a trade
- **notaries** - third parties that validate the statements of the transacting parties in the trade

## Representative flow[​](./index.md#representative-flow "Direct link to Representative flow")

This flow is identical to the [trusted](../off-chain-trusted/index.md) variant, with the exception of how the off-chain portion is handled. Some common examples:

- Instead of transferring the off-chain items directly between parties, they are transferred to an **intermediary**, such as a settlement bank. This provides a form of locking that is identical to that provided by escrow contracts for the on-chain assets.
- Leveraging different methods of locking assets on both the on- and off-chain portions of the trade means that more flexible choices can be made about the order in which assets may move (subject to the same atomicity constraints described in the [multi-chain](../multi-chain/index.md) flow).
- Third parties may or may not interact directly with the ledger - **notaries** may sign transactions directly to validate actions in the system, or may provide more "traditional" attestations that can be incorporated into the trade by the transacting parties.

## Example[​](./index.md#example "Direct link to Example")

Similar to the previous example, to achieve this variant of DvP, the on-chain handling from the [single chain](../single-chain/index.md) or [multi-chain](../multi-chain/index.md) examples can be combined with [activity handling](../../activity-handling/index.md) to track the off-chain portion.
