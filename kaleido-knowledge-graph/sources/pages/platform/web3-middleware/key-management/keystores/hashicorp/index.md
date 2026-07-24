---
title: "HashiCorp Vault integration"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/keystores/hashicorp
scraped_at: 2026-07-23T15:55:51.974Z
---

# HashiCorp Vault integration

This guide will walk you through integrating a HashiCorp Vault to the Kaleido platform. Note you must have an existing HashiCorp Vault server set up with the Kaleido ethsign plugin prior to adding it to the Kaleido platform.

## Steps on setting up a Hashicorp Vault server with the Kaleido ethsign plugin[​](./index.md#steps-on-setting-up-a-hashicorp-vault-server-with-the-kaleido-ethsign-plugin "Direct link to Steps on setting up a Hashicorp Vault server with the Kaleido ethsign plugin")

To begin, you will need a live HashiCorp Vault server. To do so, follow this [guide from Kaleido](../../../../../baas/kaleido-services/cloudhsm/hashicorp-vault/index.md). At the end of the guide you will have created a vault address, a vault token, and certificates for mutual TLS. The ethsign plugin exposes endpoints to create and list keys, and to use them for signing transactions.

The vault token generated is tied to a policy, which you could create and update as necessary, as shown in the guide above.

## Steps on the Kaleido platform[​](./index.md#steps-on-the-kaleido-platform "Direct link to Steps on the Kaleido platform")

Once the HashiCorp Vault server has been setup the HashiCorp Vault keystore can be created.

To create a HashiCorp Vault keystore, navigate to the "Key management" section on the left navigation bar.

Navigate to the "Keystores" section and click "Add keystore".

Select the "HashiCorp Vault" keystore type, click "Next". Provide a name, a vault address and token, the vault secrets path("ethereum" if you did not modify the name used in the guide), and upload the certificate *.pem files you used to set up the vault server. Add the HashiCorp Vault keystore by clicking "Add".

![Hashicorp](../../../../../../assets/docs.kaleido.io/platform/assets/images/hashicorpwallet-b6ae4e6d3d5971398952b0380a75ed79.png)

## Key creation[​](./index.md#key-creation "Direct link to Key creation")

Once a HashiCorp Vault keystore has been created, keys can be created in that keystore by both the creation of new keys or the discovery of existing keys from the associated keystore provider.

When creating a new key none of the original key create request is used by the keystore when requesting the creation of a new key in the associated HashiCorp Vault keystore provider.

The `name` for a key created through discovery is set to the derived public identifier of type ethereum address for the key in HashiCorp Vault.

The `keyHandle` for a key created through discovery is set to the derived public identifier of type ethereum address for the key in HashiCorp Vault.
