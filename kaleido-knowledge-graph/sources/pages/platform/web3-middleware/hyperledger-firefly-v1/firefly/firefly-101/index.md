---
title: "FireFly 101"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/firefly/firefly-101
scraped_at: 2026-07-23T15:55:35.059Z
---

# FireFly 101

This guide shows you how to interact with smart contracts on the Kaleido platform using FireFly APIs and the Node.js SDK. You'll learn to deploy smart contracts, invoke contract methods, and subscribe to events.

**Hyperledger FireFly** is Web3 middleware that sits between your application and the blockchain. Instead of managing low-level blockchain complexity (nonces, gas, retries, event polling), you work with simple REST APIs and WebSocket subscriptions.

Want to understand FireFly's architecture and design? See [FireFly](../firefly-intro/index.md) for a deeper dive into how FireFly works and its enterprise enhancements. Otherwise, continue below to start building with the hands-on tutorial.

### What FireFly Does[​](./index.md#what-firefly-does "Direct link to What FireFly Does")

FireFly handles:

- **Transaction submission** — Nonce management, gas estimation, retries, and delivery guarantees
- **Event streaming** — Reliable delivery of blockchain events to your app via WebSockets
- **Contract abstraction** — Auto-generated REST APIs from your contract ABI
- **Multi-party messaging** — Coordinated off-chain data exchange with on-chain anchoring, see [Multi-party network](../multiparty/index.md)

### Core Concepts[​](./index.md#core-concepts "Direct link to Core Concepts")

| Concept | What it is |
| --- | --- |
| **Contract Interface (FFI)** | A blockchain-agnostic description of your contract's methods and events, generated from the ABI |
| **Contract API** | A named REST endpoint bound to a specific contract address — invoke methods via `/invoke/{method}` and query state via `/query/{method}` |
| **Listener** | Watches the blockchain for specific events from a contract and indexes them |
| **Subscription** | Routes indexed events to your application via WebSockets or webhooks |
| **Operation** | A tracked unit of work submitted to FireFly — may include one or more blockchain transactions plus off-chain steps |

> 📖 **More constructs:** See the [FireFly Reference Documentation](https://hyperledger.github.io/firefly/latest/) for the complete list of FireFly types and constructs.

> 💡 **Explore the API:** Each FireFly service includes a built-in OpenAPI (Swagger) UI. Navigate to your FireFly service in the Kaleido console and click **Endpoints → OpenAPI UI** to browse and test all available endpoints interactively.

### Key Capabilities[​](./index.md#key-capabilities "Direct link to Key Capabilities")

| Capability | What it does |
| --- | --- |
| **Contract APIs** | Auto-generated REST endpoints for your smart contract methods |
| **Transaction Engine** | Handles nonce management, retries, gas estimation, and exactly-once delivery |
| **Event Streaming** | Real-time, reliable delivery of blockchain events via WebSockets and WebHooks |
| **Idempotency** | Prevents duplicate transactions on network failures |

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

Before starting, you'll need a couple of things: your FireFly service endpoint URL, an API key for authentication and Key Management service.

### Finding Your FireFly Endpoint URLs[​](./index.md#finding-your-firefly-endpoint-urls "Direct link to Finding Your FireFly Endpoint URLs")

Your FireFly service exposes both REST and WebSocket endpoints:

| Type | Pattern |
| --- | --- |
| **REST** | `https://{account}.kaleido.cloud/endpoint/{env_id}/{service_id}/rest` |
| **WebSocket** | `wss://{account}.kaleido.cloud/endpoint/{env_id}/{service_id}/rest/ws` |

**To find your endpoint URLs:**

1. Navigate to your **Environment** in the Kaleido console
2. Click on your **Web 3 Middleware FireFly Stack** to open its details
3. Go to the **Endpoints** tab under **Resources**
4. Copy the endpoint URLs from the endpoints section

> 📖 **More details:** [Platform Endpoint URLs](../../../../using-the-platform/developers/endpoints/index.md)

### Generating an API Key[​](./index.md#generating-an-api-key "Direct link to Generating an API Key")

API keys authenticate your application with the Kaleido platform. The key name becomes your username, and the generated value becomes your password for Basic Auth.

**Steps:**

1. Navigate to your **Web 3 Middleware FireFly Stack**
2. In the sidebar, under Administration go to **Application access**
3. Click **Add Stack Permission**
4. This will navigate you to create an application and giving it access to this stack

Once you have configured the application:

1. Open your application and go to the **API Keys** tab
2. Click **Create API key**, set a name and expiration, then click **Generate**
3. **Copy the generated key immediately** — it cannot be retrieved later

> ⚠️ **Important:** Store your API key securely. If you lose the generated key, you will need to generate a new key.

Use these credentials in your SDK configuration:

- **Username**: The API key name you chose
- **Password**: The generated key value

### Setting up Key Management[​](./index.md#setting-up-key-management "Direct link to Setting up Key Management")

To sign blockchain transactions, you need a **Key Manager** configured with at least one keystore and signing key. The Key Manager securely stores and manages the cryptographic keys used to sign transactions submitted through FireFly.

**Quick steps:**

1. Navigate to **Key Manager** in the Kaleido console
2. Create a new Key Manager service (or use an existing one)
3. Add a **Keystore** — choose from AWS KMS, Azure Key Vault, HashiCorp Vault, HD Wallet, or other supported providers
4. Create or import a **Key** within your keystore

When invoking contract methods, you'll reference this key address in the `key` parameter to sign transactions.

> 📖 **Full documentation:** [Keystore & Key Management](../../../key-management/introduction/index.md)

---

## Configuring the Node.js SDK[​](./index.md#configuring-the-nodejs-sdk "Direct link to Configuring the Node.js SDK")

If you want to programtically drive the FireFly API then this section explain how to setup the FireFly Node SDK.

### Install[​](./index.md#install "Direct link to Install")

```
npm install @hyperledger/firefly-sdk
```

### Initialize the Client[​](./index.md#initialize-the-client "Direct link to Initialize the Client")

Using the endpoint URLs and API key from the [Prerequisites](./index.md#prerequisites) section:

```
import FireFly from "@hyperledger/firefly-sdk";// The namespaceBaseURL must include /api/v1 - this is the base path for all API callsconst FIREFLY_API_URL = "https://myaccount.kaleido.cloud/endpoint/e:env_id/s:service_id/rest/api/v1";const firefly = new FireFly({  // host is required by the SDK (can be set to a placeholder when using namespaceBaseURL)  host: "not-used",  baseURL: "not-used",  // namespaceBaseURL is the full path including /api/v1  namespaceBaseURL: FIREFLY_API_URL,  // WebSocket endpoint for event subscriptions  websocket: {    host: "wss://myaccount.kaleido.cloud/endpoint/e:env_id/s:service_id/rest/ws",  },  // Credentials for WebSocket authentication  username: "my-api-key-name",       // Your API key name  password: "abc123-def456-...",     // Your generated API key value  // Credentials for REST API authentication  requestConfig: {    auth: {      username: "my-api-key-name",   // Your API key name      password: "abc123-def456-...", // Your generated API key value    },  },});// Verify you can connect to FireFlyconst status = await firefly.getStatus();console.log(JSON.stringify(status, null, 2));console.log('FireFly client initialized successfully');
```

### Configuration Options[​](./index.md#configuration-options "Direct link to Configuration Options")

| Option | Description |
| --- | --- |
| `host` | Required by SDK types (can be placeholder when using `namespaceBaseURL`) |
| `namespaceBaseURL` | Full URL to the FireFly API endpoint **including `/api/v1`** |
| `websocket.host` | WebSocket URL for event subscriptions |
| `username` / `password` | API key credentials for WebSocket authentication |
| `requestConfig.auth` | API key credentials for REST API Basic Auth |

> **Important:** The `namespaceBaseURL` must include `/api/v1` at the end. The SDK appends API paths (like `/apis/{name}/query/{method}`) directly to this URL.

---

## Deploying a Smart Contract[​](./index.md#deploying-a-smart-contract "Direct link to Deploying a Smart Contract")

### Option 1: Smart Contract Manager (Recommended)[​](./index.md#option-1-smart-contract-manager-recommended "Direct link to Option 1: Smart Contract Manager (Recommended)")

The Kaleido Smart Contract Manager provides a complete UI workflow for compiling, deploying, and managing contracts.

**Steps:**

1. **Create a Build** — Navigate to **Smart Contracts → Builds → Create Build**

- Upload your Solidity source code, or
- Use a built-in template (ERC-20, ERC-721, etc.)
- Configure compiler settings and click **Create**
2. **Deploy** — Select your compiled build and click **Deploy**

- Choose your **FireFly service** (this determines which blockchain and signing key)
- Select a **Keystore** and **Key** for signing the deployment transaction
- Name the deploy action and click **Deploy**
3. **Verify** — Check **Activity → Transactions** in your FireFly service to confirm the deployment succeeded

> 📖 **Full walkthrough:** [Deploy an ERC-20 Contract](../../../../using-the-platform/getting-started/firefly-v1-getting-started/deploy-erc20-contract/index.md)

> 💡 **Note:** The examples in the rest of this guide assume you've deployed an ERC-20 token contract following the walkthrough above. If you're using a different contract, you'll need to adjust the method names (e.g., `mint`, `transfer`, `balanceOf`) and parameters to match your contract's interface.

### Option 2: Deploy via FireFly API[​](./index.md#option-2-deploy-via-firefly-api "Direct link to Option 2: Deploy via FireFly API")

For CI/CD pipelines or programmatic deployments, use the SDK client you configured above:

```
// Deploy a contractconst deployResult = await firefly.deployContract({  definition: YOUR_CONTRACT_ABI,  // Full ABI array  contract: YOUR_BYTECODE,        // Compiled bytecode (hex string)  input: [],                      // Constructor arguments  key: "0xYourSigningKey...",     // The signing key to use, this can be the public identifier or the keyHandle from Key Management });console.log("Deploy transaction:", deployResult.id);// Wait for the operation to complete and get the contract address// Another option is to way for an event as we will see belowconst operation = await firefly.getOperation(deployResult.id, { fetchstatus: true });console.log("Contract address:", operation.output?.contractLocation?.address);
```

**Key fields:**

| Field | Description |
| --- | --- |
| `definition` | The contract ABI (from compiled JSON) |
| `contract` | Compiled bytecode as hex string |
| `input` | Constructor arguments (empty array if none) |
| `key` | Signing key address (uses default if omitted) |

The deployment is asynchronous — FireFly returns a transaction ID immediately, and you can poll the operation status or listen for the completion event.

---

## Interacting with a Smart Contract[​](./index.md#interacting-with-a-smart-contract "Direct link to Interacting with a Smart Contract")

With your contract deployed, there are two main approaches to interact with it:

1. **Create a Contract API** — A named REST endpoint that wraps your contract's methods
2. **Direct Invocation** — Call contracts dynamically without creating an API

### Creating a Contract API[​](./index.md#creating-a-contract-api "Direct link to Creating a Contract API")

A **Contract API** is a REST interface that wraps your contract's functions. Once created, you can invoke methods via `/invoke/{method}` and query state via `/query/{method}`.

#### Using Smart Contract Manager[​](./index.md#using-smart-contract-manager "Direct link to Using Smart Contract Manager")

The Kaleido UI provides a guided workflow:

1. **Create a Build** — Navigate to **Smart Contracts → Builds**, upload your Solidity source or use a template (e.g., ERC-20)
2. **Deploy the Contract** — Select your build and deploy to your blockchain via your FireFly service
3. **Create API Endpoint** — Go to **Actions → New Action → Create API Endpoint**, select your build and deployed address

This registers the contract interface and creates the API in one step. Your API appears under **FireFly → Blockchain → APIs**.

> 📖 **Full walkthrough:** [Create an ERC-20 Contract API](../../../../using-the-platform/getting-started/firefly-v1-getting-started/create-erc20-contract-api/index.md)

#### Using the Node.js SDK: API with Fixed Contract Address[​](./index.md#using-the-nodejs-sdk-api-with-fixed-contract-address "Direct link to Using the Node.js SDK: API with Fixed Contract Address")

For programmatic setup with a specific contract address:

```
// Step 1: Generate a FireFly Interface (FFI) from your ABIconst ffi = await firefly.generateContractInterface({  name: "MyToken",  version: "1.0.0",  input: { abi: YOUR_CONTRACT_ABI },});// Step 2: Register the interfaceconst contractInterface = await firefly.createContractInterface({  name: "MyToken",  version: "1.0.0",  methods: ffi.methods,  events: ffi.events,});// Step 3: Create the API bound to your contract addressconst api = await firefly.createContractAPI({  name: "my-token-api",  interface: { id: contractInterface.id },  location: { address: "0xYourContractAddress..." },});console.log("API created:", api.name);// Step 4: Invoke a state-changing method (e.g., mint tokens)const mintResult = await firefly.invokeContractAPI("my-token-api", "mint", {  idempotencyKey: "mint-batch-001",  // Prevent duplicate transactions  input: {    to: "0xRecipientAddress...",    amount: "1000000000000000000",  // 1 token (18 decimals)  },  key: SIGNING_KEY,});console.log("Mint transaction:", mintResult.id);// Step 5: Query a read-only method (e.g., check balance)const balance = await firefly.queryContractAPI("my-token-api", "balanceOf", {  input: { account: "0xRecipientAddress..." },});console.log("Balance:", balance.output);
```

#### Using the Node.js SDK: API with Dynamic Contract Address[​](./index.md#using-the-nodejs-sdk-api-with-dynamic-contract-address "Direct link to Using the Node.js SDK: API with Dynamic Contract Address")

For scenarios where you need to interact with multiple contracts using the same interface (e.g., factory patterns, standard interfaces like ERC-20), create an API **without** a fixed contract address. You then specify the address on each API call.

```
// Step 1: Generate and register the interfaceconst ffi = await firefly.generateContractInterface({  name: "ERC20",  version: "1.0.0",  input: { abi: ERC20_ABI },});const contractInterface = await firefly.createContractInterface({  name: "ERC20",  version: "1.0.0",  methods: ffi.methods,  events: ffi.events,});// Step 2: Create the API WITHOUT a location/addressconst api = await firefly.createContractAPI({  name: "erc20-generic",  interface: { id: contractInterface.id },  // No location specified - address will be provided per-call});// Step 3: Specify the contract address on each invocationconst result = await firefly.invokeContractAPI("erc20-generic", "transfer", {  location: { address: "0xContractA..." },  // Specify address here  input: { to: "0x...", amount: "1000" },  key: SIGNING_KEY,});// Query a different contract with the same APIconst balance = await firefly.queryContractAPI("erc20-generic", "balanceOf", {  location: { address: "0xContractB..." },  // Different contract  input: { account: "0x..." },});
```

This is ideal for:

- **Factory contracts** — interact with many instances of the same contract type
- **Standard interfaces** — one API for all ERC-20 tokens, all ERC-721 NFTs, etc.
- **Multi-tenant applications** — same logic, different contract per tenant

---

## Invoking Contracts Without an API or Interface[​](./index.md#invoking-contracts-without-an-api-or-interface "Direct link to Invoking Contracts Without an API or Interface")

For maximum flexibility, you can skip creating both a Contract API and a registered interface. Instead, generate the FFI from your ABI and pass the method definition inline with each call. This is the simplest approach for one-off calls, scripts, or dynamic interactions.

```
// Step 1: Generate the FFI from your ABI (no registration needed)const ffi = await firefly.generateContractInterface({  name: "MyContract",  version: "1.0.0",  input: { abi: YOUR_CONTRACT_ABI },});// Step 2: Find the method you want to callconst transferMethod = ffi.methods.find(m => m.name === "transfer");// Step 3: Invoke directly, passing the method definition inlineconst result = await firefly.invokeContract({  method: transferMethod,  // Pass the method definition directly  location: { address: "0xContractAddress..." },  input: {    to: "0xRecipient...",    amount: "1000000000000000000",  },  key: SIGNING_KEY,});console.log("Transaction submitted:", result.id);// For read-only queriesconst balanceOfMethod = ffi.methods.find(m => m.name === "balanceOf");const queryResult = await firefly.queryContract({  method: balanceOfMethod,  // Pass the method definition directly  location: { address: "0xContractAddress..." },  input: { account: "0x..." },});console.log("Balance:", queryResult.output);
```

**When to use this approach:**

- **Zero setup** — no API or interface registration required
- **Maximum flexibility** — change contract, method, and address on every call
- **Scripts and tools** — quick one-off interactions
- **Dynamic ABIs** — when you don't know the contract interface ahead of time

> **Note:** If you're calling the same contract methods repeatedly, consider creating a Contract API for a cleaner developer experience.

---

## Invoking Contract Methods[​](./index.md#invoking-contract-methods "Direct link to Invoking Contract Methods")

Once your contract API is created via Smart Contract Manager, you can invoke methods using either the **Node.js SDK** or the **Swagger UI / REST API** directly.

### Using Swagger UI[​](./index.md#using-swagger-ui "Direct link to Using Swagger UI")

Each Contract API includes an auto-generated OpenAPI (Swagger) specification. To access it:

1. Navigate to your FireFly service in the Kaleido console
2. Go to **Blockchain → APIs** and select your contract API
3. Click on the API to open the Swagger UI, or download the OpenAPI JSON definition

The Swagger UI lets you test API calls directly in the browser — useful for exploration and debugging.

### State-Changing Transactions (SDK)[​](./index.md#state-changing-transactions-sdk "Direct link to State-Changing Transactions (SDK)")

```
// Mint tokens to an addressconst result = await firefly.invokeContractAPI("guide-erc20-api", "mint", {  idempotencyKey: "mint-user-123-batch-1",  input: {    to: "0x2f7898ef10559a127b834dd64244a37f304f0ca5",    amount: "1000000000000000000", // 1 token (18 decimals)  },  key: "0xddf285b3b5e017be731d09cfbf3b7a5dfa4ebeb7", // Signing key});console.log("Transaction ID:", result.id);
```

The response is immediate — the transaction is queued and processed asynchronously.

**Key parameters:**

| Parameter | Description |
| --- | --- |
| `idempotencyKey` | A unique string (up to 256 chars) that prevents duplicate transactions. If you retry a request with the same key, FireFly returns `409 Conflict` instead of submitting again. **Critical for production reliability.** |
| `input` | The method arguments matching your contract's function signature |
| `key` | The signing key address from your Key Manager |

> 📖 **More on idempotency:** See [Idempotency Keys](./index.md#idempotency-keys) below, or the [FireFly Idempotency Reference](https://hyperledger.github.io/firefly/latest/reference/idempotency/)

### Read-Only Queries[​](./index.md#read-only-queries "Direct link to Read-Only Queries")

```
// Check token balanceconst balance = await firefly.queryContractAPI("guide-erc20-api", "balanceOf", {  input: {    account: "0x2f7898ef10559a127b834dd64244a37f304f0ca5",  },});console.log("Balance:", balance.output);
```

Queries execute immediately against the blockchain state — no transaction is submitted.

---

## Idempotency Keys[​](./index.md#idempotency-keys "Direct link to Idempotency Keys")

**Critical for production.** Network failures can leave you uncertain whether a transaction was submitted. Without idempotency, retrying could create duplicates.

### How It Works[​](./index.md#how-it-works "Direct link to How It Works")

```
await firefly.invokeContractAPI("guide-erc20-api", "transfer", {  idempotencyKey: "transfer-invoice-INV-2024-001", // Unique identifier  input: {    to: "0xabc...",    amount: "500000000000000000",  },  key: "0xddf...",});
```

| Scenario | Result |
| --- | --- |
| First request | Transaction accepted, returns `202` |
| Retry with same key | Returns `409 Conflict` — no duplicate |

### Best Practices[​](./index.md#best-practices "Direct link to Best Practices")

| Strategy | Example | Use Case |
| --- | --- | --- |
| Business ID | `"payment-INV-2024-001"` | Invoice-based payments |
| Composite key | `"user-42-mint-batch-7"` | User actions with sequence |
| Pre-stored UUID | Generate & save before calling | When no natural key exists |

> ⚠️ **Avoid:** Generic keys like `"transfer-100-tokens"` — the same transfer can legitimately occur multiple times.

---

## Listening to Events[​](./index.md#listening-to-events "Direct link to Listening to Events")

**Listeners** are FireFly's mechanism for capturing blockchain events emitted by smart contracts. When a contract emits an event (e.g., a `Transfer` event on an ERC-20 token), a listener detects it, decodes the event data using the contract's interface, and routes it to your application.

FireFly provides flexible listener configuration:

- **Multiple filters per listener** — A single listener can monitor multiple contracts, events, or addresses simultaneously
- **Event replay** — Start from the newest block, oldest block, or a specific block number
- **Topic-based routing** — Organize events by topic for easier filtering and consumption
- **Automatic decoding** — Events are automatically decoded using the registered contract interface

> 📖 **Learn more:** [FireFly Event Listeners Documentation](https://hyperledger.github.io/firefly/latest/reference/types/contractlistener/)

### Step 1: Create a Listener[​](./index.md#step-1-create-a-listener "Direct link to Step 1: Create a Listener")

Listeners tell FireFly which blockchain events to watch. Create one via the Smart Contract Manager or API:

```
const listener = await firefly.createContractListener({  filters: [    {      // Option 1: Reference a pre-registered interface by ID      interface: { id: "<your-interface-id>" },      location: { address: "0xContractAddress..." },      eventPath: "Transfer", // Event name from your contract    },    {      // Option 2: Pass the event interface directly (inline)      eventPath: "Approval",      location: { address: "0xContractAddress..." },      event: {        name: "Approval",        params: [          { name: "owner", schema: { type: "string", details: { type: "address", indexed: true } } },          { name: "spender", schema: { type: "string", details: { type: "address", indexed: true } } },          { name: "value", schema: { type: "integer", details: { type: "uint256" } } },        ],      },    },    {      // Option 3: Reference a pre-registered interface by ID but any location (smart contract)      interface: { id: "<your-interface-id>" },      eventPath: "Mint", // Event name from your contract    },  ],  options: { firstEvent: "newest" },  topic: "token-events",});console.log("Listener ID:", listener.id);
```

**`firstEvent` options:**

| Value | Behavior |
| --- | --- |
| `"newest"` | Only future events |
| `"oldest"` | Replay all historical events |
| `"<block>"` | Start from specific block number |

---

### Understanding Subscription Event Types[​](./index.md#understanding-subscription-event-types "Direct link to Understanding Subscription Event Types")

Before creating a subscription, it's important to understand that **subscriptions can receive many types of events**, not just blockchain events. The type of events you receive depends on the `filter` you configure on your subscription.

**Events that require a listener:**

- `blockchain_event_received` — Blockchain events from smart contracts (requires creating a listener first)

**Events that don't require a listener:**

- `message_confirmed` — FireFly messages (multiparty data exchange)
- `transaction_submitted` — Transaction lifecycle events
- `token_transfer_confirmed` — Token transfer events (if using FireFly tokens)
- And many more...

**Example: Subscribe to multiple event types:**

```
await firefly.replaceSubscription({  name: "my-app-all-events",  transport: "websockets",  filter: {    events: "blockchain_event_received|message_confirmed",  // Multiple types    topic: "my-app-topic",  // Filter by topic across both types  },});
```

> 📖 **Learn more:** See the [FireFly Subscription Filter Reference](https://hyperledger.github.io/firefly/latest/reference/types/subscription/) for all available event types and filter options.

> 💡 **Best Practice: Topic Hierarchies** — Use a consistent topic naming convention to organize your events. For example: `app.payments.transfers`, `app.payments.approvals`, `app.nft.mints`. While FireFly doesn't support wildcard topic matching, a clear hierarchy makes it easier to understand and manage your event routing as your application grows.

---

### Step 2: Create a Durable Subscription[​](./index.md#step-2-create-a-durable-subscription "Direct link to Step 2: Create a Durable Subscription")

Subscriptions route events to your application via WebSockets. **Always use durable (named) subscriptions in production** — they persist event offsets on the server, so you don't miss events if your application restarts.

```
await firefly.replaceSubscription({  name: "my-app-events",  // Named = durable subscription  transport: "websockets",  filter: {    events: "blockchain_event_received",    blockchainevent: { listener: listener.id },  },  options: { firstEvent: "oldest" },});
```

> ⚠️ **Important:** Ephemeral subscriptions (unnamed) lose their position when disconnected. If your app restarts, you'll miss any events that occurred while offline. **Always use durable subscriptions for reliable event delivery.**

### Step 3: Connect via WebSocket[​](./index.md#step-3-connect-via-websocket "Direct link to Step 3: Connect via WebSocket")

```
const socket = firefly.listen(  "my-app-events", // Subscription name  async (ws, event) => {    if ("blockchainEvent" in event && event.blockchainEvent) {      const { from, to, value } = event.blockchainEvent.output;      console.log(`Transfer: ${from} → ${to}: ${value}`);            // Process the event (e.g., save to database)      await saveToDatabase(event);    }    // ACK is sent automatically when this function returns  });
```

### Event Acknowledgment (ACK)[​](./index.md#event-acknowledgment-ack "Direct link to Event Acknowledgment (ACK)")

**The SDK automatically acknowledges events when your callback function returns (or resolves if async).** This is critical for at-least-once delivery:

1. Event is delivered to your callback
2. Your callback processes the event
3. When the callback returns/resolves, the SDK sends an ACK to FireFly
4. FireFly advances the subscription offset

If your callback throws an error or your app crashes before returning, the event is **not acknowledged** and will be **redelivered** when you reconnect.

**To manually control ACK timing:**

```
firefly.listen(  "my-app-events",  async (ws, event) => {    try {      await processEvent(event);  // Your business logic      ws.ack(event);              // Manually ACK after successful processing    } catch (error) {      console.error("Failed to process event, will retry:", error);      // Don't ACK - event will be redelivered    }  },  undefined,  { noack: true }  // Disable auto-ACK);
```

> 📖 **More details:** [WebSocket Event Subscriptions](../eventstreaming/websockets/index.md)

---

## Complete Example[​](./index.md#complete-example "Direct link to Complete Example")

```
import FireFly from "@hyperledger/firefly-sdk";// Configuration (see Prerequisites section for how to obtain these)// Note: namespaceBaseURL must include /api/v1const FIREFLY_API_URL = "https://myaccount.kaleido.cloud/endpoint/e:env_id/s:service_id/rest/api/v1";const WS_URL = "wss://myaccount.kaleido.cloud/endpoint/env_id/service_id/rest/ws";const API_KEY_NAME = "my-api-key";const API_KEY_SECRET = "12345678-abcd-1234-...";const CONTRACT_API = "guide-erc20-api";const SIGNING_KEY = "0xddf285b3b5e017be731d09cfbf3b7a5dfa4ebeb7";async function main() {  // Initialize client  const firefly = new FireFly({    host: "not-used",    baseURL: "not-used",     namespaceBaseURL: FIREFLY_API_URL,    websocket: { host: WS_URL },    username: API_KEY_NAME,     // WebSocket auth    password: API_KEY_SECRET,   // WebSocket auth    requestConfig: {      auth: { username: API_KEY_NAME, password: API_KEY_SECRET },    },  });  // 1. Query current balance  const balance = await firefly.queryContractAPI(CONTRACT_API, "balanceOf", {    input: { account: SIGNING_KEY },  });  console.log("Current balance:", balance.output);  // 2. Mint tokens with idempotency  const mintResult = await firefly.invokeContractAPI(CONTRACT_API, "mint", {    idempotencyKey: `mint-${Date.now()}`,    input: {      to: SIGNING_KEY,      amount: "1000000000000000000",    },    key: SIGNING_KEY,  });  console.log("Mint submitted:", mintResult.id);  // 3. Set up event listening  const listeners = await firefly.getContractListeners({ name: "erc20-transfer-listener" });  let listener = listeners?.length > 0 ? listeners[0] : undefined;  if (!listener) {    // Create if it doesn't exist    const apis = await firefly.getContractAPIs({ name: CONTRACT_API });    listener = await firefly.createContractListener({      name: "erc20-transfer-listener",      topic: "erc20-events",      filters: [        {          interface: { id: apis[0].interface.id },          location: { address: apis[0].location.address },          eventPath: "Transfer",        },      ],      options: { firstEvent: "newest" },    });  }  const listenerId = listener.id;  // 4. Subscribe and listen  await firefly.replaceSubscription({    name: "my-token-sub",    transport: "websockets",    filter: {      events: "blockchain_event_received",      topic: "erc20-events" // Listen to all events on this topic, so you could have many listeners on the same topic and then you application will know about these events    },    options: { firstEvent: "newest" },  });  console.log("Listening for Transfer events...");    firefly.listen("my-token-sub", (ws, event) => {    if (event.blockchainevent) {      console.log("Event received:", {        from: event.blockchainevent.output.from,        to: event.blockchainevent.output.to,        value: event.blockchainevent.output.value,        block: event.blockchainevent.info?.blockNumber,      });    }  });}main().catch(console.error);
```

---

## SDK Method Reference[​](./index.md#sdk-method-reference "Direct link to SDK Method Reference")

| Method | Purpose |
| --- | --- |
| `invokeContractAPI(api, method, body)` | Submit state-changing transaction |
| `queryContractAPI(api, method, body)` | Read contract state |
| `createContractListener(options)` | Listen to blockchain events |
| `replaceSubscription(options)` | Create/update event subscription |
| `listen(subscription, callback)` | Connect WebSocket and receive events |
| `getContractAPIs(filter)` | List available contract APIs |
| `getOperations(filter)` | Track transaction status |

---

## Troubleshooting[​](./index.md#troubleshooting "Direct link to Troubleshooting")

| Issue | Solution |
| --- | --- |
| `401 Unauthorized` | Check API key credentials in `requestConfig.auth` |
| `409 Conflict` | Idempotency key already used — transaction was submitted |
| No events received | Verify listener is created and subscription filter matches |
| WebSocket disconnects | SDK auto-reconnects; check network/firewall settings |

---

## Next Steps[​](./index.md#next-steps "Direct link to Next Steps")

- [Smart Contract APIs](../contract-apis/index.md) — Creating APIs via Smart Contract Manager
- [WebSocket Events](../eventstreaming/websockets/index.md) — Detailed event delivery patterns
