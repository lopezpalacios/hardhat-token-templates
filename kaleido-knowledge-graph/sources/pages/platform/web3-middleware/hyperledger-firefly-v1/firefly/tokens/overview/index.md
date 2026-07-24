---
title: "What are token standards?"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/firefly/tokens/overview
scraped_at: 2026-07-23T15:55:39.066Z
---

# What are token standards?

Token standards are a set of rules that a smart contract must abide by. It defines how a token works and how it can be created, transferred, mutated and destroyed.

In the Ethereum world, anyone can create their own ERC token. ERC stands for Ethereum Request for Comment and is a set of technical documents that contain guidelines for developing a smart contract.

The most common standards and also the ones supported on Kaleido are ERC-20, ERC-721, and ERC-1155. Below is a quick summary of each.

## ERC-20[​](./index.md#erc-20 "Direct link to ERC-20")

The ERC-20 token standard is a “fungible token.” Fungibility is the ability for a token to be exchanged for something of the same value.

In everyday life, an example would be a quarter. Each quarter is always worth 25 cents and can be exchanged for other quarters. Popular ERC-20 tokens include stablecoins and governance tokens.

Use cases for ERC-20 tokens include fiat currencies, financial assets (i.e. stocks), reward points, commodities (i.e. gold), and more. Additionally, ERC-20 tokens are often used to fundraise through ICOs (initial coin offerings).

Customizable features on the Kaleido platform for ERC-20 tokens include:

- **Mintable**: Ability to create a new token inside a smart contract
- **Burnable**: Ability to destroy a token
- **Pausable**: Pausable token transfers, useful for scenarios such as preventing trades until the end of an evaluation period, or having an emergency switch for freezing all token transfers in the event of a large bug
- **Votes**: Support for voting and vote delegation
- **Flash Mint**: Token level support for flash loans through the minting and burning of ephemeral tokens (standardized as ERC3156)
- **Snapshots**: Efficient storage of past token balances to be later queried at any point in time

## ERC-721[​](./index.md#erc-721 "Direct link to ERC-721")

ERC-721 tokens are “non-fungible tokens.” They are commonly referred to as NFTs. Non-fungible is a fancy way of saying one-of-a-kind. An example in everyday life would be the Mona Lisa painting. The Mona Lisa cannot be exchanged for a replica (no matter how perfect) since it is unique.

In the blockchain world, popular NFTs such as Cryptopunks cannot be exchanged for replicas since they are unique. A copied or saved image may look identical but only the original Cryptopunk NFT can be identified and verified on chain so anyone in the world can verify its authenticity.

There are many use cases for NFTs including digital art, collectibles, IP, real estate, ESG, and more. To learn more, check out this [article](https://www.kaleido.io/blockchain-blog/enterprise-nft-examples).

Customizable features on the Kaleido platform for ERC-721 tokens include:

- **Mintable**: Ability to create a new token inside a smart contract
- **Autoincrement ID**: Automatically increment token ID by 1 when minting a token as ERC721 tokens must be unique
- **Burnable**: Ability to destroy a token
- **Pausable**: Pausable token transfers, useful for scenarios such as preventing trades until the end of an evaluation period, or having an emergency switch for freezing all token transfers in the event of a large bug
- **Enumerable**: Add's totalSupply(), tokenByIndex(), and tokenOfOwnerByINdex() functions allowing the ability to check total number of non-burned NFTs issue by a contract, tokenId of NFTs stored at a particular index, and tokenId of an NFT that is stored at a particular index of the owner's list of tokens.
- **URI Storage**: Allows per-token metadata to be stored on-chain

## ERC-1155[​](./index.md#erc-1155 "Direct link to ERC-1155")

ERC-1155 is a multi-token standard that supports both fungible and non-fungible tokens. An example of this in real life would be general admission event tickets. Before the event takes place, the tickets act like ERC-20 (fungible) tokens that can be exchanged for each other. Afterward, however, they lose their event value and become collectibles (non-fungible).

The most popular use case for ERC-1155 tokens right now are in the Web3 gaming space. Assets in the game can act as fungible tokens such as skins or in-game currencies. However, other assets such as unique or limited edition weapons take on non-fungible characteristics. ERC-20 and ERC-721 contracts work in a way where a weapon item that only differs in aesthetics—such as color—could be minted as the same contract. An example might be a gold sword and black sword. However, new contracts would be needed if the weapon item works any differently. For example, an ice sword and a fire sword may need separate contracts because they have different functions. Similarly, a sword and gun may require different contracts.This means a game with thousands of different weapons would require thousands of smart contracts.

With ERC-1155, an infinite number of items could be stored in a single contract. Exchanging different items between a group of friends can now be done in a single transaction instead of multiple. These token transfers are called batch transfers.

While ERC-1155 can take on the functionality of both ERC-20 and ERC-721 tokens, there are some downsides as well which is mainly how metadata is stored. Querying an owner is more difficult as some accounts may have one token while others may have multiple. The ERC-1155 token standard is ideal for a collection of tokens while ERC-20 and ERC-721 are better suited for individual tokens.

Customizable features on the Kaleido platform for ERC-1155 tokens include:

- **Mintable**: Ability to create a new token inside a smart contract
- **Burnable**: Ability to destroy a token
- **Pausable**: Pausable token transfers, useful for scenarios such as preventing trades until the end of an evaluation period, or having an emergency switch for freezing all token transfers in the event of a large bug
- **Supply Tracking**:Extension of ERC1155 that adds tracking of total supply per id, useful for scenarios where Fungible and Non-fungible tokens have to be clearly identified
- **Updatable URI**: Set the tokenURI of a token and allows per-token metadata to be stored on-chain
