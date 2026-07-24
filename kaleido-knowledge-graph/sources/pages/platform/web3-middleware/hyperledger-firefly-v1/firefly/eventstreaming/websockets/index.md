---
title: "Subscriptions via websockets"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/firefly/eventstreaming/websockets
scraped_at: 2026-07-23T15:55:34.977Z
---

# Subscriptions via websockets

## Using Websocket Event Delivery with the Kaleido platform[​](./index.md#using-websocket-event-delivery-with-the-kaleido-platform "Direct link to Using Websocket Event Delivery with the Kaleido platform")

When you create a subscription in Firefly it will track delivery of events from a particular subscription to an application and ensures messages are delivered reliably. Websockets are the preferred method for subscription event delivery for applications which have a backend server runtime. WebSockets are well supported by all popular application development frameworks, and are very firewall friendly for connecting applications into your FireFly service.

### Pre-Requisites[​](./index.md#pre-requisites "Direct link to Pre-Requisites")

This tutorial assumes that you have already deployed a smart contract through the Smart Contract Manager, submitted a few transactions through your Firefly [Smart Contract API](../../contract-apis/index.md) which result in events being emitted, and created a Firefly listener through the Smart Contract Manager to index these events.

In this example, we will utilize [Postman](https://learning.postman.com/docs/sending-requests/websocket/websocket-overview/) as the to act as the backend server that Firefly will interact with and share events to initiate connections.

### Create a Subscription[​](./index.md#create-a-subscription "Direct link to Create a Subscription")

Creating a subscription must be done through the API. Open the Firefly service API by navigating to your Firefly service, going to *Configuration*, and clicking *Open APIUI*

Open the Kaleido platform API and find the API to create the subscription to the event and click "Try it out!"

![Firefly API](../../../../../../../assets/docs.kaleido.io/platform/assets/images/subscription_firefly_api-da6475633228cdb200f52178664d5526.png)

Find the `POST /subscriptions` endpoint to create a new subscription for an application to receive events from FireFly. The following code block demonstrates the minimum configuration necessary to set up a subscription. This request body:

- Sets the transport method to utilize *websockets*
- A filter to define which events will be transmitted, shown either as a regex topic expression or listener ID
- The first event which should be delivered, can be set to *oldest*, *newest*, or a specific event sequence

```
{  "transport": "websockets",  "name": "app1",  "filter": {    // Option 1    "blockchainevent": {      "listener": "{ID_OF_LISTENER}"    }    // Option 2    "topic":{      "regex expression"    }  },  "options": {    "firstEvent": "oldest"  }}
```

Click "Execute" and verify that you get a successful response.

### Establishing a connection from Postman[​](./index.md#establishing-a-connection-from-postman "Direct link to Establishing a connection from Postman")

Once the subscription has been created successfully it's time to connect your backend to Firefly for event delivery.

To do this, get your Firefly websocket URL from the Firefly service configuration page. This will take the form `wss://{urlbody}/endpoint/{environmentName}/{servicename}/rest/ws`. Ensure that you pass in appropriate credentials when making a connection request.

Once connected, send a WSStart JSON payload, filling in the details for your Firefly namespace

> `{"type":"start", "namespace":"fireflyServiceName", "name":"subscriptionName"}`

Once successful, you should be able to start receiving events.

If you previously set up a listener to capture events on-chain and you set the subscription's *firstEvent* to *oldest* you should immediately see an event delivered to Postman. If this is not the case, submit a new transaction through your Firefly Smart Contract API that would be picked up by your configured listener and subscription.

Once you receive an event, you need to acknowledge the event. Each event should include an event ID. To acknowledge the event, send an acknowledgement message over your websocket:

> `{"type":"ack", "id":"368d476f-cf74-43ac-998d-614ec4d20b1f"}`

If there are additional events to deliver, Firefly will automatically send you the next event which has not yet been acknowledged

Additional detailed documentation about leveraging websockets for event subscriptions can be found in the [Firefly OS Documentation](https://hyperledger.github.io/firefly/latest/reference/types/subscription/#websockets)

### Execute additional Transactions[​](./index.md#execute-additional-transactions "Direct link to Execute additional Transactions")

Once you've set up your subscription, execute additional transaction that will emit an event and be indexed by one of the configured listeners. Ensure that the subscription you just set up is configured filter events based on the appropriate listener ID or listener topic filter.

If successful, events should continue to be successfully delivered to your websocket client and wait for acknowledgement before delivering the next message
