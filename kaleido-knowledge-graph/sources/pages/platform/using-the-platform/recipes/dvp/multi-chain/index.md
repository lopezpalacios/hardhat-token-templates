---
title: "Multi-chain"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/dvp/multi-chain
scraped_at: 2026-07-23T16:09:41.901Z
---

# Multi-chain

All assets are digital and are spread across two or more ledgers

![multi-chain](../../../../../../assets/docs.kaleido.io/platform/assets/images/multi-chain-690a25ccb6bab723d7e8670bc40f1d2c.png)

## Overview[​](./index.md#overview "Direct link to Overview")

In this variant of DvP, a separate smart contract must be deployed to each chain where assets reside. While the settlement cannot be strictly "simultaneous" in this case, it can be "atomic" in the sense that the entire trade will succeed completely or fail completely (within a set of reasonable assumptions).

Generally the following constraints must be observed to ensure atomicity:

1. At the point where any asset is transfered on one chain, the asset(s) on the other chain(s) must be locked (using some form of digital escrow) such that the trade can no longer be stopped or reversed. Thus, for a trade involving assets on N chains, at least (N - 1) of them must be locked.
2. The ability to withdraw assets must be available to all parties equally, and only after the transaction is suitably locked as stated in (1).
3. The ability to cancel or refund the trade must be available to all parties equally, but only before any of the assets have been transferred.

## Representative flow[​](./index.md#representative-flow "Direct link to Representative flow")

The most common pattern for this type of DvP utilizes a hashed timelock contract (HTLC). This type of contract uses a randomly picked secret, a one-way cryptographic hash of that secret, and a set of expiration timers in order to reliably fulfill the constraints noted above.

- A smart contract is deployed to each ledger where the assets reside, with the ability to describe a desired portion of a trade of some assets (commonly tokens such as [ERC-20](../../indexing/erc20-indexing/index.md) or [ERC-721](../../indexing/erc721-indexing/index.md)).
- One of the transacting parties initializes a trade on the smart contract, specifying up-front which tokens will be provided on that chain, and choosing an identifier for the trade. The trade identifier is a "hashlock" - that is, a cryptographic hash of a "secret" chosen randomly by the initiator. They also choose an expiration time (or "timelock") for the trade, after which any locked assets will be retrievable by the original owner(s).
- Appropriate parties initialize corresponding trades on the smart contract(s) on the other chain(s), using the same hashlock to identify them. Any asset(s) designated to be received by the original trade initiator must have a *shorter* timelock than the rest (for reasons noted below).
- Each transacting party allocates the necessary tokens to the contracts.
- As noted in the overview, this must generally transfer ownership of the tokens to the contract, or otherwise lock them in place.
- After all parties have committed their portion of the trade, the original initiating party can verify that all assets are locked, and can begin the withdrawal process. This is done by disclosing their original "secret" to the smart contract, which will compute the hash of that secret to ensure it matches the given trade, and then withdraw the assets from that contract.
- Disclosing the secret to the smart contract will also allow all other involved parties to see the secret, and they can then use it to unlock their portions of the trade on the other chain(s).
- Once the secret is disclosed by the trade initiator, all parties must withdraw their assets before the timelocks expire on the respective contracts (hence why the trade initiator must be subject to the first expiry time).

## Example[​](./index.md#example "Direct link to Example")

Kaleido samples include implementations for HTLC trade legs involving either ERC-20 or ERC-721 tokens. The appropriate HTLC contract can be deployed to every chain involved in a multi-chain DvP transaction.

By following the representative flow described above, the multiple parts of the trade can be tied together and executed in an atomic manner.
