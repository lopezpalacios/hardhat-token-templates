---
title: "Getting started with Canton"
source: https://docs.kaleido.io/platform/using-the-platform/getting-started/getting-started-canton
scraped_at: 2026-07-23T15:54:28.560Z
---

# Getting started with Canton

Kaleido supports Canton through the FireFly v2 Canton connector, which exposes Daml packages and templates as callable APIs. Use this path when your application is built around Canton participants, Daml contracts, and multi-party workflows rather than EVM smart contracts.

The Canton getting started flow focuses on connector operations:

- connecting to Canton participants
- uploading a DAR file that contains your Daml models
- generating a custom API from the uploaded package metadata
- creating, querying, and exercising contract choices through the connector
- coordinating actions across parties hosted by different participants

## Before you begin[​](./index.md#before-you-begin "Direct link to Before you begin")

You should have:

- a Kaleido environment with Canton connector services configured. First create your Canton [chain infrastructure](../../../chain-infrastructure/cantonnodes/overview/index.md) (see the [Getting started](../../../chain-infrastructure/cantonnodes/getting-started/index.md) guide), then [create a Canton connector](../../../web3-middleware/firefly-v2-connectors/canton/creating-a-connector/index.md) against your participant node.
- access credentials for the connector endpoints you will use
- the [Daml SDK installed](https://docs.daml.com/getting-started/installation.html) if you plan to build the example contracts locally
- party identifiers for each participant involved in the workflow. See [Party management](../../../chain-infrastructure/cantonnodes/party-management/index.md) to allocate and onboard parties.

For connector setup details, see the [Canton connector](../../../web3-middleware/firefly-v2-connectors/canton/index.md) documentation.

## IOU quickstart[​](./index.md#iou-quickstart "Direct link to IOU quickstart")

This quickstart uses an IOU contract template, the simplest form of a typical DAML template, to illustrate how Canton works and how the Kaleido platform supports the protocol. It walks through creating, querying, merging, and transferring IOU contracts across two Canton participants using the Canton connector.

By the end you will have exercised every core connector operation: DAR upload, API generation, contract creation, querying, and multi-party choice exercise.

An IOU ("I Owe You") represents a debt where:

- an **issuer** owes an **owner** a specific amount in a currency
- the owner can **transfer** the IOU to a new owner
- IOUs can be **merged** to combine amounts

## Get the IOU example contracts[​](./index.md#get-the-iou-example-contracts "Direct link to Get the IOU example contracts")

This guide uses the IOU contracts from the [Daml Java Quickstart](https://docs.daml.com/app-dev/bindings-java/quickstart.html#download-the-quickstart-application). These contracts demonstrate common patterns like transfers, splits, merges, and trades.

Create the quickstart project:

```
daml new quickstart --template quickstart-javacd quickstart
```

This generates a project with the following Daml contracts:

- `daml/Iou.daml` — Core IOU template with Split, Merge, Transfer, and Observer choices
- `daml/IouTrade.daml` — Atomic swap/trade between two IOUs

Build the DAR file:

```
daml build# Generates .daml/dist/quickstart-0.0.1.dar
```

## Configure the environment[​](./index.md#configure-the-environment "Direct link to Configure the environment")

Set these environment variables for the two-connector setup:

```
# Alice's connector (w3-can1)export ALICE_CONNECTOR_URL="https://account1.firefly.dev/endpoint/env1/w3-can1-connector/rest"export ALICE_API_USER="key1"export ALICE_API_KEY="your-alice-api-key"export ALICE_PARTY="alice::122020c91720f568b23425ff083f3bd7dd49231733910b775a4f94293d48dd91a177"# Bob's connector (w3-can2)export BOB_CONNECTOR_URL="https://account1.firefly.dev/endpoint/env1/w3-can2-connector/rest"export BOB_API_USER="key2"export BOB_API_KEY="your-bob-api-key"export BOB_PARTY="bob::122048840b4453ab33feadc64f26cc416cf4bea850994378175cacef1aa9abb60e30"
```

Always use the connector for the participant that hosts the party performing the operation. Alice's operations go through `ALICE_CONNECTOR_URL`, Bob's go through `BOB_CONNECTOR_URL`.

## Step 1: Create API from DAR file[​](./index.md#step-1-create-api-from-dar-file "Direct link to Step 1: Create API from DAR file")

First, upload your DAR file and generate a custom API.

> **Note:** DAR files base64-encode to hundreds of kilobytes, which exceeds the shell argument length limit. The examples below use `jq --rawfile` to read the base64 content directly into the JSON payload and pipe it to `curl -d @-`, bypassing the limit entirely.

```
# Create API on Alice's connectorjq -n --rawfile dar <(base64 -i quickstart-0.0.1.dar) '{  name: "quickstart-0.0.1_direct",  description: "IOU contracts from DAML quickstart",  flowTypeBindings: {    submissionDirect: "submissionDirect"  },  generatorInput: {    darFile: ($dar | gsub("\\s";"")),    signingMode: "direct"  }}' | curl -X POST "${ALICE_CONNECTOR_URL}/api/v1/metadata/custom-api" \  -H "Content-Type: application/json" \  -u "${ALICE_API_USER}:${ALICE_API_KEY}" \  -d @-# Create API on Bob's connectorjq -n --rawfile dar <(base64 -i quickstart-0.0.1.dar) '{  name: "quickstart-0.0.1_direct",  description: "IOU contracts from DAML quickstart",  flowTypeBindings: {    submissionDirect: "submissionDirect"  },  generatorInput: {    darFile: ($dar | gsub("\\s";"")),    signingMode: "direct"  }}' | curl -X POST "${BOB_CONNECTOR_URL}/api/v1/metadata/custom-api" \  -H "Content-Type: application/json" \  -u "${BOB_API_USER}:${BOB_API_KEY}" \  -d @-
```

What this does:

1. Encodes your DAR file to base64.
2. Sends it to `POST /api/v1/metadata/custom-api`.
3. Connector Manager uses `dargen` to parse the DAR.
4. Generates a RESTful API for all templates and choices in the DAR.

Response example:

```
{  "id": "flw:abc123",  "name": "quickstart-0.0.1_direct",  "operations": [    {"name": "create.Iou", "category": "create", "alias": "Iou"},    {"name": "Iou.Iou_Transfer", "category": "Iou", "alias": "Iou_Transfer"},    {"name": "Iou.Iou_Merge", "category": "Iou", "alias": "Iou_Merge"}  ]}
```

You can also create an API via the UI:

- Navigate to **Canton connector > APIs > Create API > Custom API > Upload DAR**.
- Select your DAR file and provide an API name.
- The UI will create the same workflow.

> **Tip:** Each generated API includes endpoints for creating contracts (`/create/Iou`), exercising choices (`/Iou/Iou_Transfer`). Navigate to your environment in the FireFly console to browse available APIs.

## Step 2: Upload and vet DAR[​](./index.md#step-2-upload-and-vet-dar "Direct link to Step 2: Upload and vet DAR")

Before creating contracts, you must upload the DAR to Canton. DAR upload operations are available via the `canton` standard API:

```
# Upload the DAR to Alice's participantjq -n --rawfile dar <(base64 -i quickstart-0.0.1.dar) '{  input: {    darFile: ($dar | gsub("\\s";"")),    description: "IOU contracts",    vetAllPackages: true  },  idempotencyKey: "upload-dar-alice-\(now | floor)"}' | curl -X POST "${ALICE_CONNECTOR_URL}/api/v1/apis/canton/api/dar/upload" \  -H "Content-Type: application/json" \  -u "${ALICE_API_USER}:${ALICE_API_KEY}" \  -d @-# Upload the DAR to Bob's participantjq -n --rawfile dar <(base64 -i quickstart-0.0.1.dar) '{  input: {    darFile: ($dar | gsub("\\s";"")),    description: "IOU contracts",    vetAllPackages: true  },  idempotencyKey: "upload-dar-bob-\(now | floor)"}' | curl -X POST "${BOB_CONNECTOR_URL}/api/v1/apis/canton/api/dar/upload" \  -H "Content-Type: application/json" \  -u "${BOB_API_USER}:${BOB_API_KEY}" \  -d @-
```

The upload is asynchronous. The response includes a transaction ID that you can use to wait for completion:

```
{  "id": "ftx:rd5pfbc4bu",  "position": 129,  "idempotencyKey": "upload-dar-alice-1779464804"}
```

Wait for the upload and capture the main package ID and package name:

```
# Wait for Alice's upload to complete (use the Transaction ID or Idempotency Key from the response)ALICE_UPLOAD=$(curl -s -X GET \  "${ALICE_CONNECTOR_URL}/api/v1/apis/canton/api/transactions/${TXN_ID}/wait?maxWait=60s" \  -u "${ALICE_API_USER}:${ALICE_API_KEY}")# Extract the main package ID and package namePACKAGE_ID=$(echo "$ALICE_UPLOAD" | jq -r '.state.output.mainPackageId')PACKAGE_NAME=$(echo "$ALICE_UPLOAD" | jq -r '.state.output.mainPackageName')echo "Package ID: ${PACKAGE_ID}"echo "Package Name: ${PACKAGE_NAME}"
```

> **Note:** Setting `vetAllPackages: true` automatically vets the DAR, so you can skip the separate vet step. Both participants must have the DAR to participate in transactions. If you need to vet separately, use the [`vet`](../../../web3-middleware/firefly-v2-connectors/canton/reference/handlers/canton_vet_dar/index.md) endpoint at `/api/v1/apis/canton/api/dar/vet`.

## Step 3: Create an IOU contract[​](./index.md#step-3-create-an-iou-contract "Direct link to Step 3: Create an IOU contract")

You can create contracts using either the **generated API** (recommended) or the **standard API** (for dynamic workflows). Both approaches create the same contract on Canton.

**Option A: Generated API (recommended)**

Endpoint: `/api/v1/apis/quickstart-0.0.1_direct/api/create/Iou`

```
curl -X POST \  "${ALICE_CONNECTOR_URL}/api/v1/apis/quickstart-0.0.1_direct/api/create/Iou" \  -H "Content-Type: application/json" \  -u "${ALICE_API_USER}:${ALICE_API_KEY}" \  -d '{    "input": {      "actAs": ["'"${ALICE_PARTY}"'"],      "arguments": {        "amount": "100.00",        "currency": "USD",        "issuer": "'"${ALICE_PARTY}"'",        "observers": ["'"${BOB_PARTY}"'"],        "owner": "'"${ALICE_PARTY}"'"      }    },    "idempotencyKey": "api-create-Iou-'"$(date +%s)"'"  }'
```

<details>
<summary>Option B: Standard API (dynamic workflows)</summary>

```
# Endpoint: `/api/v1/apis/canton/api/contract/submitDirect`# First, fetch DAR metadata using the package ID from the upload stepcurl -s -X POST \  "${ALICE_CONNECTOR_URL}/api/v1/apis/canton/api/dar/getMetadata" \  -H "Content-Type: application/json" \  -u "${ALICE_API_USER}:${ALICE_API_KEY}" \  -d '{"input": {"packageId": "'"${PACKAGE_ID}"'"}}' | jq '.output' > dar-metadata.json# Load metadata and create contractDAR_METADATA=$(cat dar-metadata.json)curl -X POST \  "${ALICE_CONNECTOR_URL}/api/v1/apis/canton/api/contract/submitDirect" \  -H "Content-Type: application/json" \  -u "${ALICE_API_USER}:${ALICE_API_KEY}" \  -d '{    "idempotencyKey": "standard-create-iou-'"$(date +%s)"'",    "input": {      "tx": {        "actAs": ["'"${ALICE_PARTY}"'"],        "commands": [          {            "CreateCommand": {              "templateId": "Iou:Iou",              "createArguments": {                "amount": "100.00",                "currency": "USD",                "issuer": "'"${ALICE_PARTY}"'",                "owner": "'"${ALICE_PARTY}"'",                "observers": ["'"${BOB_PARTY}"'"]              }            }          }        ],        "metadata": {          "darMetadata": '"${DAR_METADATA}"'        }      }    }  }'
```

</details>

## Step 4: Query IOU contracts[​](./index.md#step-4-query-iou-contracts "Direct link to Step 4: Query IOU contracts")

Query all active IOUs for each party using their respective connector's **standard API**.

```
# Use the package name from the upload step for query filters.# The package name comes from the daml.yaml "name" field (e.g. "quickstart").PACKAGE_NAME="${PACKAGE_NAME:-$(jq -r '.packageName' dar-metadata.json)}"# Alice queries her contracts (using Alice's connector)curl -X POST "${ALICE_CONNECTOR_URL}/api/v1/apis/canton/api/contract/query" \  -H "Content-Type: application/json" \  -u "${ALICE_API_USER}:${ALICE_API_KEY}" \  -d '{    "input": {      "partyIds": ["'"${ALICE_PARTY}"'"],      "templateIds": ["#'"${PACKAGE_NAME}"':Iou:Iou"]    }  }'# Bob queries his contracts (using Bob's connector)curl -X POST "${BOB_CONNECTOR_URL}/api/v1/apis/canton/api/contract/query" \  -H "Content-Type: application/json" \  -u "${BOB_API_USER}:${BOB_API_KEY}" \  -d '{    "input": {      "partyIds": ["'"${BOB_PARTY}"'"],      "templateIds": ["#'"${PACKAGE_NAME}"':Iou:Iou"]    }  }'
```

Since Bob is listed as an observer on Alice's IOU, he can query and see it in his active contract set, even though he is not the owner.

For the reusable indexing pattern behind active contract queries, party visibility, snapshots, and event streams, see [Canton asset indexing](../../recipes/indexing/canton-indexing/index.md).

Response example:

```
{  "output": {    "contracts": [      {        "arguments": {          "amount": "100.0000000000",          "currency": "USD",          "issuer": "alice::1220d5d6afeb19befc9282063017bc63f08afa246307b94672eecd58405170fcf559",          "observers": [            "bob::1220d5d6afeb19befc9282063017bc63f08afa246307b94672eecd58405170fcf559"          ],          "owner": "alice::1220d5d6afeb19befc9282063017bc63f08afa246307b94672eecd58405170fcf559"        },        "contractId": "00cb237ec0e93c19768cf20fc247986b573a5c0f960aa31fd1b8c25aab730ea1f4ca1212209ec8fcc2221fd4d527d718f8f3d67a76aecec97f145fb57b96987082da55f9af",        "packageName": "quickstart-0.0.1",        "createEvent": {          "completionOffset": "9658",          "eventId": "created-00cb237ec0e93c19768cf20fc247986b573a5c0f960aa31fd1b8c25aab730ea1f4ca1212209ec8fcc2221fd4d527d718f8f3d67a76aecec97f145fb57b96987082da55f9af",          "offset": "9658",          "timestamp": "2026-01-26T16:22:12.025574Z",          "transactionId": "9d76af9b-9028-4efe-9bd4-a1b306aa6122",          "updateId": "122067e792ae2c2f75faba98c61f814db8c4eafddacdb502b39f5048b06bf391de93",          "workflowId": "ftx:yfum0xuoh8"        },        "observers": [          "bob::1220d5d6afeb19befc9282063017bc63f08afa246307b94672eecd58405170fcf559"        ],        "signatories": [          "alice::1220d5d6afeb19befc9282063017bc63f08afa246307b94672eecd58405170fcf559"        ],        "status": "active",        "templateId": "#quickstart-0.0.1:Iou:Iou"      }    ],    "count": 1  }}
```

## Step 5: Create a second IOU[​](./index.md#step-5-create-a-second-iou "Direct link to Step 5: Create a second IOU")

Create another IOU to demonstrate merging:

```
curl -X POST "${ALICE_CONNECTOR_URL}/api/v1/apis/quickstart-0.0.1_direct/api/create/Iou" \  -H "Content-Type: application/json" \  -u "${ALICE_API_USER}:${ALICE_API_KEY}" \  -d '{    "input": {      "actAs": ["'"${ALICE_PARTY}"'"],      "arguments": {        "amount": "50.00",        "currency": "USD",        "issuer": "'"${ALICE_PARTY}"'",        "observers": ["'"${BOB_PARTY}"'"],        "owner": "'"${ALICE_PARTY}"'"      }    },    "idempotencyKey": "api-create-Iou-'"$(date +%s)"'"  }'
```

## Step 6: Merge two IOUs[​](./index.md#step-6-merge-two-ious "Direct link to Step 6: Merge two IOUs")

First, query to see the available IOUs with their details:

```
# Query Alice's IOU contractscurl -X POST "${ALICE_CONNECTOR_URL}/api/v1/apis/canton/api/contract/query" \  -H "Content-Type: application/json" \  -u "${ALICE_API_USER}:${ALICE_API_KEY}" \  -d '{    "input": {      "partyIds": ["'"${ALICE_PARTY}"'"],      "templateIds": ["#'"${PACKAGE_NAME}"':Iou:Iou"]    }  }' | jq '.output.contracts[]'
```

You should see two IOU contracts with different amounts, such as 100 USD and 50 USD.

Then merge the two IOUs by exercising the `Iou_Merge` choice. You can use either API:

```
# Set the contract IDs from the query aboveFIRST_ID="00410b8756ba6f67b5e823e63dc2498ecb6da4b2fe364836ea1ef583bf2ae757daca121220c7a3a195c7a145f95c484240b16b45299c942392ea1f8f84ab7298ccfd703aac"SECOND_ID="009093a8109887dbae3af5455f62d2ed6cd2e877f0776800bbfd626998fa88a148ca1212205ffec85e819b7341eb622fce720132bc819db48d30283ad6912ba6612f52a59d"
```

**Option A: Generated API (recommended)**

Endpoint: `/api/v1/apis/quickstart-0.0.1_direct/api/exercise/Iou.Iou_Merge`

```
curl -X POST \  "${ALICE_CONNECTOR_URL}/api/v1/apis/quickstart-0.0.1_direct/api/exercise/Iou.Iou_Merge" \  -H "Content-Type: application/json" \  -u "${ALICE_API_USER}:${ALICE_API_KEY}" \  -d '{    "input": {      "actAs": ["'"${ALICE_PARTY}"'"],      "contractId": "'"${FIRST_ID}"'",      "arguments": {        "otherCid": "'"${SECOND_ID}"'"      }    },    "idempotencyKey": "api-merge-Iou-'"$(date +%s)"'"  }'
```

<details>
<summary>Option B: Standard API</summary>

```
# Endpoint: `/api/v1/apis/canton/api/contract/submitDirect`curl -X POST \  "${ALICE_CONNECTOR_URL}/api/v1/apis/canton/api/contract/submitDirect" \  -H "Content-Type: application/json" \  -u "${ALICE_API_USER}:${ALICE_API_KEY}" \  -d '{    "idempotencyKey": "standard-merge-iou-'"$(date +%s)"'",    "input": {      "tx": {        "actAs": ["'"${ALICE_PARTY}"'"],        "commands": [          {            "ExerciseCommand": {              "templateId": "Iou:Iou",              "contractId": "'"${FIRST_ID}"'",              "choice": "Iou_Merge",              "choiceArgument": {                "otherCid": "'"${SECOND_ID}"'"              }            }          }        ],        "metadata": {          "darMetadata": '"${DAR_METADATA}"'        }      }    }  }'
```

</details>

What happened:

1. Both original IOUs were archived, or consumed by the choice.
2. A new IOU was created with combined amount, such as 150.00 USD.
3. The merge is atomic: all-or-nothing.

Verify the merge:

```
# Query to verify only one IOU remainscurl -X POST "${ALICE_CONNECTOR_URL}/api/v1/apis/canton/api/contract/query" \  -H "Content-Type: application/json" \  -u "${ALICE_API_USER}:${ALICE_API_KEY}" \  -d '{    "input": {      "partyIds": ["'"${ALICE_PARTY}"'"],      "templateIds": ["#'"${PACKAGE_NAME}"':Iou:Iou"]    }  }' | jq '.output.contracts[]'
```

You should see one IOU with `arguments.amount` of "150.0000000000" (150 USD), and the previous two IOUs are archived and no longer active.

## Step 7: Transfer IOU from Alice to Bob[​](./index.md#step-7-transfer-iou-from-alice-to-bob "Direct link to Step 7: Transfer IOU from Alice to Bob")

Now transfer an IOU from Alice to Bob. This demonstrates a multi-party workflow using a two-phase transfer process:

1. **Alice proposes transfer** by exercising the `Iou_Transfer` choice, creating an `IouTransfer` contract.
2. **Bob accepts transfer** by exercising the `IouTransfer_Accept` choice, creating a new IOU owned by Bob.
3. **Verify the transfer** by querying contracts to confirm ownership change.

### Alice proposes transfer[​](./index.md#alice-proposes-transfer "Direct link to Alice proposes transfer")

Alice exercises the `Iou_Transfer` choice on one of her IOUs to propose transferring it to Bob:

```
# Get an IOU contract ID (from Step 6 query, or any IOU Alice owns)TRANSFER_IOU_ID="<contract-id-of-alice-iou>"# Alice proposes transfer to Bob (using Generated API)curl -X POST \  "${ALICE_CONNECTOR_URL}/api/v1/apis/quickstart-0.0.1_direct/api/exercise/Iou.Iou_Transfer" \  -H "Content-Type: application/json" \  -u "${ALICE_API_USER}:${ALICE_API_KEY}" \  -d '{    "input": {      "actAs": ["'"${ALICE_PARTY}"'"],      "contractId": "'"${TRANSFER_IOU_ID}"'",      "arguments": {        "newOwner": "'"${BOB_PARTY}"'"      }    },    "idempotencyKey": "alice-transfer-iou-'"$(date +%s)"'"  }'
```

What happened:

- Alice's original IOU is archived.
- A new `IouTransfer` contract is created.
- Bob can see this transfer proposal because he is the `newOwner`.
- Bob can either accept or reject the transfer.

### Bob queries the transfer proposal[​](./index.md#bob-queries-the-transfer-proposal "Direct link to Bob queries the transfer proposal")

Bob queries for the `IouTransfer` contract to see the pending transfer:

```
# Bob queries for IouTransfer contracts (using Bob's connector)curl -X POST "${BOB_CONNECTOR_URL}/api/v1/apis/canton/api/contract/query" \  -H "Content-Type: application/json" \  -u "${BOB_API_USER}:${BOB_API_KEY}" \  -d '{    "input": {      "partyIds": ["'"${BOB_PARTY}"'"],      "templateIds": ["#'"${PACKAGE_NAME}"':Iou:IouTransfer"]    }  }' | jq '.output.contracts[]'
```

Response example:

```
{  "contractId": "00def456...",  "arguments": {    "newOwner": "bob::1220...",    "iou": {      "issuer": "alice::1220...",      "owner": "alice::1220...",      "currency": "USD",      "amount": "150.0000000000",      "observers": ["bob::1220..."]    }  },  "createEvent": {    "eventId": "created-00def456...",    "offset": "9662",    "timestamp": "2026-01-26T16:25:30.123456Z",    "transactionId": "xyz-transfer-tx-id",    "workflowId": "ftx:xyz789abc123"  }}
```

Save the `contractId` for the next step:

```
TRANSFER_CONTRACT_ID="<ioutransfer-contract-id-from-query>"
```

### Bob accepts transfer[​](./index.md#bob-accepts-transfer "Direct link to Bob accepts transfer")

Bob exercises the `IouTransfer_Accept` choice to complete the transfer:

```
# Bob accepts the transfer (using Bob's connector and Generated API)curl -X POST \  "${BOB_CONNECTOR_URL}/api/v1/apis/quickstart-0.0.1_direct/api/exercise/IouTransfer.IouTransfer_Accept" \  -H "Content-Type: application/json" \  -u "${BOB_API_USER}:${BOB_API_KEY}" \  -d '{    "input": {      "actAs": ["'"${BOB_PARTY}"'"],      "contractId": "'"${TRANSFER_CONTRACT_ID}"'",      "arguments": {}    },    "idempotencyKey": "bob-accept-transfer-'"$(date +%s)"'"  }'
```

What happened:

- The `IouTransfer` proposal is archived.
- A new `Iou` contract is created with Bob as the owner.
- Alice can no longer access the IOU as owner.
- Bob now owns the 150 USD IOU.

### Verify transfer completion[​](./index.md#verify-transfer-completion "Direct link to Verify transfer completion")

Verify that Bob now owns the IOU by checking the `owner` field in `arguments`:

```
# Bob queries his IOUs (should see the IOU with owner = Bob)curl -X POST "${BOB_CONNECTOR_URL}/api/v1/apis/canton/api/contract/query" \  -H "Content-Type: application/json" \  -u "${BOB_API_USER}:${BOB_API_KEY}" \  -d '{    "input": {      "partyIds": ["'"${BOB_PARTY}"'"],      "templateIds": ["#'"${PACKAGE_NAME}"':Iou:Iou"]    }  }' | jq '.output.contracts[]'# Alice queries her IOUs (will still see the same contract)curl -X POST "${ALICE_CONNECTOR_URL}/api/v1/apis/canton/api/contract/query" \  -H "Content-Type: application/json" \  -u "${ALICE_API_USER}:${ALICE_API_KEY}" \  -d '{    "input": {      "partyIds": ["'"${ALICE_PARTY}"'"],      "templateIds": ["#'"${PACKAGE_NAME}"':Iou:Iou"]    }  }' | jq '.output.contracts[]'
```

Both parties see the same contract:

```
{  "contractId": "002fa660...",  "arguments": {    "owner": "bob::122048840b4453ab33feadc64f26cc416cf4bea850994378175cacef1aa9abb60e30",    "amount": "150.0000000000",    "currency": "USD",    "issuer": "alice::122020c91720f568b23425ff083f3bd7dd49231733910b775a4f94293d48dd91a177",    "observers": []  },  "signatories": [    "alice::122020c91720f568b23425ff083f3bd7dd49231733910b775a4f94293d48dd91a177",    "bob::122048840b4453ab33feadc64f26cc416cf4bea850994378175cacef1aa9abb60e30"  ],  "createEvent": {    "eventId": "created-002fa660...",    "offset": "570",    "timestamp": "2026-01-28T18:43:04.997784Z",    "completionOffset": "570"  },  "status": "active"}
```

Key observations:

- **Owner changed**: `arguments.owner` is now Bob. Only Bob can exercise choices like transfer, merge, or split.
- **Alice still sees it**: Alice is a signatory as the issuer and remains accountable for the debt.
- **Bob controls it**: Bob is the owner and can now transfer, merge, or split the IOU.
- **Both are signatories**: In DAML, signatories can always see contracts they are involved in.

This demonstrates:

- **Two-phase commit**: Transfer requires both parties' consent. Alice proposes, and Bob accepts.
- **DAML visibility rules**: Signatories, such as issuer and owner, can see the contract.
- **Ownership transfer**: Control changes from Alice to Bob while maintaining issuer accountability.
- **Multi-connector operation**: Alice and Bob operate through separate connectors on different nodes.

> **Note:** Bob could have also chosen to reject the transfer using `IouTransfer_Reject`, or Alice could have cancelled it using `IouTransfer_Cancel`.

After completing the quickstart, continue with [Canton asset indexing](../../recipes/indexing/canton-indexing/index.md) to learn how to build application views from active contracts, party visibility, snapshots, and event streams.
