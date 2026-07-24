---
title: "Wallet"
source: https://docs.kaleido.io/platform/digital-assets/custody/reference/wallet
scraped_at: 2026-07-23T15:53:44.489Z
---

# Wallet

### Example[​](./index.md#example "Direct link to Example")

```
{    "id": "wal:abcde12345",    "created": "2000-01-01T00:00:00Z",    "updated": "2010-01-01T00:00:00Z",    "name": "Wallet 1",    "description": "Wallet for purpose A",    "color": "#ffeedd",    "config": {        "type": "kms",        "kms": {            "keyId": "kld:///wallet/wallet1/key/key1"        }    },    "iconId": "wic:abcde12345",    "labels": null}
```

### Field Descriptions[​](./index.md#field-descriptions "Direct link to Field Descriptions")

| Field Name | Description | Type |
| --- | --- | --- |
| `id` | Unique ID of the object | [`KID`](../simpletypes/index.md#kid) |
| `created` | The time the resource was created | [`FFTime`](../simpletypes/index.md#fftime) |
| `updated` | The time the resource was last updated | [`FFTime`](../simpletypes/index.md#fftime) |
| `name` | The name of the keystore | `string` |
| `description` | The description of the wallet | `string` |
| `color` | A HTML color to associate with the wallet - randomly allocated if not supplied | `string` |
| `config` | The wallet configuration | [`WalletConfig`](./index.md#walletconfig) |
| `iconId` | The id of the icon associated with the wallet, if one has been uploaded | [`KID`](../simpletypes/index.md#kid) |
| `attachedPolicies` | The policies that are attached to the wallet | [`AttachedPolicy\[\]`](index.md#attachedpolicy) |
| `labels` | Additional information about the object in key/value form, which are indexed for fast query | `` |

## WalletConfig[​](./index.md#walletconfig "Direct link to WalletConfig")

| Field Name | Description | Type |
| --- | --- | --- |
| `type` | The type of configuration for the wallet |  |
| `kms` | Configuration for wallets of type 'kms' | [`WalletConfigKMS`](./index.md#walletconfigkms) |
| `readonly` | Configuration for wallets of type 'readonly' | [`WalletConfigReadonly`](./index.md#walletconfigreadonly) |
| `multikey` | Configuration for wallets of type 'multikey' | [`WalletConfigMultiKey`](./index.md#walletconfigmultikey) |

## WalletConfigKMS[​](./index.md#walletconfigkms "Direct link to WalletConfigKMS")

| Field Name | Description | Type |
| --- | --- | --- |
| `keyId` | Key URI identifier for the key to resolve in the Kaleido KMS | `string` |
| `keySpec` | If the key is to be auto-created in the keystore, then specify the keySpec for the newly created key | `string` |

## WalletConfigReadonly[​](./index.md#walletconfigreadonly "Direct link to WalletConfigReadonly")

| Field Name | Description | Type |
| --- | --- | --- |
| `identifierMap` | Static map of types of public identifier, such as 'eth_address', to the account associated with this wallet in any supported blockchains | `` |

## WalletConfigMultiKey[​](./index.md#walletconfigmultikey "Direct link to WalletConfigMultiKey")

| Field Name | Description | Type |
| --- | --- | --- |
| `keyURIPrefix` | The kld:// URI prefix under which keys should be created for this wallet when accounts are added. Keys must exist under this prefix if manually created and supplied in the input to the account creation call. Keys are automatically created when a null keyURI is supplied when creating an account, and when configured as required for an asset operation | `string` |
| `defaultKeySpec` | The keySpec to use when creating new keys. Can be overridden when creating an individual key | `string` |

## AttachedPolicy[​](./index.md#attachedpolicy "Direct link to AttachedPolicy")

| Field Name | Description | Type |
| --- | --- | --- |
| `policyDeploymentId` | The ID of the policy deployment that is attached to the wallet | [`KID`](../simpletypes/index.md#kid) |
| `name` | The name of the policy that is attached to the wallet | `string` |
| `description` | The description of the policy that is attached to the wallet | `string` |
