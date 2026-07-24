---
title: "Bitcoin Connector"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/btc
scraped_at: 2026-07-23T16:09:58.914Z
---

# Bitcoin Connector

The Bitcoin Connector enables convenient and reliable assembly, fee calculation, signing, submission, and confirmation management for Bitcoin (BTC) transactions.

## Overview[​](./index.md#overview "Direct link to Overview")

Bitcoin (BTC) is an Unspent Transaction Output (UTXO) based blockchain, where each output is a *coin* representing a number of units of crypto-currency measured in Satoshis.

100 million satoshis = 1 Bitcoin (BTC)

Transactions are constructed by selecting coins you have the authority to spend (the inputs), and generating new coins, with new ownership (the outputs).

> Note the *inputs* are actually pointers to previous *outputs* that haven't been spent yet, so each input contains an `outpoint` to a previous transaction hash and output index.

## Spending rules & coin ownership[​](./index.md#spending-rules--coin-ownership "Direct link to Spending rules & coin ownership")

Each coin/output in Bitcoin is imprinted with the rules to spend it.

The rules are established when the output is created, and cannot be changed.

> You can replace a coin with a new coin, with the same value and new rules. But this is a **new coin/output**, rather than a modification of the old coin.

The simplest rule is that the holder of a particular signing key is able to spend the coin.

This is called *direct ownership* where one private key, hosted in one wallet, owns the coin and can directly generate a signature to spend it.

A slightly more complicated rule is *multisig*, where a minimum number (M-of-N) signing keys must all provide signatures together in a single transaction in order to spend an output.

Spending rules can be arbitrarily complex, and Bitcoin has a native scripting language to express the logic. It's not a full turing complete programming language, but it has a lot of flexibility.

## Scripts[​](./index.md#scripts "Direct link to Scripts")

Even direct ownership rules in Bitcoin are represented by a *script*, and there are multiple different forms of direct ownership script that have evolved over time (detailed below).

The script is summarized with a `scriptPubKey` (or `pkScript`) into the output when it is created. This identifies the type of coin/output, and how it can be spent by a wallet that supports that script.

Some transaction types are simple enough that all the script information is in the `scriptPubKey` directly - as is the case for direct ownership.

However, for more complicated scripts you must know the full script, and the parameters it requires. This `redeemScript` must be shared directly with any party that wants to spend the output.

Well established scripts including multisig, are standardized enough for custody platforms like Kaleido to support them out of the box without the need to supply, develop or distribute the script directly.

## Generations of Bitcoin transaction types[​](./index.md#generations-of-bitcoin-transaction-types "Direct link to Generations of Bitcoin transaction types")

There are multiple generations of scripting technologies in Bitcoin, which added efficiency and features to the Bitcoin network over time.

Different wallets and key management systems support different generations of these.

The three major generations are:

1. Legacy - the early generation of transactions of Bitcoin
- Pay-to-Public-Key (P2PK) - direct ownership with the public key on-chain (ECDSA)
- Pay-to-Public-Key-Hash (P2PKH) - direct ownership with a hashed public key (ECDSA)
- Native multisig (P2MS) - considered obsolete due to limit of 3 signatories
- Pay-to-Script-Hash (P2SH) - spending via a script (inc. wrapped-multisig)
2. Segregated Witness (Native SegWit v0) - BIP-141
- Pay-to-Witness-Public-Key-Hash (P2WPKH) - more efficient wallet ownership (ECDSA)
- Pay-to-Witness-Script-Hash (P2WSH) - more efficient script spend (inc. multisig)
3. Taproot (SegWit v1) - BIP-341
- Pay-to-Taproot (P2TR) - key-path spend - using Schnorr signatures (not ECDSA)
- Pay-to-Taproot (P2TR) - script spend - using flexible *tapscript* trees of scripts

You must be careful when sending Bitcoin to make sure the receiving party supports the type of output you are sending them. This is particularly important for Pay-to-Taproot (P2TR) coins/outputs, as the cryptography is not ECDSA and thus must be natively enabled in HSM or MPC key management systems.

> See [Output coin types](./outtypes/index.md) for more information on specifying the spending rules for the output coins of your transactions.

## Addresses[​](./index.md#addresses "Direct link to Addresses")

The easiest way to indicate to someone how you want to receive funds, is to send them a Bitcoin address that expresses:

- The network you want to use (regression test, testnet, mainnet etc.)
- The transaction type you want to use to spend the coin (P2PKH, P2SH, P2WPKH, P2WSH, P2TR etc.)
- The public key, or script, you will use to spend the output

The Bitcoin address encoding system encodes all of this data together into a single compact format, which is a string encoded using base58 syntax and prefixed by a friendly human readable character prefix. For mainnet the common prefixes are:

- `1` for `P2PKH` - Pay-to-Public-Key-Hash
- `2` for `P2SH` - Pay-to-Script-Hash
- `bc1q` with 42 chars `P2WPKH` - Native SegWit v0 (Bech32)
- `bc1q` with 62 chars `P2WSH` - Native SegWit v0 (Bech32)
- `bc1p` for `P2TR` - Taproot (Bech32m) - deliberately masks script vs. key-path spend options

## Fees and fee rate[​](./index.md#fees-and-fee-rate "Direct link to Fees and fee rate")

Transactions in Bitcoin have to reward the miners that run nodes, and validate the security of the Bitcoin network. To do this, transactions are constructed so the outputs are worth *slightly less* than the inputs.

The remainder is taken by the miners as a fee. The higher the fee, the more likely your transaction is to be selected by the miners to add to the blockchain.

There is a standard way to calculate your fee, but it is not related to the value of your transaction. It is related to the technical complexity of the transaction - specifically the amount of data your transaction adds to the blockchain network.

This data size is calculated using a schema called *virtual bytes* (`vBytes`), which scales with the number of inputs, the number of outputs, and the complexity of the spending rules (the scripts) that are applied It is virtual, because it optimizes the fee based on the use of more modern segregated witness (`SegWit`) transaction data, as introduced in BIP141.

This means a very low value transaction with a lot of inputs/outputs, and complex spending rules, might have a much higher fee than a high value transaction with simple inputs and outputs.

Fees are optimized by analyzing the market fee rate for transactions, which is expressed in satoshis per vByte (`sat/vB`).

The connector handles for you the iterative process of calculate the `vBytes` for a transaction, assembling it with the right inputs/outputs/fee based on the market rate, and submitting it to the blockchain.

It also monitors the transaction and market rate, to see if your transaction needs to be resubmitted, or "replaced", with a higher fee transaction if the fee market changes so that your transaction is not picked up for mining.
