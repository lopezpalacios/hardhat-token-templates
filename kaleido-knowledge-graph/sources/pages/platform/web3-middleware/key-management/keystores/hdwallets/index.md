---
title: "HD wallets"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/keystores/hdwallets
scraped_at: 2026-07-23T16:10:54.254Z
---

# HD wallets

An abbreviation for hierarchical determinism, the Kaleido HD Wallet is a key tree that provides a deterministic derivation of Ethereum account addresses and their corresponding private signing keys from a single seed phrase. The overall HD wallet implementation is a byproduct of several Bitcoin Improvement Proposals (BIP), specifically [BIP32](https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki) for the core cryptography and key generation, [BIP39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki) for seed phrase and recovery, and [BIP44](https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki) for multi-protocol account hierarchy.

The seed phrase, a 12 word mnemonic, can be generated in one of two ways: either by the service via the BIP39 spec or submitted manually by the user as an “easy to remember hard to guess” expression. The seed phrase serves as the master root for the entire key tree, therefore strong entropy should be applied if manual submission is the desired course of action.

HD wallets provide an elegant solution for both account management and identity masking, as the key tree can be deterministically regenerated from the master seed phrase and users can increment their account index on a per-transaction basis to anonymize identity via unique signing keys.

## Core capabilities:[​](./index.md#core-capabilities "Direct link to Core capabilities:")

- Unlimited, Unique Accounts & Associated Private Keys: Mask your identity on a per-transaction basis via an unlimited supply of account addresses, each with their own unique, untraceable private key. Different accounts can be used for different transaction classes or to manage the end users of an organization.
- Regeneration: Easily backup and restore an exact replica of your wallet when you need it. Using a 12-word mnemonic "seed phrase” (entropy), each account can be recreated identically. Remember the mnemonic, never lose the wallet.
- Multiple wallets for Account ID Management: Partition separate wallets across your organization to avoid key reuse and duplicate signing.

## HD wallets on the Kaleido platform[​](./index.md#hd-wallets-on-the-kaleido-platform "Direct link to HD wallets on the Kaleido platform")

To create a HD wallet keystore, navigate to the "Key management" section on the left navigation bar.

Navigate to the "Keystores" section and click "Add keystore".

Select the "Kaleido HD Wallet" keystore type and click "Next"

Provide a keystore name and copy your recovery passphrase. This is essential to keystore recovery if ever needed and this will be the one and only time that your passphrase will be presented. Add the HD wallet keystore by clicking "Add".

![Add Keys](../../../../../../assets/docs.kaleido.io/platform/assets/images/hdwalletaddkey-e3774a7514fdc85ce817121c5083a266.png)

Add as many keys as needed. When creating a key you can optionally give your key a name. Each key will have its own `keyHandle` and URI identifier. This enable keys to be uniquely identified across multiple keystores within a single key manager.

## Key creation[​](./index.md#key-creation "Direct link to Key creation")

Key creation in a HD wallet keystore is the act of resolving to an existing key at a particular derivation path. All possible keys that can be resolved already exist when you create the keystore. Key creation will create a key in the keystore that maps it to the piece of key material by its derivation path.

When creating a key in a HD wallet keystore the derivation path of the key can be provided as a `bip44_path` value in the `attributes` of a create request, for example:

```
{  "attributes": {    "bip44_path": "m/44'/60'/0'/0/1"  },  "name": "new_hd_key",  "keystoreName": "hd_keystore"}
```

If the `bip44_path` is not set then the keystore will determine the derivation path for the key by using the `keyHandle` value of the most recently created key as the base derivation path to derive the next available derivation path. For example if `keyHandle` of the previously created key has a value of `"m/44'/60'/0'/0/1"` then the next derivation path that will be used as the `keyHandle` of the new key will be `"m/44'/60'/0'/0/2"`. If there are currently no existing keys in the keystore then the derivation path that will be determined is the first available index `"m/44'/60'/0'/0/0"`.

> Note: As the contents of the `attributes` can be used to determine the identity of the key to be resolved in the keystore, then key creation behaviour can be influenced by the existance of a [key constructor](../../keycreation/index.md#key-constructors) for a keystore of this type.
