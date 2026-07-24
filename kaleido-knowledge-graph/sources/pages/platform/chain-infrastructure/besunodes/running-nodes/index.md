---
title: "Running Besu nodes"
source: https://docs.kaleido.io/platform/chain-infrastructure/besunodes/running-nodes
scraped_at: 2026-07-23T16:09:08.485Z
---

# Running Besu nodes

### Introduction[​](./index.md#introduction "Direct link to Introduction")

Besu nodes allow you to run Hyperledger Besu blockchain nodes using the QBFT consensus algorithm. You can run multiple nodes as part of the same blockchain in a single Kaleido platform instance. Besu nodes run a Kaleido build of the open source Hyperledger Besu blockchain technology.

When a Besu node is created it is defined as part of a network. It will be configured with connectivity details to all other nodes in that network. Every node in the network is given the same genesis file configuration as other nodes in the network. However each node can be configured with custom options such as additional `JSON/RPC` methods.

### Besu networks[​](./index.md#besu-networks "Direct link to Besu networks")

When creating a Besu node you must specify a Besu network for the node to be part of. You can create a network before creating any nodes, or create a new network the first time you create a node.

A network specifies the chain ID of the network, and can provide all of the common genesis configuration for all nodes in the network.

The rest of this document describes how network and node configuration are combined to create the overall configuration for your nodes.

### Default configuration[​](./index.md#default-configuration "Direct link to Default configuration")

If you create a Besu network containing one or more Besu nodes and choose only the minimum required settings, the result will be a free gas chain where all nodes are signers and use the `FULL` sync mode when synchronizing with the chain. The chain ID will be the chain ID you specified when creating the network.

Hyperledger Besu's default settings are often not optimal for enterprise chains running with high throughput in a production environment. Kaleido automatically applies best practice settings to each node that is created. This ensures that a node running in the Kaleido platform will be stable and performant under typical production workloads.

Any best practice settings that are also on the list of allowed custom options can be overwritten to a different value by setting the same option in the custom Besu options configuration of a node. The value in the custom options definition of the node will take precedence over Kaleido's recommended settings.

### Advanced configuration[​](./index.md#advanced-configuration "Direct link to Advanced configuration")

There are different types of configuration to consider when creating Besu nodes.

| Configuration type | Description | Examples |
| --- | --- | --- |
| Genesis file configuration | These settings are provided either on the Besu network you create, or as a specific genesis file configured on each individual node. When provided with the Besu network, the Kaleido platform generates a genesis file from the settings and provides it to the individual nodes. When provided as a file to a node, the file must match the configuration of the network and be manually updated if changes are made to the network. | The chain IDThe initial block period |
| Generic blockchain configuration | These settings are configured on the Besu service, and the Kaleido platform automatically uses the relevant Besu configuration settings to apply them to all of the Besu nodes in the network. | If the node is a signerThe sync mode to useThe target gas limit for blocks |
| Kaleido best practice settings | Recommended settings configured by Kaleido to ensure stable and performant running of Besu nodes. These can be overwritten by setting the same option to an alternative value in the custom options for the node. | `--tx-pool-disable-locals`See full list of default recommended settings later in the document |
| Besu specific configuration for individual nodes | These allow you to configure custom Besu settings that you may want individual nodes to have. **Note** you must ensure that the custom option is supported by Besu and is spelled correctly, otherwise the node will fail to start. See the section on version upgrades and custom options at the bottom of the document. | Setting custom Besu options, e.g. `--tx-pool-retention-hours=24` |

### Combining configuration[​](./index.md#combining-configuration "Direct link to Combining configuration")

The different configuration types outlined in the table above are combined to create the individual configuration for each node. The diagram below shows how network and node configuration are combined to create the overall configuration settings for each Besu node:

![A diagram showing how Besu nodes are configured](../../../../../assets/docs.kaleido.io/platform/assets/images/besu_config_diagram-3e816345af570e102150f664eb1348f4.png "Besu configuration diagram")

### Limitations[​](./index.md#limitations "Direct link to Limitations")

The Kaleido platform manages nodes automatically to ensure the stable running of your blockchain network. Therefore some Besu configuration settings cannot be configured or disabled. For example, the JSON/RPC `ETH`, `QBFT` (or `IBFT` for IBFT nodes), `TXPOOL`, `ADMIN` and `NET` are all required by the platform. Similarly all of the file path settings are controlled by the platform and cannot be modified.

The following list describes the Besu configuration options that cannot be configured, and the related platform settings (if applicable) that can be used to control that aspect of the Besu client's behaviour:

| Ignored Besu custom arguments provided as a Besu node setting | Besu node setting |
| --- | --- |
| `--logging` | Besu node log setting |
| `--sync-mode` | Besu node sync mode setting |
| `--target-gas-limit` | Besu node target gas limit setting |
| `--min-gas-price` | Besu node gas price setting |
| `--network-id` | Besu network chain ID setting |

| Ignored networking, file, and directory settings that are managed by the platform |
| --- |
| `--config-file` |
| `--pid-path` |
| `--genesis-file` |
| `--data-path` |
| `--static-nodes-file` |
| `--bootnodes` |
| `--host-allowlist` |

| Ignored configuration categories | Exceptions, which are supported |
| --- | --- |
| `--rpc*` | `--rpc-tx-feecap``--rpc-http-max-request-content-length``--rpc-http-max-active-connections``--rpc-http-max-batch-size``--rpc-ws-max-active-connections``--rpc-ws-max-frame-size``--rpc-http-api(s)` (any APIs set are added to the APIs that are always enabled for a Kaleido Besu node)`--rpc-ws-api(s)``--rpc-max-logs-range` |
| `--graphql*` |  |
| `--metrics*` | `--metrics-category``--metrics-categories` |
| `--discovery*` |  |

| Ignored settings for Besu features not supported by the platform |
| --- |
| `--privacy*` |

### Recommended settings configured on all nodes by default[​](./index.md#recommended-settings-configured-on-all-nodes-by-default "Direct link to Recommended settings configured on all nodes by default")

For the version of Hyperledger Besu in this platform release the recommended settings configured on every node are as follows:

| Setting | Purpose |
| --- | --- |
| `--tx-pool=sequenced` | Use the Sequenced transaction pool |
| `--tx-pool-disable-locals` | Give equal priority to all transactions in a validator node's pool, regardless of which node the tranasction was submitted to |
| `--tx-pool-limit-by-account-percentage=0.15` | Allow individual sender accounts to use enough of the tranasction pool to achieve high performance |
| `--remote-connections-limit-enabled=false` | Ignore the order in which peer connections are made between nodes |
| `--rpc-http-max-active-connections=300` | Allow a higher number of concurrent connections from applications to ensure good performance of the chain |
| `--data-storage-format=FOREST` | Currently the only storage format supported for Besu permissioned blockchains |
| `--cache-last-blocks=32` | Keep recent blocks in memory to improve receipt retrieval performance |

The above settings can be set to an alternative value by setting the same option in the custom settings field of the Besu node. See the section at the bottom of the topic about version upgrades.

### Modifying the configuration of existing nodes[​](./index.md#modifying-the-configuration-of-existing-nodes "Direct link to Modifying the configuration of existing nodes")

You can modify the configuration of your blockchain network by updating the genesis configuration (e.g. to add a fork block), the generic blockchain configuration (e.g. changing a non-signer node to be a signer node), and the specific node settings (e.g. to remove `--tx-pool-retention-hours`). When a change is made to any of these settings the node(s) affected will be restarted automatically.

When updating the genesis configuration for a node to include new fork blocks it is important to set the fork block number (or block time for forks since the Shanghai fork) sufficiently far in the future that you have time to update each node in the network. For nodes that you have configured with a genesis file you must upload a new genesis file with the same block number or time as the network.

The chain ID of a Besu network cannot be modified once the network has been created.

### Changes to configuration when the version of Besu is upgraded during an upgrade of the Kaleido platform[​](./index.md#changes-to-configuration-when-the-version-of-besu-is-upgraded-during-an-upgrade-of-the-kaleido-platform "Direct link to Changes to configuration when the version of Besu is upgraded during an upgrade of the Kaleido platform")

Upgrades to the Kaleido platform may include an upgrade to the version of Hyperledger Besu used by the platform. This is important to ensure that Besu nodes have the latest security and bug fixes, as well as any features that improve performance or stability.

When the version of Hyperledger Besu is upgraded, all configuration that is managed by the platform is automatically modified (where necessary) to work with the new version of Besu. For example if a recommended setting is no longer required because of a change to the way Besu works, it will be removed from the recommended settings for that release. If a setting on the node (e.g. sync mode) is set in a different way in the new version of Besu, the Kaleido platform will automatically use the new way of setting that option.

However, the Kaleido platform does not apply any changes to custom Besu options configured on the node. This is because it is not always possible for the platform to know why a user configured an option in a certain way, or whether a custom option should be replaced with a new option. Care should be taken when setting custom options for a node, particularly experimental options (those that start `--X`) as new versions of Besu can remove experimental options without notice.

If a custom option is specified on a node that doesn't support that option the node will not start. The platform applies changes to nodes as a rolling-upgrade so typically when this happens only 1 node will be prevented from starting while the other nodes run with the old version. If a node fails to start for this reason, remove the custom option that is no longer supported or replace it with a new option that replaces it. The node will then start. This must be done for any node that has a custom option not supported in the new version of Besu.

### Diagnosing incompatible custom arguments[​](./index.md#diagnosing-incompatible-custom-arguments "Direct link to Diagnosing incompatible custom arguments")

If a Besu node service is failing to start due to invalid or deprecated custom arguments, use the logs for the `besu` container in the pod running that Besu node, e.g:

```
[2024-02-26T15:43:31.917Z]  INFO Child process 791 started pid=7Unknown option: '--Xlayered-tx-pool'To display full help:besu [COMMAND] --help[2024-02-26T15:43:37.839Z]  INFO Child process 791 ended with RC=2 (waitErr=<nil>) pid=7
```
