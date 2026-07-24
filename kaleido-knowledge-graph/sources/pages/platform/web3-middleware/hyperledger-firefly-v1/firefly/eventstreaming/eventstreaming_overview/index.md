---
title: "Event streaming"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/firefly/eventstreaming/eventstreaming_overview
scraped_at: 2026-07-23T15:55:34.177Z
---

# Event streaming

Firefly supports the ability to configure blockchain event listeners, which define specific emitted smart contract signatures that developers would like Firefly to index. This functionality is especially useful in a Consortium, or Public Chain setting where transactions might be submitted from multiple sources and only a subset of which provide important context to your application.

Once an event is indexed by Firefly through a `Listener`, those events can be delivered back to your application via Webhook or Websocket connection through a `Subscription`. Additional information on event listeners and underlying configuration options are available in the open source [FireFly documentation](https://hyperledger.github.io/firefly/latest/reference/types/event/)

Specific examples showing you how to configure a subscription from your Firefly Enterprise node to an external endpoint, distributed via Webhooks or Websockets, can be found at the links below:

- [Webhooks](../webhooks/index.md)
- [Websockets](../websockets/index.md)
