---
title: "EVM"
source: https://docs.kaleido.io/platform/chain-infrastructure/evmgateways/reference/evm
scraped_at: 2026-07-23T16:09:11.320Z
---

# EVM

This page lists all the supported JSON/RPC methods for a gateway connected to EVM network.

## debug_traceTransaction[​](./index.md#debug_tracetransaction "Direct link to debug_traceTransaction")

Provides the transaction trace/debug of the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "debug_traceTransaction",    "params": [        "0x88df016bc046880691d036e856a59fb944a8561490b6bd492f7421ba2f22e4b8"    ]}'
```

## eth_accounts[​](./index.md#eth_accounts "Direct link to eth_accounts")

Provides the list of eth accounts owned by the node

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_accounts",    "params": []}'
```

## eth_baseFee[​](./index.md#eth_basefee "Direct link to eth_baseFee")

Provides the base fee of the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_baseFee",    "params": []}'
```

## eth_blockBaseFee[​](./index.md#eth_blockbasefee "Direct link to eth_blockBaseFee")

Provides the block base fee of the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_blockBaseFee",    "params": []}'
```

## eth_blockNumber[​](./index.md#eth_blocknumber "Direct link to eth_blockNumber")

Provides the latest block number of the network

|  |  |
| --- | --- |
| **Sticky routing** | No |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_blockNumber",    "params": []}'
```

## eth_call[​](./index.md#eth_call "Direct link to eth_call")

Executes a call on the network without creating a transaction

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_call",    "params": [        {            "to": "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",            "data": "0x"        },        "latest"    ]}'
```

## eth_chainId[​](./index.md#eth_chainid "Direct link to eth_chainId")

Provides the chain id of the network

|  |  |
| --- | --- |
| **Sticky routing** | No |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_chainId",    "params": []}'
```

## eth_coinbase[​](./index.md#eth_coinbase "Direct link to eth_coinbase")

Provides the coinbase of the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_coinbase",    "params": []}'
```

## eth_estimateGas[​](./index.md#eth_estimategas "Direct link to eth_estimateGas")

Estimates the gas for the transaction

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_estimateGas",    "params": [        {            "to": "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",            "data": "0x"        }    ]}'
```

## eth_feeHistory[​](./index.md#eth_feehistory "Direct link to eth_feeHistory")

Provides the fee history of the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_feeHistory",    "params": [        "0x4",        "latest",        [            25,            75        ],        [            "0x1"        ]    ]}'
```

## eth_gasPrice[​](./index.md#eth_gasprice "Direct link to eth_gasPrice")

Provides the gas price of the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_gasPrice",    "params": []}'
```

## eth_getAssetBalance[​](./index.md#eth_getassetbalance "Direct link to eth_getAssetBalance")

Provides the balance of the asset of the account

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getAssetBalance",    "params": [        "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",        "0x0000000000000000000000000000000000000000",        "latest"    ]}'
```

## eth_getBalance[​](./index.md#eth_getbalance "Direct link to eth_getBalance")

Provides the balance of the account

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getBalance",    "params": [        "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",        "latest"    ]}'
```

## eth_getBlockByHash[​](./index.md#eth_getblockbyhash "Direct link to eth_getBlockByHash")

Provides information about a block by hash. Set true to include full transaction objects

|  |  |
| --- | --- |
| **Sticky routing** | No |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getBlockByHash",    "params": [        "0x88df016bc046880691d036e856a59fb944a8561490b6bd492f7421ba2f22e4b8",        false    ]}'
```

## eth_getBlockByNumber[​](./index.md#eth_getblockbynumber "Direct link to eth_getBlockByNumber")

Provides information about a block by number. Set true to include full transaction objects

|  |  |
| --- | --- |
| **Sticky routing** | No |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getBlockByNumber",    "params": [        "latest",        false    ]}'
```

## eth_getBlockReceipts[​](./index.md#eth_getblockreceipts "Direct link to eth_getBlockReceipts")

Provides the receipts of the block on the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getBlockReceipts",    "params": [        "latest"    ]}'
```

## eth_getBlockTransactionCountByHash[​](./index.md#eth_getblocktransactioncountbyhash "Direct link to eth_getBlockTransactionCountByHash")

Provides the number of transactions in a block for the given block hash

|  |  |
| --- | --- |
| **Sticky routing** | No |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getBlockTransactionCountByHash",    "params": [        "0x88df016bc046880691d036e856a59fb944a8561490b6bd492f7421ba2f22e4b8"    ]}'
```

## eth_getBlockTransactionCountByNumber[​](./index.md#eth_getblocktransactioncountbynumber "Direct link to eth_getBlockTransactionCountByNumber")

Provides the number of transactions in a block for the given hexadecimal block number

|  |  |
| --- | --- |
| **Sticky routing** | No |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getBlockTransactionCountByNumber",    "params": [        "latest"    ]}'
```

## eth_getChainConfig[​](./index.md#eth_getchainconfig "Direct link to eth_getChainConfig")

Provides the chain config of the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getChainConfig",    "params": []}'
```

## eth_getCode[​](./index.md#eth_getcode "Direct link to eth_getCode")

Provides the compiled bytecode of a smart contract at a given address and block number

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getCode",    "params": [        "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",        "latest"    ]}'
```

## eth_getFilterChanges[​](./index.md#eth_getfilterchanges "Direct link to eth_getFilterChanges")

Provides the changes of the filter on the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getFilterChanges",    "params": [        "0x1"    ]}'
```

## eth_getFilterLogs[​](./index.md#eth_getfilterlogs "Direct link to eth_getFilterLogs")

Provides the logs of the filter on the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getFilterLogs",    "params": [        "0x1"    ]}'
```

## eth_getLogs[​](./index.md#eth_getlogs "Direct link to eth_getLogs")

Provides the logs of the transaction

|  |  |
| --- | --- |
| **Sticky routing** | No |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getLogs",    "params": [        {            "fromBlock": "latest",            "toBlock": "latest"        }    ]}'
```

## eth_getProof[​](./index.md#eth_getproof "Direct link to eth_getProof")

Provides the proof of the storage of the account on the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getProof",    "params": [        "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",        [],        "latest"    ]}'
```

## eth_getStorageAt[​](./index.md#eth_getstorageat "Direct link to eth_getStorageAt")

Provides the storage of the account at the given address and position

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getStorageAt",    "params": [        "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",        "0x0",        "latest"    ]}'
```

## eth_getTransactionByBlockHashAndIndex[​](./index.md#eth_gettransactionbyblockhashandindex "Direct link to eth_getTransactionByBlockHashAndIndex")

Provides the transaction by block hash and index

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getTransactionByBlockHashAndIndex",    "params": [        "0x88df016bc046880691d036e856a59fb944a8561490b6bd492f7421ba2f22e4b8",        "0x0"    ]}'
```

## eth_getTransactionByBlockNumberAndIndex[​](./index.md#eth_gettransactionbyblocknumberandindex "Direct link to eth_getTransactionByBlockNumberAndIndex")

Provides the transaction by block number and index

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getTransactionByBlockNumberAndIndex",    "params": [        "latest",        "0x0"    ]}'
```

## eth_getTransactionByHash[​](./index.md#eth_gettransactionbyhash "Direct link to eth_getTransactionByHash")

Provides the transaction by hash if it is present in the blockchain

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getTransactionByHash",    "params": [        "0x88df016bc046880691d036e856a59fb944a8561490b6bd492f7421ba2f22e4b8"    ]}'
```

## eth_getTransactionCount[​](./index.md#eth_gettransactioncount "Direct link to eth_getTransactionCount")

Provides the transaction count(nonce) of the account

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getTransactionCount",    "params": [        "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",        "latest"    ]}'
```

## eth_getTransactionReceipt[​](./index.md#eth_gettransactionreceipt "Direct link to eth_getTransactionReceipt")

Provides the receipt of the transaction on the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getTransactionReceipt",    "params": [        "0x88df016bc046880691d036e856a59fb944a8561490b6bd492f7421ba2f22e4b8"    ]}'
```

## eth_getUncleByBlockHashAndIndex[​](./index.md#eth_getunclebyblockhashandindex "Direct link to eth_getUncleByBlockHashAndIndex")

Provides information about an uncle of a block by hash and uncle index position

|  |  |
| --- | --- |
| **Sticky routing** | No |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getUncleByBlockHashAndIndex",    "params": [        "0x88df016bc046880691d036e856a59fb944a8561490b6bd492f7421ba2f22e4b8",        "0x0"    ]}'
```

## eth_getUncleByBlockNumberAndIndex[​](./index.md#eth_getunclebyblocknumberandindex "Direct link to eth_getUncleByBlockNumberAndIndex")

Provides information about an uncle of a block by number and uncle index position

|  |  |
| --- | --- |
| **Sticky routing** | No |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getUncleByBlockNumberAndIndex",    "params": [        "latest",        "0x0"    ]}'
```

## eth_getUncleCountByBlockHash[​](./index.md#eth_getunclecountbyblockhash "Direct link to eth_getUncleCountByBlockHash")

Provides the number of uncles for a block for the given block hash

|  |  |
| --- | --- |
| **Sticky routing** | No |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getUncleCountByBlockHash",    "params": [        "0x88df016bc046880691d036e856a59fb944a8561490b6bd492f7421ba2f22e4b8"    ]}'
```

## eth_getUncleCountByBlockNumber[​](./index.md#eth_getunclecountbyblocknumber "Direct link to eth_getUncleCountByBlockNumber")

Provides the number of uncles for a block for the given hexadecimal block number

|  |  |
| --- | --- |
| **Sticky routing** | No |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_getUncleCountByBlockNumber",    "params": [        "latest"    ]}'
```

## eth_maxPriorityFeePerGas[​](./index.md#eth_maxpriorityfeepergas "Direct link to eth_maxPriorityFeePerGas")

Provides the max priority fee per gas of the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_maxPriorityFeePerGas",    "params": []}'
```

## eth_newBlockFilter[​](./index.md#eth_newblockfilter "Direct link to eth_newBlockFilter")

Provides the new block filter on the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_newBlockFilter",    "params": []}'
```

## eth_newFilter[​](./index.md#eth_newfilter "Direct link to eth_newFilter")

Provides the new filter on the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_newFilter",    "params": [        {            "fromBlock": "latest",            "toBlock": "latest"        }    ]}'
```

## eth_newPendingTransactionFilter[​](./index.md#eth_newpendingtransactionfilter "Direct link to eth_newPendingTransactionFilter")

Provides the new pending transaction filter on the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_newPendingTransactionFilter",    "params": []}'
```

## eth_pendingTransactions[​](./index.md#eth_pendingtransactions "Direct link to eth_pendingTransactions")

Provides the count of pending transactions on the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_pendingTransactions",    "params": []}'
```

## eth_protocolVersion[​](./index.md#eth_protocolversion "Direct link to eth_protocolVersion")

Provides the current wire protocol version

|  |  |
| --- | --- |
| **Sticky routing** | No |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_protocolVersion",    "params": []}'
```

## eth_sendRawTransaction[​](./index.md#eth_sendrawtransaction "Direct link to eth_sendRawTransaction")

Submit a signed raw transaction to the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_sendRawTransaction",    "params": [        "0x02f8..."    ]}'
```

## eth_subscribe[​](./index.md#eth_subscribe "Direct link to eth_subscribe")

Provides the new block on the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_subscribe",    "params": [        "newHeads"    ]}'
```

## eth_uninstallFilter[​](./index.md#eth_uninstallfilter "Direct link to eth_uninstallFilter")

Provides the uninstall filter on the network

|  |  |
| --- | --- |
| **Sticky routing** | Yes |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "eth_uninstallFilter",    "params": [        "0x1"    ]}'
```

## net_version[​](./index.md#net_version "Direct link to net_version")

Provides the current network ID

|  |  |
| --- | --- |
| **Sticky routing** | No |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "net_version",    "params": []}'
```

## trace_block[​](./index.md#trace_block "Direct link to trace_block")

Provides the block trace of the network

|  |  |
| --- | --- |
| **Sticky routing** | No |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "trace_block",    "params": [        "latest"    ]}'
```

## trace_filter[​](./index.md#trace_filter "Direct link to trace_filter")

Provides the trace of the transaction on the network

|  |  |
| --- | --- |
| **Sticky routing** | No |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "trace_filter",    "params": [        {            "fromBlock": "latest",            "toBlock": "latest"        }    ]}'
```

## trace_transaction[​](./index.md#trace_transaction "Direct link to trace_transaction")

Provides the transaction trace of the network

|  |  |
| --- | --- |
| **Sticky routing** | No |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "trace_transaction",    "params": [        "0x88df016bc046880691d036e856a59fb944a8561490b6bd492f7421ba2f22e4b8"    ]}'
```

## web3_clientVersion[​](./index.md#web3_clientversion "Direct link to web3_clientVersion")

Provides the current client version

|  |  |
| --- | --- |
| **Sticky routing** | No |

**Example request**

```
curl -X POST 'https://your-node-gateway.example/' \  -H 'Content-Type: application/json' \  -d '{    "id": 1,    "jsonrpc": "2.0",    "method": "web3_clientVersion",    "params": []}'
```
