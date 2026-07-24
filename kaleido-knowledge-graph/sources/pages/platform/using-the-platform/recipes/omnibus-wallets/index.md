---
title: "Omnibus wallet model"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/omnibus-wallets
scraped_at: 2026-07-23T15:54:46.364Z
---

# Omnibus wallet model

Use omnibus wallets to manage assets on behalf of customers while minimizing fees through the use of asset pooling.

[![omnibus wallet](../../../../../assets/docs.kaleido.io/platform/assets/images/omnibus-wallet-618dda7d3c5c2c536c633be6422daaa9.png)](https://docs.kaleido.io/platform/assets/files/omnibus-wallet-618dda7d3c5c2c536c633be6422daaa9.png/)

- Manage on-chain assets through one or many central accounts
- Provide off-chain indexing of customer ownership via many virtual accounts
- Customer deposits are swept into a central pool of on-chain value and indexes are updated to record balances off-chain in asset manager
- Withdrawals are processed from a withdrawal pool to minimize on-chain transaction costs

<details>
<summary>Good for</summary>

- Custodians wishing to employ the omnibus model for digital asset segregation amongst their customer base
- Reducing on-chain transaction costs by pooling customer assets
- Maintaining off-chain records of individual customer balances

</details>

<details>
<summary>Works well with</summary>

- Connectors
- Key manager
- Asset indexing

</details>

<details>
<summary>Prerequisites &amp; corequisites</summary>

- Key management
- Asset management
- Connector middleware
- ERC-20 smart contract deployed and indexed

</details>

<details>
<summary>Consider alternatives if</summary>

- A segregated model suits your use case more closely, with individual customer assets separated on-chain rather than being pooled
- You require full on-chain transparency of individual customer holdings

</details>

## Implementation notes[​](./index.md#implementation-notes "Direct link to Implementation notes")

- Use an asset manager as an off-chain record of customer value with on-chain ownership managed through a smaller pool of centrally owned accounts
- Use a sweeper task to monitor per-customer deposit accounts and sweep deposits into the central pool
- Use an ERC-20 API in a connector as the interface to the chain
- Create pools to group related accounts for deposit and withdrawals
- Use virtual accounts to represent individual customer balances off-chain

## Preparation[​](./index.md#preparation "Direct link to Preparation")

#### Background

An omnibus model for digital asset custodianship involves the custodian maintaining central pools of on-chain assets, while maintaining an off-chain ledger of customer ownership. This approach allows custodians to minimize on-chain transaction costs by pooling customer assets together, while still maintaining accurate records of individual customer balances in the asset manager.

This particular recipe follows a common pattern comprising two pools and a sweeper task:

- **Deposit pool** - Contains multiple on-chain accounts owned by the custodian, whose purpose is to own and manage a virtual pool of value spread across multiple accounts. When customers deposit assets, they are swept from individual deposit addresses into this pool.
- **Withdrawal pool** - Contains multiple on-chain accounts owned by the custodian, whose purpose is to provide liquidity for customer transfers out of their virtual accounts.
- **Sweeper task** - A task which moves funds from deposit accounts to custodian-controlled accounts and updates customer virtual account balances.

The omnibus wallet model provides several advantages:

- **Cost efficiency** - By pooling assets, custodians can reduce the number of on-chain transactions required, significantly lowering gas fees
- **Operational efficiency** - Centralized management of pooled assets simplifies operations while maintaining customer-level accounting
- **Scalability** - The model can handle large numbers of customers without proportional increases in on-chain activity
- **Flexibility** - Virtual accounts can be created, updated, and managed entirely off-chain, providing fast customer operations

The asset manager maintains the authoritative record of customer balances through virtual accounts, while the on-chain pools provide the actual asset custody. This separation allows for efficient operations while maintaining accurate accounting.

#### Pre-requisites

This recipe utilizes an EVM-based connector with an API for an ERC-20 based smart contract. You must have:

- Created a connector and deployed an ERC-20 smart contract with a custom API
- Configured an asset indexer to track the ERC-20 token on-chain
- Created a keystore backed by an HD wallet in which the necessary keys will be created
- Defined an asset in the custody stack which will be the primary asset for this omnibus wallet

## Usage[​](./index.md#usage "Direct link to Usage")

This recipe describes a simple scenario where a single asset is managed by an omnibus wallet. The process involves setting up the omnibus wallet structure with pools, creating virtual accounts for customers, and then demonstrating deposit and withdrawal operations.

### Step 1: Create the omnibus wallet[​](./index.md#step-1-create-the-omnibus-wallet "Direct link to Step 1: Create the omnibus wallet")

First we create the omnibus wallet, and associate it with a primary asset.

- Navigate to **omnibus wallets** and click **create**.
- Provide a **name** for the omnibus wallet and optionally a **description**.
- Select the **primary asset** for the wallet.
- Optionally add **labels** for the omnibus wallet.
- In the **data model configuration** section, select **model virtual accounts as pools in an asset** as the **virtual accounts data model**. This will provide a set of configuration to the omnibus wallet that describes how virtual accounts will be represented in the data model. For this recipe a single asset will represent all of the virtual accounts in this omnibus wallet, and for each virtual account there will be a pool and a contract address. This configuration is fully customizable and can optionally be edited by clicking on the `<>` (code view) button.

Click **add** to create the omnibus wallet, and see the dashboard view of the new omnibus wallet.

### Step 2: Add pools to the omnibus wallet[​](./index.md#step-2-add-pools-to-the-omnibus-wallet "Direct link to Step 2: Add pools to the omnibus wallet")

Next we add two pools to the omnibus wallet, one for customer deposits and one for customer withdrawals. Each of these pools will represent three on-chain accounts, while being treated as a single logical store of value.

- From the dashboard of the omnibus wallet, click **add pool**.
- Name the first pool **Deposits** and optionally provide a description.
- The asset will already be set to the primary asset of the wallet.
- Optionally add labels, and click **add** to add the deposits pool.

### Step 3: Add pool accounts to the pools.[​](./index.md#step-3-add-pool-accounts-to-the-pools "Direct link to Step 3: Add pool accounts to the pools.")

Next we will add three pool accounts to the deposits pool and three pool accounts to the withdrawal pool. Each pool account will be represented by a wallet which is associated with a key. Follow these steps to create the pool accounts, and their associated wallets and keys.

- From the dashboard of the new **deposits** pool click **add pool accounts**.
- Create a wallet which will hold a portion of the value this pool represents:
- Click **select** in the **wallet** field to create and select a new wallet.
- Click **add wallet** to add a new wallet which will represent a portion of the value in the deposit pool.
- Select **a wallet associated with a key in a key management service** as the type.
- Name the wallet **deposits-wallet-1** and optionally provide a description.
- In the **styling** section, upload an icon to represent the wallet.
- Create a key which will be associated with this wallet:
- Click **select** in the **key** field, to add and select the key which will hold the value for this wallet.
- Create a folder called **deposits-keys**, and add a key to the folder called **deposits-key-1**. Ensure the new key is selected and click **select** to choose this key for the new wallet.
- Finish creating the wallet with the associated key:
- The **asset** which will be associated with this wallet will already be selected.
- Click **add** to add the new wallet.
- Finish creating the pool account with the associated wallet:
- Ensure the wallet is selected and click **select** to associate it with the new pool.
- The pool account is ready to be created. Ensure that **deposits-wallet-1** is selected and click **create**.
- Create the other pool accounts required for this recipe:
- Repeat these steps to create two more deposit pools. Name the associated wallets **deposits-wallet-2** and **deposits-wallet-3**, and name the associated keys **deposits-key-2** and **deposits-key-3**, and add them into the **deposits-keys** folder.
- Now create three **withdrawal** pool accounts by following the same steps and swapping **deposits** for **withdrawal** when naming the wallets, key folder, and keys.

The deposit pool accounts and withdrawal pool accounts are now ready. Click on the name of omnibus wallet at the top of the screen to return to the omnibus wallet dashboard.

### Step 4: Create virtual accounts[​](./index.md#step-4-create-virtual-accounts "Direct link to Step 4: Create virtual accounts")

Create virtual accounts for each customer. Virtual accounts represent customer balances off-chain. Add a label to each virtual account called `iban` with a unique reference number.

> Note:
>
> Virtual accounts, as with many constructs in the Kaleido platform, can be labelled with useful contextual metadata. If there are particular virtual account labels that are important, they can be elevated to columns in the virtual account tables in the UX. To do this, open the omnibus wallet, choose 'edit omnibus wallet' from the menu, and add a snippet to the configuration box

```
virtualAccountLabels: [{    "displayName": "my-display-name",    "labelName": "my-label"}]
```

> Now, if you assign labels called `my-label` to virtual accounts, the value will be shown prominently in the table in a column called `my-display-name`.

- First navigate to one of the accounts in your deposit pool and copy the **identifier** (the 0x address). This will be required during creation of the virtual accounts.
- Return to the omnibus wallet dashboard, and click the `+` button in the **virtual accounts** section.
- Provide a **name**, for example **customer-1**, and optionally a **description** for the virtual account.
- Add a label `sweep_account` with the value set to the acount identifier of your chosen deposit account. This instructs the sweeper task that we will configure later where to sweep funds to when they arrive in this account.
- Optionally add any further labels to the virtual account.
- Click **add** to add the virtual account to the omnibus wallet.
- Repeat these steps to add more virtual accounts.

### Step 5: Create deposit accounts for virtual accounts[​](./index.md#step-5-create-deposit-accounts-for-virtual-accounts "Direct link to Step 5: Create deposit accounts for virtual accounts")

Create a deposit account for each virtual account. Deposit accounts allow for value to be transferred into a virtual account. These can optionally be backed by an on-chain account.

- Navigate into the first virtual account, and click the `+` button in the **deposit accounts** section.
- Provide a **name**, for example **customer-1-deposits**, and optionally a description.
- The primary asset of the omnibus wallet will be preselected.
- For this recipe, each deposit account will have an on-chain account. Configure this in the following steps:
- In the **wallet** field click **select** to create and select the wallet which will be associated with this deposit account.
- Click **add wallet** to add a new wallet.
- Choose to create **a wallet associated with a key in a key management service**.
- Provide a name for the wallet, for example **customer-1-wallet**.
- In the **key** section, click **select** to add and select a key for the wallet.
- Create a folder called **customer-keys**.
- Navigate into the folder, and create a key called **customer-1-key**.
- Ensure the key is selected and click **select**.
- The primary asset for the wallet will already be selected by default.
- Optionally add **labels** to the wallet.
- In the **styling** section, upload an icon to represent the wallet.
- Click **add** to add the wallet.
- On the **select a wallet** screen, ensure the new wallet is selected and click **select** to return to the **add deposit account** screen.
- Click **add** to add the deposit account.
- Repeat these steps to create a deposit account for each virtual account.

### Step 6: Create a sweeper task[​](./index.md#step-6-create-a-sweeper-task "Direct link to Step 6: Create a sweeper task")

When customers make deposits to their deposit accounts, it is the job of a sweeper task to notice the deposit, transfer (or sweep) it from the customer deposit account into the deposit pool, and update the index to record the additional value in the customer virtual account.

This task is highly configurable and customizable to specific use cases. The example below is tailored to this recipe.

To create the task:

- Take a copy of the sweeper task below and replace the variable `<REPLACE_FLOW_ID>` in two places with the ID of the API flow that is deployed for this ERC20 contract, and `<REPLACE_CONNECTOR_SERVICE_NAME>` in two places with the name of the connector service that owns the API flow. You can get this ID by navigating to your connector stack, opening up the API, and copying the ID field.

> Note:
>
> Are you using an OpenZeppelin v4 ERC20 contract? This spells **value** as **amount**, so please replace the line: "value": input.info.amount with the line "amount": input.info.amount

```
steps:  - dynamicOptions:      addresses:        equal:          - caseInsensitive: false            field: "'address'"            value: input.info.to    name: lookup    options: null    stopCondition: $exists(steps.lookup.data.addresses.items[0].labels.sweep_account)      = false or      $exists(steps.lookup.data.addresses.items[0].labels.virtual_pool) = false    type: data_model_query  - dynamicOptions: {}    name: sweep    options:      template: steps.lookup.data    type: jsonata_template  - dynamicOptions:      body: |-        {          "input": {            "input": {              "account": input.info.to            },            "to": input.info.address          }        }    name: balance    options:      bodyJSONEncoding: json      method: POST      path: /api/v1/apis/<REPLACE_FLOW_ID>/api/view/balanceOf      service: <REPLACE_CONNECTOR_SERVICE_NAME>    type: service_request  - dynamicOptions:      body: |-        {          "input": {            "input": {              "to": steps.lookup.data.addresses.items[0].labels.sweep_account,              "value": input.info.amount            },            "key": input.info.to,            "to": input.info.address          }        }    name: initiate_sweep    options:      bodyJSONEncoding: json      method: POST      path: /api/v1/apis/<REPLACE_FLOW_ID>/api/send/transfer      service: <REPLACE_CONNECTOR_SERVICE_NAME>    type: service_request  - dynamicOptions:      transfers: |-        [{           "updateType": "create_or_replace",           "protocolId": input.info.protocolId,           "to": steps.lookup.data.addresses.items[0].labels.sweep_account,           "amount": input.info.amount,           "transactionHash": input.info.transactionHash,           "parent": {              "type": "pool",              "ref": steps.lookup.data.addresses.items[0].labels.virtual_pool           }        }]    name: virtual_transfer    options: {}    type: data_model_updateexampleInput: >-  {    "id": "aev:jll2dohjwm",    "info": {      "address": "0xadc8efd1e1706994182d4f8fbdfdf661806a6d8f",      "amount": "2222000000",      "blockNumber": 216416,      "from": "0x419a3865b569b47336e84db378c74444c2a3547e",      "protocolId": "000000216416/000000/000000",      "to": "0x82cb278d656744417f3cf1ba2ad6fdac85581e06",      "transactionHash": "0x5bd1df78de92df225421421d4f1c158a7f3a019affaae10257b048b3609df57b"    },    "name": "transfer-000000064436_000008_000008",    "asset": "ast:b6z8tplkje",    "topic": "erc20_0xbc9bbf34398cd467e8f7802f51d46988add3ceb3/transfer-000000064436_000008_000008",    "parent": {      "ref": "apl:z370vmot3b",      "type": "pool"    },    "created": "2025-08-05T07:21:40.429203819Z",    "updated": "2025-08-05T07:21:40.429203819Z",    "activity": "act:abs7z4crdm",    "sequence": 530  }description: ""
```

- Navigate to your tokenization stack and choose **Automation** and then **Tasks**
- Click **Create task** and name it **sweeper**
- In the builder toolbar, click the `<>` icon to switch to source view, and paste your sweeper task YAML
- Click **Save version**

Next we will configure a trigger to call the sweeper when a data model update occurs.

- In your tokenization stack, click **Automation** and then **Data model listeners**
- Click **Create listener**
- Name it **trigger_sweeper**, and select your new **sweeper** task and version in the **Invoke task** section
- Under the **Advanced** section, set:
- **Batch size** to 50
- **Error handling** to Skip
- **Topic filter** to `^erc20_<CONTRACT_ADDRESS\>\/transfer-.*$` - subtituting in your contract address
- Click **Create**, and the listener will begin listening for data model events

The sweeper task is now active, and will watch the customer deposit accounts for transactions, and sweep them into the deposit pool automatically.

### Step 7: Start transferring value[​](./index.md#step-7-start-transferring-value "Direct link to Step 7: Start transferring value")

The omnibus wallet is ready. Start by transferring value into a customer deposit account.

- Navigate to the environment dashboard and click into **operations and resources**.
- Click the **launch** button to open the **Business Operations Center**.
- Navigate to **omnibus wallets** and click into the omnibus wallet.
- Click into the **customer-1** virtual account, and into **customer-1-deposits**, or the equivalent names chosen in the previous steps.
- View the associated **wallet** and click on the wallet name to see the address.
- The next step is to transfer value into this wallet. This can be done from another wallet in the Business Operations Center if there is already one with currency available to use in this recipe.
- Optional: To mint to a wallet to set this up, return to the admin UI and navigate to the Web3 Middleware connector stack. In the **custom APIs** section, open the **OpenAPI UI** view. Invoke the **submit.mint** operation, minting to a wallet which will be used to transfer value into the customer account. Then transfer currency to the customer deposit account from the account which has been minted to.
- Once currency has been transferred into the customer deposit account, observe the value being swept into the **deposit pool** by clicking into the **deposit pool** and viewing the balance.
