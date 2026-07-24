---
title: "Zero Knowledge Tokens Introduction"
source: https://docs.kaleido.io/baas/kaleido-services/token-zkp/introduction
scraped_at: 2026-07-24T12:50:01.475Z
---

# Zero Knowledge Tokens Introduction

![ZKP Token](../../../../../assets/docs.kaleido.io/baas/assets/images/infographic_tokenzkp-24519c632c0532627624e25789c7877f.png)

## Zero Knowledge Tokens[​](./index.md#zero-knowledge-tokens "Direct link to Zero Knowledge Tokens")

Transfer tokens with complete privacy using the Zero Knowledge Tokens service. The service is based on the [Anonymous Zether](https://github.com/ConsenSys/anonymous-zether) implementation by JPMC, which is an extended implementation of the [Zether](https://eprint.iacr.org/2019/191.pdf) design jointly published by Stanford University and Visa Research.

The service supports transfer of ERC20 tokens with zero knowledge proofs, so that the transaction payload appears to be random bytes to the participants in the blockchain, except for the designated sender and receiver.

Anonymity is achieved by using a group of decoy accounts to mix together with the sender and receiver accounts, so that non-parties of the transfer can not decipher the real impacted accounts.

The design of the user experience is modeled after the "fund - transfer - withdraw" flow. A summary of how this works is as follows:

- Any account holding a balance in a standard [ERC20](https://github.com/kaleido-io/token-sample-erc20) token contract can move some funds into a zero knowledge smart contract, and in exchange get the corresponding amount of ZTH tokens to use for private trading.
- Using ZTH, which now represents the account's holding in the private world, accounts can make payments with each other with complete privacy. Not only is the amount hidden from all parties apart from the sender and receiver, but the identities of the sender and receiver are obscured as well by mixing them together with "decoy" accounts.
- At any point, the ZTH balance can be exchanged back to regular ERC20 tokens by withdrawing from the zero knowledge smart contract.

All the ZTH transfer transactions are managed by the zero knowledge smart contract instead of the ERC20 contract. The only transactions visible in the ERC20 contracts are the funding and withdrawing transactions.

> NOTE: As of this writing, the Zero Knowledge Tokens service is only available on Quorum based environments. Both Raft and Istanbul BFT are acceptable consensus algorithms.
