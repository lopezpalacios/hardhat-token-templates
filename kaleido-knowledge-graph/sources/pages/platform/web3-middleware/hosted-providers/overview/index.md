---
title: "Hosted providers"
source: https://docs.kaleido.io/platform/web3-middleware/hosted-providers/overview
scraped_at: 2026-07-23T15:55:31.545Z
---

# Hosted providers

Build, deploy, and manage custom event handler microservices on the Kaleido platform.

Hosted providers allow you to run your own custom microservices directly on the Kaleido platform. These services are deployed as container images and can be wired into event streams as custom event processors, enabling you to define exactly how blockchain events are handled and routed.

### Architecture[​](./index.md#architecture "Direct link to Architecture")

The hosted providers feature is built on three interconnected services that work together:

- **[Artifact registry](../artifact-registry/index.md)** — An OCI-compatible container registry for storing and managing your custom handler images. You push container images here, and they become available for deployment as provider services.
- **[Provider proxy service](../provider-proxy/index.md)** — An aggregator and gateway that automatically discovers and routes to all of your individual provider services. It provides a single point of monitoring for all providers in your environment.
- **[Provider service](../provider-service/index.md)** — An individual custom microservice deployed from a container image stored in the artifact registry. Each provider service runs your custom handler logic and can be referenced as an event processor in event streams.

### How it works[​](./index.md#how-it-works "Direct link to How it works")

The typical lifecycle for deploying a custom handler follows these steps:

1. **Build** your custom handler as a container image (e.g., a Docker image that processes ERC-20 transfer events).
2. **Push** the image to the artifact registry, either from your terminal using `docker push` or by uploading a `.tar` file through the browser.
3. **Create** a provider service by selecting the image from the registry and uploading a JSON configuration file that tells your handler how to connect to other services (asset manager, EVM connector, etc.).
4. **Wire** the provider into an event stream by referencing it as a `handler`-type event processor when creating a stream via the stream factory API.

Once deployed, the provider proxy automatically discovers your provider service and begins routing events to it. You can monitor health and status from the provider proxy dashboard.

### Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

Before using hosted providers, ensure the following:

- You have an environment with the necessary infrastructure (Chain Infrastructure stack, Web3 Middleware stack) if you plan to process blockchain events
- You have a container image for your custom handler ready to deploy

### Getting started[​](./index.md#getting-started "Direct link to Getting started")

If you want to jump straight into a hands-on walkthrough, see the [Hosted providers - ERC-20 indexer recipe](../../../using-the-platform/recipes/hosted-provider-erc20-indexer/index.md). Otherwise, read the individual service pages linked above to understand each component in detail.
