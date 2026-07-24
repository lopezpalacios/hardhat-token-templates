---
title: "Fireblocks integration"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/keystores/fireblocks
scraped_at: 2026-07-23T15:55:51.240Z
---

# Fireblocks integration

This guide walks through integrating Fireblocks with the Kaleido platform. Note you must have an existing Fireblocks account to follow along with this guide.

## Steps on Fireblocks Platform[​](./index.md#steps-on-fireblocks-platform "Direct link to Steps on Fireblocks Platform")

To begin, you will need to create an API user in the Fireblocks console. To do so, log in to Fireblocks and follow this [guide from Fireblocks](https://support.fireblocks.io/hc/en-us/articles/4407823826194-Adding-new-API-users). At the end of their guide you will have created an API key and key file that can be used to connect with the Kaleido platform.

Next, you will need to enable off-chain message signing for the API user using the Transaction Authorization Policy (TAP) Editor on the Fireblocks console.

## Steps on the Kaleido platform[​](./index.md#steps-on-the-kaleido-platform "Direct link to Steps on the Kaleido platform")

Once the Fireblocks platform setup has been completed, then the Fireblocks keystore can be created.

To create a Fireblocks keystore, select a key manager to set up your Fireblocks linked keystore within.

Navigate to the "Keystores" section and click "Add keystore".

Select the "Fireblocks" keystore type, click "Next" and provide a keystore name. The Asset ID should auto populate, then input the API Key that was created in the first step on the Fireblocks console. Add the Fireblocks keystore by clicking "Add".

![Fireblocks](../../../../../../assets/docs.kaleido.io/platform/assets/images/fireblocks-98a3568ac794f8637b1af62158525339.png)

Optionally, you can configure "Advanced" settings to adjust the request and retry settings for the connected Fireblocks REST API endpoint. There are four main categories of settings:

1. Connection settings - including the URLs, number of connections and connect timeout.
2. HTTP request settings - including the request timeout and retry settings.
3. Polling settings - including polling timeout and polling interval.
4. Retry settings - including count, initial delay, maximum delay, and error filtering, allowing retries only for errors matching specified regular expressions.

![Fireblocks Advanced](../../../../../../assets/docs.kaleido.io/platform/assets/images/fireblocks-advanced-c551347bb805811a65930a82ab179326.png)

## Integration with Fireblocks API[​](./index.md#integration-with-fireblocks-api "Direct link to Integration with Fireblocks API")

The Kaleido platform uses the [Fireblocks REST API](https://docs.fireblocks.com/api/swagger-ui/) to manage the MPC wallets in the connected Fireblocks workspace.

The diagram below shows how existing keys in a Fireblocks workspace are discovered when a keystore is created or refreshed:

![Fireblocks discovery](../../../../../../assets/docs.kaleido.io/platform/assets/images/fireblocks-discovery-c91850b0b71c701b1f813df7e1e8713c.png)

The diagram below shows the request chain of key creation in a Fireblocks keystore:

![Fireblocks vault creation](../../../../../../assets/docs.kaleido.io/platform/assets/images/fireblocks-vault-creation-126bc18cc54c6c12358dd985e7936d34.png)

The diagram below shows the polling mechanism for signing transactions with a key in a Fireblocks keystore:

![Fireblocks signing](../../../../../../assets/docs.kaleido.io/platform/assets/images/fireblocks-signing-3d1afe40f15dff4df5a66e210314ed32.png)

## Key creation[​](./index.md#key-creation "Direct link to Key creation")

Once a Fireblocks keystore has been created, keys can be created in that keystore by both the creation of new keys or the discovery of existing keys from the associated keystore provider.

When creating a key (not as part of key discovery) the name of the key must be provided as a `account_name` value in the `attributes` of a create request. This value is used as the identifier for the key in the associated Fireblocks keystore provider, for example:

```
{  "attributes": {    "account_name": "fb_signing_key"  },  "name": "new_fb_key",  "keystoreName": "fb_keystore"}
```

If the account name of the key is not provided the create request will error.

A create key request is resolved to a key in Fireblocks with UPSERT behaviour. This can either result in:

- the creation of a new key
- the resolution to an existing key

> Note: As the contents of the `attributes` are used to determine the identity of the key to be resolved in the keystore, then key creation behaviour can be influenced by the existance of a [key constructor](../../keycreation/index.md#key-constructors) for a keystore of this type.

The `name` for a key created through discovery is set to the name of the vault account of the key in Fireblocks.

The `keyHandle` for a key created through discovery is set to the name of the vault account of the key in Fireblocks.
