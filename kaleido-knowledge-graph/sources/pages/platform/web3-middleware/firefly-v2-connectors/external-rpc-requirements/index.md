---
title: "Integrating with external networks"
source: https://docs.kaleido.io/platform/web3-middleware/firefly-v2-connectors/external-rpc-requirements
scraped_at: 2026-07-23T15:55:23.314Z
---

# Integrating with external networks

Kaleido's platform allows platform administrators to create FireFly connectors to a variety of blockchain ecosystems.

When creating a new connector, you will be prompted to select either an existing ecosystem connector, or create a custom connector. If selecting a preconfigured ecosystem connector, the platform will already know default information such as the available Mainnet and Testnets for that ecosystem, their Chain IDs, and the native gas token. For Custom networks, administrators will be prompted to provide this information the Kaleido platform.

The Kaleido platform prompts you to provide a JSON RPC URL for the blockchain network.

Kaleido makes enterprise grade public and private chain infrastructure available to clients, or clients may elect to provide their own RPC URL. The details below are a guide for how platform administrators should evaluate external RPC providers when configuring the platform to ensure that the endpoint will provide the required functionality necessary for full platform functionality.

> **Note:** Speak with your Kaleido representative to learn more about our Public Chain offering or for recommended public chain RPC endpoints

### Authentication[​](./index.md#authentication "Direct link to Authentication")

External RPC endpoints may require authentication or not. For those that do not require authentication, you can simply enter the RPC URL into the connector profile and continue with your endpoint validation.

**Basic Authentication**

The Connector profile defaults to expect Basic Auth and provides an easy interface to enter the username and password credentials.

**Custom Headers**

In some cases, RPC endpoints may require authentication to be passed through in another form (such as a Bearer token, API key, or auth token). This can be configured directly on the connector service.

To do so, create the connector through the provided UI expereince without passing in any basic authentication. The connector will be unable to initialize successfully as it's unable to make RPC calls as expected. This does not prevent you from updating the service configuration with a custom header.

Once the connector is created and in a pending state, go to the Service tab in the left hand menu and select your newly created service. Go to "Edit Settings" and find the input area for "Custom Headers"

In this field, you may provide custom authentication headers, such as Auth tokens or API keys.

```
{	"Content-Type": "application/json",	"x-auth-token": "your_auth_token"}
```

**IP Whitelisting**

Kaleido does not guarantee static egress IPs and does not recommend that customers authenticate with the RPC provider via IP whitelisting

### Available RPC Methods (EVM)[​](./index.md#available-rpc-methods-evm "Direct link to Available RPC Methods (EVM)")

For EVM chains, FireFly connectors require a select list of RPC methods to be available and functioning correctly for FireFly to appropriately submit transaction and index events.

The definitive list of required methods can be found [in the ReadMe](https://github.com/hyperledger/firefly-evmconnect) of the Open Source FireFly EVMConnect. It's important that your Kaleido platform administrator verify that all of the necessary methods are available through the RPC endpoint supplied to the connector.

*Check this page in the future to find updates related to the required methods for non-EVM ecosystems as those connectors are made available*

#### Special Note on Event Listeners[​](./index.md#special-note-on-event-listeners "Direct link to Special Note on Event Listeners")

One of the most common ways in which external RPC endpoints fail to deliver expected functionality to the Kaleido platform is through incorrect management of node filters. Sometimes, RPC providers will load balance requests to backend banks of nodes. This provides a resilient service for transaction submission, but presents challenges when attempting to query the node for events, as events are delivered through filters, which are created on individual nodes.

To overcome this, RPC providers should ensure that they are able to differentiate incoming requests which may require a filter, and route that transaction to the appropriate node where the filter is configured. If a filter is not found, or incorrect, ensure that the JSON RPC response is a standard HTTP 404 response, preferably with an error message indicating "No Filter Found"

### Debugging Transactions when using Remote RPC Endpoints[​](./index.md#debugging-transactions-when-using-remote-rpc-endpoints "Direct link to Debugging Transactions when using Remote RPC Endpoints")

Preparing a blockchain transaction involves many steps, and in enterprise settings could require integration with multiple systems. This may include enterprise key management and storage solutions, KYC solutions, internal systems of record, external gas oracles, and more.

Kaleido Web3 Middleware provides complete visibility into the transaction lifecycle, allowing platform administrators to debug where in the transaction lifecycle a transaction is stuck. In some cases, this may be during a step which relies on the external RPC provider. Most commonly, this would surface during the submission or confirmation steps when the Kaleido platform is directly calling the configured RPC endpoint.

To debug issues, first confirm what step in the process a transaction is becoming stuck by looking at your transaction timeline (if using a FireFly v2 connector) or the transaction history (in the FireFly v1 Transaction Manager service). If the transaction appears to be submitted but not confirmed you'll want to reach out to the RPC provider to understand if the transaction is stuck in a node's mempool.

If the transaction is submitted and you verify that it has made its way on-chain (either through a block explorer, transaction query, or other means), but it's not showing as completed in your FireFly connector then it's likely that the platform is unable to obtain a receipt for the transaction. Most commonly, this is due to unexpected or unsupported behavior by the RPC provider in required [Event Tracking](https://github.com/hyperledger/firefly-evmconnect?tab=readme-ov-file#event-tracking) methods.
