---
title: "Provider proxy service"
source: https://docs.kaleido.io/platform/web3-middleware/hosted-providers/provider-proxy
scraped_at: 2026-07-23T15:55:32.043Z
---

# Provider proxy service

The provider proxy service acts as an aggregator and gateway for all [provider services](../provider-service/index.md) in your environment. It automatically discovers registered providers, routes traffic to them, and gives you a single place to monitor the health and status of all your custom handlers.

You need exactly one provider proxy service per environment. Individual provider services register with it automatically when they start up.

### Creating a provider proxy[​](./index.md#creating-a-provider-proxy "Direct link to Creating a provider proxy")

1. Navigate to your environment and click **Services** in the side navigation.
2. Click **Create service**.
3. Select **Provider proxy** from the service catalog.
4. Enter a name for your proxy and click **Create**.

Wait for the service to reach `ready` status. Once ready, any provider services you create will automatically register with this proxy.

### Monitoring providers[​](./index.md#monitoring-providers "Direct link to Monitoring providers")

The **Providers** page (accessible from the provider proxy's side navigation) shows a table of all registered provider services with the following information:

| Column | Description |
| --- | --- |
| Service name | The name of the provider service |
| Service ID | The unique identifier for the provider service |
| Status | `CONNECTED` if the provider is healthy, `ERROR` if there is a problem |

If a provider is in an `ERROR` state, click the info icon next to the status to see error details in a popover.

### Provider details[​](./index.md#provider-details "Direct link to Provider details")

Click any provider row to open a detail slide panel showing:

- Provider ID and name
- Current status
- A **Go to provider** button that navigates directly to the individual provider service dashboard

This is a quick way to jump from the aggregated view into a specific provider's configuration and settings.

### Creating a new provider[​](./index.md#creating-a-new-provider "Direct link to Creating a new provider")

You can initiate provider service creation directly from the provider proxy:

1. Click the **Create Provider** button on the Providers page.
2. This navigates you to the Provider Service creation wizard with the service name pre-populated.

See [Provider service](../provider-service/index.md) for the full creation workflow.
