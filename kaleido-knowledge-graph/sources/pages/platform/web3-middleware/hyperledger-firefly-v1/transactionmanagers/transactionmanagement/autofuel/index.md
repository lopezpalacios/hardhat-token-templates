---
title: "Auto-fueling"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/transactionmanagement/autofuel
scraped_at: 2026-07-23T15:55:43.189Z
---

# Auto-fueling

The Kaleido platform provides an Auto-fueling gas transfer feature that automatically funds a signing address in order to pay for gas. This allows signing addresses with zero gas funds to submit transactions and be automatically funded before the transaction is submitted. The auto-fueling transfers are recorded as separate transactions in the transaction database and there will only be a single auto-fueling transfer transaction in-flight for each signing address at any given time. This feature can be turned on by providing a signing address as the source of funds. This signing address must be managed in the same key manager service that is used by the transaction handler.

The auto-fueling transfer transactions are initiated by [transaction engines](../transactionengine/index.md) and tracked by a global balance manager component. An auto-fueling process consists of 3 main steps:

#### Calculating the amount required by the in-flight transactions[​](./index.md#calculating-the-amount-required-by-the-in-flight-transactions "Direct link to Calculating the amount required by the in-flight transactions")

At the end of every transaction engine polling loop, the transaction manager will have detailed information on how many in-flight transactions have gas price and gas limit available and the total required amount by adding them up. If proactive fueling is not configured, then this amount will be used for the next steps.

Proactive fueling is a feature to pre-transfer funds to cover the gas cost of future transactions. This feature is useful to reduce the gas wasted on separate transfer transactions when you know the number of transactions that frequently happen together beforehand. To enable this feature, you need to provide a total number of transactions for which the fueling amount should be calculated. If the number of in-flight transactions is below this number, the proactive cost estimation method is used to estimate costs for the future transaction. The proactive cost estimation method is also configurable.

The image below shows an example of auto-fueling amount calculation with the following setup:

- A signing address with a balance of 1
- Proactive fueling total of 5 transactions
- The proactive cost estimate method is set to `max`
- 4 in-flight transactions with varying gas costs

The resulting fueling amount is 15.

![auto-fuel-step1](../../../../../../../assets/docs.kaleido.io/platform/assets/images/auto-fuel-step1-676a09f392ffc7715157b45291880867.png)

#### Creating the auto-fueling transfer transaction[​](./index.md#creating-the-auto-fueling-transfer-transaction "Direct link to Creating the auto-fueling transfer transaction")

Once the amount required is calculated from the previous step. The balance manager will check and adjust the amount further based on the following optional configurations in order:

- Minimum source address balance - If the source address balance is below this amount, no fueling transaction will occur. It ensures that the source address maintains a baseline amount of funds
- Minimum destination address balance - If a fueling transaction doesn't increase the target address balance to at least this amount, the fueling amount will be increased to meet this threshold. This ensures that every fueling transaction brings a target address up to a certain minimal balance.
- Maximum destination address balance - If the target address balance is already at or exceeds this amount, no fueling transaction will occur. If the initial fueling amount would result in a target address balance that exceeds this limit, the fueling amount will be reduced to meet this threshold. This ensures that target addresses don't exceed a certain balance threshold.
- Minimum transfer amount - If the fueling amount, after any necessary adjustments, is below this threshold, no fueling transaction will occur. This ensures that any fueling transaction exceeds a certain minimum value to make them cost-effective. However, it may cause severe delays in transaction processing

#### Submit and track auto-fueling transfer transactions[​](./index.md#submit-and-track-auto-fueling-transfer-transactions "Direct link to Submit and track auto-fueling transfer transactions")

If an auto-fueling transfer is still required after the checks in the previous step, the balance manager will first check whether there is already a transfer transaction from the source address to the destination address in-flight. If not, then a new auto-fueling transfer transaction will be created and tracked.

## Setting up Auto-fuel in the Kaleido platform[​](./index.md#setting-up-auto-fuel-in-the-kaleido-platform "Direct link to Setting up Auto-fuel in the Kaleido platform")

In this tutorial, we will go through the process of setting up the auto-fuel feature on a Polygon Mumbai chain. Note that the process is the same for any EVM-compatible chain. The Auto-fueling gas transfer feature works through the following sequence of events:

1. Create a [Key Manager](../../../../key-management/introduction/index.md) service and a keystore that contains a key to represent the wallet that is funded with ETH, MATIC, or whatever token your chain needs.
2. Create a [Transaction Manager](../overview/index.md) connected to the key manager service you've just created for the chain you are using. Toggle on the "Advanced" settings and designate the funded key as the source address for transaction auto-fueling.
3. Create a [FireFly Namespace](../../../firefly/firefly-intro/index.md) that uses the new connector and deploy a contract using a key that has no funds.
4. When the transaction occurs, transaction manager will calculate the gas fee for the transaction and the source key that is funded will automatically send tokens to the destination key that has no funds.
5. The empty wallet has funds to pay the gas fee and the transaction is successful.

### Keystore setup[​](./index.md#keystore-setup "Direct link to Keystore setup")

Head to the Key Management service and create two HD keystores. Name the first one **funded** and the second one **empty**. Then, create a key in each keystore.

For the key in the **funded** keystore, head to a faucet such as [https://mumbaifaucet.com/](https://mumbaifaucet.com/) and input the key address.

![mumbaifaucet](../../../../../../../assets/docs.kaleido.io/platform/assets/images/mumbaifaucet-dc9bbf592aec31abd630ae56ee785085.png)

Head to the Polygon Mumbai explorer [https://amoy.polygonscan.com/](https://amoy.polygonscan.com/) and check your key. It should now be funded with 0.2 MATIC.

![fundedcomplete](../../../../../../../assets/docs.kaleido.io/platform/assets/images/fundedcomplete-a4c3dc48f5857857df3575567f97ca95.png)

### Chain setup[​](./index.md#chain-setup "Direct link to Chain setup")

Next, create a [Transaction Manager](../overview/index.md) service for a Polygon chain. Make sure that you optimize settings for Public Chain and select the key manager you created above. In the URL section, put a RPC endpoint for a Polygon Mumbai chain. You can find a RPC endpoint provider [here](https://wiki.polygon.technology/docs/pos/reference/rpc-endpoints/#infrastructure-providers). The endpoint provided must have some sort of rate-limiting built in to work with the Kaleido platform.

![CreateTM](../../../../../../../assets/docs.kaleido.io/platform/assets/images/chainid-4b31db4b479ff70ed47c8604bedb768c.png)

Then toggle on "Advanced" settings. Navigate to "Transactions" > "Signer" and input the Chain ID here.

![Chain ID]

Then navigate to the "Transactions" > "Balance" > "Auto fueling" section.

![autofuelsettings](../../../../../../../assets/docs.kaleido.io/platform/assets/images/autofuelsettings-9effb2f7bc9c409397f9d89bdb84c715.png)

Here you will define the source address to request gas tokens from and the proactive fueling transaction total. For the source address, enter the key of your **funded** wallet that has 0.2 MATIC from the faucet. For the proactive fueling transaction total, select any number greater than or equal to 1. The number you choose determines the amount of gas that is transferred from your **funded** wallet to **empty** wallet. For example, if you choose 5 and the amount of gas needed is 0.002 MATIC, 0.01 MATIC will be transferred to the empty wallet. This should be enough to cover 5 transactions and transfers between the **funded** wallet and **empty** wallet would only happen again when the **empty** wallet does not have enough funds to pay for gas.

After the transaction manager is setup, setup a Namespace using this transaction manager.

![Autofuelnamespace](../../../../../../../assets/docs.kaleido.io/platform/assets/images/autofuelnamespace-73be7a27c50864e7aa3c216692e87b26.png)

### Send a transaction[​](./index.md#send-a-transaction "Direct link to Send a transaction")

To test the auto-fueling function, deploy a smart contract to the Namespace you've set up in the previous step. This can be done using the [Smart Contract](../../../../smart-contract-management/smartcontractmanagement-overview/index.md) service. Create a **Build** and then **Deploy** the contract into the Namespace.

Ensure the key that has 0 funds is selected when deploying the smart contract. To verify, there should be a message that states that the key has a balance of 0:

![Deploy Screen](../../../../../../../assets/docs.kaleido.io/platform/assets/images/autofueldeploy-194b77d6870a3da1365df8309740dd68.png)

Once your smart contract is successfully built, you can deploy it by clicking its name. This will bring you to a detailed information screen where you may click the "Deploy" button in the top right. For the keystore key, make sure it is the key of your **empty** wallet and that the key has 0 funds. Then click "Deploy".

### Verifying auto-fuel success[​](./index.md#verifying-auto-fuel-success "Direct link to Verifying auto-fuel success")

After your deployment is successful, you can head to the transaction manager dashboard to see the progress of both the deployment transaction and the auto-fueling transaction:

![TM confirm](../../../../../../../assets/docs.kaleido.io/platform/assets/images/mumbaitmconfirm-8e687c1d9667ade2bbf972231b0b6024.png)

You can also use [https://amoy.polygonscan.com/](https://amoy.polygonscan.com/) to check the transaction history for the key in the empty wallet.

![Mumbai Confirm](../../../../../../../assets/docs.kaleido.io/platform/assets/images/mumbaiscanconfirm-877f03bfedaf4d4267b4895b3f719360.png)

You should see two transactions that have happened. The first is the transfer of MATIC tokens from the **funded** wallet to the **empty** wallet and the second transaction is the contract deployment.
