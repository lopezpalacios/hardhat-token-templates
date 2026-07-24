---
title: "Off-chain (trusted)"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/dvp/off-chain-trusted
scraped_at: 2026-07-23T15:54:35.513Z
---

# Off-chain (trusted)

Some assets are not part of a digital ledger, but all parties have contractually established mutual trust

![off-chain-trusted](../../../../../../assets/docs.kaleido.io/platform/assets/images/off-chain-trusted-3e3d503c889345727beacf9cab2abffc.png)

## Overview[​](./index.md#overview "Direct link to Overview")

In this variant of DvP, an off-chain or "real world" process is also a part of the trade. This includes physical delivery of goods or digital delivery of items not backed by a programmable ledger.

The "trusted" process here requires that the transacting parties:

- are known to each other
- have a level of trust in each other to behave according to a set of rules
- have a mutually acceptable means of communicating proof of off-chain actions such as deliveries or financial transfers
- have an established process for resolving disputes, such as legal recourse

While the above conditions are rarely true in the public blockchain world, they are commonly the case in enterprise ecosystems, making this variant a very common pattern.

Because the assets on the digital ledger are easiest to lock, the atomicity of this trade is usually accomplished by locking the digital assets in escrow until confirmation of the off-chain process(es) is received.

## Representative flow[​](./index.md#representative-flow "Direct link to Representative flow")

- A smart contract is deployed to the ledger where the assets reside, with the ability to describe a desired portion of a trade of some assets (commonly tokens such as [ERC-20](../../indexing/erc20-indexing/index.md) or [ERC-721](../../indexing/erc721-indexing/index.md)).
- One of the transacting parties initializes a trade on the smart contract, specifying up-front which tokens will be provided on that chain, and choosing an identifier for the trade.
- Initialization of the on-chain portion of the trade may or may not include advertising some details about the required off-chain portion(s).
- Each transacting party allocates the necessary tokens to the contracts. - As noted in the overview, this must generally transfer ownership of the tokens to the contract, or otherwise lock them in place.
- After all parties have committed the on-chain portion(s) of the trade, the off-chain portions are executed via "traditional" means.
- Appropriate parties confirm completion of the off-chain processes by notifying the smart contract. This may be as simple as invoking a method that attests to the trade's completion, or may include more sophisticated evidence of the executed process, such as via [document pinning](../../document-pinning/index.md). - Upon confirmation of this process, the tokens are released.

## Example[​](./index.md#example "Direct link to Example")

To achieve this variant of DvP, the on-chain handling from the [single chain](../single-chain/index.md) or [multi-chain](../multi-chain/index.md) examples can be combined with [activity handling](../../activity-handling/index.md) to track the off-chain portion.
