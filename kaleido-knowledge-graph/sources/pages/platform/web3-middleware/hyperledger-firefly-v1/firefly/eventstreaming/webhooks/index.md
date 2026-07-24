---
title: "Subscriptions via webhooks"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/firefly/eventstreaming/webhooks
scraped_at: 2026-07-23T16:10:42.307Z
---

# Subscriptions via webhooks

## Using Webhook Event Delivery with the Kaleido platform[​](./index.md#using-webhook-event-delivery-with-the-kaleido-platform "Direct link to Using Webhook Event Delivery with the Kaleido platform")

When you create a subscription in Firefly it will track delivery of events from a particular subscription to an application and ensures messages are delivered reliably. Webhook transport allows Firefly to make HTTP calls against your application's API when events matching your subscription are emitted.

Webhooks work well for serverless functions (such as AWS Lambda) and integration with SaaS applications. On the Kaleido platform, your Firefly service can be configured with a certificate to present to the API being called to establish mutual TLS when calling your application.

### Pre-Requisites[​](./index.md#pre-requisites "Direct link to Pre-Requisites")

This tutorial assumes that you have already deployed a smart contract through the Smart Contract Manager, submitted a few transactions through your Firefly [Smart Contract API](../../contract-apis/index.md) which result in events being emitted, and created a Firefly listener through the Smart Contract Manager to index these events.

Prior to starting this you should also create an endpoint that can accept events via webhooks. Popular free sites for this can include [webhook.site](https://webhook.site/) or [pipedream.com](https://pipedream.com/)

### Create a Subscription[​](./index.md#create-a-subscription "Direct link to Create a Subscription")

Creating a subscription must be done through the API. Open the Firefly service API by navigating to your Firefly service, going to *Configuration*, and clicking *Open APIUI*

Open the Kaleido platform API and find the API to create the subscription to the event and click "Try it out!"

![Firefly API](../../../../../../../assets/docs.kaleido.io/platform/assets/images/subscription_firefly_api-da6475633228cdb200f52178664d5526.png)

Find the `POST /subscriptions` endpoint to create a new subscription for an application to receive events from FireFly. The following code block demonstrates the minimum configuration necessary to set up a subscription. This request body:

- Sets the transport method to utilize *webhooks*
- A filter to define which events will be transmitted, shown either as a regex topic expression or listener ID
- The first event which should be delivered, can be set to *oldest*, *newest*, or a specific event sequence
- The URL endpoint to invoke

```
{  "transport": "webhooks",  "name": "app1",  "filter": {    // Option 1    "blockchainevent": {      "listener": "{ID_OF_LISTENER}"    }    // Option 2    "topic":{      "regex expression"    }  },  "options": {    "firstEvent": "newest",    "url": *insert_url_here*  }}
```

Click "Execute" and verify that you get a successful response.

Additional detailed documentation about leveraging webhooks for event subscriptions can be found in the [Firefly OS Documentation](https://hyperledger.github.io/firefly/latest/reference/types/subscription/#webhooks), including details about managing event batch sizes, managing retries for non-2xx HTTP status codes, and more.

### Execute a Transaction[​](./index.md#execute-a-transaction "Direct link to Execute a Transaction")

Once you've set up your subscription, execute a transaction that will emit an event and be indexed by one of the configured listeners. Ensure that the subscription you just set up is configured filter events based on the appropriate listener ID or listener topic filter.

If successful, an event should be delivered to the url endpoint configured in your subscription.
