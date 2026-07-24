---
title: "Output coin types"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/btc/outtypes
scraped_at: 2026-07-23T16:10:00.750Z
---

# Output coin types

When constructing a transaction with output coins, there are a number of different types of outputs you can specify.

Because outputs are immutable, it is important that you ensure the transaction outputs you create are going to be spendable by the desired participants.

The Kaleido custody platform provides convenient ways to specify different types of outputs, each of which summarized below.

## Pay to address[​](./index.md#pay-to-address "Direct link to Pay to address")

Directly supply the address the receiver of the Bitcoin wants to use to spend it.

An output with:

- No `redeemScript`
- A single entry in `spenders`
- `spender[0].address` set to a valid BTC address type
- Optionally set `scriptType` - if set, will be matched to address script type

This is both the simplest way to specify spending rules for a new coin, and the most flexible.

As mentioned in [Addresses](../index.md#addresses) every BTC address encodes a lot of detail about the way the receiver wants to spend their coin.

There are address types for direct ownership (via a key), as well as address types to represent a complex scripted spend, where the full `redeemScript` only needs to be known by the receiver.

## Pay to public key[​](./index.md#pay-to-public-key "Direct link to Pay to public key")

Supply the public key of the receiver for direct ownership.

An output with:

- No `redeemScript`
- A single entry in `spenders`
- `spender[0].publicKey` set to a valid compressed (33 byte) uncompressed (65 byte) secp256k1 public key
- Optionally set `scriptType` - default is `P2PKH` for maximum compatibility

This works well when you are sending keys to a public key that you manage via the Kaleido Key Management System (KMS), such as a key in your cloud or on-premise HSM. You can resolve the full public key associated with your private key during transaction assembly, and as such you have strong certainty on key availability.

> Be careful with Pay-to-Taproot (P2TR) script type outputs, as not all HSM technologies support the direct cryptographic point multiplication operations required on-HSM.

## Pay to script[​](./index.md#pay-to-script "Direct link to Pay to script")

Supply the redeem script for a scripted spend.

An output with:

- A full `redeemScript`
- Zero entries in `spenders`
- Optionally set `scriptType` - default is `P2SH` for maximum compatibility

This is the option to use when you have a custom redeem script, and you have not precomputed (or received from a 3rd party) a BTC address to use to represent the script.

> Note that for Pay-to-Taproot (P2TR) transactions, every output has an *internal public key* that is logically able to spend the output. When a redeem script is specified Kaleido automatically uses the well known "nothing-up-my-sleeve" (NUMS) public key described in BIP-341 to ensure no private key exists that can spend the transaction.

## Multisig[​](./index.md#multisig "Direct link to Multisig")

Supply an M-of-N set of spenders, allowing Kaleido to generate the standard multisig script for you.

An output with:

- No `redeemScript`
- Two or more entries in `spenders`
- Optionally set `scriptType` - default is `P2SH` for maximum compatibility
- Note that `P2MS` native multisig without a script-wrapper is considered obsolete
- Optionally set `numRequired` to designate the minimum number of unique signatures required to spend
- Default is all spenders must sign (M = N)

The Kaleido custody platform generates a multi-sig redeem script for you, using the native `OP_CHECKMULTISIG` operation of the Bitcoin scripting platform.

> Note that auto-generation of multisig scripts for Pay-to-Taproot (P2TR) is not currently supported.

## Null data[​](./index.md#null-data "Direct link to Null data")

Write arbitrary data, in a provably unspendable output that blockchain is able to prune.

An output with:

- No `redeemScript`
- Zero entries in `spenders`
- A non-zero `data` bytes payload

This is useful for advanced use case requiring historical evidence of a proof, fact, or other data to be written in an efficient way to the blockchain.

All nodes broadcast the data so it is a provably part of the ledger for all participants, but there is no need for the nodes to maintain it in the UTXO tree so it does not add to the bloat of the network.
