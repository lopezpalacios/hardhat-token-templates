---
title: "Hosted providers - ERC-20 indexer"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/hosted-provider-erc20-indexer
scraped_at: 2026-07-23T15:54:40.815Z
---

# Hosted providers - ERC-20 indexer

Deploy a custom handler to process ERC-20 transfer events from an indexer stream.

This tutorial walks you through the complete workflow of building a custom event handler, deploying it to the Kaleido platform, and wiring it into an EVM indexer event stream to process ERC-20 token transfer events.

<details>
<summary>Good for</summary>

- Processing ERC-20 transfer events with custom business logic
- Routing indexed blockchain data to an asset manager for portfolio tracking
- Building custom event enrichment or transformation pipelines

</details>

<details>
<summary>Works well with</summary>

- [Asset indexing](../../../digital-assets/tokenization/indexing/index.md) for sourcing blockchain events
- [Web3 Middleware](../../../web3-middleware/overview/index.md) for EVM connector and stream factories
- [Digital Assets](../../../digital-assets/overview/index.md) for asset management and tokenization

</details>

<details>
<summary>Prerequisites &amp; corequisites</summary>

- A Chain Infrastructure stack with a Besu network configuration, node, and EVM gateway
- A Web3 Middleware stack with an EVM connector
- A Digital Assets stack with an asset manager
- A deployed ERC-20 smart contract
- A key with a public identifier of type Ethereum address
- A custom handler container image (Docker image) ready to upload

</details>

<details>
<summary>Consider alternatives if</summary>

- You only need standard ERC-20 indexing without custom processing logic — use the built-in [ERC-20 indexing recipe](../indexing/erc20-indexing/index.md) instead
- You want to process events using workflow engine tasks rather than a custom microservice

</details>

## Preparation[​](./index.md#preparation "Direct link to Preparation")

#### Background

The hosted providers feature lets you run custom microservices on Kaleido that act as event processors in indexer streams. Instead of using the built-in workflow engine to handle events, you deploy your own container image that receives events and processes them according to your custom logic.

The flow involves three Kaleido services working together: an **artifact registry** stores your container image, a **provider proxy** discovers and routes to your handler, and a **provider service** runs your handler as a managed runtime.

#### Co-requisites

Before starting this tutorial, you should have already:

- Created and initialized a Web3 Middleware stack with a custom API and stream factory
- Deployed an ERC-20 contract via the custom API
- Noted the deployed contract address (available on the transaction details page)

## Step 1: Create the artifact registry service[​](./index.md#step-1-create-the-artifact-registry-service "Direct link to Step 1: Create the artifact registry service")

1. Navigate to your environment's **Services** page.
2. Click **Create service** and select **Artifact registry**.
3. Enter a name (e.g., `my-artifact-registry`) and click **Create**.
4. Wait for the service to reach `ready` status.

## Step 2: Create the provider proxy service[​](./index.md#step-2-create-the-provider-proxy-service "Direct link to Step 2: Create the provider proxy service")

1. From the **Services** page, click **Create service** and select **Provider proxy**.
2. Enter a name (e.g., `my-provider-proxy`) and click **Create**.
3. Wait for the service to reach `ready` status.

## Step 3: Create a namespace and repository[​](./index.md#step-3-create-a-namespace-and-repository "Direct link to Step 3: Create a namespace and repository")

1. Navigate to the artifact registry service.
2. Click **Namespaces** in the side navigation.
3. Click **Add namespace**, enter a name (e.g., `my-handlers`), and click **Create**.
4. Click the new namespace row to drill in.
5. Click **Add repository**, enter a name (e.g., `erc20-handler`), and click **Create**.

## Step 4: Upload your handler image[​](./index.md#step-4-upload-your-handler-image "Direct link to Step 4: Upload your handler image")

You can upload your container image via the browser or terminal.

### Browser upload[​](./index.md#browser-upload "Direct link to Browser upload")

1. Click the repository row to navigate to its tags page.
2. Click **Upload artifact**.
3. Select **Upload from browser**.
4. Drag and drop your `.tar` or `.tar.gz` image file into the drop zone.
5. Enter a tag (e.g., `v1`) in the **Tag / version** field.
6. Click **Upload** and wait for the upload to complete.

### Terminal upload[​](./index.md#terminal-upload "Direct link to Terminal upload")

Alternatively, push from your terminal:

```
docker login <registry-hostname> -u <api-key-name> -p <api-key-value>docker tag my-handler:latest <registry-hostname>/my-handlers/erc20-handler:v1docker push <registry-hostname>/my-handlers/erc20-handler:v1
```

The registry hostname and authentication details are shown in the **Upload artifact** modal's terminal tab.

## Step 5: Prepare the provider configuration[​](./index.md#step-5-prepare-the-provider-configuration "Direct link to Step 5: Prepare the provider configuration")

Create a `config.json` file that tells your handler how to connect to the services it needs:

```
{  "processorMode": "erc20",  "assetManager": {    "account": "<platform-hostname>",    "environment": "<environment-id>",    "serviceName": "<asset-manager-service-id>",    "auth": {      "keyName": "<api-key-name>",      "keyValue": "<api-key-value>"    }  },  "erc20": {    "contractAddress": "<deployed-contract-address>",    "contractName": "ERC20",    "contractSymbol": "MCC",    "chain": "Besu"  },  "evmConnector": "<evm-connector-service-id>"}
```

Replace the placeholder values with your actual environment details:

- `<platform-hostname>` — Your Kaleido API gateway hostname (without protocol or trailing path)
- `<environment-id>` — The ID of your environment
- `<asset-manager-service-id>` — The service ID of your asset manager
- `<api-key-name>` and `<api-key-value>` — Credentials for authenticating with the asset manager
- `<deployed-contract-address>` — The on-chain address of your ERC-20 contract
- `<evm-connector-service-id>` — The service ID of your EVM connector (with colons replaced by dashes)

## Step 6: Create the provider service[​](./index.md#step-6-create-the-provider-service "Direct link to Step 6: Create the provider service")

1. Navigate to the **Services** page and click **Create service**.
2. Select **Provider** from the catalog.
3. Enter a service name (e.g., `erc20-provider-v1`).
4. In the artifact picker, select your namespace, repository, and tag (e.g., `my-handlers` > `erc20-handler` > `v1`).
5. Upload the `config.json` file you prepared in Step 5 via the file drop zone.
6. Click **Create**.

Kaleido deploys your container image as a managed runtime and registers the provider with the provider proxy.

## Step 7: Verify the provider is connected[​](./index.md#step-7-verify-the-provider-is-connected "Direct link to Step 7: Verify the provider is connected")

1. Navigate to the **provider proxy service**.
2. Click **Providers** in the side navigation.
3. Verify that your new provider appears in the table with a `CONNECTED` status.

If the status shows `ERROR`, click the info icon to see diagnostic details. Common issues include incorrect configuration values or the handler image failing to start.

## Step 8: Create an event stream with the custom handler[​](./index.md#step-8-create-an-event-stream-with-the-custom-handler "Direct link to Step 8: Create an event stream with the custom handler")

Create an event stream via the stream factory API that routes ERC-20 transfer events to your custom provider. Use the EVM connector's REST API:

```
curl -X POST \  "<connector-endpoint>/api/v1/stream-factories/<stream-factory-id>/api/streams" \  -H "Content-Type: application/json" \  -u "<api-key-name>:<api-key-value>" \  -d '{    "name": "erc20-transfer-events",    "description": "Contract events for ERC20 transfers",    "parameters": {      "addresses": ["<contract-address>"],      "eventSignatures": ["Transfer(address,address,uint256)"],      "fromBlock": "latest",      "includeInputs": true,      "requiredConfirmations": 0,      "batchSize": 50,      "pollTimeout": "30s"    },    "eventProcessor": {      "type": "handler",      "handler": {        "name": "erc20-indexer",        "provider": "<provider-service-id>"      }    }  }'
```

Key fields in the event stream payload:

| Field | Description |
| --- | --- |
| `parameters.addresses` | The contract address(es) to monitor for events |
| `parameters.eventSignatures` | Event signatures to filter (e.g., ERC-20 `Transfer`) |
| `parameters.fromBlock` | Starting block (`latest`, `earliest`, or a block number) |
| `parameters.batchSize` | Number of events to process per batch |
| `parameters.pollTimeout` | How often to poll for new events |
| `eventProcessor.type` | Must be `handler` to use a custom provider |
| `eventProcessor.handler.name` | A name for the handler reference |
| `eventProcessor.handler.provider` | The provider service ID (with colons replaced by dashes) |

## Verifying the integration[​](./index.md#verifying-the-integration "Direct link to Verifying the integration")

Once the event stream is created, your custom handler begins receiving ERC-20 transfer events. To verify:

1. **Check provider status** — In the provider proxy's Providers page, confirm the provider remains in `CONNECTED` status.
2. **Trigger a transfer** — Execute an ERC-20 transfer on your deployed contract to generate events.
3. **Check your handler's output** — Depending on your handler implementation, verify that events are being processed correctly (e.g., asset records created in the asset manager, logs emitted, etc.).

## Updating your handler[​](./index.md#updating-your-handler "Direct link to Updating your handler")

When you have a new version of your handler image:

1. Upload the new image to the artifact registry with a new tag (e.g. `v2`).
2. Navigate to the provider service and click **Edit** or go to **Runtime Settings** > **Update Image**.
3. Select the new tag in the artifact picker and save.

The runtime restarts with the updated image. The event stream continues to route events to the provider — no stream reconfiguration is needed.
