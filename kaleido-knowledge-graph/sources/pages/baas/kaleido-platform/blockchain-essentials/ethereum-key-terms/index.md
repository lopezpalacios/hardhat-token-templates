---
title: "Ethereum Key Terms"
source: https://docs.kaleido.io/baas/kaleido-platform/blockchain-essentials/ethereum-key-terms
scraped_at: 2026-07-24T12:49:11.227Z
---

# Ethereum Key Terms

## ABI[​](./index.md#abi "Direct link to ABI")

An acronym for "application binary interface" that is used for client-side JSON/RPC communication with a smart contract on the Ethereum blockchain. Allows for the proper encoding and decoding of EVM compatible instructions.

## Consensus[​](./index.md#consensus "Direct link to Consensus")

The process of achieving agreement among the state of distributed nodes that independently process transactions. See the [Consensus Considerations](https://www.kaleido.io/blockchain-blog/consensus-algorithms-poa-ibft-or-raft) blog post for a deeper dive on consensus in general and the flavors offered by Kaleido.

## Enclave[​](./index.md#enclave "Direct link to Enclave")

A submodule of the Quorum Tessera module that works in conjunction with the transaction manager to handle certain crypto-operations such as symmetric key generation and data encryption/decryption.

## Ethereum account[​](./index.md#ethereum-account "Direct link to Ethereum account")

Also referred to as a "User" account in Kaleido. Used for transaction signing and state storage within instantiated smart contracts. By default, nodes on Kaleido will sign transactions with the private key of their default user account unless an external signing key is used on the client side prior to submitting the transaction object to the network. User accounts on the Kaleido platform do not require the presence of ether, however organizations can choose to leverage an environment-specific Ether Pool and implement its usage as they see fit. For example, ether could be used to prioritize transaction mining or enforce smart contract costs.

## Geth[​](./index.md#geth "Direct link to Geth")

A hardened Go implementation of the Ethereum node client. Offers support for public transactions and clique PoA consensus.

## Istanbul BFT (IBFT)[​](./index.md#istanbul-bft-ibft "Direct link to Istanbul BFT (IBFT)")

A Byzantine Fault Tolerant consensus algorithm that can tolerate up to *f* number of dishonest/faulty nodes in a network of 3f + 1 nodes. See the [Consensus Considerations](https://www.kaleido.io/blockchain-blog/consensus-algorithms-poa-ibft-or-raft) blog post and the [IBFT proposal](https://github.com/ethereum/EIPs/issues/650) for a deeper dive on IBFT and the implications of selecting this algorithm. IBFT is available with Quorum and Hyperledger Besu.

## Leader[​](./index.md#leader "Direct link to Leader")

Refers to the leading node in Raft consensus that mints and delivers blocks to the entirety of the network (i.e. the followers).

## Hyperledger Besu[​](./index.md#hyperledger-besu "Direct link to Hyperledger Besu")

> Hyperledger Besu was incubated by the PegaSys engineering team under the codename Pantheon

An enterprise-grade Java based Ethereum client that can be used develop enterprise applications requiring secure, high-performance transaction processing in a private network. Besu supports enterprise features including privacy and permissioning.

## Private address[​](./index.md#private-address "Direct link to Private address")

The public key of a Quorum node’s transaction manager. This “address” is used as the argument for the `privateFor` field in a transaction payload in order to target specific nodes for private transactions.

## Proof of Authority (PoA)[​](./index.md#proof-of-authority-poa "Direct link to Proof of Authority (PoA)")

A consensus algorithm where authorized signers take turns “minting” blocks. Signers, who must be present in block headers, can be added or removed and no signer can consecutively mint blocks. See the [Consensus Considerations](https://www.kaleido.io/blockchain-blog/consensus-algorithms-poa-ibft-or-raft) blog post for a deeper dive on PoA and the implications of selecting this algorithm. PoA is only available with the Geth client.

## Proposer[​](./index.md#proposer "Direct link to Proposer")

The node in an IBFT consensus orchestration responsible for proposing new blocks to the set of validators. Proposers, in contrast to the RAFT leader, will be different in every block and round change. See the [Consensus Considerations](https://www.kaleido.io/blockchain-blog/consensus-algorithms-poa-ibft-or-raft) blog post and the [IBFT proposal](https://github.com/ethereum/EIPs/issues/650) for a deeper dive on IBFT and the proposer role.

## Quorum[​](./index.md#quorum "Direct link to Quorum")

A fork of the Geth client that includes a Tessera module allowing for private transaction processing and crypto-operations. Quorum supports Raft or Istanbul BFT consensus mechanisms and stores successfully processed private transactions in a separate Patricia Merkle Trie. See the [Quorum Wiki](https://github.com/ConsenSys/quorum/wiki) for further details.

## Raft[​](./index.md#raft "Direct link to Raft")

A crash fault tolerant consensus mechanism offering high speed block delivery by a static leader node. See the [Consensus Considerations](https://www.kaleido.io/blockchain-blog/consensus-algorithms-poa-ibft-or-raft) blog post for a deeper dive on Raft and the implications of selecting this protocol.

## Signing node[​](./index.md#signing-node "Direct link to Signing node")

Refers to a node in an environment with Istanbul BFT or clique PoA consensus that actively participates in the consensus process by voting on the validity of proposed blocks and appending a digital signature to the block header.

## Smart contract[​](./index.md#smart-contract "Direct link to Smart contract")

A programmable piece of software exposing methods for reads and writes that also maintains its own world state around the state and ownership of assets. Smart contracts must be written in a language that compiles down to EVM interpretable byte code. Typically written in Solidity. Smart contracts can leverage an event interface to emit designated transaction information when one or more methods are invoked.

## Tokenization[​](./index.md#tokenization "Direct link to Tokenization")

A technique for modeling digital and real world assets on the blockchain. Tokens can be fungible or non-fungible and can be dynamically exchanged through atomic swaps and escrow smart contracts.

## Transaction manager[​](./index.md#transaction-manager "Direct link to Transaction manager")

A submodule of the Quorum Tessera module responsible for private transaction processing. Stores hashes, encrypted payloads and encrypted symmetric keys related to specific private transactions. See the [Quorum Wiki](https://github.com/ConsenSys/quorum/wiki) for further details.

## Validator[​](./index.md#validator "Direct link to Validator")

Designated nodes within an Istanbul BFT or clique PoA consensus orchestration responsible for validating the integrity of a proposed block against their own view of the blockchain. Validators are synonymous with "signers", as they append their digital signature to the block header.

## Wallet[​](./index.md#wallet "Direct link to Wallet")

A management utility for key storage. Wallets can contain multiple accounts for usage on different networks/environments and separation of asset ownership. For example, you may want one account for ownership of fungible tokens and another account for ownership of non-fungible real world assets. Kaleido provides a convenient service called EthWallet for easy storage of any node or external account under your control.
