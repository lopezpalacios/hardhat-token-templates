---
title: "Single chain"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/dvp/single-chain
scraped_at: 2026-07-23T16:09:42.811Z
---

# Single chain

All assets are digital and reside on a single ledger

![single chain](../../../../../../assets/docs.kaleido.io/platform/assets/images/single-chain-fb030abe0d9b10f52d372fc78873d1fe.png)

## Overview[​](./index.md#overview "Direct link to Overview")

This is the purest form of DvP in the world of digital assets, and can commonly be handled via "atomic swap".

Because both assets are on the same ledger, a single ledger transaction completes the settlement of both legs of the business transaction.

## Representative flow[​](./index.md#representative-flow "Direct link to Representative flow")

- A smart contract is deployed to the ledger where the assets reside, with the ability to describe a desired trade of some set of assets (commonly tokens such as [ERC-20](../../indexing/erc20-indexing/index.md) or [ERC-721](../../indexing/erc721-indexing/index.md)).
- One of the transacting parties initializes a trade on the smart contract, specifying up-front which tokens must be provided, and which parties will receive them upon execution of the trade.
- Each involved party allocates the necessary tokens to the contract.
- This may temporarily transfer ownership of the tokens to the contract (commonly referred to as "escrow").
- Alternately it may lock the tokens in place, or designate the contract as having an ability to move the tokens at a later point.
- After all parties have committed their portion of the trade, the contract will transfer all tokens to the proper recipients.
- Because of the atomic nature of blockchain smart contracts, a failure of any portion of the trade ensures that the entire trade fails, and none of the assets will change ownership as a result.

## Example[​](./index.md#example "Direct link to Example")

Kaleido samples include multiple types of atomic settlement contracts for exchanging a variety of ERC-20, ERC-721, and ERC-1400 tokens. One simple form is a "purchase settlement" contract that demonstrates ERC-721 tokens exchanged for ERC-20.

One party can initialize the parameters of the trade. The two parties then deposit the necessary ERC-721 or ERC-20 tokens, which are held in escrow in the contract. Finally, both parties must accept the trade to make it complete. If either party rejects the trade, any deposited tokens are refunded. If both parties accept, tokens are released to their new owners.

This is just one example of a set of choices around an atomic DvP. Some of the items that could be done differently include:

- Instead of escrowing assets with the contract, they could be pre-approved and transferred only at the point that the trade is executed.
- Instead of allowing parties to reject the trade at any time, an expiration (or "timelock") could be added, so that the trade can only be canceled after a specified amount of time has elapsed.
- Instead of only exchanging ERC-20 and ERC-721, any number of assets or parties could be involved in a trade, with all portions of the trade settled atomically.
- Instead of requiring a separate approval step to occur on the ERC-20 and ERC-721 contracts, [EIP-712 signing](../../eip-712-signing/index.md) could be incorporated with those contracts to allow the DvP contract to pull in assets when provided with the correct signatures.
