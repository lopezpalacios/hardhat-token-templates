---
title: "Provider service"
source: https://docs.kaleido.io/platform/web3-middleware/hosted-providers/provider-service
scraped_at: 2026-07-23T15:55:32.755Z
---

# Provider service

A provider service is a custom microservice that you deploy on the Kaleido platform from a container image stored in the [artifact registry](../artifact-registry/index.md). Each provider service runs your handler logic and registers with the [provider proxy](../provider-proxy/index.md) for discovery and health monitoring.

Provider services are commonly used as event processors in event streams, allowing you to define custom logic for handling blockchain events (e.g., processing ERC-20 transfers, enriching indexed data, or triggering downstream workflows).

### Creating a provider service[​](./index.md#creating-a-provider-service "Direct link to Creating a provider service")

The creation flow is a guided wizard with two steps:

#### Step 1: Select artifact[​](./index.md#step-1-select-artifact "Direct link to Step 1: Select artifact")

Use the three-level cascading artifact picker to choose your container image:

1. **Namespace** — Select the namespace in your artifact registry.
2. **Repository** — Select the repository within that namespace.
3. **Tag** — Select the specific image tag (version) to deploy.

The artifact picker automatically detects the artifact registry service in your environment. If you have not yet uploaded an image, see [Uploading artifacts](../artifact-registry/index.md#uploading-artifacts).

#### Step 2: Upload configuration[​](./index.md#step-2-upload-configuration "Direct link to Step 2: Upload configuration")

Upload a JSON configuration file that tells your handler how to connect to the services it needs. Drop a `config.json` file into the file upload zone.

The configuration structure depends on your handler implementation. For an ERC-20 event processor, a typical configuration looks like:

```
{  "processorMode": "erc20",  "assetManager": {    "account": "<platform-hostname>",    "environment": "<environment-id>",    "serviceName": "<asset-manager-service-id>",    "auth": {      "keyName": "<api-key-name>",      "keyValue": "<api-key-value>"    }  },  "erc20": {    "contractAddress": "<deployed-contract-address>",    "contractName": "ERC20",    "contractSymbol": "MCC",    "chain": "Besu"  },  "evmConnector": "<evm-connector-service-id>"}
```

| Field | Description |
| --- | --- |
| `processorMode` | The type of event processing logic to use (e.g., `erc20`) |
| `assetManager.account` | The platform hostname for the asset manager API |
| `assetManager.environment` | The environment ID where the asset manager runs |
| `assetManager.serviceName` | The service ID of the asset manager |
| `assetManager.auth` | API key credentials for authenticating with the asset manager |
| `erc20.contractAddress` | The on-chain address of the deployed ERC-20 contract |
| `erc20.contractName` | A display name for the contract |
| `erc20.contractSymbol` | The token symbol |
| `erc20.chain` | The blockchain type (e.g., `Besu`) |
| `evmConnector` | The service ID of the EVM connector (with colons replaced by dashes) |

#### Submit[​](./index.md#submit "Direct link to Submit")

Click **Create** to deploy the provider service. Kaleido creates both the service and its backing runtime from the selected container image. The provider automatically registers with the provider proxy once it starts up.

### Dashboard[​](./index.md#dashboard "Direct link to Dashboard")

The provider service dashboard shows two information cards:

- **Provider status** — The current status of this provider (ID, name, and health state queried through the provider proxy).
- **Provider proxy link** — A cross-link to the associated provider proxy service with its status, so you can quickly check the aggregated view.

### Updating the container image[​](./index.md#updating-the-container-image "Direct link to Updating the container image")

You can update the container image for a running provider service without recreating it. There are two ways to do this:

#### From the edit page[​](./index.md#from-the-edit-page "Direct link to From the edit page")

1. Navigate to the provider service and click **Edit** in the side navigation.
2. Use the artifact picker to select a new namespace, repository, or tag.
3. Click **Save** to apply the update.

#### From runtime settings[​](./index.md#from-runtime-settings "Direct link to From runtime settings")

1. Navigate to the provider service and click **Runtime Settings** in the side navigation.
2. Click the **Update Image** button.
3. Use the artifact picker in the modal to select a new repository and tag.
4. Click **Update** to push the new image to the runtime.

In both cases, the runtime restarts with the new image. This is useful for deploying new versions of your handler without interrupting the service configuration.

### Monitoring[​](./index.md#monitoring "Direct link to Monitoring")

You can monitor provider service health in two places:

- **Provider service dashboard** — Shows the individual provider's status.
- **Provider proxy Providers page** — Shows the aggregated status of all providers, with `CONNECTED` or `ERROR` states and inline error details.

A provider in `CONNECTED` status is healthy and ready to process events. If you see `ERROR`, check the error details in the provider proxy for diagnostic information.
