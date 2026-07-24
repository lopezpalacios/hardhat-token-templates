---
title: "Asset Platform API reference"
source: https://docs.kaleido.io/software/api-references/assetplatform-api
scraped_at: 2026-07-24T12:52:02.779Z
---

# Asset Platform API reference

## Packages[​](./index.md#packages "Direct link to Packages")

- [assetplatform.kaleido.io/v1alpha1](./index.md#assetplatformkaleidoiov1alpha1)

## assetplatform.kaleido.io/v1alpha1[​](./index.md#assetplatformkaleidoiov1alpha1 "Direct link to assetplatform.kaleido.io/v1alpha1")

Package v1alpha1 contains API Schema definitions for the assetplatform v1alpha1 API group

### Resource Types[​](./index.md#resource-types "Direct link to Resource Types")

- [ArtifactRegistryRuntime](./index.md#artifactregistryruntime)
- [ArtifactRegistryService](./index.md#artifactregistryservice)
- [AssetManagerRuntime](./index.md#assetmanagerruntime)
- [AssetManagerService](./index.md#assetmanagerservice)
- [BTCConnectorRuntime](./index.md#btcconnectorruntime)
- [BTCConnectorService](./index.md#btcconnectorservice)
- [CantonConnectorRuntime](./index.md#cantonconnectorruntime)
- [CantonConnectorService](./index.md#cantonconnectorservice)
- [ContractManagerRuntime](./index.md#contractmanagerruntime)
- [ContractManagerService](./index.md#contractmanagerservice)
- [EVMConnectorRuntime](./index.md#evmconnectorruntime)
- [EVMConnectorService](./index.md#evmconnectorservice)
- [FireflyRuntime](./index.md#fireflyruntime)
- [FireflyService](./index.md#fireflyservice)
- [HTTPConnectorRuntime](./index.md#httpconnectorruntime)
- [HTTPConnectorService](./index.md#httpconnectorservice)
- [KafkaConnectorRuntime](./index.md#kafkaconnectorruntime)
- [KafkaConnectorService](./index.md#kafkaconnectorservice)
- [KeyManagerRuntime](./index.md#keymanagerruntime)
- [KeyManagerService](./index.md#keymanagerservice)
- [NFTRuntime](./index.md#nftruntime)
- [NFTService](./index.md#nftservice)
- [PolicyManagerRuntime](./index.md#policymanagerruntime)
- [PolicyManagerService](./index.md#policymanagerservice)
- [PrivateDataManagerRuntime](./index.md#privatedatamanagerruntime)
- [PrivateDataManagerService](./index.md#privatedatamanagerservice)
- [ProviderProxyRuntime](./index.md#providerproxyruntime)
- [ProviderProxyService](./index.md#providerproxyservice)
- [ProviderRuntime](./index.md#providerruntime)
- [ProviderService](./index.md#providerservice)
- [SolanaConnectorRuntime](./index.md#solanaconnectorruntime)
- [SolanaConnectorService](./index.md#solanaconnectorservice)
- [TokenIndexerRuntime](./index.md#tokenindexerruntime)
- [TokenIndexerService](./index.md#tokenindexerservice)
- [TransactionManagerRuntime](./index.md#transactionmanagerruntime)
- [TransactionManagerService](./index.md#transactionmanagerservice)
- [WalletManagerRuntime](./index.md#walletmanagerruntime)
- [WalletManagerService](./index.md#walletmanagerservice)
- [WorkflowEngineRuntime](./index.md#workflowengineruntime)
- [WorkflowEngineService](./index.md#workflowengineservice)

#### ArtifactRegistryRuntime[​](./index.md#artifactregistryruntime "Direct link to ArtifactRegistryRuntime")

ArtifactRegistryRuntime is the Schema for the artifactregistryruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `ArtifactRegistryRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[ArtifactRegistryRuntimeSpec](./index.md#artifactregistryruntimespec)* |  |

#### ArtifactRegistryRuntimeConfig[​](./index.md#artifactregistryruntimeconfig "Direct link to ArtifactRegistryRuntimeConfig")

ArtifactRegistryRuntimeConfig holds artifact registry runtime configuration (reserved for future use). Storage and auth are derived from InstanceConfig in the controller context.

*Appears in:*

- [ArtifactRegistryRuntimeSpec](./index.md#artifactregistryruntimespec)

#### ArtifactRegistryRuntimeSpec[​](./index.md#artifactregistryruntimespec "Direct link to ArtifactRegistryRuntimeSpec")

ArtifactRegistryRuntimeSpec defines the desired state of ArtifactRegistryRuntime

*Appears in:*

- [ArtifactRegistryRuntime](./index.md#artifactregistryruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[ArtifactRegistryRuntimeConfig](./index.md#artifactregistryruntimeconfig)* |  |

#### ArtifactRegistryService[​](./index.md#artifactregistryservice "Direct link to ArtifactRegistryService")

ArtifactRegistryService is the Schema for the artifactregistryservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `ArtifactRegistryService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[ArtifactRegistryServiceSpec](./index.md#artifactregistryservicespec)* |  |

#### ArtifactRegistryServiceConfig[​](./index.md#artifactregistryserviceconfig "Direct link to ArtifactRegistryServiceConfig")

ArtifactRegistryServiceConfig holds optional service-level configuration

*Appears in:*

- [ArtifactRegistryServiceSpec](./index.md#artifactregistryservicespec)

| Field | Description |
| --- | --- |
| `fineGrainedPermissions` *boolean* |  |

#### ArtifactRegistryServiceSpec[​](./index.md#artifactregistryservicespec "Direct link to ArtifactRegistryServiceSpec")

ArtifactRegistryServiceSpec defines the desired state of ArtifactRegistryService

*Appears in:*

- [ArtifactRegistryService](./index.md#artifactregistryservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[ArtifactRegistryServiceConfig](./index.md#artifactregistryserviceconfig)* |  |

#### AssetManagerFireFlyConfig[​](./index.md#assetmanagerfireflyconfig "Direct link to AssetManagerFireFlyConfig")

*Appears in:*

- [AssetManagerServiceConfig](./index.md#assetmanagerserviceconfig)

| Field | Description |
| --- | --- |
| `defaultReadAhead` *integer* |  |

#### AssetManagerInvocations[​](./index.md#assetmanagerinvocations "Direct link to AssetManagerInvocations")

*Appears in:*

- [AssetManagerServiceConfig](./index.md#assetmanagerserviceconfig)

| Field | Description |
| --- | --- |
| `concurrency` *integer* |  |
| `batchSize` *integer* |  |
| `recordNonIdempotent` *boolean* |  |

#### AssetManagerRuntime[​](./index.md#assetmanagerruntime "Direct link to AssetManagerRuntime")

AssetManagerRuntime is the Schema for the assetmanagerruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `AssetManagerRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[AssetManagerRuntimeSpec](./index.md#assetmanagerruntimespec)* |  |

#### AssetManagerRuntimeConfig[​](./index.md#assetmanagerruntimeconfig "Direct link to AssetManagerRuntimeConfig")

*Appears in:*

- [AssetManagerRuntimeSpec](./index.md#assetmanagerruntimespec)

#### AssetManagerRuntimeSpec[​](./index.md#assetmanagerruntimespec "Direct link to AssetManagerRuntimeSpec")

AssetManagerRuntimeSpec defines the desired state of AssetManagerRuntime

*Appears in:*

- [AssetManagerRuntime](./index.md#assetmanagerruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[AssetManagerRuntimeConfig](./index.md#assetmanagerruntimeconfig)* |  |

#### AssetManagerService[​](./index.md#assetmanagerservice "Direct link to AssetManagerService")

AssetManagerService is the Schema for the assetmanagerserivces API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `AssetManagerService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[AssetManagerServiceSpec](./index.md#assetmanagerservicespec)* |  |

#### AssetManagerServiceConfig[​](./index.md#assetmanagerserviceconfig "Direct link to AssetManagerServiceConfig")

*Appears in:*

- [AssetManagerServiceSpec](./index.md#assetmanagerservicespec)

| Field | Description |
| --- | --- |
| `keyManager` *[ServiceReference](./index.md#servicereference)* |  |
| `firefly` *[AssetManagerFireFlyConfig](./index.md#assetmanagerfireflyconfig)* |  |
| `invocations` *[AssetManagerInvocations](./index.md#assetmanagerinvocations)* |  |

#### AssetManagerServiceSpec[​](./index.md#assetmanagerservicespec "Direct link to AssetManagerServiceSpec")

AssetManagerServiceSpec defines the desired state of AssetManagerService

*Appears in:*

- [AssetManagerService](./index.md#assetmanagerservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[AssetManagerServiceConfig](./index.md#assetmanagerserviceconfig)* |  |

#### AutoFueling[​](./index.md#autofueling "Direct link to AutoFueling")

*Appears in:*

- [BalanceConfig](./index.md#balanceconfig)

| Field | Description |
| --- | --- |
| `sourceAddress` *string* | Address to request gas tokens from |
| `minSourceBalance` *string* | Minimum balance that the source address must have in order to trigger a fueling transaction. If the source address balance is below this amount, no fueling transaction will occur. It ensures that the source address maintains a baseline amount of funds |
| `maxDestBalance` *string* | Maximum balance a target address can have. If the target address balance is already at or exceeds this amount, no fueling transaction will occur. If the initial fueling amount would result in a target address balance that exceeds this limit, the fueling amount will be reduced to meet this threshold. This ensures that target addresses don't exceed a certain balance threshold |
| `minDestBalance` *string* | Minimum balance the target address should have after a fueling transaction. If a fueling transaction doesn't increase the target address balance to at least this amount, the fueling amount will be increased to meet this threshold. This ensures that every fueling transaction brings a target address up to a certain minimal balance |
| `minThreshold` *string* | Minimum amount a fueling transaction can transfer from the source to a target address. If the fueling amount, after any necessary adjustments, is below this threshold, no fueling transaction will occur. This ensures that any fueling transaction exceeds a certain minimum value to make them cost effective. However, it may cause severe delay on transaction processing |
| `proactiveCostEstimationMethod` *[ProactiveCostEstimationMethod](./index.md#proactivecostestimationmethod)* | Method used to estimate the proactive cost of future transactions based on the cost of in-flight transactions |
| `proactiveFuelingTransactionTotal` *integer* | Total number of transactions for which the fueling amount should be calculated. If the number of in-flight transactions is below this number, the proactive cost estimation method is used to estimate costs for the future transaction. This ensures sufficient funds are available for both immediate and future transactions, providing a proactive fueling strategy |

#### BTCConnectorRuntime[​](./index.md#btcconnectorruntime "Direct link to BTCConnectorRuntime")

BTCConnectorRuntime is the Schema for the btcconnectorruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `BTCConnectorRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[BTCConnectorRuntimeSpec](./index.md#btcconnectorruntimespec)* |  |

#### BTCConnectorRuntimeConfig[​](./index.md#btcconnectorruntimeconfig "Direct link to BTCConnectorRuntimeConfig")

*Appears in:*

- [BTCConnectorRuntimeSpec](./index.md#btcconnectorruntimespec)

#### BTCConnectorRuntimeSpec[​](./index.md#btcconnectorruntimespec "Direct link to BTCConnectorRuntimeSpec")

BTCConnectorRuntimeSpec defines the desired state of BTCConnectorRuntime

*Appears in:*

- [BTCConnectorRuntime](./index.md#btcconnectorruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[BTCConnectorRuntimeConfig](./index.md#btcconnectorruntimeconfig)* |  |

#### BTCConnectorService[​](./index.md#btcconnectorservice "Direct link to BTCConnectorService")

BTCConnectorService is the Schema for the btcconnectorservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `BTCConnectorService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[BTCConnectorServiceSpec](./index.md#btcconnectorservicespec)* |  |

#### BTCConnectorServiceConfig[​](./index.md#btcconnectorserviceconfig "Direct link to BTCConnectorServiceConfig")

BTCConnectorServiceConfig defines the configuration for an BTC Connector Service

*Appears in:*

- [BTCConnectorServiceSpec](./index.md#btcconnectorservicespec)

| Field | Description |
| --- | --- |
| `keyManager` *[ServiceReference](./index.md#servicereference)* |  |
| `ecosystem` *[ConnectorEcosystemConfig](./index.md#connectorecosystemconfig)* |  |
| `network` *[ConnectorNetworkConfig](./index.md#connectornetworkconfig)* |  |

#### BTCConnectorServiceSpec[​](./index.md#btcconnectorservicespec "Direct link to BTCConnectorServiceSpec")

BTCConnectorServiceSpec defines the desired state of BTCConnectorService

*Appears in:*

- [BTCConnectorService](./index.md#btcconnectorservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[BTCConnectorServiceConfig](./index.md#btcconnectorserviceconfig)* |  |

#### BalanceConfig[​](./index.md#balanceconfig "Direct link to BalanceConfig")

*Appears in:*

- [EnterpriseConfig](./index.md#enterpriseconfig)

| Field | Description |
| --- | --- |
| `autoFueling` *[AutoFueling](./index.md#autofueling)* | Configurations for auto fueling |
| `cache` *[CacheSettings](./index.md#cachesettings)* | Configurations for caching address balances |

#### BlockchainType[​](./index.md#blockchaintype "Direct link to BlockchainType")

*Underlying type:* `string`

*Appears in:*

- [TransactionManagerServiceConfig](./index.md#transactionmanagerserviceconfig)

#### CacheSettings[​](./index.md#cachesettings "Direct link to CacheSettings")

*Appears in:*

- [BalanceConfig](./index.md#balanceconfig)
- [GasLimitConfig](./index.md#gaslimitconfig)
- [GasPriceConfig](./index.md#gaspriceconfig)

| Field | Description |
| --- | --- |
| `enabled` *boolean* |  |
| `size` *string* | Max size of cached data in bytes size (e.g. 1MB) |
| `ttl` *string* | Time to live of cached data |

#### CantonConnectorRuntime[​](./index.md#cantonconnectorruntime "Direct link to CantonConnectorRuntime")

CantonConnectorRuntime is the Schema for the cantonconnectorruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `CantonConnectorRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[CantonConnectorRuntimeSpec](./index.md#cantonconnectorruntimespec)* |  |

#### CantonConnectorRuntimeConfig[​](./index.md#cantonconnectorruntimeconfig "Direct link to CantonConnectorRuntimeConfig")

*Appears in:*

- [CantonConnectorRuntimeSpec](./index.md#cantonconnectorruntimespec)

#### CantonConnectorRuntimeSpec[​](./index.md#cantonconnectorruntimespec "Direct link to CantonConnectorRuntimeSpec")

CantonConnectorRuntimeSpec defines the desired state of CantonConnectorRuntime

*Appears in:*

- [CantonConnectorRuntime](./index.md#cantonconnectorruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[CantonConnectorRuntimeConfig](./index.md#cantonconnectorruntimeconfig)* |  |

#### CantonConnectorService[​](./index.md#cantonconnectorservice "Direct link to CantonConnectorService")

CantonConnectorService is the Schema for the cantonconnectorservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `CantonConnectorService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[CantonConnectorServiceSpec](./index.md#cantonconnectorservicespec)* |  |

#### CantonConnectorServiceConfig[​](./index.md#cantonconnectorserviceconfig "Direct link to CantonConnectorServiceConfig")

CantonConnectorServiceConfig defines the configuration for a Canton Connector Service Canton networks are always custom/private, so no ecosystem/network fields like EVM

*Appears in:*

- [CantonConnectorServiceSpec](./index.md#cantonconnectorservicespec)

| Field | Description |
| --- | --- |
| `keyManager` *[ServiceReference](./index.md#servicereference)* | Optional KeyManager for signing |
| `cantonParticipant` *[ServiceReference](./index.md#servicereference)* |  |
| `ledgerUrl` *string* |  |
| `adminUrl` *string* | Optional Admin API URL (for DAR uploads, party management, synchronizer connections) |
| Only used with manual configuration (ledgerUrl). |  |
| If not provided, will attempt to derive from ledgerUrl using port+1 convention. |  |
| `auth` *[Credentials](./index.md#credentials)* | Authentication configuration (applies to both Ledger and Admin APIs when using manual config) |
| `tls` *[TLS](./index.md#tls)* |  |
| `handler` *[V2HandlerConfig](./index.md#v2handlerconfig)* |  |

#### CantonConnectorServiceSpec[​](./index.md#cantonconnectorservicespec "Direct link to CantonConnectorServiceSpec")

CantonConnectorServiceSpec defines the desired state of CantonConnectorService

*Appears in:*

- [CantonConnectorService](./index.md#cantonconnectorservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[CantonConnectorServiceConfig](./index.md#cantonconnectorserviceconfig)* |  |

#### CompilerConfig[​](./index.md#compilerconfig "Direct link to CompilerConfig")

*Appears in:*

- [ContractManagerRuntimeConfig](./index.md#contractmanagerruntimeconfig)
- [ContractManagerServiceConfig](./index.md#contractmanagerserviceconfig)

| Field | Description |
| --- | --- |
| `proxy` *[Proxy](./index.md#proxy)* |  |

#### Confirmations[​](./index.md#confirmations "Direct link to Confirmations")

*Appears in:*

- [EVMConfig](./index.md#evmconfig)

| Field | Description |
| --- | --- |
| `required` *integer* | Number of confirmations required to consider a transaction/event final |
| `receiptWorkers` *integer* | Number of workers to use to query in parallel for receipts |
| `staleReceiptTimeout` *string* | Duration after which to force a receipt check for a pending transaction |
| `blockQueueLength` *integer* | Internal queue length for notifying the confirmations manager of new blocks |
| `notificationQueueLength` *integer* | Internal queue length for notifying the confirmations manager of new transactions/events |
| `retry` *[FFRetryConfig](./index.md#ffretryconfig)* | Retry configurations for receipt checks |

#### Connector[​](./index.md#connector "Direct link to Connector")

Connector is the configuration for the EVM Connector, not for more generic connectors

*Appears in:*

- [EVMConfig](./index.md#evmconfig)

| Field | Description |
| --- | --- |
| `evmGateway` *[ServiceReference](./index.md#servicereference)* |  |
| `maxConcurrentRequests` *integer* | Maximum number of concurrent requests to be submitted to the JSON/RPC endpoint |
| `blockCacheSize` *integer* | Maximum of blocks to hold in the block info cache |
| `blockPollingInterval` *string* | Interval for polling to check for new blocks |
| `chainTrackingMode` *string* | Tracking mode for connector block progression. light: fetches head block numbers only, does not download block details, disables block listener support, and confirmation results include only the confirmation count. full: fetches head block numbers and block details, maintains an in-memory partial chain, enables block listener support, and confirmation results include both confirmation count and block details. |
| `dataFormat` *[ConnectorOutputDataFormat](./index.md#connectoroutputdataformat)* | The JSON data format for query output and events |
| `txCacheSize` *integer* | Maximum of transactions to hold in the transaction info cache |
| `gasEstimationFactor` *string* | A float number specifies how much to multiply the gas estimation by to determine the gas limit |
| `events` *[ConnectorEvents](./index.md#connectorevents)* | Configurations for connector event listener |
| `queryLoopRetry` *[FFRetryConfig](./index.md#ffretryconfig)* | Congiguration for retries on all JSON/RPC queries for event indexing loops |
| `hederaCompatibilityMode` *boolean* | Configuration for running EVM Connect in Hedera mode |

#### ConnectorCommonConfig[​](./index.md#connectorcommonconfig "Direct link to ConnectorCommonConfig")

*Appears in:*

- [BTCConnectorServiceConfig](./index.md#btcconnectorserviceconfig)
- [EVMConnectorServiceConfig](./index.md#evmconnectorserviceconfig)
- [SolanaConnectorServiceConfig](./index.md#solanaconnectorserviceconfig)

| Field | Description |
| --- | --- |
| `keyManager` *[ServiceReference](./index.md#servicereference)* |  |
| `ecosystem` *[ConnectorEcosystemConfig](./index.md#connectorecosystemconfig)* |  |
| `network` *[ConnectorNetworkConfig](./index.md#connectornetworkconfig)* |  |

#### ConnectorConnectionConfig[​](./index.md#connectorconnectionconfig "Direct link to ConnectorConnectionConfig")

*Appears in:*

- [Connector](./index.md#connector)
- [SolanaConnectorServiceConfig](./index.md#solanaconnectorserviceconfig)

| Field | Description |
| --- | --- |
| `url` *string* |  |
| `auth` *[Credentials](./index.md#credentials)* |  |
| `tls` *[X509Certificate](./index.md#x509certificate)* | TLS holds PEM material for the JSON/RPC HTTP client (file set references). Resolved to filesystem paths in the runtime secret. |
| `ws` *[ConnectorWebsocketConfig](./index.md#connectorwebsocketconfig)* |  |

#### ConnectorCurrencyUnits[​](./index.md#connectorcurrencyunits "Direct link to ConnectorCurrencyUnits")

*Appears in:*

- [ConnectorNativeCurrency](./index.md#connectornativecurrency)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `factor` *integer* |  |
| `prefix` *boolean* |  |

#### ConnectorEcosystemConfig[​](./index.md#connectorecosystemconfig "Direct link to ConnectorEcosystemConfig")

*Appears in:*

- [BTCConnectorServiceConfig](./index.md#btcconnectorserviceconfig)
- [ConnectorCommonConfig](./index.md#connectorcommonconfig)
- [EVMConnectorServiceConfig](./index.md#evmconnectorserviceconfig)
- [SolanaConnectorServiceConfig](./index.md#solanaconnectorserviceconfig)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `displayName` *string* |  |

#### ConnectorEvents[​](./index.md#connectorevents "Direct link to ConnectorEvents")

*Appears in:*

- [Connector](./index.md#connector)

| Field | Description |
| --- | --- |
| `filterPollingInterval` *string* | The interval between polling calls to a filter, when checking for newly arrived events |
| `checkpointBlockGap` *integer* | The number of blocks at the head of the chain that should be considered unstable (could be dropped from the canonical chain after a re-org). Unless events with a full set of confirmations are detected, the restart checkpoint will be this many blocks behind the chain head |
| `catchupThreshold` *integer* | How many blocks behind the chain head an event stream or listener must be on startup, to enter catchup mode |
| `catchupPageSize` *integer* | Number of blocks to query per poll when catching up to the head of the blockchain |
| `catchupDownscaleRegex` *string* | Error pattern to check for in JSON/RPC responses that indicate fewer logs should be requested per call |

#### ConnectorHTTPConnectionConfig[​](./index.md#connectorhttpconnectionconfig "Direct link to ConnectorHTTPConnectionConfig")

*Appears in:*

- [BTCConnectorServiceConfig](./index.md#btcconnectorserviceconfig)
- [ConnectorConnectionConfig](./index.md#connectorconnectionconfig)
- [EVMConnectorServiceConfig](./index.md#evmconnectorserviceconfig)

| Field | Description |
| --- | --- |
| `url` *string* |  |
| `auth` *[Credentials](./index.md#credentials)* |  |
| `tls` *[X509Certificate](./index.md#x509certificate)* | TLS holds PEM material for the JSON/RPC HTTP client (file set references). Resolved to filesystem paths in the runtime secret. |

#### ConnectorNativeCurrency[​](./index.md#connectornativecurrency "Direct link to ConnectorNativeCurrency")

*Appears in:*

- [ConnectorNetworkConfig](./index.md#connectornetworkconfig)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `symbol` *string* |  |
| `decimals` *integer* |  |
| `units` *[ConnectorCurrencyUnits](./index.md#connectorcurrencyunits) array* |  |

#### ConnectorNetworkConfig[​](./index.md#connectornetworkconfig "Direct link to ConnectorNetworkConfig")

*Appears in:*

- [BTCConnectorServiceConfig](./index.md#btcconnectorserviceconfig)
- [ConnectorCommonConfig](./index.md#connectorcommonconfig)
- [EVMConnectorServiceConfig](./index.md#evmconnectorserviceconfig)
- [SolanaConnectorServiceConfig](./index.md#solanaconnectorserviceconfig)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `displayName` *string* |  |
| `chainId` *string* |  |
| `nativeCurrency` *[ConnectorNativeCurrency](./index.md#connectornativecurrency)* |  |

#### ConnectorOutputDataFormat[​](./index.md#connectoroutputdataformat "Direct link to ConnectorOutputDataFormat")

*Underlying type:* `string`

*Appears in:*

- [Connector](./index.md#connector)

#### ConnectorWebsocketConfig[​](./index.md#connectorwebsocketconfig "Direct link to ConnectorWebsocketConfig")

*Appears in:*

- [ConnectorConnectionConfig](./index.md#connectorconnectionconfig)

| Field | Description |
| --- | --- |
| `enabled` *boolean* | When true a WebSocket is established for block listening, in addition to the HTTP RPC connections used for other functions |

#### ContractLocation[​](./index.md#contractlocation "Direct link to ContractLocation")

*Appears in:*

- [MultiPartyContract](./index.md#multipartycontract)

| Field | Description |
| --- | --- |
| `evm` *[EVMContractLocation](./index.md#evmcontractlocation)* |  |
| `fabric` *[FabricContractLocation](./index.md#fabriccontractlocation)* |  |

#### ContractManagerRuntime[​](./index.md#contractmanagerruntime "Direct link to ContractManagerRuntime")

ContractManagerRuntime is the Schema for the contractmanagerruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `ContractManagerRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[ContractManagerRuntimeSpec](./index.md#contractmanagerruntimespec)* |  |

#### ContractManagerRuntimeConfig[​](./index.md#contractmanagerruntimeconfig "Direct link to ContractManagerRuntimeConfig")

*Appears in:*

- [ContractManagerRuntimeSpec](./index.md#contractmanagerruntimespec)

| Field | Description |
| --- | --- |
| `compiler` *[CompilerConfig](./index.md#compilerconfig)* | deprecated |
| `manager` *[ManagerConfig](./index.md#managerconfig)* |  |

#### ContractManagerRuntimeSpec[​](./index.md#contractmanagerruntimespec "Direct link to ContractManagerRuntimeSpec")

ContractManagerRuntimeSpec defines the desired state of ContractManagerRuntime

*Appears in:*

- [ContractManagerRuntime](./index.md#contractmanagerruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[ContractManagerRuntimeConfig](./index.md#contractmanagerruntimeconfig)* |  |

#### ContractManagerService[​](./index.md#contractmanagerservice "Direct link to ContractManagerService")

ContractManagerService is the Schema for the contractmanagerservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `ContractManagerService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[ContractManagerServiceSpec](./index.md#contractmanagerservicespec)* |  |

#### ContractManagerServiceConfig[​](./index.md#contractmanagerserviceconfig "Direct link to ContractManagerServiceConfig")

*Appears in:*

- [ContractManagerServiceSpec](./index.md#contractmanagerservicespec)

| Field | Description |
| --- | --- |
| `manager` *[ManagerConfig](./index.md#managerconfig)* |  |
| `compiler` *[CompilerConfig](./index.md#compilerconfig)* |  |

#### ContractManagerServiceSpec[​](./index.md#contractmanagerservicespec "Direct link to ContractManagerServiceSpec")

ContractManagerServiceSpec defines the desired state of ContractManagerService

*Appears in:*

- [ContractManagerService](./index.md#contractmanagerservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[ContractManagerServiceConfig](./index.md#contractmanagerserviceconfig)* |  |

#### ControllerConfig[​](./index.md#controllerconfig "Direct link to ControllerConfig")

*Appears in:*

- [EnterpriseConfig](./index.md#enterpriseconfig)

| Field | Description |
| --- | --- |
| `interval` *string* | The duration for polling to check for transactions belonging to new signing addresses |
| `maxInFlightEngines` *integer* | The maximum number of per-address transaction engines |
| `maxIdle` *string* | The maximum time to wait before stopping a per-address transaction engine that is in an idle state |
| `maxStale` *string* | The maximum time to wait before stopping a per-address transaction engine that is in a stale state |
| `maxOverloadProcessTime` *string* | Maximum time to wait before stopping a per-address transaction engine to ensure fairness, only applicable when the maximum number of per-address transaction engines is reached |
| `retry` *[FFRetryConfig](./index.md#ffretryconfig)* | Retry configurations for fetching new transaction from persistence |

#### CredentialsConfig[​](./index.md#credentialsconfig "Direct link to CredentialsConfig")

*Appears in:*

- [Credentials](./index.md#credentials)

| Field | Description |
| --- | --- |
| `password` *string* |  |
| `username` *string* |  |

#### CustomRuntimeImage[​](./index.md#customruntimeimage "Direct link to CustomRuntimeImage")

CustomRuntimeImage specifies the container image for a custom runtime. Unlike standard runtimes where the image is determined by operator config, custom runtimes receive the image details from the CRD spec.

*Appears in:*

- [ProviderRuntimeSpec](./index.md#providerruntimespec)

| Field | Description |
| --- | --- |
| `repository` *string* | Repository is the container image repository (e.g. from artifact registry). |
| `tag` *string* | Tag is the container image tag. |

#### CustomServiceCommonConfig[​](./index.md#customservicecommonconfig "Direct link to CustomServiceCommonConfig")

CustomServiceCommonConfig is embedded in custom service specs. Zero or one primary config file reference may be set; when set, it is resolved from the service FileSet and mounted into the runtime.

*Appears in:*

- [ProviderServiceConfig](./index.md#providerserviceconfig)

| Field | Description |
| --- | --- |
| `configFileType` *string* |  |
| `configFileMountDir` *string* | ConfigFileMountDir is the directory where the primary config file is mounted. Defaults to /etc/provider when omitted. |
| `configFileName` *string* | ConfigFileName is the filename of the primary config within configFileMountDir. Defaults from the selected config file type when omitted. |
| `configFileJSON` *[FileRef](./index.md#fileref)* | ConfigFileJSON references a JSON configuration file (legacy field name; unchanged for compatibility). |
| `configFileYAML` *[FileRef](./index.md#fileref)* | ConfigFileYAML references a YAML configuration file. |
| `configFileXML` *[FileRef](./index.md#fileref)* | ConfigFileXML references an XML configuration file. |
| `configFileTOML` *[FileRef](./index.md#fileref)* | ConfigFileTOML references a TOML configuration file. |

#### DataExchangeType[​](./index.md#dataexchangetype "Direct link to DataExchangeType")

*Underlying type:* `string`

*Appears in:*

- [PrivateDataManagerServiceConfig](./index.md#privatedatamanagerserviceconfig)

#### EVMConfig[​](./index.md#evmconfig "Direct link to EVMConfig")

EVM specific config

*Appears in:*

- [TransactionManagerServiceConfig](./index.md#transactionmanagerserviceconfig)

| Field | Description |
| --- | --- |
| `api` *[EVMHTTP](./index.md#evmhttp)* |  |
| `debug` *[GolangDebugTuning](./index.md#golangdebugtuning)* |  |
| `log` *[Log](./index.md#log)* |  |
| `persistence` *[Persistence](./index.md#persistence)* |  |
| `monitoring` *[Monitoring](./index.md#monitoring)* |  |
| `connector` *[Connector](./index.md#connector)* | Configurations for connectors of the JSON/RPC endpoint for the Ethereum node/gateway |
| `transactions` *[Transactions](./index.md#transactions)* | Configurations for transaction persistence |
| `eventstreams` *[EventStreams](./index.md#eventstreams)* | Configurations for event stream management [https://hyperledger.github.io/firefly/latest/architecture/blockchain_connector_framework/#event-streams](https://hyperledger.github.io/firefly/latest/architecture/blockchain_connector_framework/#event-streams) |
| `confirmations` *[Confirmations](./index.md#confirmations)* | Configurations for transaction confirmation management |
| `txwriter` *[TXWriter](./index.md#txwriter)* | Configurations for writing transaction data |

#### EVMConnectorRuntime[​](./index.md#evmconnectorruntime "Direct link to EVMConnectorRuntime")

EVMConnectorRuntime is the Schema for the evmconnectorruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `EVMConnectorRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[EVMConnectorRuntimeSpec](./index.md#evmconnectorruntimespec)* |  |

#### EVMConnectorRuntimeConfig[​](./index.md#evmconnectorruntimeconfig "Direct link to EVMConnectorRuntimeConfig")

*Appears in:*

- [EVMConnectorRuntimeSpec](./index.md#evmconnectorruntimespec)

#### EVMConnectorRuntimeSpec[​](./index.md#evmconnectorruntimespec "Direct link to EVMConnectorRuntimeSpec")

EVMConnectorRuntimeSpec defines the desired state of EVMConnectorRuntime

*Appears in:*

- [EVMConnectorRuntime](./index.md#evmconnectorruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[EVMConnectorRuntimeConfig](./index.md#evmconnectorruntimeconfig)* |  |

#### EVMConnectorService[​](./index.md#evmconnectorservice "Direct link to EVMConnectorService")

EVMConnectorService is the Schema for the evmconnectorservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `EVMConnectorService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[EVMConnectorServiceSpec](./index.md#evmconnectorservicespec)* |  |

#### EVMConnectorServiceConfig[​](./index.md#evmconnectorserviceconfig "Direct link to EVMConnectorServiceConfig")

EVMConnectorServiceConfig defines the configuration for an EVM Connector Service This is a streamlined version of TransactionManagerServiceConfig focused on connector capabilities

*Appears in:*

- [EVMConnectorServiceSpec](./index.md#evmconnectorservicespec)

| Field | Description |
| --- | --- |
| `keyManager` *[ServiceReference](./index.md#servicereference)* |  |
| `ecosystem` *[ConnectorEcosystemConfig](./index.md#connectorecosystemconfig)* |  |
| `network` *[ConnectorNetworkConfig](./index.md#connectornetworkconfig)* |  |
| `evmGateway` *[ServiceReference](./index.md#servicereference)* | Configurations for connecting to the JSON/RPC endpoint for the Ethereum node/gateway |
| `handler` *[V2HandlerConfig](./index.md#v2handlerconfig)* |  |

#### EVMConnectorServiceSpec[​](./index.md#evmconnectorservicespec "Direct link to EVMConnectorServiceSpec")

EVMConnectorServiceSpec defines the desired state of EVMConnectorService

*Appears in:*

- [EVMConnectorService](./index.md#evmconnectorservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[EVMConnectorServiceConfig](./index.md#evmconnectorserviceconfig)* |  |

#### EVMContractLocation[​](./index.md#evmcontractlocation "Direct link to EVMContractLocation")

*Appears in:*

- [ContractLocation](./index.md#contractlocation)

| Field | Description |
| --- | --- |
| `address` *string* |  |

#### EVMHTTP[​](./index.md#evmhttp "Direct link to EVMHTTP")

*Appears in:*

- [EVMConfig](./index.md#evmconfig)

| Field | Description |
| --- | --- |
| `passthroughHeaders` *string array* |  |

#### EngineConfig[​](./index.md#engineconfig "Direct link to EngineConfig")

*Appears in:*

- [EnterpriseConfig](./index.md#enterpriseconfig)

| Field | Description |
| --- | --- |
| `interval` *string* | The interval for polling to check for new transactions |
| `maxInFlight` *integer* | The maximum number of transactions to have in-flight in the transactions queue |
| `turnOffHistory` *boolean* | Whether to store action history entries into transaction database. Reduces overhead in maximum throughput scenarios |
| `resubmitInterval` *string* | The time between warning and re-sending a transaction (same nonce) when a blockchain |
| transaction has not been allocated a receipt |  |
| `stageRetry` *string* | Time to wait before retrying the current stage after an error occurred |
| `persistenceRetry` *string* | Time to wait before retrying any persistence error |
| `staleTimeout` *string* | The duration after which, without any changes in its in-flight transaction queue |
| the engine enters the stale state |  |
| `gasPriceIncreasePercentage` *integer* | GasPriceIncreasePercentage is the percentage to increase the existing gas price when hitting |
| underpriced error while the existing gas price is already higher than the retrieved new gas price |  |
| `gasPriceIncreaseMax` *string* | Maximum gas price can be increased to when increasing the existing price during resubmissions |
| `unavailableBalanceHandler` *[UnavailableBalanceHandler](./index.md#unavailablebalancehandler)* | The handling method to use when the balance of the signing address cannot be retrieved |
| `enableReceiptPolling` *boolean* | Whether to enable transaction engine to poll receipts for managed transactions |
| `receiptPollingInterval` *string* | The time between checking for a receipt for a transaction (only applicable when enableReceiptPolling is true) |

#### EnterpriseConfig[​](./index.md#enterpriseconfig "Direct link to EnterpriseConfig")

*Appears in:*

- [HandlerConfig](./index.md#handlerconfig)

| Field | Description |
| --- | --- |
| `controller` *[ControllerConfig](./index.md#controllerconfig)* | Transaction engine controller configurations |
| `engine` *[EngineConfig](./index.md#engineconfig)* | Per signing address transaction engine configurations |
| `balance` *[BalanceConfig](./index.md#balanceconfig)* | Balance management configurations |
| `gasLimit` *[GasLimitConfig](./index.md#gaslimitconfig)* | Gas limit configurations |
| `gasPrice` *[GasPriceConfig](./index.md#gaspriceconfig)* | Gas price configurations |
| `signer` *[SignerConfig](./index.md#signerconfig)* | RESTFul external signer configurations, signer is internal |

#### EventStreams[​](./index.md#eventstreams "Direct link to EventStreams")

*Appears in:*

- [EVMConfig](./index.md#evmconfig)

| Field | Description |
| --- | --- |
| `checkpointInterval` *string* | Regular interval to write checkpoints for an event stream listener that is not actively detecting/delivering events |

#### FabConnectConfig[​](./index.md#fabconnectconfig "Direct link to FabConnectConfig")

*Appears in:*

- [FabricConfig](./index.md#fabricconfig)

| Field | Description |
| --- | --- |
| `http` *[FabConnectHTTPConf](./index.md#fabconnecthttpconf)* |  |
| `rpc` *[FabConnectRPCConfig](./index.md#fabconnectrpcconfig)* |  |
| `maxInFlight` *integer* | User Facing Configuration |
| `maxTXWaitTime` *integer* |  |
| `sendConcurrency` *integer* |  |
| `receipts` *[FabConnectReceiptsConf](./index.md#fabconnectreceiptsconf)* |  |
| `events` *[FabConnectEventsConf](./index.md#fabconnecteventsconf)* |  |

#### FabConnectEventsConf[​](./index.md#fabconnecteventsconf "Direct link to FabConnectEventsConf")

*Appears in:*

- [FabConnectConfig](./index.md#fabconnectconfig)

| Field | Description |
| --- | --- |
| `pollingInterval` *integer* |  |
| `webhooksAllowPrivateIPs` *boolean* |  |
| `leveldb` *[FabConnectLevelDBConf](./index.md#fabconnectleveldbconf)* |  |

#### FabConnectHTTPConf[​](./index.md#fabconnecthttpconf "Direct link to FabConnectHTTPConf")

*Appears in:*

- [FabConnectConfig](./index.md#fabconnectconfig)

| Field | Description |
| --- | --- |
| `localAddr` *string* |  |
| `port` *integer* |  |
| `tls` *[FabConnectTLSConfig](./index.md#fabconnecttlsconfig)* |  |

#### FabConnectLevelDBConf[​](./index.md#fabconnectleveldbconf "Direct link to FabConnectLevelDBConf")

*Appears in:*

- [FabConnectEventsConf](./index.md#fabconnecteventsconf)
- [FabConnectReceiptsConf](./index.md#fabconnectreceiptsconf)

| Field | Description |
| --- | --- |
| `path` *string* |  |

#### FabConnectRPCConfig[​](./index.md#fabconnectrpcconfig "Direct link to FabConnectRPCConfig")

*Appears in:*

- [FabConnectConfig](./index.md#fabconnectconfig)

| Field | Description |
| --- | --- |
| `useGatewayClient` *boolean* | whether to use the Gateway client in the SDK or |
| relying on the static network described by CCP only |  |
| `useGatewayServer` *boolean* | whether to use the Gateway server with a lightweight SDK |
| only applicable to Fabric node 2.4 or later |  |
| `configPath` *string* |  |

#### FabConnectReceiptsConf[​](./index.md#fabconnectreceiptsconf "Direct link to FabConnectReceiptsConf")

*Appears in:*

- [FabConnectConfig](./index.md#fabconnectconfig)

| Field | Description |
| --- | --- |
| `maxDocs` *integer* |  |
| `queryLimit` *integer* |  |
| `retryInitialDelay` *integer* |  |
| `retryTimeout` *integer* |  |
| `leveldb` *[FabConnectLevelDBConf](./index.md#fabconnectleveldbconf)* |  |

#### FabConnectTLSConfig[​](./index.md#fabconnecttlsconfig "Direct link to FabConnectTLSConfig")

*Appears in:*

- [FabConnectHTTPConf](./index.md#fabconnecthttpconf)

| Field | Description |
| --- | --- |
| `clientCertsFile` *string* |  |
| `clientKeyFile` *string* |  |
| `caCertsFile` *string* |  |
| `enabled` *boolean* |  |
| `insecureSkipVerify` *boolean* |  |

#### FabricCCP[​](./index.md#fabricccp "Direct link to FabricCCP")

*Appears in:*

- [FabricConfig](./index.md#fabricconfig)

| Field | Description |
| --- | --- |
| `config` *[FileRef](./index.md#fileref)* |  |
| `files` *[FileSetRef](./index.md#filesetref)* |  |

#### FabricConfig[​](./index.md#fabricconfig "Direct link to FabricConfig")

*Appears in:*

- [TransactionManagerServiceConfig](./index.md#transactionmanagerserviceconfig)

| Field | Description |
| --- | --- |
| `signer` *string* |  |
| `ccp` *[FabricCCP](./index.md#fabricccp)* |  |
| `msp` *[FabricMSP](./index.md#fabricmsp)* |  |
| `configuration` *[FabConnectConfig](./index.md#fabconnectconfig)* |  |

#### FabricContractLocation[​](./index.md#fabriccontractlocation "Direct link to FabricContractLocation")

*Appears in:*

- [ContractLocation](./index.md#contractlocation)

| Field | Description |
| --- | --- |
| `channel` *string* |  |
| `chaincode` *string* |  |

#### FabricMSP[​](./index.md#fabricmsp "Direct link to FabricMSP")

*Appears in:*

- [FabricConfig](./index.md#fabricconfig)

| Field | Description |
| --- | --- |
| `mspArchive` *[FileRef](./index.md#fileref)* |  |

#### FireflyRuntime[​](./index.md#fireflyruntime "Direct link to FireflyRuntime")

FireflyRuntime is the Schema for the fireflyruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `FireflyRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[FireflyRuntimeSpec](./index.md#fireflyruntimespec)* |  |

#### FireflyRuntimeConfig[​](./index.md#fireflyruntimeconfig "Direct link to FireflyRuntimeConfig")

*Appears in:*

- [FireflyRuntimeSpec](./index.md#fireflyruntimespec)

#### FireflyRuntimeSpec[​](./index.md#fireflyruntimespec "Direct link to FireflyRuntimeSpec")

FireflyRuntimeSpec defines the desired state of WalletRuntime

*Appears in:*

- [FireflyRuntime](./index.md#fireflyruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[FireflyRuntimeConfig](./index.md#fireflyruntimeconfig)* |  |

#### FireflyService[​](./index.md#fireflyservice "Direct link to FireflyService")

FireflyService is the Schema for the fireflyservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `FireflyService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[FireflyServiceSpec](./index.md#fireflyservicespec)* |  |

#### FireflyServiceConfig[​](./index.md#fireflyserviceconfig "Direct link to FireflyServiceConfig")

*Appears in:*

- [FireflyServiceSpec](./index.md#fireflyservicespec)

| Field | Description |
| --- | --- |
| `transactionManager` *[ServiceReferenceWithRetryConfig](./index.md#servicereferencewithretryconfig)* |  |
| `key` *string* |  |
| `description` *string* |  |
| `ipfs` *[IPFSConfig](./index.md#ipfsconfig)* |  |
| `multiparty` *[SpaceMultiParty](./index.md#spacemultiparty)* |  |
| `tokenIndexers` *[TokenIndexerServiceReference](./index.md#tokenindexerservicereference) array* |  |
| `privatedatamanager` *[ServiceReference](./index.md#servicereference)* |  |
| `tlsConfigs` *object (keys:string, values:[X509Certificate](./index.md#x509certificate))* |  |

#### FireflyServiceSpec[​](./index.md#fireflyservicespec "Direct link to FireflyServiceSpec")

FireflyServiceSpec defines the desired state of KeyManager

*Appears in:*

- [FireflyService](./index.md#fireflyservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[FireflyServiceConfig](./index.md#fireflyserviceconfig)* |  |

#### GasLimitConfig[​](./index.md#gaslimitconfig "Direct link to GasLimitConfig")

*Appears in:*

- [EnterpriseConfig](./index.md#enterpriseconfig)

| Field | Description |
| --- | --- |
| `cache` *[CacheSettings](./index.md#cachesettings)* | Configurations for per smart contract method gas limit caching |

#### GasOracle[​](./index.md#gasoracle "Direct link to GasOracle")

*Appears in:*

- [GasPriceConfig](./index.md#gaspriceconfig)

| Field | Description |
| --- | --- |
| `method` *string* | The HTTP Method to use when invoking the Gas Oracle REST API |
| `template` *string* | A go template to execute against the result from the Gas Oracle, to create a JSON block that will be passed as the gas price to the connector. The transformed output must be in one of the following format: a number or a json object in the following two formats: {"gasPrice": "20000"} or {"maxFeePerGas": "20000", "maxPriorityFeePerGas": "10000"} |
| `HTTPClient` *[GasOracleRestyConfig](./index.md#gasoraclerestyconfig)* | Configurations of the gas oracle HTTP client |

#### GasOracleRestyConfig[​](./index.md#gasoraclerestyconfig "Direct link to GasOracleRestyConfig")

*Appears in:*

- [GasOracle](./index.md#gasoracle)

| Field | Description |
| --- | --- |
| `url` *string* |  |
| `auth` *[Credentials](./index.md#credentials)* |  |

#### GasPriceConfig[​](./index.md#gaspriceconfig "Direct link to GasPriceConfig")

*Appears in:*

- [EnterpriseConfig](./index.md#enterpriseconfig)

| Field | Description |
| --- | --- |
| `fixedGasPrice` *string* | Represents a fixed gasPrice value/structure to pass to the connector, |
| you can use a JSON string to represent the structure |  |
| `enableNodeGasPrice` *boolean* | Enables querying the node for gas price when fixed gas price is not provided |
| and gas oracle is unavailable |  |
| `enableGasOracle` *boolean* | Enables querying the gas oracle for gas price when fixed gas price is not available |
| `gasOracle` *[GasOracle](./index.md#gasoracle)* | Configurations for connecting to a RESTFul gas station |
| `cache` *[CacheSettings](./index.md#cachesettings)* | Configurations for gas price caching |

#### HTTP[​](./index.md#http "Direct link to HTTP")

*Appears in:*

- [EVMHTTP](./index.md#evmhttp)
- [Monitoring](./index.md#monitoring)

| Field | Description |
| --- | --- |
| `address` *string* |  |
| `port` *integer* |  |
| `publicURL` *string* |  |
| `auth` *string* |  |
| `tls` *[TLS](./index.md#tls)* |  |

#### HTTPConnectorOAuthAuthType[​](./index.md#httpconnectoroauthauthtype "Direct link to HTTPConnectorOAuthAuthType")

*Underlying type:* `string`

HTTPConnectorOAuthAuthType is the client authentication method used at the OAuth token endpoint.

*Appears in:*

- [HTTPConnectorOAuthConfig](./index.md#httpconnectoroauthconfig)

#### HTTPConnectorOAuthCacheConfig[​](./index.md#httpconnectoroauthcacheconfig "Direct link to HTTPConnectorOAuthCacheConfig")

HTTPConnectorOAuthCacheConfig surfaces the two user-facing token-cache knobs; the remaining kswr cache internals stay on connector defaults.

*Appears in:*

- [HTTPConnectorOAuthConfig](./index.md#httpconnectoroauthconfig)

| Field | Description |
| --- | --- |
| `ttl` *string* | TTL is the maximum cache lifetime before refresh, capped by the token's own expires_in. |
| `refreshAhead` *string* | RefreshAhead is how far before the effective expiry to refresh; auto-widened to a third of the lifetime when larger. |

#### HTTPConnectorOAuthConfig[​](./index.md#httpconnectoroauthconfig "Direct link to HTTPConnectorOAuthConfig")

HTTPConnectorOAuthConfig configures OAuth 2.0 client-credentials injection. When enabled the connector performs the client-credentials grant against tokenURL, caches the token, and injects a bearer header into every backend request.

*Appears in:*

- [HTTPConnectorServiceConfig](./index.md#httpconnectorserviceconfig)

| Field | Description |
| --- | --- |
| `enabled` *boolean* | Enabled activates OAuth 2.0 client-credential injection. |
| `tokenURL` *string* | TokenURL is the OAuth 2.0 token endpoint of the identity provider. |
| `authType` *[HTTPConnectorOAuthAuthType](./index.md#httpconnectoroauthauthtype)* | AuthType selects the client authentication method at the token endpoint. |
| `scopes` *string array* | Scopes is the optional list of scopes to request with the access token. |
| `clientId` *string* | ClientID is the OAuth client identifier, sent on every grant. |
| `clientSecret` *[Credentials](./index.md#credentials)* | ClientSecret references an opaque (key) credential set holding the OAuth client secret, for the |
| client_secret_basic and client_secret_post grants. Not used by tls_client_auth. |  |
| `tls` *[X509Certificate](./index.md#x509certificate)* | TLS configures TLS for the token-endpoint connection. For tls_client_auth the cert/key here are the OAuth client credential. |
| `retry` *[FFRestyRetry](./index.md#ffrestyretry)* | Retry configures retry behavior for the OAuth token-endpoint requests (independent of the backend retry). |
| `throttle` *[FFRestyThrottle](./index.md#ffrestythrottle)* | Throttle configures client-side rate limiting for the OAuth token-endpoint requests. |
| `proxy` *[FFRestyProxy](./index.md#ffrestyproxy)* | Proxy configures an optional forward proxy used to reach the OAuth token endpoint. |
| `cache` *[HTTPConnectorOAuthCacheConfig](./index.md#httpconnectoroauthcacheconfig)* | Cache tunes the access-token cache (refresh-ahead of expiry). Leave unset to use connector defaults. |

#### HTTPConnectorRuntime[​](./index.md#httpconnectorruntime "Direct link to HTTPConnectorRuntime")

HTTPConnectorRuntime is the Schema for the httpconnectorruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `HTTPConnectorRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[HTTPConnectorRuntimeSpec](./index.md#httpconnectorruntimespec)* |  |

#### HTTPConnectorRuntimeConfig[​](./index.md#httpconnectorruntimeconfig "Direct link to HTTPConnectorRuntimeConfig")

*Appears in:*

- [HTTPConnectorRuntimeSpec](./index.md#httpconnectorruntimespec)

#### HTTPConnectorRuntimeSpec[​](./index.md#httpconnectorruntimespec "Direct link to HTTPConnectorRuntimeSpec")

HTTPConnectorRuntimeSpec defines the desired state of HTTPConnectorRuntime

*Appears in:*

- [HTTPConnectorRuntime](./index.md#httpconnectorruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[HTTPConnectorRuntimeConfig](./index.md#httpconnectorruntimeconfig)* |  |

#### HTTPConnectorService[​](./index.md#httpconnectorservice "Direct link to HTTPConnectorService")

HTTPConnectorService is the Schema for the httpconnectorservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `HTTPConnectorService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[HTTPConnectorServiceSpec](./index.md#httpconnectorservicespec)* |  |

#### HTTPConnectorServiceConfig[​](./index.md#httpconnectorserviceconfig "Direct link to HTTPConnectorServiceConfig")

HTTPConnectorServiceConfig describes the single backend egress connection for the HTTP connector. It maps onto exactly one namespace (the platform service ID) in the connector's conf.yaml.

*Appears in:*

- [HTTPConnectorServiceSpec](./index.md#httpconnectorservicespec)

| Field | Description |
| --- | --- |
| `url` *string* | URL is the backend base URL. Event batches are POSTed here; request actions resolve their path relative to it. |
| `auth` *[Credentials](./index.md#credentials)* | Auth configures HTTP basic auth to the backend. Mutually exclusive with oauth and a static Authorization header. |
| `tls` *[X509Certificate](./index.md#x509certificate)* | TLS configures TLS / mutual-TLS to the backend (custom CA and/or client certificate). |
| `oauth` *[HTTPConnectorOAuthConfig](./index.md#httpconnectoroauthconfig)* | OAuth configures OAuth 2.0 client-credential bearer injection on backend requests. |

#### HTTPConnectorServiceSpec[​](./index.md#httpconnectorservicespec "Direct link to HTTPConnectorServiceSpec")

HTTPConnectorServiceSpec defines the desired state of HTTPConnectorService

*Appears in:*

- [HTTPConnectorService](./index.md#httpconnectorservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[HTTPConnectorServiceConfig](./index.md#httpconnectorserviceconfig)* |  |

#### HTTPSConfig[​](./index.md#httpsconfig "Direct link to HTTPSConfig")

*Appears in:*

- [PrivateDataManagerServiceConfig](./index.md#privatedatamanagerserviceconfig)

| Field | Description |
| --- | --- |
| `networkingType` *[NetworkingType](./index.md#networkingtype)* |  |
| `peerId` *string* |  |

#### HandlerConfig[​](./index.md#handlerconfig "Direct link to HandlerConfig")

*Appears in:*

- [Transactions](./index.md#transactions)

| Field | Description |
| --- | --- |
| `name` *string* | The name of the transaction handler to use, currently only support "enterprise" |
| `enterprise` *[EnterpriseConfig](./index.md#enterpriseconfig)* | Configurations for the enterprise transaction handler |

#### IPFSConfig[​](./index.md#ipfsconfig "Direct link to IPFSConfig")

*Appears in:*

- [FireflyServiceConfig](./index.md#fireflyserviceconfig)

| Field | Description |
| --- | --- |
| `ipfsService` *[ServiceReference](./index.md#servicereference)* |  |
| `apiUrl` *string* |  |
| `gatewayUrl` *string* |  |
| `auth` *[Credentials](./index.md#credentials)* |  |
| `proxy` *[FFRestyProxy](./index.md#ffrestyproxy)* |  |

#### KafkaBrokers[​](./index.md#kafkabrokers "Direct link to KafkaBrokers")

*Underlying type:* `string array`

*Appears in:*

- [KafkaConnectorServiceConfig](./index.md#kafkaconnectorserviceconfig)

#### KafkaCompression[​](./index.md#kafkacompression "Direct link to KafkaCompression")

*Underlying type:* `string`

*Appears in:*

- [KafkaConnectorServiceConfig](./index.md#kafkaconnectorserviceconfig)

#### KafkaConnectorRuntime[​](./index.md#kafkaconnectorruntime "Direct link to KafkaConnectorRuntime")

KafkaConnectorRuntime is the Schema for the kafkaconnectorruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `KafkaConnectorRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[KafkaConnectorRuntimeSpec](./index.md#kafkaconnectorruntimespec)* |  |

#### KafkaConnectorRuntimeConfig[​](./index.md#kafkaconnectorruntimeconfig "Direct link to KafkaConnectorRuntimeConfig")

*Appears in:*

- [KafkaConnectorRuntimeSpec](./index.md#kafkaconnectorruntimespec)

#### KafkaConnectorRuntimeSpec[​](./index.md#kafkaconnectorruntimespec "Direct link to KafkaConnectorRuntimeSpec")

KafkaConnectorRuntimeSpec defines the desired state of KafkaConnectorRuntime

*Appears in:*

- [KafkaConnectorRuntime](./index.md#kafkaconnectorruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[KafkaConnectorRuntimeConfig](./index.md#kafkaconnectorruntimeconfig)* |  |

#### KafkaConnectorService[​](./index.md#kafkaconnectorservice "Direct link to KafkaConnectorService")

KafkaConnectorService is the Schema for the kafkaconnectorservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `KafkaConnectorService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[KafkaConnectorServiceSpec](./index.md#kafkaconnectorservicespec)* |  |

#### KafkaConnectorServiceConfig[​](./index.md#kafkaconnectorserviceconfig "Direct link to KafkaConnectorServiceConfig")

KafkaConnectorServiceConfig defines the Kafka connection and producer settings.

*Appears in:*

- [KafkaConnectorServiceSpec](./index.md#kafkaconnectorservicespec)

| Field | Description |
| --- | --- |
| `brokers` *[KafkaBrokers](./index.md#kafkabrokers)* | Brokers is the list of Kafka broker endpoints. |
| `topics` *string array* | Topics is the list of Kafka topics to produce to. Each topic registers |
| a separate WFE event handler named kafka.producer.$topic. |  |
| `acks` *[KafkaRequiredAcks](./index.md#kafkarequiredacks)* | Acks controls producer acknowledgement policy (maps to librdkafka acks). |
| `clientId` *string* | ClientID is a user-defined string sent to Kafka brokers with every request, |
| used for logging and quota attribution on the broker side. |  |
| `dialTimeout` *string* | DialTimeout is the maximum time to wait when establishing a TCP connection |
| to a broker. Uses Go duration format (e.g. 10s, 30s). |  |
| `autoCreateTopics` *boolean* | AutoCreateTopics enables automatic topic creation when a topic does not exist on the broker. |
| `batchTimeout` *string* | BatchTimeout is the time to wait before flushing an incomplete batch. |
| Uses Go duration format (e.g. 10ms, 1s). |  |
| `batchNumMessages` *integer* | BatchNumMessages is the maximum number of messages per batch (librdkafka batch.num.messages). |
| `batchSize` *integer* | BatchSize is the maximum total size in bytes of a message batch (librdkafka batch.size). |
| `maxRetries` *integer* | MaxRetries is the maximum number of delivery retries. |
| `partitioner` *[KafkaPartitioner](./index.md#kafkapartitioner)* | Partitioner selects the partition assignment strategy (librdkafka partitioner). |
| `compression` *[KafkaCompression](./index.md#kafkacompression)* | Compression selects the compression codec for produced messages (librdkafka compression.type). |
| `tls` *[KafkaTLSConfig](./index.md#kafkatlsconfig)* | EXTERNAL TLS config supply TLS certs for the broker connection (CA cert, client cert/key, mTLS). |
| `sasl` *[KafkaSASLConfig](./index.md#kafkasaslconfig)* | SASL configures SASL authentication for the broker connection. |

#### KafkaConnectorServiceSpec[​](./index.md#kafkaconnectorservicespec "Direct link to KafkaConnectorServiceSpec")

KafkaConnectorServiceSpec defines the desired state of KafkaConnectorService

*Appears in:*

- [KafkaConnectorService](./index.md#kafkaconnectorservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[KafkaConnectorServiceConfig](./index.md#kafkaconnectorserviceconfig)* |  |

#### KafkaPartitioner[​](./index.md#kafkapartitioner "Direct link to KafkaPartitioner")

*Underlying type:* `string`

*Appears in:*

- [KafkaConnectorServiceConfig](./index.md#kafkaconnectorserviceconfig)

#### KafkaRequiredAcks[​](./index.md#kafkarequiredacks "Direct link to KafkaRequiredAcks")

*Underlying type:* `string`

*Appears in:*

- [KafkaConnectorServiceConfig](./index.md#kafkaconnectorserviceconfig)

#### KafkaSASLConfig[​](./index.md#kafkasaslconfig "Direct link to KafkaSASLConfig")

KafkaSASLConfig configures SASL authentication for the Kafka broker connection.

*Appears in:*

- [KafkaConnectorServiceConfig](./index.md#kafkaconnectorserviceconfig)

| Field | Description |
| --- | --- |
| `enabled` *boolean* | Enabled activates SASL authentication. |
| `mechanism` *[KafkaSASLMechanism](./index.md#kafkasaslmechanism)* | Mechanism selects the SASL mechanism. |
| `auth` *[Credentials](./index.md#credentials)* | Auth references the credential set containing SASL username and password. |

#### KafkaSASLMechanism[​](./index.md#kafkasaslmechanism "Direct link to KafkaSASLMechanism")

*Underlying type:* `string`

*Appears in:*

- [KafkaSASLConfig](./index.md#kafkasaslconfig)

#### KafkaTLSConfig[​](./index.md#kafkatlsconfig "Direct link to KafkaTLSConfig")

*Appears in:*

- [KafkaConnectorServiceConfig](./index.md#kafkaconnectorserviceconfig)

| Field | Description |
| --- | --- |
| `ca` *[FileRef](./index.md#fileref)* |  |
| `cert` *[FileRef](./index.md#fileref)* |  |
| `key` *[FileRef](./index.md#fileref)* |  |
| `insecureSkipVerify` *boolean* | InsecureSkipVerify disables verification of the server certificate hostname (see TLS.insecureSkipHostVerify). |
| `enabled` *boolean* |  |

#### KaleidoServiceConfig[​](./index.md#kaleidoserviceconfig "Direct link to KaleidoServiceConfig")

*Appears in:*

- [PrivateDataManagerServiceConfig](./index.md#privatedatamanagerserviceconfig)

| Field | Description |
| --- | --- |
| `url` *string* |  |
| `auth` *[Credentials](./index.md#credentials)* |  |
| `peerId` *string* | PeerID - ideally the system should auto-fill this for a user, but it's not a good idea for the Operator to make API calls to user-specified HTTP endpoints |

#### KeyManagerRuntime[​](./index.md#keymanagerruntime "Direct link to KeyManagerRuntime")

KeyManagerRuntime is the Schema for the keymanagerruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `KeyManagerRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[KeyManagerRuntimeSpec](./index.md#keymanagerruntimespec)* |  |

#### KeyManagerRuntimeConfig[​](./index.md#keymanagerruntimeconfig "Direct link to KeyManagerRuntimeConfig")

*Appears in:*

- [KeyManagerRuntimeSpec](./index.md#keymanagerruntimespec)

#### KeyManagerRuntimeSpec[​](./index.md#keymanagerruntimespec "Direct link to KeyManagerRuntimeSpec")

KeyManagerRuntimeSpec defines the desired state of KeyManagerRuntime

*Appears in:*

- [KeyManagerRuntime](./index.md#keymanagerruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[KeyManagerRuntimeConfig](./index.md#keymanagerruntimeconfig)* |  |

#### KeyManagerService[​](./index.md#keymanagerservice "Direct link to KeyManagerService")

KeyManagerService is the Schema for the keymanager services API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `KeyManagerService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[KeyManagerServiceSpec](./index.md#keymanagerservicespec)* |  |

#### KeyManagerServiceConfig[​](./index.md#keymanagerserviceconfig "Direct link to KeyManagerServiceConfig")

*Appears in:*

- [KeyManagerServiceSpec](./index.md#keymanagerservicespec)

| Field | Description |
| --- | --- |
| `fineGrainedPermissions` *boolean* |  |

#### KeyManagerServiceSpec[​](./index.md#keymanagerservicespec "Direct link to KeyManagerServiceSpec")

KeyManagerServiceSpec defines the desired state of KeyManagerService

*Appears in:*

- [KeyManagerService](./index.md#keymanagerservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[KeyManagerServiceConfig](./index.md#keymanagerserviceconfig)* |  |

#### ManagerConfig[​](./index.md#managerconfig "Direct link to ManagerConfig")

*Appears in:*

- [ContractManagerRuntimeConfig](./index.md#contractmanagerruntimeconfig)
- [ContractManagerServiceConfig](./index.md#contractmanagerserviceconfig)

| Field | Description |
| --- | --- |
| `proxy` *[Proxy](./index.md#proxy)* |  |

#### Monitoring[​](./index.md#monitoring "Direct link to Monitoring")

*Appears in:*

- [EVMConfig](./index.md#evmconfig)

| Field | Description |
| --- | --- |
| `enabled` *boolean* |  |
| `metricsPath` *string* |  |
| `livenessPath` *string* |  |
| `address` *string* |  |
| `port` *integer* |  |
| `publicURL` *string* |  |
| `auth` *string* |  |
| `tls` *[TLS](./index.md#tls)* |  |

#### MultiPartyContract[​](./index.md#multipartycontract "Direct link to MultiPartyContract")

*Appears in:*

- [SpaceMultiParty](./index.md#spacemultiparty)

| Field | Description |
| --- | --- |
| `address` *string* |  |
| `blockNumber` *string* |  |
| `location` *[ContractLocation](./index.md#contractlocation)* |  |
| `firstEvent` *string* |  |

#### NFTRuntime[​](./index.md#nftruntime "Direct link to NFTRuntime")

NFTRuntime is the Schema for the nftruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `NFTRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[NFTRuntimeSpec](./index.md#nftruntimespec)* |  |

#### NFTRuntimeConfig[​](./index.md#nftruntimeconfig "Direct link to NFTRuntimeConfig")

*Appears in:*

- [NFTRuntimeSpec](./index.md#nftruntimespec)

#### NFTRuntimeSpec[​](./index.md#nftruntimespec "Direct link to NFTRuntimeSpec")

NFTRuntimeSpec defines the desired state of NFTRuntime

*Appears in:*

- [NFTRuntime](./index.md#nftruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[NFTRuntimeConfig](./index.md#nftruntimeconfig)* |  |

#### NFTService[​](./index.md#nftservice "Direct link to NFTService")

NFTService is the Schema for the nftservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `NFTService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[NFTServiceSpec](./index.md#nftservicespec)* |  |

#### NFTServiceConfig[​](./index.md#nftserviceconfig "Direct link to NFTServiceConfig")

*Appears in:*

- [NFTServiceSpec](./index.md#nftservicespec)

#### NFTServiceSpec[​](./index.md#nftservicespec "Direct link to NFTServiceSpec")

NFTServiceSpec defines the desired state of NFTService

*Appears in:*

- [NFTService](./index.md#nftservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[NFTServiceConfig](./index.md#nftserviceconfig)* |  |

#### NetworkingType[​](./index.md#networkingtype "Direct link to NetworkingType")

*Underlying type:* `string`

*Appears in:*

- [HTTPSConfig](./index.md#httpsconfig)

#### Persistence[​](./index.md#persistence "Direct link to Persistence")

INTERNAL TYPES

*Appears in:*

- [EVMConfig](./index.md#evmconfig)

| Field | Description |
| --- | --- |
| `type` *[PersistenceType](./index.md#persistencetype)* |  |
| `postgres` *[Postgres](./index.md#postgres)* |  |

#### PersistenceType[​](./index.md#persistencetype "Direct link to PersistenceType")

*Underlying type:* `string`

*Appears in:*

- [Persistence](./index.md#persistence)

#### PolicyManagerRuntime[​](./index.md#policymanagerruntime "Direct link to PolicyManagerRuntime")

PolicyManagerRuntime is the Schema for the policymanagerruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `PolicyManagerRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[PolicyManagerRuntimeSpec](./index.md#policymanagerruntimespec)* |  |

#### PolicyManagerRuntimeConfig[​](./index.md#policymanagerruntimeconfig "Direct link to PolicyManagerRuntimeConfig")

*Appears in:*

- [PolicyManagerRuntimeSpec](./index.md#policymanagerruntimespec)

#### PolicyManagerRuntimeSpec[​](./index.md#policymanagerruntimespec "Direct link to PolicyManagerRuntimeSpec")

PolicyManagerRuntimeSpec defines the desired state of PolicyManagerRuntime

*Appears in:*

- [PolicyManagerRuntime](./index.md#policymanagerruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[PolicyManagerRuntimeConfig](./index.md#policymanagerruntimeconfig)* |  |

#### PolicyManagerService[​](./index.md#policymanagerservice "Direct link to PolicyManagerService")

PolicyManagerService is the Schema for the policymanagerserivces API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `PolicyManagerService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[PolicyManagerServiceSpec](./index.md#policymanagerservicespec)* |  |

#### PolicyManagerServiceConfig[​](./index.md#policymanagerserviceconfig "Direct link to PolicyManagerServiceConfig")

*Appears in:*

- [PolicyManagerServiceSpec](./index.md#policymanagerservicespec)

| Field | Description |
| --- | --- |
| `disabled` *boolean* | Disable policy enforcement in the environment |

#### PolicyManagerServiceSpec[​](./index.md#policymanagerservicespec "Direct link to PolicyManagerServiceSpec")

PolicyManagerServiceSpec defines the desired state of PolicyManagerService

*Appears in:*

- [PolicyManagerService](./index.md#policymanagerservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[PolicyManagerServiceConfig](./index.md#policymanagerserviceconfig)* |  |

#### PrivateDataManagerRuntime[​](./index.md#privatedatamanagerruntime "Direct link to PrivateDataManagerRuntime")

PrivateDataManagerRuntime is the Schema for the privatedatamanagerruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `PrivateDataManagerRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[PrivateDataManagerRuntimeSpec](./index.md#privatedatamanagerruntimespec)* |  |

#### PrivateDataManagerRuntimeConfig[​](./index.md#privatedatamanagerruntimeconfig "Direct link to PrivateDataManagerRuntimeConfig")

*Appears in:*

- [PrivateDataManagerRuntimeSpec](./index.md#privatedatamanagerruntimespec)

#### PrivateDataManagerRuntimeSpec[​](./index.md#privatedatamanagerruntimespec "Direct link to PrivateDataManagerRuntimeSpec")

PrivateDataManagerRuntimeSpec defines the desired state of WalletRuntime

*Appears in:*

- [PrivateDataManagerRuntime](./index.md#privatedatamanagerruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[PrivateDataManagerRuntimeConfig](./index.md#privatedatamanagerruntimeconfig)* |  |

#### PrivateDataManagerService[​](./index.md#privatedatamanagerservice "Direct link to PrivateDataManagerService")

PrivateDataManagerService is the Schema for the privatedatamanagerservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `PrivateDataManagerService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[PrivateDataManagerServiceSpec](./index.md#privatedatamanagerservicespec)* |  |

#### PrivateDataManagerServiceConfig[​](./index.md#privatedatamanagerserviceconfig "Direct link to PrivateDataManagerServiceConfig")

*Appears in:*

- [PrivateDataManagerServiceSpec](./index.md#privatedatamanagerservicespec)

| Field | Description |
| --- | --- |
| `storageType` *[StorageType](./index.md#storagetype)* |  |
| `dataExchangeType` *[DataExchangeType](./index.md#dataexchangetype)* |  |
| `certificate` *[X509Certificate](./index.md#x509certificate)* |  |
| `proxy` *[FFRestyProxy](./index.md#ffrestyproxy)* |  |
| `kaleidoService` *[KaleidoServiceConfig](./index.md#kaleidoserviceconfig)* |  |
| `https` *[HTTPSConfig](./index.md#httpsconfig)* |  |

#### PrivateDataManagerServiceSpec[​](./index.md#privatedatamanagerservicespec "Direct link to PrivateDataManagerServiceSpec")

PrivateDataManagerServiceSpec defines the desired state of PrivateDataManagerService

*Appears in:*

- [PrivateDataManagerService](./index.md#privatedatamanagerservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[PrivateDataManagerServiceConfig](./index.md#privatedatamanagerserviceconfig)* |  |

#### ProactiveCostEstimationMethod[​](./index.md#proactivecostestimationmethod "Direct link to ProactiveCostEstimationMethod")

*Underlying type:* `string`

*Appears in:*

- [AutoFueling](./index.md#autofueling)

#### ProviderProxyRuntime[​](./index.md#providerproxyruntime "Direct link to ProviderProxyRuntime")

ProviderProxyRuntime is the Schema for the providerproxyruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `ProviderProxyRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[ProviderProxyRuntimeSpec](./index.md#providerproxyruntimespec)* |  |

#### ProviderProxyRuntimeConfig[​](./index.md#providerproxyruntimeconfig "Direct link to ProviderProxyRuntimeConfig")

*Appears in:*

- [ProviderProxyRuntimeSpec](./index.md#providerproxyruntimespec)

#### ProviderProxyRuntimeSpec[​](./index.md#providerproxyruntimespec "Direct link to ProviderProxyRuntimeSpec")

ProviderProxyRuntimeSpec defines the desired state of ProviderProxyRuntime

*Appears in:*

- [ProviderProxyRuntime](./index.md#providerproxyruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[ProviderProxyRuntimeConfig](./index.md#providerproxyruntimeconfig)* |  |

#### ProviderProxyService[​](./index.md#providerproxyservice "Direct link to ProviderProxyService")

ProviderProxyService is the Schema for the providerproxyservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `ProviderProxyService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[ProviderProxyServiceSpec](./index.md#providerproxyservicespec)* |  |

#### ProviderProxyServiceConfig[​](./index.md#providerproxyserviceconfig "Direct link to ProviderProxyServiceConfig")

*Appears in:*

- [ProviderProxyServiceSpec](./index.md#providerproxyservicespec)

#### ProviderProxyServiceSpec[​](./index.md#providerproxyservicespec "Direct link to ProviderProxyServiceSpec")

ProviderProxyServiceSpec defines the desired state of ProviderProxyService

*Appears in:*

- [ProviderProxyService](./index.md#providerproxyservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[ProviderProxyServiceConfig](./index.md#providerproxyserviceconfig)* |  |

#### ProviderRuntime[​](./index.md#providerruntime "Direct link to ProviderRuntime")

ProviderRuntime is a custom runtime where the container image is specified in the CRD spec (not operator config). It creates locked-down k8s resources (restricted netpol, no cluster env vars, etc.) suitable for externally-defined workloads.

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `ProviderRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[ProviderRuntimeSpec](./index.md#providerruntimespec)* |  |

#### ProviderRuntimeConfig[​](./index.md#providerruntimeconfig "Direct link to ProviderRuntimeConfig")

ProviderRuntimeConfig defines optional configuration for a ProviderRuntime.

*Appears in:*

- [ProviderRuntimeSpec](./index.md#providerruntimespec)

| Field | Description |
| --- | --- |
| `livenessPath` *string* | LivenessPath is the HTTP path for liveness probes (default: /api/v1/health/liveness) |
| `readinessPath` *string* | ReadinessPath is the HTTP path for readiness probes (default: /api/v1/health/readiness) |
| `port` *integer* | Port is the container port (default: 6000) |
| `monitoringPort` *integer* | MonitoringPort is the metrics/monitoring port (default: 5501) |

#### ProviderRuntimeSpec[​](./index.md#providerruntimespec "Direct link to ProviderRuntimeSpec")

ProviderRuntimeSpec defines the desired state of ProviderRuntime. Unlike standard runtimes, ProviderRuntime includes the container image details (repo/tag) in the spec rather than using operator config.

*Appears in:*

- [ProviderRuntime](./index.md#providerruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `image` *[CustomRuntimeImage](./index.md#customruntimeimage)* | Image specifies the container image for this runtime. |
| This is required for custom runtimes where the image is externally defined. |  |
| `config` *[ProviderRuntimeConfig](./index.md#providerruntimeconfig)* | Config contains optional runtime-specific configuration. |

#### ProviderService[​](./index.md#providerservice "Direct link to ProviderService")

ProviderService is a custom service where the primary config file format is caller-selected and the paired ProviderRuntime specifies the container image. This pattern is used for externally-defined services where the operator does not know the config schema upfront.

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `ProviderService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[ProviderServiceSpec](./index.md#providerservicespec)* |  |

#### ProviderServiceConfig[​](./index.md#providerserviceconfig "Direct link to ProviderServiceConfig")

ProviderServiceConfig defines the configuration for a ProviderService. Unlike standard services, the primary config file format is selected by the caller.

*Appears in:*

- [ProviderServiceSpec](./index.md#providerservicespec)

| Field | Description |
| --- | --- |
| `configFileType` *string* |  |
| `configFileMountDir` *string* | ConfigFileMountDir is the directory where the primary config file is mounted. Defaults to /etc/provider when omitted. |
| `configFileName` *string* | ConfigFileName is the filename of the primary config within configFileMountDir. Defaults from the selected config file type when omitted. |
| `configFileJSON` *[FileRef](./index.md#fileref)* | ConfigFileJSON references a JSON configuration file (legacy field name; unchanged for compatibility). |
| `configFileYAML` *[FileRef](./index.md#fileref)* | ConfigFileYAML references a YAML configuration file. |
| `configFileXML` *[FileRef](./index.md#fileref)* | ConfigFileXML references an XML configuration file. |
| `configFileTOML` *[FileRef](./index.md#fileref)* | ConfigFileTOML references a TOML configuration file. |
| `providerMetadata` *object (keys:string, values:string)* | ProviderMetadata is additional workflow engine provider metadata. |

#### ProviderServiceSpec[​](./index.md#providerservicespec "Direct link to ProviderServiceSpec")

ProviderServiceSpec defines the desired state of ProviderService. ProviderService is a custom service type where the primary config file may be JSON, YAML, XML, TOML, or opaque, and the runtime specifies the container image.

*Appears in:*

- [ProviderService](./index.md#providerservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[ProviderServiceConfig](./index.md#providerserviceconfig)* | Config contains the custom service configuration including arbitrary JSON config. |

#### Proxy[​](./index.md#proxy "Direct link to Proxy")

*Appears in:*

- [CompilerConfig](./index.md#compilerconfig)
- [ManagerConfig](./index.md#managerconfig)

| Field | Description |
| --- | --- |
| `url` *string* |  |

#### SignerConfig[​](./index.md#signerconfig "Direct link to SignerConfig")

*Appears in:*

- [EnterpriseConfig](./index.md#enterpriseconfig)

| Field | Description |
| --- | --- |
| `HTTPClient` *[SignerRestyConfig](./index.md#signerrestyconfig)* | Configurations of the signer HTTP client |
| `chainId` *integer* | Chain ID used to sign the transaction data |

#### SignerRestyConfig[​](./index.md#signerrestyconfig "Direct link to SignerRestyConfig")

*Appears in:*

- [SignerConfig](./index.md#signerconfig)

| Field | Description |
| --- | --- |
| `url` *string* |  |
| `resolvePath` *string* |  |
| `signPath` *string* |  |
| `auth` *[Credentials](./index.md#credentials)* |  |

#### SolanaConnectorConfig[​](./index.md#solanaconnectorconfig "Direct link to SolanaConnectorConfig")

*Appears in:*

- [SolanaConnectorServiceConfig](./index.md#solanaconnectorserviceconfig)

| Field | Description |
| --- | --- |
| `network` *string* |  |

#### SolanaConnectorRuntime[​](./index.md#solanaconnectorruntime "Direct link to SolanaConnectorRuntime")

SolanaConnectorRuntime is the Schema for the solanaconnectorruntimes API.

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `SolanaConnectorRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[SolanaConnectorRuntimeSpec](./index.md#solanaconnectorruntimespec)* |  |

#### SolanaConnectorRuntimeConfig[​](./index.md#solanaconnectorruntimeconfig "Direct link to SolanaConnectorRuntimeConfig")

*Appears in:*

- [SolanaConnectorRuntimeSpec](./index.md#solanaconnectorruntimespec)

#### SolanaConnectorRuntimeSpec[​](./index.md#solanaconnectorruntimespec "Direct link to SolanaConnectorRuntimeSpec")

SolanaConnectorRuntimeSpec defines the desired state of SolanaConnectorRuntime.

*Appears in:*

- [SolanaConnectorRuntime](./index.md#solanaconnectorruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[SolanaConnectorRuntimeConfig](./index.md#solanaconnectorruntimeconfig)* |  |

#### SolanaConnectorService[​](./index.md#solanaconnectorservice "Direct link to SolanaConnectorService")

SolanaConnectorService is the Schema for the solanaconnectorservices API.

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `SolanaConnectorService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[SolanaConnectorServiceSpec](./index.md#solanaconnectorservicespec)* |  |

#### SolanaConnectorServiceConfig[​](./index.md#solanaconnectorserviceconfig "Direct link to SolanaConnectorServiceConfig")

SolanaConnectorServiceConfig defines the configuration for a Solana Connector Service

*Appears in:*

- [SolanaConnectorServiceSpec](./index.md#solanaconnectorservicespec)

| Field | Description |
| --- | --- |
| `keyManager` *[ServiceReference](./index.md#servicereference)* |  |
| `ecosystem` *[ConnectorEcosystemConfig](./index.md#connectorecosystemconfig)* |  |
| `network` *[ConnectorNetworkConfig](./index.md#connectornetworkconfig)* |  |
| `config` *[SolanaConnectorConfig](./index.md#solanaconnectorconfig)* |  |

#### SolanaConnectorServiceSpec[​](./index.md#solanaconnectorservicespec "Direct link to SolanaConnectorServiceSpec")

SolanaConnectorServiceSpec defines the desired state of SolanaConnectorService.

*Appears in:*

- [SolanaConnectorService](./index.md#solanaconnectorservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[SolanaConnectorServiceConfig](./index.md#solanaconnectorserviceconfig)* |  |

#### SpaceMultiParty[​](./index.md#spacemultiparty "Direct link to SpaceMultiParty")

*Appears in:*

- [FireflyServiceConfig](./index.md#fireflyserviceconfig)

| Field | Description |
| --- | --- |
| `enabled` *boolean* |  |
| `orgName` *string* |  |
| `orgKey` *string* |  |
| `orgDescription` *string* |  |
| `nodeName` *string* |  |
| `networkNamespace` *string* |  |
| `contracts` *[MultiPartyContract](./index.md#multipartycontract) array* |  |

#### StorageType[​](./index.md#storagetype "Direct link to StorageType")

*Underlying type:* `string`

*Appears in:*

- [PrivateDataManagerServiceConfig](./index.md#privatedatamanagerserviceconfig)

#### TXWriter[​](./index.md#txwriter "Direct link to TXWriter")

*Appears in:*

- [EVMConfig](./index.md#evmconfig)

| Field | Description |
| --- | --- |
| `count` *integer* |  |
| `batchSize` *integer* |  |
| `batchTimeout` *string* |  |
| `cacheSlots` *integer* |  |
| `historySummaryLimit` *integer* |  |
| `historyCompactionInterval` *string* |  |

#### TokenIndexerRuntime[​](./index.md#tokenindexerruntime "Direct link to TokenIndexerRuntime")

TokenIndexerRuntime is the Schema for the tokenindexerruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `TokenIndexerRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[TokenIndexerRuntimeSpec](./index.md#tokenindexerruntimespec)* |  |

#### TokenIndexerRuntimeConfig[​](./index.md#tokenindexerruntimeconfig "Direct link to TokenIndexerRuntimeConfig")

*Appears in:*

- [TokenIndexerRuntimeSpec](./index.md#tokenindexerruntimespec)

#### TokenIndexerRuntimeSpec[​](./index.md#tokenindexerruntimespec "Direct link to TokenIndexerRuntimeSpec")

TokenIndexerRuntimeSpec defines the desired state of WalletRuntime

*Appears in:*

- [TokenIndexerRuntime](./index.md#tokenindexerruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[TokenIndexerRuntimeConfig](./index.md#tokenindexerruntimeconfig)* |  |

#### TokenIndexerService[​](./index.md#tokenindexerservice "Direct link to TokenIndexerService")

TokenIndexerService is the Schema for the tokenindexerservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `TokenIndexerService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[TokenIndexerServiceSpec](./index.md#tokenindexerservicespec)* |  |

#### TokenIndexerServiceConfig[​](./index.md#tokenindexerserviceconfig "Direct link to TokenIndexerServiceConfig")

*Appears in:*

- [TokenIndexerServiceSpec](./index.md#tokenindexerservicespec)

| Field | Description |
| --- | --- |
| `type` *[TokenType](./index.md#tokentype)* |  |
| `transactionManager` *[ServiceReference](./index.md#servicereference)* |  |
| `broadcastName` *string* |  |

#### TokenIndexerServiceReference[​](./index.md#tokenindexerservicereference "Direct link to TokenIndexerServiceReference")

*Appears in:*

- [FireflyServiceConfig](./index.md#fireflyserviceconfig)

| Field | Description |
| --- | --- |
| `tokenIndexer` *[ServiceReference](./index.md#servicereference)* |  |

#### TokenIndexerServiceSpec[​](./index.md#tokenindexerservicespec "Direct link to TokenIndexerServiceSpec")

TokenIndexerServiceSpec defines the desired state of TokenIndexerService

*Appears in:*

- [TokenIndexerService](./index.md#tokenindexerservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[TokenIndexerServiceConfig](./index.md#tokenindexerserviceconfig)* |  |

#### TokenType[​](./index.md#tokentype "Direct link to TokenType")

*Underlying type:* `string`

*Appears in:*

- [TokenIndexerServiceConfig](./index.md#tokenindexerserviceconfig)

#### TransactionManagerRuntime[​](./index.md#transactionmanagerruntime "Direct link to TransactionManagerRuntime")

TransactionManagerRuntime is the Schema for the transactionmanagerruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `TransactionManagerRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[TransactionManagerRuntimeSpec](./index.md#transactionmanagerruntimespec)* |  |

#### TransactionManagerRuntimeConfig[​](./index.md#transactionmanagerruntimeconfig "Direct link to TransactionManagerRuntimeConfig")

*Appears in:*

- [TransactionManagerRuntimeSpec](./index.md#transactionmanagerruntimespec)

#### TransactionManagerRuntimeSpec[​](./index.md#transactionmanagerruntimespec "Direct link to TransactionManagerRuntimeSpec")

TransactionManagerRuntimeSpec defines the desired state of WalletRuntime

*Appears in:*

- [TransactionManagerRuntime](./index.md#transactionmanagerruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[TransactionManagerRuntimeConfig](./index.md#transactionmanagerruntimeconfig)* |  |

#### TransactionManagerService[​](./index.md#transactionmanagerservice "Direct link to TransactionManagerService")

TransactionManagerService is the Schema for the transactionmanagerservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `TransactionManagerService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[TransactionManagerServiceSpec](./index.md#transactionmanagerservicespec)* |  |

#### TransactionManagerServiceConfig[​](./index.md#transactionmanagerserviceconfig "Direct link to TransactionManagerServiceConfig")

*Appears in:*

- [TransactionManagerServiceSpec](./index.md#transactionmanagerservicespec)

| Field | Description |
| --- | --- |
| `type` *[BlockchainType](./index.md#blockchaintype)* |  |
| `keyManager` *[ServiceReference](./index.md#servicereference)* |  |
| `evm` *[EVMConfig](./index.md#evmconfig)* |  |
| `fabric` *[FabricConfig](./index.md#fabricconfig)* |  |

#### TransactionManagerServiceSpec[​](./index.md#transactionmanagerservicespec "Direct link to TransactionManagerServiceSpec")

TransactionManagerServiceSpec defines the desired state of TransactionManagerService

*Appears in:*

- [TransactionManagerService](./index.md#transactionmanagerservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[TransactionManagerServiceConfig](./index.md#transactionmanagerserviceconfig)* |  |

#### Transactions[​](./index.md#transactions "Direct link to Transactions")

*Appears in:*

- [EVMConfig](./index.md#evmconfig)

| Field | Description |
| --- | --- |
| `nonceStateTimeout` *string* | How old the most recently submitted transaction record in our local state needs to be, before we make a request to the node to query the next nonce for a signing address |
| `handler` *[HandlerConfig](./index.md#handlerconfig)* |  |

#### UnavailableBalanceHandler[​](./index.md#unavailablebalancehandler "Direct link to UnavailableBalanceHandler")

*Underlying type:* `string`

*Appears in:*

- [EngineConfig](./index.md#engineconfig)

#### V2HandlerConfig[​](./index.md#v2handlerconfig "Direct link to V2HandlerConfig")

*Appears in:*

- [CantonConnectorServiceConfig](./index.md#cantonconnectorserviceconfig)
- [EVMConnectorServiceConfig](./index.md#evmconnectorserviceconfig)

| Field | Description |
| --- | --- |
| `blockPollingInterval` *string* | Polling interval for checking for new blocks |

#### WalletManagerRuntime[​](./index.md#walletmanagerruntime "Direct link to WalletManagerRuntime")

WalletManagerRuntime is the Schema for the walletmanagerruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `WalletManagerRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[WalletManagerRuntimeSpec](./index.md#walletmanagerruntimespec)* |  |

#### WalletManagerRuntimeConfig[​](./index.md#walletmanagerruntimeconfig "Direct link to WalletManagerRuntimeConfig")

*Appears in:*

- [WalletManagerRuntimeSpec](./index.md#walletmanagerruntimespec)

#### WalletManagerRuntimeSpec[​](./index.md#walletmanagerruntimespec "Direct link to WalletManagerRuntimeSpec")

WalletManagerRuntimeSpec defines the desired state of WalletManagerRuntime

*Appears in:*

- [WalletManagerRuntime](./index.md#walletmanagerruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[WalletManagerRuntimeConfig](./index.md#walletmanagerruntimeconfig)* |  |

#### WalletManagerService[​](./index.md#walletmanagerservice "Direct link to WalletManagerService")

WalletManagerService is the Schema for the walletmanager services API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `WalletManagerService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[WalletManagerServiceSpec](./index.md#walletmanagerservicespec)* |  |

#### WalletManagerServiceConfig[​](./index.md#walletmanagerserviceconfig "Direct link to WalletManagerServiceConfig")

*Appears in:*

- [WalletManagerServiceSpec](./index.md#walletmanagerservicespec)

| Field | Description |
| --- | --- |
| `keyManager` *[ServiceReference](./index.md#servicereference)* |  |
| `assetManagerService` *[AssetManagerServiceReference](./index.md#assetmanagerservicereference)* |  |
| `fireflyServices` *FireflyServiceReference array* |  |

#### WalletManagerServiceSpec[​](./index.md#walletmanagerservicespec "Direct link to WalletManagerServiceSpec")

WalletManagerServiceSpec defines the desired state of WalletManagerService

*Appears in:*

- [WalletManagerService](./index.md#walletmanagerservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[WalletManagerServiceConfig](./index.md#walletmanagerserviceconfig)* |  |

#### WorkflowEngineRuntime[​](./index.md#workflowengineruntime "Direct link to WorkflowEngineRuntime")

WorkflowEngineRuntime is the Schema for the workflowengineruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `WorkflowEngineRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[WorkflowEngineRuntimeSpec](./index.md#workflowengineruntimespec)* |  |

#### WorkflowEngineRuntimeConfig[​](./index.md#workflowengineruntimeconfig "Direct link to WorkflowEngineRuntimeConfig")

*Appears in:*

- [WorkflowEngineRuntimeSpec](./index.md#workflowengineruntimespec)

#### WorkflowEngineRuntimeSpec[​](./index.md#workflowengineruntimespec "Direct link to WorkflowEngineRuntimeSpec")

WorkflowEngineRuntimeSpec defines the desired state of WorkflowEngineRuntime

*Appears in:*

- [WorkflowEngineRuntime](./index.md#workflowengineruntime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `size` *[Size](./index.md#size)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* |  |
| `env` *[SimpleEnv](./index.md#simpleenv)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `stopped` *boolean* |  |
| `deployment` *[Deployment](./index.md#deployment)* |  |
| `storage` *[RuntimeStorage](./index.md#runtimestorage)* |  |
| `config` *[WorkflowEngineRuntimeConfig](./index.md#workflowengineruntimeconfig)* |  |

#### WorkflowEngineService[​](./index.md#workflowengineservice "Direct link to WorkflowEngineService")

WorkflowEngineService is the Schema for the workflowengineserivces API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `assetplatform.kaleido.io/v1alpha1` |
| `kind` *string* | `WorkflowEngineService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[WorkflowEngineServiceSpec](./index.md#workflowengineservicespec)* |  |

#### WorkflowEngineServiceConfig[​](./index.md#workflowengineserviceconfig "Direct link to WorkflowEngineServiceConfig")

*Appears in:*

- [WorkflowEngineServiceSpec](./index.md#workflowengineservicespec)

#### WorkflowEngineServiceSpec[​](./index.md#workflowengineservicespec "Direct link to WorkflowEngineServiceSpec")

WorkflowEngineServiceSpec defines the desired state of WorkflowEngineService

*Appears in:*

- [WorkflowEngineService](./index.md#workflowengineservice)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `stackId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `bindings` *[ServiceBinding](./index.md#servicebinding) array* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `hostnames` *object (keys:[Host](./index.md#host), values:[Endpoint](./index.md#endpoint))* |  |
| `databaseName` *string* |  |
| `config` *[WorkflowEngineServiceConfig](./index.md#workflowengineserviceconfig)* |  |
