---
title: "Applying Hardforks"
source: https://docs.kaleido.io/platform/chain-infrastructure/nodenetworks/applying-hardforks
scraped_at: 2026-07-23T16:09:13.123Z
---

# Applying Hardforks

### Overview[​](./index.md#overview "Direct link to Overview")

Ethereum hardforks are activated by adding a timestamp to the network's genesis configuration that specifies when the new fork rules take effect. For forks since Shanghai (including Cancun, Prague/Osaka, and later forks), this is expressed as a Unix epoch timestamp in seconds rather than a block number.

The Kaleido platform supports in-place hardfork upgrades on existing, live Besu networks without requiring the chain to be torn down or re-created. Existing state, deployed contracts, and transaction history are fully preserved across the fork boundary. The platform handles rolling restarts of the nodes automatically once the updated genesis configuration is applied.

### Before you begin[​](./index.md#before-you-begin "Direct link to Before you begin")

Before applying a hardfork transition, consider the following:

- **Plan the transition timestamp carefully.** The fork activation time must be set sufficiently far in the future to allow all nodes in the network to receive and apply the updated genesis configuration before the fork activates. The platform will automatically restart nodes after a genesis update, but you should allow adequate time for this to complete across all nodes.
- **Rehearse on a non-production chain.** It is strongly recommended to validate the process against a test environment before applying it to production.
- **Back up chain data.** As a precaution, back up the chaindata of your Besu validator nodes before applying the change in production, so that you have a restore point in the event of a failure.

### Step 1: Determine the transition timestamp[​](./index.md#step-1-determine-the-transition-timestamp "Direct link to Step 1: Determine the transition timestamp")

The fork activation time must be expressed as a Unix epoch timestamp in seconds (i.e. seconds since 1 January 1970 UTC). Choose a time that gives sufficient lead time for nodes to restart after you apply the genesis update.

For example, to schedule an Osaka fork activation for June 1st, 2026 at 1:00 AM UTC, the timestamp would be `1780275600`. You can use any standard Unix timestamp converter to calculate this value.

### Step 2: Retrieve the current genesis configuration[​](./index.md#step-2-retrieve-the-current-genesis-configuration "Direct link to Step 2: Retrieve the current genesis configuration")

Before modifying anything, retrieve the current genesis configuration for the network. You can do this either through the Kaleido platform UI (using the **Download genesis.json** button on the network page), or via the API:

```
GET /api/v1/environments/:environmentID/networks
```

In the response, locate your network's entry by looking at the `initFiles.genesis.json` field to obtain the current genesis configuration. A typical genesis configuration for a Cancun-era QBFT network looks like this:

```
{  "coinbase": "0x0000000000000000000000000000000000000000",  "config": {    "berlinBlock": 0,    "shanghaiTime": 0,    "cancunTime": 0,    "chainId": 2026041003,    "contractSizeLimit": 2147483647,    "londonBlock": 0,    "qbft": {      "blockperiodseconds": 2,      "epochlength": 30000,      "requesttimeoutseconds": 2    },    "zeroBaseFee": true  },  "difficulty": "0x1",  "extraData": "0xf83aa0...",  "gasLimit": "0x1fffffffffffff",  "mixHash": "0x63746963616c2062797a616e74696e65206661756c7420746f6c6572616e6365",  "alloc": {}}
```

Save this entire genesis JSON — you will need it as the base for your updated configuration.

### Step 3: Prepare the updated genesis configuration[​](./index.md#step-3-prepare-the-updated-genesis-configuration "Direct link to Step 3: Prepare the updated genesis configuration")

Add the new fork's timestamp key to the `config` section of the genesis JSON you retrieved in the previous step. Forks must be listed in chronological order, and each fork must have a timestamp greater than or equal to any preceding fork.

For example, to add an Osaka activation at timestamp `1780272000` to a network currently running on Cancun:

```
{  "coinbase": "0x0000000000000000000000000000000000000000",  "config": {    "berlinBlock": 0,    "shanghaiTime": 0,    "cancunTime": 0,    "osakaTime": 1780272000,    "chainId": 2026041003,    "contractSizeLimit": 2147483647,    "londonBlock": 0,    "qbft": {      "blockperiodseconds": 2,      "epochlength": 30000,      "requesttimeoutseconds": 2    },    "zeroBaseFee": true  },  "difficulty": "0x1",  "extraData": "0xf83aa0...",  "gasLimit": "0x1fffffffffffff",  "mixHash": "0x63746963616c2062797a616e74696e65206661756c7420746f6c6572616e6365",  "alloc": {}}
```

All other fields (including `extraData`, `gasLimit`, `mixHash`, `alloc`, and the `qbft` configuration) must be carried over exactly from the existing genesis. Do not regenerate these values.

The supported timestamp-based fork keys for Kaleido's Besu distribution are:

| Fork | Genesis key |
| --- | --- |
| Shanghai | `shanghaiTime` |
| Cancun | `cancunTime` |
| Prague | `pragueTime` |
| Osaka | `osakaTime` |

### Step 4: Apply the updated genesis via the REST API[​](./index.md#step-4-apply-the-updated-genesis-via-the-rest-api "Direct link to Step 4: Apply the updated genesis via the REST API")

Submit the updated genesis configuration to the platform using the network update API. The request must embed the complete genesis JSON as an escaped string within a `fileSets` structure, and must instruct the network to use the new fileset by setting `initFiles` and `initMode`.

```
PUT /api/v1/environments/:environmentID/networks/:networkID
```

```
{  "fileSets": {    "genesis-osaka": {      "files": {        "genesis.json": {          "data": {            "text": "{\"coinbase\":\"0x0000000000000000000000000000000000000000\",\"config\":{\"berlinBlock\":0,\"shanghaiTime\":0,\"cancunTime\":0,\"osakaTime\":1780272000,\"chainId\":2026041003,\"contractSizeLimit\":2147483647,\"londonBlock\":0,\"qbft\":{\"blockperiodseconds\":2,\"epochlength\":30000,\"requesttimeoutseconds\":2},\"zeroBaseFee\":true},\"difficulty\":\"0x1\",\"extraData\":\"0xf83aa0...\",\"gasLimit\":\"0x1fffffffffffff\",\"mixHash\":\"0x63746963616c2062797a616e74696e65206661756c7420746f6c6572616e6365\",\"alloc\":{}}"          },          "type": "json"        }      },      "name": "genesis-osaka"    }  },  "initFiles": "genesis-osaka",  "initMode": "manual",  "name": "<your-network-name>",  "type": "BesuNetwork"}
```

A few important points about this request body:

- The `fileSets` key name (here `"genesis-osaka"`) is arbitrary but must match the value of `initFiles`. Using a descriptive name that includes the target fork makes it easier to track changes over time.
- The genesis JSON within `data.text` must be a valid JSON string with all internal quotation marks escaped with a backslash (`\"`).
- `"initMode": "manual"` is required. This tells the platform that you are providing a pre-defined genesis file rather than having it generate one. Without this field the update will not be applied correctly.
- `"initFiles"` must reference the name of the fileset you defined in `fileSets`.

Once the PUT request is accepted, the platform will automatically perform a rolling restart of the Besu nodes in the network to apply the new genesis configuration. You do not need to manually restart nodes.

### Verifying fork activation[​](./index.md#verifying-fork-activation "Direct link to Verifying fork activation")

After the transition timestamp has passed, verify that the fork has activated correctly on each node.

**Using the `eth_config` RPC method**

Call the `eth_config` JSON-RPC method directly against each Besu node's RPC endpoint. This must be called on each node individually — not through an EVM gateway — as the response reflects the configuration of the specific node being queried.

```
curl -s -X POST \  -u "<username>:<password>" \  -H "Content-Type: application/json" \  -d '{"jsonrpc":"2.0","method":"eth_config","params":[],"id":1}' \  https://<your-node-rpc-endpoint>/jsonrpc | jq
```

A successful Osaka activation will include `"P256VERIFY"` in the `precompiles` list of the `current` fork, as this precompile was introduced in the Osaka fork ([EIP-7910](https://eips.ethereum.org/EIPS/eip-7910)):

```
{  "jsonrpc": "2.0",  "id": 1,  "result": {    "current": {      "activationTime": 1780272000,      "forkId": "0xf7297d1f",      "precompiles": {        "P256VERIFY": "0x0000000000000000000000000000000000000100",        "ECREC": "0x0000000000000000000000000000000000000001"      }    },    "next": null,    "last": null  }}
```

If `"next"` is non-null, the node has received the updated genesis and has a pending fork scheduled, but has not yet crossed the fork boundary — the fork activation timestamp has not yet been reached.

**Checking node startup logs**

When a node starts with the new genesis, its logs will confirm which fork milestones are enabled. Look for lines such as:

```
DEBUG | ProtocolSpecBuilder | Opcode optimizations enabled for milestone OSAKA
```

**Checking block production**

Verify that blocks continue to be produced after the updated timestamp. The `timestamp` field in blocks returned by `eth_getBlockByNumber` will be greater than the fork activation timestamp once the chain has crossed the fork boundary. Uninterrupted block production is the clearest indicator of chain health post-fork.

### Applying hardforks via Terraform[​](./index.md#applying-hardforks-via-terraform "Direct link to Applying hardforks via Terraform")

If your network was provisioned using the Kaleido Terraform provider, you can also apply the hardfork transition through Terraform. However, there is an important caveat: **do not simply add the new fork key to the `eip_block_config` in your existing resource**. Doing so causes Terraform to regenerate the genesis file from scratch, which will lose initialization data that was set when the network was first created (such as the `extraData` field containing the initial validator set).

Instead, move the network to `init_mode = "manual"` and provide the full updated genesis file as a fileset. The genesis JSON to use here is the one you prepared in Step 3 — your existing genesis with the new fork timestamp added.

```
resource "kaleido_platform_network" "net" {  type        = "BesuNetwork"  name        = "<your-network-name>"  environment = kaleido_platform_environment.env.id  init_mode   = "manual"  init_files  = "genesis-osaka"  config_json = jsonencode({})  file_sets = {    genesis-osaka = {      files = {        "genesis.json" = {          type = "json"          data = {            text = jsonencode({              alloc    = {}              coinbase = "0x0000000000000000000000000000000000000000"              config = {                berlinBlock       = 0                shanghaiTime      = 0                cancunTime        = 0                osakaTime         = 1780272000                chainId           = 2026041003                contractSizeLimit = 2147483647                londonBlock       = 0                qbft = {                  blockperiodseconds    = 2                  epochlength           = 30000                  requesttimeoutseconds = 2                }                zeroBaseFee = true              }              difficulty = "0x1"              extraData  = "0xf83aa0..."              gasLimit   = "0x1fffffffffffff"              mixHash    = "0x63746963616c2062797a616e74696e65206661756c7420746f6c6572616e6365"            })          }        }      }    }  }  # Uncomment before running terraform destroy:  # force_delete = true}
```

Ensure that the `extraData`, `gasLimit`, `mixHash`, and `alloc` fields in the Terraform resource match exactly what was returned by your network's existing genesis — do not substitute placeholder values.

Once the Terraform resource is applied, `init_mode = "manual"` persists for the lifetime of the resource. Subsequent fork upgrades should follow the same pattern: update the genesis JSON within the fileset (or create a new named fileset) and update `init_files` to reference it.
