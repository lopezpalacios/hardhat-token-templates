---
title: "Chain infrastructure API reference"
source: https://docs.kaleido.io/software/api-references/nodebank-api
scraped_at: 2026-07-24T12:52:03.765Z
---

# Chain infrastructure API reference

## Packages[​](./index.md#packages "Direct link to Packages")

- [net.kaleido.io/v1alpha1](./index.md#netkaleidoiov1alpha1)
- [net.kaleido.io/v1beta1](./index.md#netkaleidoiov1beta1)

## net.kaleido.io/v1alpha1[​](./index.md#netkaleidoiov1alpha1 "Direct link to net.kaleido.io/v1alpha1")

Package v1alpha1 contains API Schema definitions for the blockchain v1alpha1 API group

#### Connection[​](./index.md#connection "Direct link to Connection")

*Appears in:*

- [Status](./index.md#status)

| Field | Description |
| --- | --- |
| `type` *string* |  |
| `value` *string* |  |

#### Fields[​](./index.md#fields "Direct link to Fields")

*Appears in:*

- [JSON](./index.md#json)

| Field | Description |
| --- | --- |
| `file` *string* |  |
| `func` *string* |  |
| `level` *string* |  |
| `message` *string* |  |
| `timestamp` *string* |  |

#### HealthyNode[​](./index.md#healthynode "Direct link to HealthyNode")

*Appears in:*

- [NodeBankInfo](./index.md#nodebankinfo)

| Field | Description |
| --- | --- |
| `ip` *string* |  |
| `nodeId` *string* |  |
| `port` *integer* |  |
| `ws-port` *integer* |  |
| `hostName` *string* |  |
| `path` *string* |  |

#### HostItem[​](./index.md#hostitem "Direct link to HostItem")

*Appears in:*

- [Ingress](./index.md#ingress)

| Field | Description |
| --- | --- |
| `host` *string* |  |

#### Image[​](./index.md#image "Direct link to Image")

*Appears in:*

- [ContainerSpec](./index.md#containerspec)

| Field | Description |
| --- | --- |
| `repository` *string* |  |
| `pullPolicy` *[PullPolicy](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#pullpolicy-v1-core)* |  |
| `tag` *string* |  |
| `env` *[EnvVar](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#envvar-v1-core) array* |  |
| `resources` *string* |  |

#### JSON[​](./index.md#json "Direct link to JSON")

*Appears in:*

- [Log](./index.md#log)

| Field | Description |
| --- | --- |
| `enabled` *boolean* |  |
| `fields` *[Fields](./index.md#fields)* |  |

#### LogLevel[​](./index.md#loglevel "Direct link to LogLevel")

*Underlying type:* `string`

*Appears in:*

- [Log](./index.md#log)

#### NodeIdentity[​](./index.md#nodeidentity "Direct link to NodeIdentity")

*Appears in:*

- [RuntimeIdentities](./index.md#runtimeidentities)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `identity` *object (keys:string, values:string)* |  |

#### TLSItem[​](./index.md#tlsitem "Direct link to TLSItem")

*Appears in:*

- [Ingress](./index.md#ingress)

| Field | Description |
| --- | --- |
| `secretName` *string* |  |
| `hosts` *string array* |  |

## net.kaleido.io/v1beta1[​](./index.md#netkaleidoiov1beta1 "Direct link to net.kaleido.io/v1beta1")

Package v1beta1 contains API Schema definitions for the net v1beta1 API group

### Resource Types[​](./index.md#resource-types "Direct link to Resource Types")

- [APIKeySet](./index.md#apikeyset)
- [ArcNetwork](./index.md#arcnetwork)
- [ArcNodeRuntime](./index.md#arcnoderuntime)
- [ArcNodeService](./index.md#arcnodeservice)
- [BesuNetwork](./index.md#besunetwork)
- [BesuNodeRuntime](./index.md#besunoderuntime)
- [BesuNodeService](./index.md#besunodeservice)
- [BitcoinGatewayRuntime](./index.md#bitcoingatewayruntime)
- [BitcoinGatewayService](./index.md#bitcoingatewayservice)
- [BitcoinNetwork](./index.md#bitcoinnetwork)
- [BitcoinNodeRuntime](./index.md#bitcoinnoderuntime)
- [BitcoinNodeService](./index.md#bitcoinnodeservice)
- [BlockIndexerRuntime](./index.md#blockindexerruntime)
- [BlockIndexerService](./index.md#blockindexerservice)
- [BoundaryNodeSet](./index.md#boundarynodeset)
- [CantonParticipantNodeRuntime](./index.md#cantonparticipantnoderuntime)
- [CantonParticipantNodeService](./index.md#cantonparticipantnodeservice)
- [CantonSuperValidatorNodeRuntime](./index.md#cantonsupervalidatornoderuntime)
- [CantonSuperValidatorNodeService](./index.md#cantonsupervalidatornodeservice)
- [CantonSynchronizerNetwork](./index.md#cantonsynchronizernetwork)
- [CantonSynchronizerNodeRuntime](./index.md#cantonsynchronizernoderuntime)
- [CantonSynchronizerNodeService](./index.md#cantonsynchronizernodeservice)
- [CantonValidatorNetwork](./index.md#cantonvalidatornetwork)
- [CelestiaNodeRuntime](./index.md#celestianoderuntime)
- [CelestiaNodeService](./index.md#celestianodeservice)
- [DANetwork](./index.md#danetwork)
- [EVMGatewayRuntime](./index.md#evmgatewayruntime)
- [EVMGatewayService](./index.md#evmgatewayservice)
- [ErigonNodeRuntime](./index.md#erigonnoderuntime)
- [ErigonNodeService](./index.md#erigonnodeservice)
- [EthereumPOSNetwork](./index.md#ethereumposnetwork)
- [ExternalNetwork](./index.md#externalnetwork)
- [GnosisNetwork](./index.md#gnosisnetwork)
- [IPFSNetwork](./index.md#ipfsnetwork)
- [IPFSNodeRuntime](./index.md#ipfsnoderuntime)
- [IPFSNodeService](./index.md#ipfsnodeservice)
- [JWKSet](./index.md#jwkset)
- [NethermindNodeRuntime](./index.md#nethermindnoderuntime)
- [NethermindNodeService](./index.md#nethermindnodeservice)
- [Network](./index.md#network)
- [Node](./index.md#node)
- [NodeGateway](./index.md#nodegateway)
- [OPGethNodeRuntime](./index.md#opgethnoderuntime)
- [OPGethNodeService](./index.md#opgethnodeservice)
- [OPRethNodeRuntime](./index.md#oprethnoderuntime)
- [OPRethNodeService](./index.md#oprethnodeservice)
- [OPSequencerNodeRuntime](./index.md#opsequencernoderuntime)
- [OPSequencerNodeService](./index.md#opsequencernodeservice)
- [OPStackL2Network](./index.md#opstackl2network)
- [PaladinNetwork](./index.md#paladinnetwork)
- [PaladinNodeRuntime](./index.md#paladinnoderuntime)
- [PaladinNodeService](./index.md#paladinnodeservice)
- [RethNodeRuntime](./index.md#rethnoderuntime)
- [RethNodeService](./index.md#rethnodeservice)
- [StellarGatewayRuntime](./index.md#stellargatewayruntime)
- [StellarGatewayService](./index.md#stellargatewayservice)
- [StellarHorizonNodeRuntime](./index.md#stellarhorizonnoderuntime)
- [StellarHorizonNodeService](./index.md#stellarhorizonnodeservice)
- [StellarNetwork](./index.md#stellarnetwork)
- [StellarRPCNodeRuntime](./index.md#stellarrpcnoderuntime)
- [StellarRPCNodeService](./index.md#stellarrpcnodeservice)
- [SubNetwork](./index.md#subnetwork)
- [TempoNetwork](./index.md#temponetwork)
- [TempoNodeRuntime](./index.md#temponoderuntime)
- [TempoNodeService](./index.md#temponodeservice)

#### APIKeyProvider[​](./index.md#apikeyprovider "Direct link to APIKeyProvider")

*Underlying type:* `string`

*Appears in:*

- [APIKeySetSpec](./index.md#apikeysetspec)

#### APIKeySet[​](./index.md#apikeyset "Direct link to APIKeySet")

APIKeySet is the Schema for the apikeysets API, it provides an abstraction for syncing API keys from various sources

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `APIKeySet` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[APIKeySetSpec](./index.md#apikeysetspec)* |  |

#### APIKeySetSpec[​](./index.md#apikeysetspec "Direct link to APIKeySetSpec")

APIKeySetSpec defines the desired state of APIKeySet

*Appears in:*

- [APIKeySet](./index.md#apikeyset)

| Field | Description |
| --- | --- |
| `type` *[APIKeyProvider](./index.md#apikeyprovider)* | Type define how the API keys are provided |
| `secrets` *[SecretKeySelector](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#secretkeyselector-v1-core) array* | Secrets defines what secrets to sync API keys from |

#### ArcNetwork[​](./index.md#arcnetwork "Direct link to ArcNetwork")

ArcNetwork is the Schema for the arcnetworks API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `ArcNetwork` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[ArcNetworkSpec](./index.md#arcnetworkspec)* | spec defines the desired state of ArcNetwork |

#### ArcNetworkConfig[​](./index.md#arcnetworkconfig "Direct link to ArcNetworkConfig")

*Appears in:*

- [ArcNetworkSpec](./index.md#arcnetworkspec)

| Field | Description |
| --- | --- |
| `chain` *string* |  |

#### ArcNetworkSpec[​](./index.md#arcnetworkspec "Direct link to ArcNetworkSpec")

ArcNetworkSpec defines the desired state of ArcNetwork

*Appears in:*

- [ArcNetwork](./index.md#arcnetwork)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `networkId` *string* | global network ID |
| `networkMemberId` *string* |  |
| `initConfig` *[FileSetRef](./index.md#filesetref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `config` *[ArcNetworkConfig](./index.md#arcnetworkconfig)* |  |

#### ArcNodeRole[​](./index.md#arcnoderole "Direct link to ArcNodeRole")

*Underlying type:* `string`

*Appears in:*

- [ArcNodeServiceConfig](./index.md#arcnodeserviceconfig)

#### ArcNodeRuntime[​](./index.md#arcnoderuntime "Direct link to ArcNodeRuntime")

ArcNodeRuntime is the Schema for the arcnoderuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `ArcNodeRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[ArcNodeRuntimeSpec](./index.md#arcnoderuntimespec)* | spec defines the desired state of ArcNodeRuntime |

#### ArcNodeRuntimeConfig[​](./index.md#arcnoderuntimeconfig "Direct link to ArcNodeRuntimeConfig")

*Appears in:*

- [ArcNodeRuntimeSpec](./index.md#arcnoderuntimespec)

#### ArcNodeRuntimeSpec[​](./index.md#arcnoderuntimespec "Direct link to ArcNodeRuntimeSpec")

ArcNodeRuntimeSpec defines the desired state of ArcNodeRuntime

*Appears in:*

- [ArcNodeRuntime](./index.md#arcnoderuntime)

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
| `config` *[ArcNodeRuntimeConfig](./index.md#arcnoderuntimeconfig)* |  |

#### ArcNodeService[​](./index.md#arcnodeservice "Direct link to ArcNodeService")

ArcNodeService is the Schema for the arcnodeservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `ArcNodeService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[ArcNodeServiceSpec](./index.md#arcnodeservicespec)* | spec defines the desired state of ArcNodeService |

#### ArcNodeServiceConfig[​](./index.md#arcnodeserviceconfig "Direct link to ArcNodeServiceConfig")

*Appears in:*

- [ArcNodeServiceSpec](./index.md#arcnodeservicespec)

| Field | Description |
| --- | --- |
| `routable` *boolean* | Routable determines if the node should be included as a backend in a gateway. |
| Defaults to true if not set. |  |
| `network` *[NetworkReference](./index.md#networkreference)* |  |
| `syncMode` *string* |  |
| `pruneBlockInterval` *integer* |  |
| `pruneDistance` *integer* |  |
| `rpcMethods` *string array* |  |
| `maxPeers` *integer* |  |
| `role` *[ArcNodeRole](./index.md#arcnoderole)* |  |
| `validatorConfig` *[ArcValidatorConfig](./index.md#arcvalidatorconfig)* |  |
| `remoteSigner` *[ArcRemoteSignerConfig](./index.md#arcremotesignerconfig)* |  |
| `nodeKey` *[Credentials](./index.md#credentials)* |  |

#### ArcNodeServiceSpec[​](./index.md#arcnodeservicespec "Direct link to ArcNodeServiceSpec")

ArcNodeServiceSpec defines the desired state of ArcNodeService

*Appears in:*

- [ArcNodeService](./index.md#arcnodeservice)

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
| `config` *[ArcNodeServiceConfig](./index.md#arcnodeserviceconfig)* |  |

#### ArcRemoteSignerConfig[​](./index.md#arcremotesignerconfig "Direct link to ArcRemoteSignerConfig")

Although we use this for validator nodes, this is technically a node decision and can be applied to consensus runtime for any type of arc node similar to nodekey

*Appears in:*

- [ArcNodeServiceConfig](./index.md#arcnodeserviceconfig)

| Field | Description |
| --- | --- |
| `enabled` *boolean* |  |
| `endpoint` *string* |  |
| `tls` *[X509Certificate](./index.md#x509certificate)* |  |
| `auth` *[Credentials](./index.md#credentials)* |  |

#### ArcValidatorConfig[​](./index.md#arcvalidatorconfig "Direct link to ArcValidatorConfig")

*Appears in:*

- [ArcNodeServiceConfig](./index.md#arcnodeserviceconfig)

| Field | Description |
| --- | --- |
| `rewardRecipient` *string* | KMS *platform.ServiceReference `json:"kms" jsonschema:"title=KMS service,description=KMS service to use for the validator" jsonschema_extras:"x-kld-service-type=KeyManagerService"` |

#### Avalanche[​](./index.md#avalanche "Direct link to Avalanche")

Avalanche is the configuration for an Avalanche node

*Appears in:*

- [NodeSpec](./index.md#nodespec)

| Field | Description |
| --- | --- |
| `node` *[NodeConfig](./index.md#nodeconfig)* |  |
| `subnets` *[SubnetNodeConfig](./index.md#subnetnodeconfig) array* |  |
| `stateSyncEnabled` *boolean* |  |
| `adminModeEnabled` *boolean* |  |
| `targetGasLimit` *integer* |  |

#### AvalancheLocalAllocation[​](./index.md#avalanchelocalallocation "Direct link to AvalancheLocalAllocation")

*Appears in:*

- [AvalancheLocalGenesisConfig](./index.md#avalanchelocalgenesisconfig)

| Field | Description |
| --- | --- |
| `avaxAddr` *string* |  |
| `ethAddr` *string* |  |
| `initialAmount` *integer* |  |
| `unlockSchedule` *[UnlockEntry](./index.md#unlockentry) array* |  |

#### AvalancheLocalGenesisConfig[​](./index.md#avalanchelocalgenesisconfig "Direct link to AvalancheLocalGenesisConfig")

*Appears in:*

- [AvalancheNetwork](./index.md#avalanchenetwork)

| Field | Description |
| --- | --- |
| `allocations` *[AvalancheLocalAllocation](./index.md#avalanchelocalallocation) array* |  |
| `initialStakeDuration` *integer* |  |
| `initialStakeDurationOffset` *integer* |  |
| `initialStakers` *[AvalancheLocalStaker](./index.md#avalanchelocalstaker) array* |  |
| `initialStakedFunds` *string array* |  |
| `cChainGenesis` *string* |  |
| `networkID` *integer* |  |
| `startTime` *integer* |  |
| `message` *string* |  |

#### AvalancheLocalStaker[​](./index.md#avalanchelocalstaker "Direct link to AvalancheLocalStaker")

*Appears in:*

- [AvalancheLocalGenesisConfig](./index.md#avalanchelocalgenesisconfig)

| Field | Description |
| --- | --- |
| `delegationFee` *integer* |  |
| `nodeID` *string* |  |
| `rewardAddress` *string* |  |

#### AvalancheNetwork[​](./index.md#avalanchenetwork "Direct link to AvalancheNetwork")

*Appears in:*

- [NetworkSpec](./index.md#networkspec)

| Field | Description |
| --- | --- |
| `genesis` *[AvalancheLocalGenesisConfig](./index.md#avalanchelocalgenesisconfig)* | Subnet SubnetConfig `json:"subnet,omitempty"` |

#### BFTConfig[​](./index.md#bftconfig "Direct link to BFTConfig")

*Appears in:*

- [BesuBootstrapConfig](./index.md#besubootstrapconfig)
- [EthereumGenesisConfig](./index.md#ethereumgenesisconfig)
- [IBFT2Config](./index.md#ibft2config)

| Field | Description |
| --- | --- |
| `blockperiodseconds` *integer* | BlockPeriodSeconds is the minimum block period interval in seconds |
| `epochlength` *integer* | EpochLength is the number of blocks that should pass before pending validator votes are reset. |
| `requesttimeoutseconds` *integer* | RequestTimeoutSeconds is the timeout for each consensus round before a round change, in seconds |
| `blockreward` *string* | Block reward in Wei. If the chain is non-free-gas this field specifies how much native currency to award the block producer (or designated mining beneficiary) |
| `miningbeneficiary` *string* | The mining beneficary to award block production rewards to. If not set Besu gives the block reward to the validator who produced the block |

#### BaseLedgerEndpoint[​](./index.md#baseledgerendpoint "Direct link to BaseLedgerEndpoint")

*Appears in:*

- [PaladinConfig](./index.md#paladinconfig)

| Field | Description |
| --- | --- |
| `type` *[BaseLedgerEndpointType](./index.md#baseledgerendpointtype)* | Type specifies the type of the endpoint. |
| `local` *[LocalLedgerEndpoint](./index.md#localledgerendpoint)* | Local specifies the configuration when the type is 'local'. |
| `endpoint` *[NetworkLedgerEndpoint](./index.md#networkledgerendpoint)* | Network specifies the configuration when the type is 'endpoint'. |

#### BaseLedgerEndpointType[​](./index.md#baseledgerendpointtype "Direct link to BaseLedgerEndpointType")

*Underlying type:* `string`

*Appears in:*

- [BaseLedgerEndpoint](./index.md#baseledgerendpoint)

#### BesuBootstrapConfig[​](./index.md#besubootstrapconfig "Direct link to BesuBootstrapConfig")

*Appears in:*

- [BesuNetworkConfig](./index.md#besunetworkconfig)

| Field | Description |
| --- | --- |
| `initialValidators` *string array* |  |
| `initialBalances` *object (keys:string, values:string)* |  |
| `eipBlockConfig` *[EIPBlockMap](./index.md#eipblockmap)* |  |
| `blockConfigFlags` *object (keys:string, values:boolean)* |  |
| `qbft` *[BFTConfig](./index.md#bftconfig)* |  |
| `ibft` *[IBFTConfig](./index.md#ibftconfig)* |  |
| `ibft2` *[IBFT2Config](./index.md#ibft2config)* |  |
| `targetGasLimit` *integer* |  |
| `difficulty` *integer* |  |
| `mixHash` *string* |  |

#### BesuNetwork[​](./index.md#besunetwork "Direct link to BesuNetwork")

BesuNetwork is the Schema for the besunetworks API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `BesuNetwork` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[BesuNetworkSpec](./index.md#besunetworkspec)* |  |

#### BesuNetworkConfig[​](./index.md#besunetworkconfig "Direct link to BesuNetworkConfig")

*Appears in:*

- [BesuNetworkSpec](./index.md#besunetworkspec)

| Field | Description |
| --- | --- |
| `chainID` *integer* |  |
| `bootstrapOptions` *[BesuBootstrapConfig](./index.md#besubootstrapconfig)* |  |
| `externalGenesis` *boolean* |  |

#### BesuNetworkSpec[​](./index.md#besunetworkspec "Direct link to BesuNetworkSpec")

BesuNetworkSpec defines the desired state of BesuNetwork

*Appears in:*

- [BesuNetwork](./index.md#besunetwork)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `networkId` *string* | global network ID |
| `networkMemberId` *string* |  |
| `initConfig` *[FileSetRef](./index.md#filesetref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `config` *[BesuNetworkConfig](./index.md#besunetworkconfig)* |  |

#### BesuNodeRuntime[​](./index.md#besunoderuntime "Direct link to BesuNodeRuntime")

BesuNodeRuntime is the Schema for the besunoderuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `BesuNodeRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[BesuNodeRuntimeSpec](./index.md#besunoderuntimespec)* |  |

#### BesuNodeRuntimeConfig[​](./index.md#besunoderuntimeconfig "Direct link to BesuNodeRuntimeConfig")

*Appears in:*

- [BesuNodeRuntimeSpec](./index.md#besunoderuntimespec)

| Field | Description |
| --- | --- |
| `storage` *[NodeRuntimeStorageConfig](./index.md#noderuntimestorageconfig)* | deprecated |

#### BesuNodeRuntimeSpec[​](./index.md#besunoderuntimespec "Direct link to BesuNodeRuntimeSpec")

BesuNodeRuntimeSpec defines the desired state of BesuNodeRuntime

*Appears in:*

- [BesuNodeRuntime](./index.md#besunoderuntime)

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
| `config` *[BesuNodeRuntimeConfig](./index.md#besunoderuntimeconfig)* |  |

#### BesuNodeService[​](./index.md#besunodeservice "Direct link to BesuNodeService")

BesuNodeService is the Schema for the besunodeservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `BesuNodeService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[BesuNodeServiceSpec](./index.md#besunodeservicespec)* |  |

#### BesuNodeServiceConfig[​](./index.md#besunodeserviceconfig "Direct link to BesuNodeServiceConfig")

*Appears in:*

- [BesuNodeServiceSpec](./index.md#besunodeservicespec)

| Field | Description |
| --- | --- |
| `routable` *boolean* | Routable determines if the node should be included as a backend in a gateway. |
| Defaults to true if not set. |  |
| `network` *[NetworkReference](./index.md#networkreference)* | Network is placeholder until service manager has a network construct |
| `mode` *[NetNodeMode](./index.md#netnodemode)* |  |
| `storage` *[NetNodeStorageConfig](./index.md#netnodestorageconfig)* | deprecated |
| `signer` *boolean* |  |
| `syncMode` *string* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `dataStorageFormat` *string* |  |
| `apisEnabled` *string array* |  |
| `targetGasLimit` *integer* |  |
| `gasPrice` *string* |  |
| `customBesuArgs` *string array* |  |
| `genesis` *[FileSetRef](./index.md#filesetref)* |  |
| `nodeKey` *[Credentials](./index.md#credentials)* |  |

#### BesuNodeServiceSpec[​](./index.md#besunodeservicespec "Direct link to BesuNodeServiceSpec")

BesuNodeServiceSpec defines the desired state of BesuNodeService

*Appears in:*

- [BesuNodeService](./index.md#besunodeservice)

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
| `config` *[BesuNodeServiceConfig](./index.md#besunodeserviceconfig)* |  |

#### BitcoinGatewayRuntime[​](./index.md#bitcoingatewayruntime "Direct link to BitcoinGatewayRuntime")

BitcoinGatewayRuntime is the Schema for the BitcoinGatewayRuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `BitcoinGatewayRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[BitcoinGatewayRuntimeSpec](./index.md#bitcoingatewayruntimespec)* |  |

#### BitcoinGatewayRuntimeConfig[​](./index.md#bitcoingatewayruntimeconfig "Direct link to BitcoinGatewayRuntimeConfig")

*Appears in:*

- [BitcoinGatewayRuntimeSpec](./index.md#bitcoingatewayruntimespec)

#### BitcoinGatewayRuntimeSpec[​](./index.md#bitcoingatewayruntimespec "Direct link to BitcoinGatewayRuntimeSpec")

BitcoinGatewayRuntimeSpec defines the desired state of BitcoinGatewayRuntime

*Appears in:*

- [BitcoinGatewayRuntime](./index.md#bitcoingatewayruntime)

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
| `config` *[BitcoinGatewayRuntimeConfig](./index.md#bitcoingatewayruntimeconfig)* |  |

#### BitcoinGatewayService[​](./index.md#bitcoingatewayservice "Direct link to BitcoinGatewayService")

BitcoinGatewayService is the Schema for the BitcoinGatewayServices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `BitcoinGatewayService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[BitcoinGatewayServiceSpec](./index.md#bitcoingatewayservicespec)* |  |

#### BitcoinGatewayServiceConfig[​](./index.md#bitcoingatewayserviceconfig "Direct link to BitcoinGatewayServiceConfig")

*Appears in:*

- [BitcoinGatewayServiceSpec](./index.md#bitcoingatewayservicespec)

| Field | Description |
| --- | --- |
| `network` *[NetworkReference](./index.md#networkreference)* | The name of a specific network to instead of a specific RPC endpoint or EVM gateway |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `maxBatchSize` *integer* |  |
| `fallback` *[FallbackConfig](./index.md#fallbackconfig) array* |  |
| `disableCircuitBreaker` *boolean* |  |

#### BitcoinGatewayServiceSpec[​](./index.md#bitcoingatewayservicespec "Direct link to BitcoinGatewayServiceSpec")

BitcoinGatewayServiceSpec defines the desired state of BitcoinGatewayService

*Appears in:*

- [BitcoinGatewayService](./index.md#bitcoingatewayservice)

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
| `config` *[BitcoinGatewayServiceConfig](./index.md#bitcoingatewayserviceconfig)* |  |

#### BitcoinNetwork[​](./index.md#bitcoinnetwork "Direct link to BitcoinNetwork")

BitcoinNetwork is the Schema for the bitcoinnetworks API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `BitcoinNetwork` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[BitcoinNetworkSpec](./index.md#bitcoinnetworkspec)* |  |

#### BitcoinNetworkConfig[​](./index.md#bitcoinnetworkconfig "Direct link to BitcoinNetworkConfig")

*Appears in:*

- [BitcoinNetworkSpec](./index.md#bitcoinnetworkspec)

| Field | Description |
| --- | --- |
| `chain` *string* |  |

#### BitcoinNetworkSpec[​](./index.md#bitcoinnetworkspec "Direct link to BitcoinNetworkSpec")

BitcoinNetworkSpec defines the desired state of BesuNetwork

*Appears in:*

- [BitcoinNetwork](./index.md#bitcoinnetwork)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `networkId` *string* | global network ID |
| `networkMemberId` *string* |  |
| `initConfig` *[FileSetRef](./index.md#filesetref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `config` *[BitcoinNetworkConfig](./index.md#bitcoinnetworkconfig)* |  |

#### BitcoinNodeRuntime[​](./index.md#bitcoinnoderuntime "Direct link to BitcoinNodeRuntime")

BitcoinNodeRuntime is the Schema for the bitcoinnoderuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `BitcoinNodeRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[BitcoinNodeRuntimeSpec](./index.md#bitcoinnoderuntimespec)* |  |

#### BitcoinNodeRuntimeConfig[​](./index.md#bitcoinnoderuntimeconfig "Direct link to BitcoinNodeRuntimeConfig")

*Appears in:*

- [BitcoinNodeRuntimeSpec](./index.md#bitcoinnoderuntimespec)

#### BitcoinNodeRuntimeSpec[​](./index.md#bitcoinnoderuntimespec "Direct link to BitcoinNodeRuntimeSpec")

BitcoinNodeRuntimeSpec defines the desired state of BitcoinNodeRuntime

*Appears in:*

- [BitcoinNodeRuntime](./index.md#bitcoinnoderuntime)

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
| `config` *[BitcoinNodeRuntimeConfig](./index.md#bitcoinnoderuntimeconfig)* |  |

#### BitcoinNodeService[​](./index.md#bitcoinnodeservice "Direct link to BitcoinNodeService")

BitcoinNodeService is the Schema for the bitcoinnodeservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `BitcoinNodeService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[BitcoinNodeServiceSpec](./index.md#bitcoinnodeservicespec)* |  |

#### BitcoinNodeServiceConfig[​](./index.md#bitcoinnodeserviceconfig "Direct link to BitcoinNodeServiceConfig")

*Appears in:*

- [BitcoinNodeServiceSpec](./index.md#bitcoinnodeservicespec)

| Field | Description |
| --- | --- |
| `network` *[NetworkReference](./index.md#networkreference)* | Network is placeholder until service manager has a network construct |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `mode` *[NetNodeMode](./index.md#netnodemode)* |  |

#### BitcoinNodeServiceSpec[​](./index.md#bitcoinnodeservicespec "Direct link to BitcoinNodeServiceSpec")

BitcoinNodeServiceSpec defines the desired state of BitcoinNodeService

*Appears in:*

- [BitcoinNodeService](./index.md#bitcoinnodeservice)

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
| `config` *[BitcoinNodeServiceConfig](./index.md#bitcoinnodeserviceconfig)* |  |

#### BlockIndexerRuntime[​](./index.md#blockindexerruntime "Direct link to BlockIndexerRuntime")

BlockIndexerRuntime is the Schema for the blockindexerruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `BlockIndexerRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[BlockIndexerRuntimeSpec](./index.md#blockindexerruntimespec)* |  |

#### BlockIndexerRuntimeConfig[​](./index.md#blockindexerruntimeconfig "Direct link to BlockIndexerRuntimeConfig")

*Appears in:*

- [BlockIndexerRuntimeSpec](./index.md#blockindexerruntimespec)

#### BlockIndexerRuntimeSpec[​](./index.md#blockindexerruntimespec "Direct link to BlockIndexerRuntimeSpec")

BlockIndexerRuntimeSpec defines the desired state of BlockIndexerRuntime

*Appears in:*

- [BlockIndexerRuntime](./index.md#blockindexerruntime)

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
| `config` *[BlockIndexerRuntimeConfig](./index.md#blockindexerruntimeconfig)* |  |

#### BlockIndexerService[​](./index.md#blockindexerservice "Direct link to BlockIndexerService")

BlockIndexerService is the Schema for the blockindexerservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `BlockIndexerService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[BlockIndexerServiceSpec](./index.md#blockindexerservicespec)* |  |

#### BlockIndexerServiceConfig[​](./index.md#blockindexerserviceconfig "Direct link to BlockIndexerServiceConfig")

*Appears in:*

- [BlockIndexerServiceSpec](./index.md#blockindexerservicespec)

| Field | Description |
| --- | --- |
| `ui` *[BlockchainIndexerUI](./index.md#blockchainindexerui)* | UI branding & style configurations |
| `rpcClient` *[IndexerRPCClient](./index.md#indexerrpcclient)* | The JSON/RPC endpoint connection |
| `evmGateway` *[ServiceReference](./index.md#servicereference)* | The name of an EVM gateway instead of a specific RPC endpoint or node |
| `node` *[ServiceReference](./index.md#servicereference)* | The name of a specific node instead of a specific RPC endpoint or EVM gateway |
| `contractManager` *[ServiceReference](./index.md#servicereference)* | A Contract Manager that can provide ABI information |
| `enableTraceTransactions` *boolean* | Enables trace transactions for indexing native token transfers |
| `maxWorkQueueSize` *integer* | Configure the maximum number of items in the worker pool queue |
| `requiredConfirmations` *integer* | Number of confirmations required to index a block |
| `startingBlock` *string* | The block to start indexing from. Provide a block number or 'latest' |

#### BlockIndexerServiceSpec[​](./index.md#blockindexerservicespec "Direct link to BlockIndexerServiceSpec")

BlockIndexerServiceSpec defines the desired state of BlockIndexerService

*Appears in:*

- [BlockIndexerService](./index.md#blockindexerservice)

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
| `config` *[BlockIndexerServiceConfig](./index.md#blockindexerserviceconfig)* |  |

#### BlockchainIndexerBranding[​](./index.md#blockchainindexerbranding "Direct link to BlockchainIndexerBranding")

*Appears in:*

- [BlockchainIndexerUI](./index.md#blockchainindexerui)

| Field | Description |
| --- | --- |
| `logoURL` *string* | Logo URL of the brand |
| `primaryColor` *string* | Primary color of the brand |
| `secondaryColor` *string* | Secondary color of the brand |

#### BlockchainIndexerUI[​](./index.md#blockchainindexerui "Direct link to BlockchainIndexerUI")

*Appears in:*

- [BlockIndexerServiceConfig](./index.md#blockindexerserviceconfig)

| Field | Description |
| --- | --- |
| `displayName` *string* | Display name of the brand |
| `hideKaleido` *boolean* | Whether to hide "powered by Kaleido" text |
| `faviconURL` *string* | Favicon URL of the brand |
| `lightMode` *[BlockchainIndexerBranding](./index.md#blockchainindexerbranding)* | Style configurations for light mode |
| `darkMode` *[BlockchainIndexerBranding](./index.md#blockchainindexerbranding)* | Style configurations for dark mode |
| `etherName` *string* | Optionally rename "Ether" to another coin name (the base gas token) |

#### BorHeimdall[​](./index.md#borheimdall "Direct link to BorHeimdall")

BorHeimdall is the configuration for a polygon node

*Appears in:*

- [NodeSpec](./index.md#nodespec)

| Field | Description |
| --- | --- |
| `networkConfig` *[NetworkConfig](./index.md#networkconfig)* | NetworkConfig is the configuration of the polygon network to connect to |
| `polygonConfig` *[PolygonConfig](./index.md#polygonconfig)* | PolygonConfig contains the configuration for the bor polygon TOML config |
| `heimdallConfig` *[HeimdallConfigfile](./index.md#heimdallconfigfile)* | HeimdallConfig contains the configuration for the heimdall runtimes |

#### BorHeimdallNetwork[​](./index.md#borheimdallnetwork "Direct link to BorHeimdallNetwork")

*Appears in:*

- [NetworkSpec](./index.md#networkspec)

| Field | Description |
| --- | --- |
| `networkConfig` *[NetworkConfig](./index.md#networkconfig)* | NetworkConfig is configuration about the desired polygon network |

#### BoundaryNodeSet[​](./index.md#boundarynodeset "Direct link to BoundaryNodeSet")

BoundaryNodeSet is the Schema for the boundarynodesets API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `BoundaryNodeSet` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[BoundaryNodeSetSpec](./index.md#boundarynodesetspec)* |  |

#### BoundaryNodeSetSpec[​](./index.md#boundarynodesetspec "Direct link to BoundaryNodeSetSpec")

BoundaryNodeSetSpec defines the desired state of BoundaryNodeSet

*Appears in:*

- [BoundaryNodeSet](./index.md#boundarynodeset)

| Field | Description |
| --- | --- |
| `active` *integer* | Important: Run "make" to regenerate code after modifying this file |
| `standby` *integer* |  |
| `template` *[NodeTemplateSpec](./index.md#nodetemplatespec)* |  |

#### CantonGlobalSynchronizerConfig[​](./index.md#cantonglobalsynchronizerconfig "Direct link to CantonGlobalSynchronizerConfig")

*Appears in:*

- [CantonValidatorNetworkConfig](./index.md#cantonvalidatornetworkconfig)

| Field | Description |
| --- | --- |
| `type` *[GlobalType](./index.md#globaltype)* |  |
| `superValidator` *string* |  |

#### CantonParticipantNodeRuntime[​](./index.md#cantonparticipantnoderuntime "Direct link to CantonParticipantNodeRuntime")

CantonParticipantNodeRuntime is the Schema for the CantonParticipantNoderuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `CantonParticipantNodeRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[CantonParticipantNodeRuntimeSpec](./index.md#cantonparticipantnoderuntimespec)* |  |

#### CantonParticipantNodeRuntimeConfig[​](./index.md#cantonparticipantnoderuntimeconfig "Direct link to CantonParticipantNodeRuntimeConfig")

*Appears in:*

- [CantonParticipantNodeRuntimeSpec](./index.md#cantonparticipantnoderuntimespec)

#### CantonParticipantNodeRuntimeSpec[​](./index.md#cantonparticipantnoderuntimespec "Direct link to CantonParticipantNodeRuntimeSpec")

CantonParticipantNodeRuntimeSpec defines the desired state of CantonParticipantNodeRuntime

*Appears in:*

- [CantonParticipantNodeRuntime](./index.md#cantonparticipantnoderuntime)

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
| `config` *[CantonParticipantNodeRuntimeConfig](./index.md#cantonparticipantnoderuntimeconfig)* |  |

#### CantonParticipantNodeService[​](./index.md#cantonparticipantnodeservice "Direct link to CantonParticipantNodeService")

CantonParticipantNodeService is the Schema for the CantonParticipantNodeservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `CantonParticipantNodeService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[CantonParticipantNodeServiceSpec](./index.md#cantonparticipantnodeservicespec)* |  |

#### CantonParticipantNodeServiceConfig[​](./index.md#cantonparticipantnodeserviceconfig "Direct link to CantonParticipantNodeServiceConfig")

*Appears in:*

- [CantonParticipantNodeServiceSpec](./index.md#cantonparticipantnodeservicespec)

| Field | Description |
| --- | --- |
| `validatorNetwork` *[NetworkReference](./index.md#networkreference)* |  |
| `synchronizerNetworks` *[CantonSynchronizerNetworkReference](./index.md#cantonsynchronizernetworkreference) array* |  |
| `defaultParty` *string* |  |
| `onBoardingSecret` *string* |  |
| `kms` *[KMSConfig](./index.md#kmsconfig)* |  |
| `encryptionKeys` *[RSAKeyPair](./index.md#rsakeypair)* |  |

#### CantonParticipantNodeServiceSpec[​](./index.md#cantonparticipantnodeservicespec "Direct link to CantonParticipantNodeServiceSpec")

CantonParticipantNodeServiceSpec defines the desired state of CantonParticipantNodeService

*Appears in:*

- [CantonParticipantNodeService](./index.md#cantonparticipantnodeservice)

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
| `config` *[CantonParticipantNodeServiceConfig](./index.md#cantonparticipantnodeserviceconfig)* |  |

#### CantonSandboxSynchronizerConfig[​](./index.md#cantonsandboxsynchronizerconfig "Direct link to CantonSandboxSynchronizerConfig")

*Appears in:*

- [CantonValidatorNetworkConfig](./index.md#cantonvalidatornetworkconfig)

| Field | Description |
| --- | --- |
| `type` *[SandboxType](./index.md#sandboxtype)* |  |
| `migrations` *[Migration](./index.md#migration) array* |  |
| `superValidatorEndpoint` *string* |  |
| `scanEndpoint` *string* |  |

#### CantonSuperValidatorNodeRuntime[​](./index.md#cantonsupervalidatornoderuntime "Direct link to CantonSuperValidatorNodeRuntime")

CantonSuperValidatorNodeRuntime is the Schema for the CantonSuperValidatorNodeRuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `CantonSuperValidatorNodeRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[CantonSuperValidatorNodeRuntimeSpec](./index.md#cantonsupervalidatornoderuntimespec)* |  |

#### CantonSuperValidatorNodeRuntimeConfig[​](./index.md#cantonsupervalidatornoderuntimeconfig "Direct link to CantonSuperValidatorNodeRuntimeConfig")

*Appears in:*

- [CantonSuperValidatorNodeRuntimeSpec](./index.md#cantonsupervalidatornoderuntimespec)

#### CantonSuperValidatorNodeRuntimeSpec[​](./index.md#cantonsupervalidatornoderuntimespec "Direct link to CantonSuperValidatorNodeRuntimeSpec")

CantonSuperValidatorNodeRuntimeSpec defines the desired state of CantonSuperValidatorNodeRuntime

*Appears in:*

- [CantonSuperValidatorNodeRuntime](./index.md#cantonsupervalidatornoderuntime)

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
| `config` *[CantonSuperValidatorNodeRuntimeConfig](./index.md#cantonsupervalidatornoderuntimeconfig)* |  |

#### CantonSuperValidatorNodeService[​](./index.md#cantonsupervalidatornodeservice "Direct link to CantonSuperValidatorNodeService")

CantonSuperValidatorNodeService is the Schema for the CantonSuperValidatorNodeServices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `CantonSuperValidatorNodeService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[CantonSuperValidatorNodeServiceSpec](./index.md#cantonsupervalidatornodeservicespec)* |  |

#### CantonSuperValidatorNodeServiceConfig[​](./index.md#cantonsupervalidatornodeserviceconfig "Direct link to CantonSuperValidatorNodeServiceConfig")

*Appears in:*

- [CantonSuperValidatorNodeServiceSpec](./index.md#cantonsupervalidatornodeservicespec)

| Field | Description |
| --- | --- |
| `network` *[NetworkReference](./index.md#networkreference)* |  |
| `defaultParty` *string* |  |
| `kms` *[KMSConfig](./index.md#kmsconfig)* |  |
| `encryptionKeys` *[RSAKeyPair](./index.md#rsakeypair)* |  |
| `nodeKey` *[Credentials](./index.md#credentials)* |  |

#### CantonSuperValidatorNodeServiceSpec[​](./index.md#cantonsupervalidatornodeservicespec "Direct link to CantonSuperValidatorNodeServiceSpec")

CantonSuperValidatorNodeServiceSpec defines the desired state of CantonSuperValidatorNodeService

*Appears in:*

- [CantonSuperValidatorNodeService](./index.md#cantonsupervalidatornodeservice)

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
| `config` *[CantonSuperValidatorNodeServiceConfig](./index.md#cantonsupervalidatornodeserviceconfig)* |  |

#### CantonSynchronizerNetwork[​](./index.md#cantonsynchronizernetwork "Direct link to CantonSynchronizerNetwork")

CantonSynchronizerNetwork is the Schema for the CantonSynchronizerNetworks API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `CantonSynchronizerNetwork` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[CantonSynchronizerNetworkSpec](./index.md#cantonsynchronizernetworkspec)* |  |

#### CantonSynchronizerNetworkConfig[​](./index.md#cantonsynchronizernetworkconfig "Direct link to CantonSynchronizerNetworkConfig")

*Appears in:*

- [CantonSynchronizerNetworkSpec](./index.md#cantonsynchronizernetworkspec)

| Field | Description |
| --- | --- |
| `type` *[SynchronizerNetworkType](./index.md#synchronizernetworktype)* |  |
| `sequencer` *string* |  |

#### CantonSynchronizerNetworkReference[​](./index.md#cantonsynchronizernetworkreference "Direct link to CantonSynchronizerNetworkReference")

*Appears in:*

- [CantonParticipantNodeServiceConfig](./index.md#cantonparticipantnodeserviceconfig)

| Field | Description |
| --- | --- |
| `network` *[NetworkReference](./index.md#networkreference)* |  |

#### CantonSynchronizerNetworkSpec[​](./index.md#cantonsynchronizernetworkspec "Direct link to CantonSynchronizerNetworkSpec")

CantonSynchronizerNetworkSpec defines the desired state of CantonSynchronizerNetwork

*Appears in:*

- [CantonSynchronizerNetwork](./index.md#cantonsynchronizernetwork)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `networkId` *string* | global network ID |
| `networkMemberId` *string* |  |
| `initConfig` *[FileSetRef](./index.md#filesetref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `config` *[CantonSynchronizerNetworkConfig](./index.md#cantonsynchronizernetworkconfig)* |  |

#### CantonSynchronizerNodeRuntime[​](./index.md#cantonsynchronizernoderuntime "Direct link to CantonSynchronizerNodeRuntime")

CantonSynchronizerNodeRuntime is the Schema for the CantonSynchronizerNodeRuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `CantonSynchronizerNodeRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[CantonSynchronizerNodeRuntimeSpec](./index.md#cantonsynchronizernoderuntimespec)* |  |

#### CantonSynchronizerNodeRuntimeConfig[​](./index.md#cantonsynchronizernoderuntimeconfig "Direct link to CantonSynchronizerNodeRuntimeConfig")

*Appears in:*

- [CantonSynchronizerNodeRuntimeSpec](./index.md#cantonsynchronizernoderuntimespec)

#### CantonSynchronizerNodeRuntimeSpec[​](./index.md#cantonsynchronizernoderuntimespec "Direct link to CantonSynchronizerNodeRuntimeSpec")

CantonSynchronizerNodeRuntimeSpec defines the desired state of CantonSynchronizerNodeRuntime

*Appears in:*

- [CantonSynchronizerNodeRuntime](./index.md#cantonsynchronizernoderuntime)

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
| `config` *[CantonSynchronizerNodeRuntimeConfig](./index.md#cantonsynchronizernoderuntimeconfig)* |  |

#### CantonSynchronizerNodeService[​](./index.md#cantonsynchronizernodeservice "Direct link to CantonSynchronizerNodeService")

CantonSynchronizerNodeService is the Schema for the CantonSynchronizerNodeServices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `CantonSynchronizerNodeService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[CantonSynchronizerNodeServiceSpec](./index.md#cantonsynchronizernodeservicespec)* |  |

#### CantonSynchronizerNodeServiceConfig[​](./index.md#cantonsynchronizernodeserviceconfig "Direct link to CantonSynchronizerNodeServiceConfig")

*Appears in:*

- [CantonSynchronizerNodeServiceSpec](./index.md#cantonsynchronizernodeservicespec)

| Field | Description |
| --- | --- |
| `network` *[NetworkReference](./index.md#networkreference)* |  |
| `kms` *[KMSConfig](./index.md#kmsconfig)* |  |
| `encryptionKeys` *[RSAKeyPair](./index.md#rsakeypair)* |  |

#### CantonSynchronizerNodeServiceSpec[​](./index.md#cantonsynchronizernodeservicespec "Direct link to CantonSynchronizerNodeServiceSpec")

CantonSynchronizerNodeServiceSpec defines the desired state of CantonSynchronizerNodeService

*Appears in:*

- [CantonSynchronizerNodeService](./index.md#cantonsynchronizernodeservice)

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
| `config` *[CantonSynchronizerNodeServiceConfig](./index.md#cantonsynchronizernodeserviceconfig)* |  |

#### CantonValidatorNetwork[​](./index.md#cantonvalidatornetwork "Direct link to CantonValidatorNetwork")

CantonValidatorNetwork is the Schema for the CantonValidatorNetworks API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `CantonValidatorNetwork` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[CantonValidatorNetworkSpec](./index.md#cantonvalidatornetworkspec)* |  |

#### CantonValidatorNetworkConfig[​](./index.md#cantonvalidatornetworkconfig "Direct link to CantonValidatorNetworkConfig")

*Appears in:*

- [CantonValidatorNetworkSpec](./index.md#cantonvalidatornetworkspec)

| Field | Description |
| --- | --- |
| `type` *[ValidatorNetworkType](./index.md#validatornetworktype)* |  |
| `global` *[CantonGlobalSynchronizerConfig](./index.md#cantonglobalsynchronizerconfig)* |  |
| `sandbox` *[CantonSandboxSynchronizerConfig](./index.md#cantonsandboxsynchronizerconfig)* |  |

#### CantonValidatorNetworkSpec[​](./index.md#cantonvalidatornetworkspec "Direct link to CantonValidatorNetworkSpec")

CantonValidatorNetworkSpec defines the desired state of CantonValidatorNetwork

*Appears in:*

- [CantonValidatorNetwork](./index.md#cantonvalidatornetwork)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `networkId` *string* | global network ID |
| `networkMemberId` *string* |  |
| `initConfig` *[FileSetRef](./index.md#filesetref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `config` *[CantonValidatorNetworkConfig](./index.md#cantonvalidatornetworkconfig)* |  |

#### CelestiaNetworkConfig[​](./index.md#celestianetworkconfig "Direct link to CelestiaNetworkConfig")

*Appears in:*

- [DANetworkConfig](./index.md#danetworkconfig)

| Field | Description |
| --- | --- |
| `type` *string* |  |
| `public` *[PublicNetworkConfig](./index.md#publicnetworkconfig)* |  |
| `custom` *[CustomNetworkConfig](./index.md#customnetworkconfig)* |  |
| `fundedAccounts` *string array* |  |

#### CelestiaNodeRuntime[​](./index.md#celestianoderuntime "Direct link to CelestiaNodeRuntime")

CelestiaNodeRuntime is the Schema for the celestianoderuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `CelestiaNodeRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[CelestiaNodeRuntimeSpec](./index.md#celestianoderuntimespec)* | spec defines the desired state of CelestiaNodeRuntime |

#### CelestiaNodeRuntimeConfig[​](./index.md#celestianoderuntimeconfig "Direct link to CelestiaNodeRuntimeConfig")

*Appears in:*

- [CelestiaNodeRuntimeSpec](./index.md#celestianoderuntimespec)

#### CelestiaNodeRuntimeSpec[​](./index.md#celestianoderuntimespec "Direct link to CelestiaNodeRuntimeSpec")

CelestiaNodeRuntimeSpec defines the desired state of CelestiaNodeRuntime

*Appears in:*

- [CelestiaNodeRuntime](./index.md#celestianoderuntime)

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
| `config` *[CelestiaNodeRuntimeConfig](./index.md#celestianoderuntimeconfig)* |  |

#### CelestiaNodeService[​](./index.md#celestianodeservice "Direct link to CelestiaNodeService")

CelestiaNodeService is the Schema for the celestianodeservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `CelestiaNodeService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[CelestiaNodeServiceSpec](./index.md#celestianodeservicespec)* | spec defines the desired state of CelestiaNodeService |

#### CelestiaNodeServiceConfig[​](./index.md#celestianodeserviceconfig "Direct link to CelestiaNodeServiceConfig")

*Appears in:*

- [CelestiaNodeServiceSpec](./index.md#celestianodeservicespec)

| Field | Description |
| --- | --- |
| `network` *[NetworkReference](./index.md#networkreference)* |  |
| `type` *string* |  |
| `nodeKey` *[Credentials](./index.md#credentials)* |  |
| `seed` *[Credentials](./index.md#credentials)* |  |

#### CelestiaNodeServiceSpec[​](./index.md#celestianodeservicespec "Direct link to CelestiaNodeServiceSpec")

CelestiaNodeServiceSpec defines the desired state of CelestiaNodeService

*Appears in:*

- [CelestiaNodeService](./index.md#celestianodeservice)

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
| `config` *[CelestiaNodeServiceConfig](./index.md#celestianodeserviceconfig)* |  |

#### Connection[​](./index.md#connection-1 "Direct link to Connection")

*Appears in:*

- [Status](./index.md#status)

| Field | Description |
| --- | --- |
| `type` *string* |  |
| `value` *string* |  |

#### ConsensusRole[​](./index.md#consensusrole "Direct link to ConsensusRole")

*Underlying type:* `FFEnum`

*Appears in:*

- [SidecarAgentStatusReport](./index.md#sidecaragentstatusreport)

#### CustomL2Config[​](./index.md#customl2config "Direct link to CustomL2Config")

*Appears in:*

- [OPStackL2NetworkConfig](./index.md#opstackl2networkconfig)

| Field | Description |
| --- | --- |
| `daConfig` *[DataAvailabilityConfig](./index.md#dataavailabilityconfig)* | other config needed |
| `gameFactoryAddress` *string* |  |

#### CustomNetworkConfig[​](./index.md#customnetworkconfig "Direct link to CustomNetworkConfig")

*Appears in:*

- [CelestiaNetworkConfig](./index.md#celestianetworkconfig)

| Field | Description |
| --- | --- |
| `network` *string* |  |

#### DANetwork[​](./index.md#danetwork "Direct link to DANetwork")

DANetwork is the Schema for the danetworks API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `DANetwork` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[DANetworkSpec](./index.md#danetworkspec)* | spec defines the desired state of DANetwork |

#### DANetworkConfig[​](./index.md#danetworkconfig "Direct link to DANetworkConfig")

*Appears in:*

- [DANetworkSpec](./index.md#danetworkspec)

| Field | Description |
| --- | --- |
| `type` *string* |  |
| `celestia` *[CelestiaNetworkConfig](./index.md#celestianetworkconfig)* |  |

#### DANetworkSpec[​](./index.md#danetworkspec "Direct link to DANetworkSpec")

DANetworkSpec defines the desired state of DANetwork

*Appears in:*

- [DANetwork](./index.md#danetwork)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `networkId` *string* | global network ID |
| `networkMemberId` *string* |  |
| `initConfig` *[FileSetRef](./index.md#filesetref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `config` *[DANetworkConfig](./index.md#danetworkconfig)* |  |

#### DataAvailabilityConfig[​](./index.md#dataavailabilityconfig "Direct link to DataAvailabilityConfig")

*Appears in:*

- [CustomL2Config](./index.md#customl2config)

| Field | Description |
| --- | --- |
| `type` *string* |  |
| `offChain` *[OffChainDataAvailabilityConfig](./index.md#offchaindataavailabilityconfig)* |  |

#### DatabaseEngine[​](./index.md#databaseengine "Direct link to DatabaseEngine")

*Underlying type:* `string`

Defines the database engine for geth based providers

*Appears in:*

- [GethPrysm](./index.md#gethprysm)
- [NetworkConfig](./index.md#networkconfig)

#### EIPBlockMap[​](./index.md#eipblockmap "Direct link to EIPBlockMap")

*Underlying type:* `object`

*Appears in:*

- [BesuBootstrapConfig](./index.md#besubootstrapconfig)

#### EVMGatewayRuntime[​](./index.md#evmgatewayruntime "Direct link to EVMGatewayRuntime")

EVMGatewayRuntime is the Schema for the evmgatewayruntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `EVMGatewayRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[EVMGatewayRuntimeSpec](./index.md#evmgatewayruntimespec)* |  |

#### EVMGatewayRuntimeConfig[​](./index.md#evmgatewayruntimeconfig "Direct link to EVMGatewayRuntimeConfig")

*Appears in:*

- [EVMGatewayRuntimeSpec](./index.md#evmgatewayruntimespec)

#### EVMGatewayRuntimeSpec[​](./index.md#evmgatewayruntimespec "Direct link to EVMGatewayRuntimeSpec")

EVMGatewayRuntimeSpec defines the desired state of EVMGatewayRuntime

*Appears in:*

- [EVMGatewayRuntime](./index.md#evmgatewayruntime)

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
| `config` *[EVMGatewayRuntimeConfig](./index.md#evmgatewayruntimeconfig)* |  |

#### EVMGatewayService[​](./index.md#evmgatewayservice "Direct link to EVMGatewayService")

EVMGatewayService is the Schema for the evmgatewayservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `EVMGatewayService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[EVMGatewayServiceSpec](./index.md#evmgatewayservicespec)* |  |

#### EVMGatewayServiceConfig[​](./index.md#evmgatewayserviceconfig "Direct link to EVMGatewayServiceConfig")

*Appears in:*

- [EVMGatewayServiceSpec](./index.md#evmgatewayservicespec)

| Field | Description |
| --- | --- |
| `network` *[NetworkReference](./index.md#networkreference)* | The name of a specific network to instead of a specific RPC endpoint or EVM gateway |
| `sourceStackId` *string* | SourceStackID, when set, restricts backend discovery to nodes owned by |
| the named stack. Empty means "same stack as the gateway runtime" - the |  |
| chain-infra default. BAF-style consumer gateways set this to the stack |  |
| ID of the network they are firewalling. |  |
| `fineGrainedPermissions` *boolean* |  |
| `decodeRawTransactions` *boolean* | DecodeRawTransactions only turned on when fine grained permissions are enabled |
| `maxBatchSize` *integer* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `fallback` *[FallbackConfig](./index.md#fallbackconfig) array* |  |
| `disableCircuitBreaker` *boolean* |  |

#### EVMGatewayServiceSpec[​](./index.md#evmgatewayservicespec "Direct link to EVMGatewayServiceSpec")

EVMGatewayServiceSpec defines the desired state of EVMGatewayService

*Appears in:*

- [EVMGatewayService](./index.md#evmgatewayservice)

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
| `config` *[EVMGatewayServiceConfig](./index.md#evmgatewayserviceconfig)* |  |

#### EndpointL1Endpoints[​](./index.md#endpointl1endpoints "Direct link to EndpointL1Endpoints")

*Appears in:*

- [L1EndpointsConfig](./index.md#l1endpointsconfig)

| Field | Description |
| --- | --- |
| `execution` *string* |  |
| `auth` *[Credentials](./index.md#credentials)* |  |
| `beacon` *string* |  |
| `beaconAuth` *[Credentials](./index.md#credentials)* |  |

#### ErigonNodeRuntime[​](./index.md#erigonnoderuntime "Direct link to ErigonNodeRuntime")

ErigonNodeRuntime is the Schema for the erigonnoderuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `ErigonNodeRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[ErigonNodeRuntimeSpec](./index.md#erigonnoderuntimespec)* |  |

#### ErigonNodeRuntimeConfig[​](./index.md#erigonnoderuntimeconfig "Direct link to ErigonNodeRuntimeConfig")

*Appears in:*

- [ErigonNodeRuntimeSpec](./index.md#erigonnoderuntimespec)

#### ErigonNodeRuntimeSpec[​](./index.md#erigonnoderuntimespec "Direct link to ErigonNodeRuntimeSpec")

ErigonNodeRuntimeSpec defines the desired state of ErigonNodeRuntime

*Appears in:*

- [ErigonNodeRuntime](./index.md#erigonnoderuntime)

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
| `config` *[ErigonNodeRuntimeConfig](./index.md#erigonnoderuntimeconfig)* |  |

#### ErigonNodeService[​](./index.md#erigonnodeservice "Direct link to ErigonNodeService")

ErigonNodeService is the Schema for the erigonnodeservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `ErigonNodeService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[ErigonNodeServiceSpec](./index.md#erigonnodeservicespec)* |  |

#### ErigonNodeServiceConfig[​](./index.md#erigonnodeserviceconfig "Direct link to ErigonNodeServiceConfig")

*Appears in:*

- [ErigonNodeServiceSpec](./index.md#erigonnodeservicespec)

| Field | Description |
| --- | --- |
| `routable` *boolean* | Routable determines if the node should be included as a backend in a gateway. |
| Defaults to true if not set. |  |
| `network` *[NetworkReference](./index.md#networkreference)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* | deprecated: use runtime log level instead |
| `nodeKey` *[Credentials](./index.md#credentials)* |  |
| `blobArchive` *boolean* |  |
| `enableCheckpointSync` *boolean* |  |
| `checkpointSyncURLs` *string array* |  |
| `torrentDownloadRate` *string* |  |
| `torrentUploadRate` *string* |  |
| `disableSnapshotMADV` *boolean* |  |
| `maxPeers` *integer* |  |
| `pruneMode` *string* |  |
| `goHeapMemLimit` *integer* | GoHeapMemLimit is the soft limit of the Go heap memory in GiB, triggering GC when the heap memory usage exceeds this limit. By default, it scales with size based on the network in-use. |
| `goGCPercent` *integer* | GoGCPercent is the whole integerpercentage of the heap memory growth that triggers GC. By default, it scales with size based, getting less aggressive as the size increases. |
| `apisEnabled` *string array* |  |
| `consensusClient` *string* |  |

#### ErigonNodeServiceSpec[​](./index.md#erigonnodeservicespec "Direct link to ErigonNodeServiceSpec")

ErigonNodeServiceSpec defines the desired state of ErigonNodeService

*Appears in:*

- [ErigonNodeService](./index.md#erigonnodeservice)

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
| `config` *[ErigonNodeServiceConfig](./index.md#erigonnodeserviceconfig)* |  |

#### EthereumPOSNetwork[​](./index.md#ethereumposnetwork "Direct link to EthereumPOSNetwork")

EthereumPOSNetwork is the Schema for the ethereumposnetworks API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `EthereumPOSNetwork` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[EthereumPOSNetworkSpec](./index.md#ethereumposnetworkspec)* |  |

#### EthereumPOSNetworkChain[​](./index.md#ethereumposnetworkchain "Direct link to EthereumPOSNetworkChain")

*Underlying type:* `string`

we don't kubebuilder enum this because we want to allow for new chains to be added later

*Appears in:*

- [EthereumPOSNetworkConfig](./index.md#ethereumposnetworkconfig)

#### EthereumPOSNetworkConfig[​](./index.md#ethereumposnetworkconfig "Direct link to EthereumPOSNetworkConfig")

*Appears in:*

- [EthereumPOSNetworkSpec](./index.md#ethereumposnetworkspec)

| Field | Description |
| --- | --- |
| `chain` *[EthereumPOSNetworkChain](./index.md#ethereumposnetworkchain)* |  |
| `checkpointSyncURL` *string* |  |

#### EthereumPOSNetworkSpec[​](./index.md#ethereumposnetworkspec "Direct link to EthereumPOSNetworkSpec")

EthereumPOSNetworkSpec defines the desired state of EthereumPOSNetwork

*Appears in:*

- [EthereumPOSNetwork](./index.md#ethereumposnetwork)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `networkId` *string* | global network ID |
| `networkMemberId` *string* |  |
| `initConfig` *[FileSetRef](./index.md#filesetref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `config` *[EthereumPOSNetworkConfig](./index.md#ethereumposnetworkconfig)* |  |

#### ExternalAddress[​](./index.md#externaladdress "Direct link to ExternalAddress")

*Appears in:*

- [ExternalSubset](./index.md#externalsubset)

| Field | Description |
| --- | --- |
| `hostname` *string* |  |
| `nodeId` *string* |  |

#### ExternalEndpoints[​](./index.md#externalendpoints "Direct link to ExternalEndpoints")

*Appears in:*

- [ExternalNetworkSpec](./index.md#externalnetworkspec)

| Field | Description |
| --- | --- |
| `subsets` *[ExternalSubset](./index.md#externalsubset) array* |  |

#### ExternalNetwork[​](./index.md#externalnetwork "Direct link to ExternalNetwork")

ExternalNetwork is the Schema for the externalnetworks API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `ExternalNetwork` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[ExternalNetworkSpec](./index.md#externalnetworkspec)* |  |

#### ExternalNetworkSpec[​](./index.md#externalnetworkspec "Direct link to ExternalNetworkSpec")

ExternalNetworkSpec defines the desired state of ExternalNetwork

*Appears in:*

- [ExternalNetwork](./index.md#externalnetwork)

| Field | Description |
| --- | --- |
| `chainId` *integer* |  |
| `endpoints` *[ExternalEndpoints](./index.md#externalendpoints)* |  |
| `secret` *[LocalObjectReference](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#localobjectreference-v1-core)* |  |
| `frontends` *[Frontend](./index.md#frontend) array* |  |

#### ExternalPort[​](./index.md#externalport "Direct link to ExternalPort")

*Appears in:*

- [ExternalSubset](./index.md#externalsubset)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `port` *integer* |  |

#### ExternalSubset[​](./index.md#externalsubset "Direct link to ExternalSubset")

*Appears in:*

- [ExternalEndpoints](./index.md#externalendpoints)

| Field | Description |
| --- | --- |
| `addresses` *[ExternalAddress](./index.md#externaladdress) array* |  |
| `ports` *[ExternalPort](./index.md#externalport) array* |  |

#### FallbackConfig[​](./index.md#fallbackconfig "Direct link to FallbackConfig")

*Appears in:*

- [BitcoinGatewayServiceConfig](./index.md#bitcoingatewayserviceconfig)
- [CommonGatewayConfig](./index.md#commongatewayconfig)
- [EVMGatewayServiceConfig](./index.md#evmgatewayserviceconfig)
- [NodeGatewaySpec](./index.md#nodegatewayspec)
- [StellarGatewayServiceConfig](./index.md#stellargatewayserviceconfig)

| Field | Description |
| --- | --- |
| `frontend` *string* |  |
| `hostname` *string* |  |
| `port` *integer* |  |
| `idleTimeout` *integer* |  |
| `maxIdleConns` *integer* |  |
| `maxConns` *integer* |  |
| `requestTimeoutSeconds` *integer* |  |
| `chainId` *string* |  |
| `tlsEnabled` *boolean* |  |
| `path` *string* |  |
| `enableErrorSanitization` *boolean* |  |

#### Fields[​](./index.md#fields-1 "Direct link to Fields")

*Appears in:*

- [JSON](./index.md#json)

| Field | Description |
| --- | --- |
| `file` *string* |  |
| `func` *string* |  |
| `level` *string* |  |
| `message` *string* |  |
| `timestamp` *string* |  |

#### Filters[​](./index.md#filters "Direct link to Filters")

*Underlying type:* `string array`

List of patterns to match the metrics name

*Appears in:*

- [Overrides](./index.md#overrides)

#### Frontend[​](./index.md#frontend "Direct link to Frontend")

*Appears in:*

- [ExternalNetworkSpec](./index.md#externalnetworkspec)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `port` *integer* |  |
| `protocol` *string* |  |
| `transport` *string* |  |
| `requestURIPassthrough` *boolean* |  |
| `stickyMethodsEnabled` *boolean* |  |
| `backendPath` *string* |  |
| `servicePort` *string* |  |

#### GenericOPNodeServiceConfig[​](./index.md#genericopnodeserviceconfig "Direct link to GenericOPNodeServiceConfig")

*Appears in:*

- [OPGethNodeServiceSpec](./index.md#opgethnodeservicespec)
- [OPRethNodeServiceSpec](./index.md#oprethnodeservicespec)
- [OPSequencerNodeServiceConfig](./index.md#opsequencernodeserviceconfig)

| Field | Description |
| --- | --- |
| `routable` *boolean* | Routable determines if the node should be included as a backend in a gateway. |
| Defaults to true if not set. |  |
| `network` *[NetworkReference](./index.md#networkreference)* |  |
| `syncMode` *string* |  |
| `l1Endpoints` *[L1EndpointsConfig](./index.md#l1endpointsconfig)* |  |
| `bootnodes` *string* |  |
| `apisEnabled` *string array* |  |

#### GenericRethConfig[​](./index.md#genericrethconfig "Direct link to GenericRethConfig")

*Appears in:*

- [ArcNodeServiceConfig](./index.md#arcnodeserviceconfig)
- [RethNodeServiceConfig](./index.md#rethnodeserviceconfig)
- [TempoNodeServiceConfig](./index.md#temponodeserviceconfig)

| Field | Description |
| --- | --- |
| `syncMode` *string* |  |
| `pruneBlockInterval` *integer* |  |
| `pruneDistance` *integer* |  |
| `rpcMethods` *string array* |  |
| `maxPeers` *integer* |  |

#### GethConfig[​](./index.md#gethconfig "Direct link to GethConfig")

*Appears in:*

- [GethPrysm](./index.md#gethprysm)

| Field | Description |
| --- | --- |
| `chain` *string* | Chain is the target ethereum chain (i.e. goerli, mainnet) |
| `syncMode` *string* | SyncMode is the blockchain sync mode |
| `gcMode` *string* | GCMode is the Blockchain garbage collection mode |
| `apisEnabled` *string array* | APIsEnabled is the list of enabled geth API's |
| `targetGasLimit` *integer* | TargetGasLimit is the maximum amount of gas that can be spent in a transaction |

#### GethPrysm[​](./index.md#gethprysm "Direct link to GethPrysm")

*Appears in:*

- [NetworkSpec](./index.md#networkspec)
- [NodeSpec](./index.md#nodespec)

| Field | Description |
| --- | --- |
| `chain` *string* | Chain is the target ethereum chain (i.e. goerli, mainnet) |
| `syncMode` *string* | SyncMode is the blockchain sync mode |
| `gcMode` *string* | GCMode is the Blockchain garbage collection mode |
| `apisEnabled` *string array* | APIsEnabled is the list of enabled geth API's |
| `targetGasLimit` *integer* | TargetGasLimit is the maximum amount of gas that can be spent in a transaction |
| `stateScheme` *[StateScheme](./index.md#statescheme)* | State scheme for geth |
| `dbEngine` *[DatabaseEngine](./index.md#databaseengine)* | Database engine for geth |
| `beaconAPIUrl` *string array* | BeaconAPIUrl is the list of beacon node URL's |

#### GlobalType[​](./index.md#globaltype "Direct link to GlobalType")

*Underlying type:* `string`

*Appears in:*

- [CantonGlobalSynchronizerConfig](./index.md#cantonglobalsynchronizerconfig)

#### GnosisNetwork[​](./index.md#gnosisnetwork "Direct link to GnosisNetwork")

GnosisNetwork is the Schema for the gnosisnetworks API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `GnosisNetwork` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[GnosisNetworkSpec](./index.md#gnosisnetworkspec)* |  |

#### GnosisNetworkConfig[​](./index.md#gnosisnetworkconfig "Direct link to GnosisNetworkConfig")

*Appears in:*

- [GnosisNetworkSpec](./index.md#gnosisnetworkspec)

| Field | Description |
| --- | --- |
| `chain` *string* |  |

#### GnosisNetworkSpec[​](./index.md#gnosisnetworkspec "Direct link to GnosisNetworkSpec")

GnosisNetworkSpec defines the desired state of GnosisNetwork

*Appears in:*

- [GnosisNetwork](./index.md#gnosisnetwork)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `networkId` *string* | global network ID |
| `networkMemberId` *string* |  |
| `initConfig` *[FileSetRef](./index.md#filesetref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `config` *[GnosisNetworkConfig](./index.md#gnosisnetworkconfig)* |  |

#### HealthyNode[​](./index.md#healthynode-1 "Direct link to HealthyNode")

*Appears in:*

- [NodeBankInfo](./index.md#nodebankinfo)

| Field | Description |
| --- | --- |
| `ip` *string* |  |
| `nodeId` *string* |  |
| `port` *integer* |  |
| `ws-port` *integer* |  |
| `hostName` *string* |  |
| `path` *string* |  |

#### HeimdallConfigfile[​](./index.md#heimdallconfigfile "Direct link to HeimdallConfigfile")

*Appears in:*

- [BorHeimdall](./index.md#borheimdall)

| Field | Description |
| --- | --- |
| `ethRPCUrl` *string* | EthRPCUrl is the RPC endpoint for the ethereum chain |
| `borRPCUrl` *string* | BorRPCUrl is the RPC endpoint for the bor chain |
| `heimdallRestServer` *string* | HeimdallRestServer is the Heimdall REST server endpoint |

#### HostItem[​](./index.md#hostitem-1 "Direct link to HostItem")

*Appears in:*

- [Ingress](./index.md#ingress)

| Field | Description |
| --- | --- |
| `host` *string* |  |

#### IBFT2Config[​](./index.md#ibft2config "Direct link to IBFT2Config")

*Appears in:*

- [BesuBootstrapConfig](./index.md#besubootstrapconfig)

| Field | Description |
| --- | --- |
| `enabled` *boolean* |  |
| `blockperiodseconds` *integer* | BlockPeriodSeconds is the minimum block period interval in seconds |
| `epochlength` *integer* | EpochLength is the number of blocks that should pass before pending validator votes are reset. |
| `requesttimeoutseconds` *integer* | RequestTimeoutSeconds is the timeout for each consensus round before a round change, in seconds |
| `blockreward` *string* | Block reward in Wei. If the chain is non-free-gas this field specifies how much native currency to award the block producer (or designated mining beneficiary) |
| `miningbeneficiary` *string* | The mining beneficary to award block production rewards to. If not set Besu gives the block reward to the validator who produced the block |

#### IBFTConfig[​](./index.md#ibftconfig "Direct link to IBFTConfig")

*Appears in:*

- [BesuBootstrapConfig](./index.md#besubootstrapconfig)

| Field | Description |
| --- | --- |
| `enabled` *boolean* |  |

#### IPFS[​](./index.md#ipfs "Direct link to IPFS")

*Appears in:*

- [NodeSpec](./index.md#nodespec)

| Field | Description |
| --- | --- |
| `storageMax` *string* | The soft limit of storage provided to IPFS |
| `gcPeriod` *string* | Time in hours after which IPFS should start garbage collection |
| `gcLimit` *integer* | Percentage of storage when IPFS should start garbage collection |
| `profile` *[Profile](./index.md#profile)* | Profile are predefined config settings for IPFS |
| `p2pHostname` *string* | P2P Hostname to add in config |
| `bootstrap` *string* | List of Bootstrap node multiAddr to connect |

#### IPFSNetConfig[​](./index.md#ipfsnetconfig "Direct link to IPFSNetConfig")

*Appears in:*

- [IPFSNetworkSpec](./index.md#ipfsnetworkspec)

| Field | Description |
| --- | --- |
| `swarmKey` *string* | Deprecated |
| `swarmKeyConfig` *[Credentials](./index.md#credentials)* | contains ref to SwarmKey credset |

#### IPFSNetwork[​](./index.md#ipfsnetwork "Direct link to IPFSNetwork")

IPFSNetwork is the Schema for the ipfsnetworks API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `IPFSNetwork` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[IPFSNetworkSpec](./index.md#ipfsnetworkspec)* |  |

#### IPFSNetworkConfig[​](./index.md#ipfsnetworkconfig "Direct link to IPFSNetworkConfig")

*Appears in:*

- [NetworkSpec](./index.md#networkspec)

| Field | Description |
| --- | --- |
| `profile` *[Profile](./index.md#profile)* | Profile is the predefined config settings for IPFS |
| `swarmKeyRef` *[SecretKeySelector](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#secretkeyselector-v1-core)* | Reference to Swarm Key secret for the nodes in a Private IPFS Network |

#### IPFSNetworkSpec[​](./index.md#ipfsnetworkspec "Direct link to IPFSNetworkSpec")

IPFSNetworkSpec defines the desired state of IPFSNetwork

*Appears in:*

- [IPFSNetwork](./index.md#ipfsnetwork)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `networkId` *string* | global network ID |
| `networkMemberId` *string* |  |
| `initConfig` *[FileSetRef](./index.md#filesetref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `config` *[IPFSNetConfig](./index.md#ipfsnetconfig)* |  |

#### IPFSNodeRuntime[​](./index.md#ipfsnoderuntime "Direct link to IPFSNodeRuntime")

IPFSNodeRuntime is the Schema for the ipfsnoderuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `IPFSNodeRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[IPFSNodeRuntimeSpec](./index.md#ipfsnoderuntimespec)* |  |

#### IPFSNodeRuntimeConfig[​](./index.md#ipfsnoderuntimeconfig "Direct link to IPFSNodeRuntimeConfig")

*Appears in:*

- [IPFSNodeRuntimeSpec](./index.md#ipfsnoderuntimespec)

| Field | Description |
| --- | --- |
| `storage` *[NodeRuntimeStorageConfig](./index.md#noderuntimestorageconfig)* | deprecated |

#### IPFSNodeRuntimeSpec[​](./index.md#ipfsnoderuntimespec "Direct link to IPFSNodeRuntimeSpec")

IPFSNodeRuntimeSpec defines the desired state of IPFSNodeRuntime

*Appears in:*

- [IPFSNodeRuntime](./index.md#ipfsnoderuntime)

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
| `config` *[IPFSNodeRuntimeConfig](./index.md#ipfsnoderuntimeconfig)* |  |

#### IPFSNodeService[​](./index.md#ipfsnodeservice "Direct link to IPFSNodeService")

IPFSNodeService is the Schema for the ipfsnodeservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `IPFSNodeService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[IPFSNodeServiceSpec](./index.md#ipfsnodeservicespec)* |  |

#### IPFSNodeServiceConfig[​](./index.md#ipfsnodeserviceconfig "Direct link to IPFSNodeServiceConfig")

*Appears in:*

- [IPFSNodeServiceSpec](./index.md#ipfsnodeservicespec)

| Field | Description |
| --- | --- |
| `network` *[NetworkReference](./index.md#networkreference)* |  |
| `mode` *[NetNodeMode](./index.md#netnodemode)* |  |
| `profile` *[Profile](./index.md#profile)* |  |
| `gcPeriod` *string* |  |
| `gcLimit` *integer* |  |
| `storage` *[NetNodeStorageConfig](./index.md#netnodestorageconfig)* | deprecated |

#### IPFSNodeServiceSpec[​](./index.md#ipfsnodeservicespec "Direct link to IPFSNodeServiceSpec")

IPFSNodeServiceSpec defines the desired state of IPFSNodeService

*Appears in:*

- [IPFSNodeService](./index.md#ipfsnodeservice)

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
| `config` *[IPFSNodeServiceConfig](./index.md#ipfsnodeserviceconfig)* |  |

#### IPFSTuningConfig[​](./index.md#ipfstuningconfig "Direct link to IPFSTuningConfig")

*Appears in:*

- [IPFS](./index.md#ipfs)

| Field | Description |
| --- | --- |
| `storageMax` *string* | The soft limit of storage provided to IPFS |
| `gcPeriod` *string* | Time in hours after which IPFS should start garbage collection |
| `gcLimit` *integer* | Percentage of storage when IPFS should start garbage collection |

#### IndexerRPCClient[​](./index.md#indexerrpcclient "Direct link to IndexerRPCClient")

*Appears in:*

- [BlockIndexerServiceConfig](./index.md#blockindexerserviceconfig)

| Field | Description |
| --- | --- |
| `url` *string* | The JSON/RPC endpoint URL, assumed to be both an HTTP *and* WS endpoint unless it includes port 8545 or if WebsocketURL is also provided |
| `websocketURL` *string* | The JSON/RPC websocket URL |
| `auth` *[Credentials](./index.md#credentials)* |  |
| `throttle` *[FFRestyThrottle](./index.md#ffrestythrottle)* |  |

#### JSON[​](./index.md#json-1 "Direct link to JSON")

*Appears in:*

- [Log](./index.md#log)

| Field | Description |
| --- | --- |
| `enabled` *boolean* |  |
| `fields` *[Fields](./index.md#fields)* |  |

#### JWKSet[​](./index.md#jwkset "Direct link to JWKSet")

JWKSet is the Schema for the jwksets API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `JWKSet` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[JWKSetSpec](./index.md#jwksetspec)* |  |

#### JWKSetSpec[​](./index.md#jwksetspec "Direct link to JWKSetSpec")

JWKSetSpec defines the desired state of JWKSet

*Appears in:*

- [JWKSet](./index.md#jwkset)

| Field | Description |
| --- | --- |
| `url` *string* |  |
| `secret` *[LocalObjectReference](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#localobjectreference-v1-core)* |  |

#### KMSConfig[​](./index.md#kmsconfig "Direct link to KMSConfig")

*Appears in:*

- [CantonParticipantNodeServiceConfig](./index.md#cantonparticipantnodeserviceconfig)
- [CantonSuperValidatorNodeServiceConfig](./index.md#cantonsupervalidatornodeserviceconfig)
- [CantonSynchronizerNodeServiceConfig](./index.md#cantonsynchronizernodeserviceconfig)

| Field | Description |
| --- | --- |
| `keyManager` *[ServiceReference](./index.md#servicereference)* |  |
| `wallet` *string* |  |
| `folder` *string* |  |
| `keySpec` *string* |  |

#### L1EndpointsConfig[​](./index.md#l1endpointsconfig "Direct link to L1EndpointsConfig")

*Appears in:*

- [GenericOPNodeServiceConfig](./index.md#genericopnodeserviceconfig)
- [OPRethNodeServiceConfig](./index.md#oprethnodeserviceconfig)

| Field | Description |
| --- | --- |
| `type` *string* |  |
| `local` *[LocalL1Endpoints](./index.md#locall1endpoints)* |  |
| `endpoint` *[EndpointL1Endpoints](./index.md#endpointl1endpoints)* |  |

#### LighthouseClientConfig[​](./index.md#lighthouseclientconfig "Direct link to LighthouseClientConfig")

LightHouseClientConfig is the configuration for the Lighthouse beacon client

For now, Lighthouse is just a configuration option on the service for execution clients (i.e. NethermindService), because it's reusable across execution clients.

*Appears in:*

- [NethermindNodeServiceConfig](./index.md#nethermindnodeserviceconfig)

| Field | Description |
| --- | --- |
| `checkpointSyncURL` *string* |  |

#### LocalL1Endpoints[​](./index.md#locall1endpoints "Direct link to LocalL1Endpoints")

*Appears in:*

- [L1EndpointsConfig](./index.md#l1endpointsconfig)

| Field | Description |
| --- | --- |
| `node` *[ServiceReference](./index.md#servicereference)* |  |

#### LocalLedgerEndpoint[​](./index.md#localledgerendpoint "Direct link to LocalLedgerEndpoint")

LocalLedgerEndpoint defines the configuration for local endpoints.

*Appears in:*

- [BaseLedgerEndpoint](./index.md#baseledgerendpoint)

| Field | Description |
| --- | --- |
| `node` *[ServiceReference](./index.md#servicereference)* | NodeName specifies the name of the local node. |
| `gateway` *[ServiceReference](./index.md#servicereference)* |  |

#### LogLevel[​](./index.md#loglevel-1 "Direct link to LogLevel")

*Underlying type:* `string`

*Appears in:*

- [Log](./index.md#log)
- [NodeGatewaySpec](./index.md#nodegatewayspec)

#### Migration[​](./index.md#migration "Direct link to Migration")

*Appears in:*

- [CantonSandboxSynchronizerConfig](./index.md#cantonsandboxsynchronizerconfig)

| Field | Description |
| --- | --- |
| `timestamp` *integer* |  |
| `id` *integer* |  |

#### NetNodeMode[​](./index.md#netnodemode "Direct link to NetNodeMode")

*Underlying type:* `string`

NodeMode defines the available node modes

*Appears in:*

- [BesuNodeServiceConfig](./index.md#besunodeserviceconfig)
- [BitcoinNodeServiceConfig](./index.md#bitcoinnodeserviceconfig)
- [IPFSNodeServiceConfig](./index.md#ipfsnodeserviceconfig)
- [NodeSpec](./index.md#nodespec)
- [StellarHorizonNodeServiceConfig](./index.md#stellarhorizonnodeserviceconfig)
- [StellarRPCNodeServiceConfig](./index.md#stellarrpcnodeserviceconfig)

#### NetNodeStorageConfig[​](./index.md#netnodestorageconfig "Direct link to NetNodeStorageConfig")

*Appears in:*

- [BesuNodeServiceConfig](./index.md#besunodeserviceconfig)
- [IPFSNodeServiceConfig](./index.md#ipfsnodeserviceconfig)

| Field | Description |
| --- | --- |
| `size` *string* | Storage size in the format of Kubernetes quantities (e.g. 10Gi). Default is 10Gi,pattern=^([+-]?[0-9.]+)([eEinumkKMGTP]*[-+]?[0-9]*)$ |

#### NethermindNodeRuntime[​](./index.md#nethermindnoderuntime "Direct link to NethermindNodeRuntime")

NethermindNodeRuntime is the Schema for the nethermindnoderuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `NethermindNodeRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[NethermindNodeRuntimeSpec](./index.md#nethermindnoderuntimespec)* |  |

#### NethermindNodeRuntimeConfig[​](./index.md#nethermindnoderuntimeconfig "Direct link to NethermindNodeRuntimeConfig")

*Appears in:*

- [NethermindNodeRuntimeSpec](./index.md#nethermindnoderuntimespec)

#### NethermindNodeRuntimeSpec[​](./index.md#nethermindnoderuntimespec "Direct link to NethermindNodeRuntimeSpec")

NethermindNodeRuntimeSpec defines the desired state of NethermindNodeRuntime

*Appears in:*

- [NethermindNodeRuntime](./index.md#nethermindnoderuntime)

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
| `config` *[NethermindNodeRuntimeConfig](./index.md#nethermindnoderuntimeconfig)* |  |

#### NethermindNodeService[​](./index.md#nethermindnodeservice "Direct link to NethermindNodeService")

NethermindNodeService is the Schema for the nethermindnodeservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `NethermindNodeService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[NethermindNodeServiceSpec](./index.md#nethermindnodeservicespec)* |  |

#### NethermindNodeServiceConfig[​](./index.md#nethermindnodeserviceconfig "Direct link to NethermindNodeServiceConfig")

*Appears in:*

- [NethermindNodeServiceSpec](./index.md#nethermindnodeservicespec)

| Field | Description |
| --- | --- |
| `routable` *boolean* | Routable determines if the node should be included as a backend in a gateway. |
| Defaults to true if not set. |  |
| `network` *[NetworkReference](./index.md#networkreference)* | Gnosis network |
| `lighthouse` *[LighthouseClientConfig](./index.md#lighthouseclientconfig)* |  |
| `opNode` *[OPNodeClientConfig](./index.md#opnodeclientconfig)* |  |
| `bootnodes` *string* |  |

#### NethermindNodeServiceSpec[​](./index.md#nethermindnodeservicespec "Direct link to NethermindNodeServiceSpec")

NethermindNodeServiceSpec defines the desired state of NethermindNodeService

*Appears in:*

- [NethermindNodeService](./index.md#nethermindnodeservice)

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
| `config` *[NethermindNodeServiceConfig](./index.md#nethermindnodeserviceconfig)* |  |

#### Network[​](./index.md#network "Direct link to Network")

Network is the Schema for the blockchainnetworks API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `Network` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[NetworkSpec](./index.md#networkspec)* | Spec is a description of a Network |

#### NetworkConfig[​](./index.md#networkconfig "Direct link to NetworkConfig")

*Appears in:*

- [BorHeimdall](./index.md#borheimdall)
- [BorHeimdallNetwork](./index.md#borheimdallnetwork)

| Field | Description |
| --- | --- |
| `polygonNetwork` *string* |  |
| `stateScheme` *[StateScheme](./index.md#statescheme)* | State scheme for bor |
| `dbEngine` *[DatabaseEngine](./index.md#databaseengine)* | Database engine for geth |
| `gcMode` *string* | GC mode for polygon |

#### NetworkLedgerEndpoint[​](./index.md#networkledgerendpoint "Direct link to NetworkLedgerEndpoint")

NetworkLedgerEndpoint defines the configuration for network endpoints.

*Appears in:*

- [BaseLedgerEndpoint](./index.md#baseledgerendpoint)

| Field | Description |
| --- | --- |
| `jsonrpc` *string* |  |
| `ws` *string* |  |
| `auth` *[Credentials](./index.md#credentials)* |  |

#### NetworkSpec[​](./index.md#networkspec "Direct link to NetworkSpec")

NetworkSpec defines the desired state of Network

*Appears in:*

- [Network](./index.md#network)

| Field | Description |
| --- | --- |
| `provider` *[Provider](./index.md#provider)* | Provider is the name of the desired node provider |
| `chainId` *integer* | ChainID is the provider's chain ID |
| `gethPrysm` *[GethPrysm](./index.md#gethprysm)* | GethPrysm is the network configuration for the Geth Prysm provider |
| `borHeimdall` *[BorHeimdallNetwork](./index.md#borheimdallnetwork)* | BorHeimdall is the network configuration for the Bor Heimdall provider |
| `avalanche` *[AvalancheNetwork](./index.md#avalanchenetwork)* | Avalanche is the network configuration for the Avalanche provider |
| `ipfs` *[IPFSNetworkConfig](./index.md#ipfsnetworkconfig)* | IPFS is the network configuration for IPFS and IPFS Private provider |

#### NetworkType[​](./index.md#networktype "Direct link to NetworkType")

*Underlying type:* `string`

*Appears in:*

- [OPStackL2NetworkConfig](./index.md#opstackl2networkconfig)

#### Node[​](./index.md#node "Direct link to Node")

Node is the Schema for the nodes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `Node` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[NodeSpec](./index.md#nodespec)* | Spec is a description of a node |

#### NodeConfig[​](./index.md#nodeconfig "Direct link to NodeConfig")

*Appears in:*

- [Avalanche](./index.md#avalanche)

| Field | Description |
| --- | --- |
| `http-host` *string* |  |
| `network-id` *string* |  |
| `public-ip` *string* |  |

#### NodeGateway[​](./index.md#nodegateway "Direct link to NodeGateway")

NodeGateway is the Schema for the nodegateways API, providing a JSONRPC and HTTP load-balancer for fronting a Node group

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `NodeGateway` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[NodeGatewaySpec](./index.md#nodegatewayspec)* |  |

#### NodeGatewayServiceConfiguration[​](./index.md#nodegatewayserviceconfiguration "Direct link to NodeGatewayServiceConfiguration")

*Appears in:*

- [NodeGatewaySpec](./index.md#nodegatewayspec)

| Field | Description |
| --- | --- |
| `loadBalancer` *boolean* |  |
| `annotations` *object (keys:string, values:string)* |  |

#### NodeGatewaySpec[​](./index.md#nodegatewayspec "Direct link to NodeGatewaySpec")

NodeGatewaySpec defines the desired state of NodeGateway

*Appears in:*

- [NodeGateway](./index.md#nodegateway)

| Field | Description |
| --- | --- |
| `nodesRef` *[TypedLocalObjectReference](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#typedlocalobjectreference-v1-core)* | Nodes provides a typed reference to a resource representing a Node group |
| `apiKeySetRef` *[LocalObjectReference](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#localobjectreference-v1-core)* | APIKeySet provides a reference to an APIKeySet that defines what keys will secure the NodeGateway |
| `overrides` *[Overrides](./index.md#overrides)* | Overrides allows for setting the image of the NodeGateway runtime, etc. |
| `replicas` *integer* | Replicas defines the number of Pods instantiate for the NodeGateway |
| `rollingUpdate` *[RollingUpdateDeployment](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#rollingupdatedeployment-v1-apps)* | RollingUpdate controls the update behavior of the NodeGateway |
| `serviceAccount` *[ObjectReference](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectreference-v1-core)* |  |
| `podLabels` *object (keys:string, values:string)* |  |
| `podAnnotations` *object (keys:string, values:string)* |  |
| `podSecurityContext` *[PodSecurityContext](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#podsecuritycontext-v1-core)* |  |
| `securityContext` *[SecurityContext](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#securitycontext-v1-core)* |  |
| `resources` *[ResourceRequirements](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#resourcerequirements-v1-core)* | Resources defines the CPU and memory limits and requests of the NodeGateway Pods |
| `nodeSelector` *object (keys:string, values:string)* |  |
| `tolerations` *[Toleration](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#toleration-v1-core) array* |  |
| `affinity` *[Affinity](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#affinity-v1-core)* |  |
| `service` *[NodeGatewayServiceConfiguration](./index.md#nodegatewayserviceconfiguration)* | Service allows configuring annotations on the resulting Service and enabling the LoadBalancer Service |
| `logLevel` *[LogLevel](./index.md#loglevel)* | LogLevel controls the NodeGateway runtime log level |
| `mtlsEnabled` *boolean* |  |
| `mtlsIssuerRef` *[IssuerRef](./index.md#issuerref)* |  |
| `basicAuthDisabled` *boolean* |  |
| `fallback` *[FallbackConfig](./index.md#fallbackconfig)* |  |
| `fineGrainedPermissions` *boolean* |  |
| `decodeRawTransactions` *boolean* | DecodeRawTransactions only turned on when fine grained permissions are enabled |
| `accessManager` *[ObjectReference](./index.md#objectreference)* |  |
| `serviceId` *string* |  |
| `maxBatchSize` *integer* |  |

#### NodeIdentity[​](./index.md#nodeidentity-1 "Direct link to NodeIdentity")

*Appears in:*

- [RuntimeIdentities](./index.md#runtimeidentities)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `identity` *object (keys:string, values:string)* |  |

#### NodeRoutingConfig[​](./index.md#noderoutingconfig "Direct link to NodeRoutingConfig")

NodeRoutingConfig contains routing configuration common to all node service types.

*Appears in:*

- [ArcNodeServiceConfig](./index.md#arcnodeserviceconfig)
- [BesuNodeServiceConfig](./index.md#besunodeserviceconfig)
- [ErigonNodeServiceConfig](./index.md#erigonnodeserviceconfig)
- [GenericOPNodeServiceConfig](./index.md#genericopnodeserviceconfig)
- [NethermindNodeServiceConfig](./index.md#nethermindnodeserviceconfig)
- [RethNodeServiceConfig](./index.md#rethnodeserviceconfig)
- [TempoNodeServiceConfig](./index.md#temponodeserviceconfig)

| Field | Description |
| --- | --- |
| `routable` *boolean* | Routable determines if the node should be included as a backend in a gateway. |
| Defaults to true if not set. |  |

#### NodeRuntimeStorageConfig[​](./index.md#noderuntimestorageconfig "Direct link to NodeRuntimeStorageConfig")

*Appears in:*

- [BesuNodeRuntimeConfig](./index.md#besunoderuntimeconfig)
- [IPFSNodeRuntimeConfig](./index.md#ipfsnoderuntimeconfig)

| Field | Description |
| --- | --- |
| `size` *[Quantity](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#quantity-resource-api)* | Storage size in the format of Kubernetes quantities (e.g. 10Gi). Default is 10Gi,pattern=^([+-]?[0-9.]+)([eEinumkKMGTP]*[-+]?[0-9]*)$ |
| `className` *string* | Name of the storage class |
| `annotations` *object (keys:string, values:string)* | Additional annotations to be added onto PVC as default values, they can be overridden by runtime configurations |

#### NodeSpec[​](./index.md#nodespec "Direct link to NodeSpec")

NodeSpec defines the desired state of Node

*Appears in:*

- [Node](./index.md#node)
- [NodeTemplateSpec](./index.md#nodetemplatespec)

| Field | Description |
| --- | --- |
| `size` *[RuntimeSize](./index.md#runtimesize)* | Size describes a "t-shirt size" (small, medium, large, xlarge) to use for the runtime container CPU and memory resources |
| `storage` *[PersistentVolume](./index.md#persistentvolume)* | Storage config |
| `imagePullSecrets` *[LocalObjectReference](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#localobjectreference-v1-core) array* | List of image pull secrets |
| `sidecar` *[SidecarConfig](./index.md#sidecarconfig)* | Sidecar contains the node's sidecar runtime configuration |
| `podAnnotations` *object (keys:string, values:string)* | PodAnnotations |
| `network` *[LocalObjectReference](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#localobjectreference-v1-core)* | Network is the reference to the network this node belongs to |
| `provider` *[Provider](./index.md#provider)* | Provider is the name of the desired node provider |
| `nodeSelector` *object (keys:string, values:string)* | NodeSelector is a selector which must be true for the node's pod to fit on a kubernetes node |
| `tolerations` *[Toleration](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#toleration-v1-core) array* | Tolerations for nodes |
| `mode` *[NetNodeMode](./index.md#netnodemode)* | Mode sets the node's mode, which determines if the node can receive requests |
| `signer` *boolean* | Signer is the flag that determines if this node should be added a signer to the network |
| `metrics` *boolean* | Metrics is the flag for prometheus metrics |
| `snapshot` *string* | deprecated |
| Snapshot is the desired snapshot to start a Node from |  |
| `gethPrysm` *[GethPrysm](./index.md#gethprysm)* | GethPrysm is the configuration for the Geth Prysm provider |
| `borHeimdall` *[BorHeimdall](./index.md#borheimdall)* | GethClique is the configuration for the Bor Heimdall provider |
| `avalanche` *[Avalanche](./index.md#avalanche)* | Avalanche is the configuration for the Avalanche provider |
| `ipfs` *[IPFS](./index.md#ipfs)* | IPFS is the node configuration for IPFS and IPFS Private provider |
| `overrides` *[Overrides](./index.md#overrides)* | LogLevel is the override |
| `wrapperLogLevel` *string* | WrapperLogLevel is the desired log level for the node wrapper |
| `logLevel` *string* | LogLevel is the desired log level for the node's runtimes |
| `podSecurityContext` *[PodSecurityContext](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#podsecuritycontext-v1-core)* | Allows for controlling the pod-level security context for all Pods associated with the Instance and managed by the operator |
| `securityContext` *[SecurityContext](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#securitycontext-v1-core)* | Allows for controlling the container-level security context for all containers in all Pods associated with the Instance and managed by the operator |

#### NodeTemplateSpec[​](./index.md#nodetemplatespec "Direct link to NodeTemplateSpec")

NodeTemplateSpec describes the data a kaleido blockchain Node should have when created from a template

*Appears in:*

- [BoundaryNodeSetSpec](./index.md#boundarynodesetspec)

| Field | Description |
| --- | --- |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[NodeSpec](./index.md#nodespec)* | Specification of the desired Node |

#### OPGethNodeRuntime[​](./index.md#opgethnoderuntime "Direct link to OPGethNodeRuntime")

OPGethNodeRuntime is the Schema for the opgethnoderuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `OPGethNodeRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[OPGethNodeRuntimeSpec](./index.md#opgethnoderuntimespec)* |  |

#### OPGethNodeRuntimeConfig[​](./index.md#opgethnoderuntimeconfig "Direct link to OPGethNodeRuntimeConfig")

*Appears in:*

- [OPGethNodeRuntimeSpec](./index.md#opgethnoderuntimespec)

#### OPGethNodeRuntimeSpec[​](./index.md#opgethnoderuntimespec "Direct link to OPGethNodeRuntimeSpec")

OPGethNodeRuntimeSpec defines the desired state of OPGethNodeRuntime

*Appears in:*

- [OPGethNodeRuntime](./index.md#opgethnoderuntime)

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
| `config` *[OPGethNodeRuntimeConfig](./index.md#opgethnoderuntimeconfig)* |  |

#### OPGethNodeService[​](./index.md#opgethnodeservice "Direct link to OPGethNodeService")

OPGethNodeService is the Schema for the opgethnodeservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `OPGethNodeService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[OPGethNodeServiceSpec](./index.md#opgethnodeservicespec)* |  |

#### OPGethNodeServiceSpec[​](./index.md#opgethnodeservicespec "Direct link to OPGethNodeServiceSpec")

OPGethNodeServiceSpec defines the desired state of OPGethNodeService

*Appears in:*

- [OPGethNodeService](./index.md#opgethnodeservice)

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
| `config` *[GenericOPNodeServiceConfig](./index.md#genericopnodeserviceconfig)* |  |

#### OPNodeClientConfig[​](./index.md#opnodeclientconfig "Direct link to OPNodeClientConfig")

*Appears in:*

- [NethermindNodeServiceConfig](./index.md#nethermindnodeserviceconfig)

| Field | Description |
| --- | --- |
| `l1` *[OPNodeL1Config](./index.md#opnodel1config)* |  |

#### OPNodeL1Config[​](./index.md#opnodel1config "Direct link to OPNodeL1Config")

*Appears in:*

- [OPNodeClientConfig](./index.md#opnodeclientconfig)

| Field | Description |
| --- | --- |
| `executionURL` *string* |  |
| `beaconURL` *string* |  |

#### OPRethNodeRuntime[​](./index.md#oprethnoderuntime "Direct link to OPRethNodeRuntime")

OPRethNodeRuntime is the Schema for the oprethnoderuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `OPRethNodeRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[OPRethNodeRuntimeSpec](./index.md#oprethnoderuntimespec)* | spec defines the desired state of OPRethNodeRuntime |

#### OPRethNodeRuntimeConfig[​](./index.md#oprethnoderuntimeconfig "Direct link to OPRethNodeRuntimeConfig")

*Appears in:*

- [OPRethNodeRuntimeSpec](./index.md#oprethnoderuntimespec)

#### OPRethNodeRuntimeSpec[​](./index.md#oprethnoderuntimespec "Direct link to OPRethNodeRuntimeSpec")

OPRethNodeRuntimeSpec defines the desired state of OPRethNodeRuntime

*Appears in:*

- [OPRethNodeRuntime](./index.md#oprethnoderuntime)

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
| `config` *[OPRethNodeRuntimeConfig](./index.md#oprethnoderuntimeconfig)* |  |

#### OPRethNodeService[​](./index.md#oprethnodeservice "Direct link to OPRethNodeService")

OPRethNodeService is the Schema for the oprethnodeservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `OPRethNodeService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[OPRethNodeServiceSpec](./index.md#oprethnodeservicespec)* | spec defines the desired state of OPRethNodeService |

#### OPRethNodeServiceSpec[​](./index.md#oprethnodeservicespec "Direct link to OPRethNodeServiceSpec")

OPRethNodeServiceSpec defines the desired state of OPRethNodeService

*Appears in:*

- [OPRethNodeService](./index.md#oprethnodeservice)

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
| `config` *[GenericOPNodeServiceConfig](./index.md#genericopnodeserviceconfig)* |  |

#### OPSequencerNodeRuntime[​](./index.md#opsequencernoderuntime "Direct link to OPSequencerNodeRuntime")

OPSequencerNodeRuntime is the Schema for the opsequencernoderuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `OPSequencerNodeRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[OPSequencerNodeRuntimeSpec](./index.md#opsequencernoderuntimespec)* |  |

#### OPSequencerNodeRuntimeConfig[​](./index.md#opsequencernoderuntimeconfig "Direct link to OPSequencerNodeRuntimeConfig")

*Appears in:*

- [OPSequencerNodeRuntimeSpec](./index.md#opsequencernoderuntimespec)

#### OPSequencerNodeRuntimeSpec[​](./index.md#opsequencernoderuntimespec "Direct link to OPSequencerNodeRuntimeSpec")

OPSequencerNodeRuntimeSpec defines the desired state of OPSequencerNodeRuntime

*Appears in:*

- [OPSequencerNodeRuntime](./index.md#opsequencernoderuntime)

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
| `config` *[OPSequencerNodeRuntimeConfig](./index.md#opsequencernoderuntimeconfig)* |  |

#### OPSequencerNodeService[​](./index.md#opsequencernodeservice "Direct link to OPSequencerNodeService")

OPSequencerNodeService is the Schema for the opsequencernodeservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `OPSequencerNodeService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[OPSequencerNodeServiceSpec](./index.md#opsequencernodeservicespec)* |  |

#### OPSequencerNodeServiceConfig[​](./index.md#opsequencernodeserviceconfig "Direct link to OPSequencerNodeServiceConfig")

*Appears in:*

- [OPSequencerNodeServiceSpec](./index.md#opsequencernodeservicespec)

| Field | Description |
| --- | --- |
| `sequencerConfig` *[OPSequencerSequencerConfig](./index.md#opsequencersequencerconfig)* |  |
| `daConfig` *[SequencerDataAvailabilityConfig](./index.md#sequencerdataavailabilityconfig)* |  |
| `bootnodes` *string* |  |

#### OPSequencerNodeServiceSpec[​](./index.md#opsequencernodeservicespec "Direct link to OPSequencerNodeServiceSpec")

OPSequencerNodeServiceSpec defines the desired state of OPSequencerNodeService

*Appears in:*

- [OPSequencerNodeService](./index.md#opsequencernodeservice)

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
| `config` *[OPSequencerNodeServiceConfig](./index.md#opsequencernodeserviceconfig)* |  |

#### OPSequencerSequencerConfig[​](./index.md#opsequencersequencerconfig "Direct link to OPSequencerSequencerConfig")

*Appears in:*

- [OPSequencerNodeServiceConfig](./index.md#opsequencernodeserviceconfig)

| Field | Description |
| --- | --- |
| `sequencerKey` *[Credentials](./index.md#credentials)* |  |
| `batcherKey` *[Credentials](./index.md#credentials)* |  |
| `proposerKey` *[Credentials](./index.md#credentials)* |  |

#### OPStackL2Network[​](./index.md#opstackl2network "Direct link to OPStackL2Network")

OPStackL2Network is the Schema for the opstackl2networks API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `OPStackL2Network` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[OPStackL2NetworkSpec](./index.md#opstackl2networkspec)* |  |

#### OPStackL2NetworkConfig[​](./index.md#opstackl2networkconfig "Direct link to OPStackL2NetworkConfig")

*Appears in:*

- [OPStackL2NetworkSpec](./index.md#opstackl2networkspec)

| Field | Description |
| --- | --- |
| `type` *[NetworkType](./index.md#networktype)* |  |
| `public` *[PublicL2Config](./index.md#publicl2config)* |  |
| `custom` *[CustomL2Config](./index.md#customl2config)* |  |

#### OPStackL2NetworkSpec[​](./index.md#opstackl2networkspec "Direct link to OPStackL2NetworkSpec")

OPStackL2NetworkSpec defines the desired state of OPStackL2Network

*Appears in:*

- [OPStackL2Network](./index.md#opstackl2network)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `networkId` *string* | global network ID |
| `networkMemberId` *string* |  |
| `initConfig` *[FileSetRef](./index.md#filesetref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `config` *[OPStackL2NetworkConfig](./index.md#opstackl2networkconfig)* |  |

#### OffChainDataAvailabilityConfig[​](./index.md#offchaindataavailabilityconfig "Direct link to OffChainDataAvailabilityConfig")

brij: this is also to be removed I think

*Appears in:*

- [DataAvailabilityConfig](./index.md#dataavailabilityconfig)

| Field | Description |
| --- | --- |
| `network` *[NetworkReference](./index.md#networkreference)* |  |
| `namespace` *[Credentials](./index.md#credentials)* |  |

#### Overrides[​](./index.md#overrides "Direct link to Overrides")

*Appears in:*

- [NodeGatewaySpec](./index.md#nodegatewayspec)
- [NodeSpec](./index.md#nodespec)
- [SidecarConfig](./index.md#sidecarconfig)
- [SidecarConfig](./index.md#sidecarconfig)

| Field | Description |
| --- | --- |
| `runtimes` *object (keys:string, values:[Runtime](./index.md#runtime))* |  |
| `filterMetrics` *object (keys:string, values:[Filters](./index.md#filters))* | List of patterns for each runtime to filter metrics |

#### PaladinConfig[​](./index.md#paladinconfig "Direct link to PaladinConfig")

*Appears in:*

- [PaladinNodeServiceSpec](./index.md#paladinnodeservicespec)

| Field | Description |
| --- | --- |
| `network` *[NetworkReference](./index.md#networkreference)* |  |
| `keyManager` *[ServiceReference](./index.md#servicereference)* |  |
| `baseLedgerEndpoint` *[BaseLedgerEndpoint](./index.md#baseledgerendpoint)* |  |
| `baseConfig` *string* | base config as a string to seed the entire configuration |
| `registryAdminIdentity` *string* |  |
| `wallets` *[PaladinWallets](./index.md#paladinwallets)* |  |

#### PaladinEVMRegistryAdmin[​](./index.md#paladinevmregistryadmin "Direct link to PaladinEVMRegistryAdmin")

*Appears in:*

- [PaladinEVMRegistryConfig](./index.md#paladinevmregistryconfig)

| Field | Description |
| --- | --- |
| `identity` *string* |  |
| `nodeName` *string* |  |

#### PaladinEVMRegistryConfig[​](./index.md#paladinevmregistryconfig "Direct link to PaladinEVMRegistryConfig")

*Appears in:*

- [PaladinNetworkConfig](./index.md#paladinnetworkconfig)

| Field | Description |
| --- | --- |
| `registryContract` *[PaladinEVMRegistryContractType](./index.md#paladinevmregistrycontracttype)* |  |
| `existingContract` *[PaladinEVMRegistryExistingContract](./index.md#paladinevmregistryexistingcontract)* |  |
| `admin` *[PaladinEVMRegistryAdmin](./index.md#paladinevmregistryadmin)* |  |

#### PaladinEVMRegistryContractType[​](./index.md#paladinevmregistrycontracttype "Direct link to PaladinEVMRegistryContractType")

*Underlying type:* `string`

*Appears in:*

- [PaladinEVMRegistryConfig](./index.md#paladinevmregistryconfig)

#### PaladinEVMRegistryExistingContract[​](./index.md#paladinevmregistryexistingcontract "Direct link to PaladinEVMRegistryExistingContract")

*Appears in:*

- [PaladinEVMRegistryConfig](./index.md#paladinevmregistryconfig)

| Field | Description |
| --- | --- |
| `address` *string* |  |

#### PaladinNetwork[​](./index.md#paladinnetwork "Direct link to PaladinNetwork")

PaladinNetwork is the Schema for the paladinnetworks API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `PaladinNetwork` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[PaladinNetworkSpec](./index.md#paladinnetworkspec)* |  |

#### PaladinNetworkConfig[​](./index.md#paladinnetworkconfig "Direct link to PaladinNetworkConfig")

*Appears in:*

- [PaladinNetworkSpec](./index.md#paladinnetworkspec)

| Field | Description |
| --- | --- |
| `type` *[PaladinNetworkType](./index.md#paladinnetworktype)* |  |
| `evmRegistry` *[PaladinEVMRegistryConfig](./index.md#paladinevmregistryconfig)* |  |

#### PaladinNetworkSpec[​](./index.md#paladinnetworkspec "Direct link to PaladinNetworkSpec")

PaladinNetworkSpec defines the desired state of PaladinNetwork

*Appears in:*

- [PaladinNetwork](./index.md#paladinnetwork)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `networkId` *string* | global network ID |
| `networkMemberId` *string* |  |
| `initConfig` *[FileSetRef](./index.md#filesetref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `config` *[PaladinNetworkConfig](./index.md#paladinnetworkconfig)* |  |

#### PaladinNetworkType[​](./index.md#paladinnetworktype "Direct link to PaladinNetworkType")

*Underlying type:* `string`

*Appears in:*

- [PaladinNetworkConfig](./index.md#paladinnetworkconfig)

#### PaladinNodeRuntime[​](./index.md#paladinnoderuntime "Direct link to PaladinNodeRuntime")

PaladinNodeRuntime is the Schema for the PaladinNodeRuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `PaladinNodeRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[PaladinNodeRuntimeSpec](./index.md#paladinnoderuntimespec)* |  |

#### PaladinNodeRuntimeConfig[​](./index.md#paladinnoderuntimeconfig "Direct link to PaladinNodeRuntimeConfig")

*Appears in:*

- [PaladinNodeRuntimeSpec](./index.md#paladinnoderuntimespec)

#### PaladinNodeRuntimeSpec[​](./index.md#paladinnoderuntimespec "Direct link to PaladinNodeRuntimeSpec")

PaladinNodeRuntimeSpec defines the desired state of WalletRuntime

*Appears in:*

- [PaladinNodeRuntime](./index.md#paladinnoderuntime)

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
| `config` *[PaladinNodeRuntimeConfig](./index.md#paladinnoderuntimeconfig)* |  |

#### PaladinNodeService[​](./index.md#paladinnodeservice "Direct link to PaladinNodeService")

PaladinNodeService is the Schema for the paladinervices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `PaladinNodeService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[PaladinNodeServiceSpec](./index.md#paladinnodeservicespec)* |  |

#### PaladinNodeServiceSpec[​](./index.md#paladinnodeservicespec "Direct link to PaladinNodeServiceSpec")

PaladinNodeServiceSpec defines the desired state of PaladinNodeService

*Appears in:*

- [PaladinNodeService](./index.md#paladinnodeservice)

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
| `config` *[PaladinConfig](./index.md#paladinconfig)* |  |

#### PaladinWallets[​](./index.md#paladinwallets "Direct link to PaladinWallets")

PaladinWallets holds temporary configuration while we're configuring two wallets to get around not being able to do zeto signing in KMS

*Appears in:*

- [PaladinConfig](./index.md#paladinconfig)

| Field | Description |
| --- | --- |
| `zetoWalletSeed` *[Credentials](./index.md#credentials)* |  |
| `zetoWalletPrefix` *string* |  |
| `kmsKeyStore` *string* |  |
| `kmsFolderPath` *string* |  |

#### PersistentVolume[​](./index.md#persistentvolume "Direct link to PersistentVolume")

*Appears in:*

- [NodeSpec](./index.md#nodespec)

| Field | Description |
| --- | --- |
| `annotations` *object (keys:string, values:string)* |  |
| `accessModes` *[PersistentVolumeAccessMode](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#persistentvolumeaccessmode-v1-core) array* |  |
| `storageClass` *string* |  |
| `size` *[Quantity](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#quantity-resource-api)* |  |

#### PolygonConfig[​](./index.md#polygonconfig "Direct link to PolygonConfig")

*Appears in:*

- [BorHeimdall](./index.md#borheimdall)

| Field | Description |
| --- | --- |
| `moniker` *string* | Moniker is the unique identifier for a polygon node |
| `laddr` *string* | Laddr is the TCP or UNIX socket for the RPC server to listen on |
| `seeds` *string* | Seeds is the list of seed nodes to connect to |

#### Profile[​](./index.md#profile "Direct link to Profile")

*Underlying type:* `string`

Profile defines the available config settings for IPFS

*Appears in:*

- [IPFS](./index.md#ipfs)
- [IPFSNetworkConfig](./index.md#ipfsnetworkconfig)
- [IPFSNodeServiceConfig](./index.md#ipfsnodeserviceconfig)

#### Provider[​](./index.md#provider "Direct link to Provider")

*Underlying type:* `string`

*Appears in:*

- [NetworkSpec](./index.md#networkspec)
- [NodeSpec](./index.md#nodespec)

#### PublicL2Config[​](./index.md#publicl2config "Direct link to PublicL2Config")

*Appears in:*

- [OPStackL2NetworkConfig](./index.md#opstackl2networkconfig)

| Field | Description |
| --- | --- |
| `chain` *string* |  |

#### PublicNetworkConfig[​](./index.md#publicnetworkconfig "Direct link to PublicNetworkConfig")

*Appears in:*

- [CelestiaNetworkConfig](./index.md#celestianetworkconfig)

| Field | Description |
| --- | --- |
| `network` *string* |  |

#### RethNodeRuntime[​](./index.md#rethnoderuntime "Direct link to RethNodeRuntime")

RethNodeRuntime is the Schema for the rethnoderuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `RethNodeRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[RethNodeRuntimeSpec](./index.md#rethnoderuntimespec)* | spec defines the desired state of RethNodeRuntime |

#### RethNodeRuntimeConfig[​](./index.md#rethnoderuntimeconfig "Direct link to RethNodeRuntimeConfig")

*Appears in:*

- [RethNodeRuntimeSpec](./index.md#rethnoderuntimespec)

#### RethNodeRuntimeSpec[​](./index.md#rethnoderuntimespec "Direct link to RethNodeRuntimeSpec")

RethNodeRuntimeSpec defines the desired state of RethNodeRuntime

*Appears in:*

- [RethNodeRuntime](./index.md#rethnoderuntime)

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
| `config` *[RethNodeRuntimeConfig](./index.md#rethnoderuntimeconfig)* |  |

#### RethNodeService[​](./index.md#rethnodeservice "Direct link to RethNodeService")

RethNodeService is the Schema for the rethnodeservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `RethNodeService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[RethNodeServiceSpec](./index.md#rethnodeservicespec)* | spec defines the desired state of RethNodeService |

#### RethNodeServiceConfig[​](./index.md#rethnodeserviceconfig "Direct link to RethNodeServiceConfig")

*Appears in:*

- [RethNodeServiceSpec](./index.md#rethnodeservicespec)

| Field | Description |
| --- | --- |
| `routable` *boolean* | Routable determines if the node should be included as a backend in a gateway. |
| Defaults to true if not set. |  |
| `network` *[NetworkReference](./index.md#networkreference)* |  |
| `syncMode` *string* |  |
| `pruneBlockInterval` *integer* |  |
| `pruneDistance` *integer* |  |
| `rpcMethods` *string array* |  |
| `maxPeers` *integer* |  |

#### RethNodeServiceSpec[​](./index.md#rethnodeservicespec "Direct link to RethNodeServiceSpec")

RethNodeServiceSpec defines the desired state of RethNodeService

*Appears in:*

- [RethNodeService](./index.md#rethnodeservice)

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
| `config` *[RethNodeServiceConfig](./index.md#rethnodeserviceconfig)* |  |

#### Runtime[​](./index.md#runtime "Direct link to Runtime")

*Appears in:*

- [ContainerSpec](./index.md#containerspec)
- [Overrides](./index.md#overrides)

| Field | Description |
| --- | --- |
| `repository` *string* | Repository describes where to pull a runtime image from |
| `pullPolicy` *[PullPolicy](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#pullpolicy-v1-core)* | PullPolicy controls if the image is cached or not, for mutable tags use 'Always' |
| `tag` *string* | Tag defines the specific image to pull for a runtime |
| `env` *[EnvVar](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#envvar-v1-core) array* | Env allows setting additional environment variables on the runtime pod, like 'BESU_OPTS' |
| `resources` *[ResourceRequirements](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#resourcerequirements-v1-core)* | Resources allows overrides of container CPU and memory resources |

#### SandboxType[​](./index.md#sandboxtype "Direct link to SandboxType")

*Underlying type:* `string`

*Appears in:*

- [CantonSandboxSynchronizerConfig](./index.md#cantonsandboxsynchronizerconfig)

#### SequencerDataAvailabilityConfig[​](./index.md#sequencerdataavailabilityconfig "Direct link to SequencerDataAvailabilityConfig")

*Appears in:*

- [OPSequencerNodeServiceConfig](./index.md#opsequencernodeserviceconfig)

| Field | Description |
| --- | --- |
| `seed` *[Credentials](./index.md#credentials)* |  |

#### SidecarConfig[​](./index.md#sidecarconfig "Direct link to SidecarConfig")

SidecarConfig is the configuration for the Node sidecar service

*Appears in:*

- [NodeSpec](./index.md#nodespec)

| Field | Description |
| --- | --- |
| `overrides` *[Overrides](./index.md#overrides)* |  |

#### StateScheme[​](./index.md#statescheme "Direct link to StateScheme")

*Underlying type:* `string`

Defines the state scheme for geth based providers

*Appears in:*

- [GethPrysm](./index.md#gethprysm)
- [NetworkConfig](./index.md#networkconfig)

#### StellarGatewayRuntime[​](./index.md#stellargatewayruntime "Direct link to StellarGatewayRuntime")

StellarGatewayRuntime is the Schema for the StellarGatewayRuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `StellarGatewayRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[StellarGatewayRuntimeSpec](./index.md#stellargatewayruntimespec)* |  |

#### StellarGatewayRuntimeConfig[​](./index.md#stellargatewayruntimeconfig "Direct link to StellarGatewayRuntimeConfig")

*Appears in:*

- [StellarGatewayRuntimeSpec](./index.md#stellargatewayruntimespec)

#### StellarGatewayRuntimeSpec[​](./index.md#stellargatewayruntimespec "Direct link to StellarGatewayRuntimeSpec")

StellarGatewayRuntimeSpec defines the desired state of StellarGatewayRuntime

*Appears in:*

- [StellarGatewayRuntime](./index.md#stellargatewayruntime)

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
| `config` *[StellarGatewayRuntimeConfig](./index.md#stellargatewayruntimeconfig)* |  |

#### StellarGatewayService[​](./index.md#stellargatewayservice "Direct link to StellarGatewayService")

StellarGatewayService is the Schema for the StellarGatewayServices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `StellarGatewayService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[StellarGatewayServiceSpec](./index.md#stellargatewayservicespec)* |  |

#### StellarGatewayServiceConfig[​](./index.md#stellargatewayserviceconfig "Direct link to StellarGatewayServiceConfig")

*Appears in:*

- [StellarGatewayServiceSpec](./index.md#stellargatewayservicespec)

| Field | Description |
| --- | --- |
| `network` *[NetworkReference](./index.md#networkreference)* | The name of a specific network to instead of a specific RPC endpoint or EVM gateway |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `maxBatchSize` *integer* |  |
| `fallback` *[FallbackConfig](./index.md#fallbackconfig) array* |  |
| `disableCircuitBreaker` *boolean* |  |

#### StellarGatewayServiceSpec[​](./index.md#stellargatewayservicespec "Direct link to StellarGatewayServiceSpec")

StellarGatewayServiceSpec defines the desired state of StellarGatewayService

*Appears in:*

- [StellarGatewayService](./index.md#stellargatewayservice)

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
| `config` *[StellarGatewayServiceConfig](./index.md#stellargatewayserviceconfig)* |  |

#### StellarHorizonNodeRuntime[​](./index.md#stellarhorizonnoderuntime "Direct link to StellarHorizonNodeRuntime")

StellarHorizonNodeRuntime is the Schema for the stellarhorizonnoderuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `StellarHorizonNodeRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[StellarHorizonNodeRuntimeSpec](./index.md#stellarhorizonnoderuntimespec)* |  |

#### StellarHorizonNodeRuntimeConfig[​](./index.md#stellarhorizonnoderuntimeconfig "Direct link to StellarHorizonNodeRuntimeConfig")

*Appears in:*

- [StellarHorizonNodeRuntimeSpec](./index.md#stellarhorizonnoderuntimespec)

#### StellarHorizonNodeRuntimeSpec[​](./index.md#stellarhorizonnoderuntimespec "Direct link to StellarHorizonNodeRuntimeSpec")

StellarHorizonNodeRuntimeSpec defines the desired state of StellarHorizonNodeRuntime

*Appears in:*

- [StellarHorizonNodeRuntime](./index.md#stellarhorizonnoderuntime)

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
| `config` *[StellarHorizonNodeRuntimeConfig](./index.md#stellarhorizonnoderuntimeconfig)* |  |

#### StellarHorizonNodeService[​](./index.md#stellarhorizonnodeservice "Direct link to StellarHorizonNodeService")

StellarHorizonNodeService is the Schema for the stellarhorizonnodeservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `StellarHorizonNodeService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[StellarHorizonNodeServiceSpec](./index.md#stellarhorizonnodeservicespec)* |  |

#### StellarHorizonNodeServiceConfig[​](./index.md#stellarhorizonnodeserviceconfig "Direct link to StellarHorizonNodeServiceConfig")

*Appears in:*

- [StellarHorizonNodeServiceSpec](./index.md#stellarhorizonnodeservicespec)

| Field | Description |
| --- | --- |
| `network` *[NetworkReference](./index.md#networkreference)* | Network is placeholder until service manager has a network construct |
| `mode` *[NetNodeMode](./index.md#netnodemode)* |  |

#### StellarHorizonNodeServiceSpec[​](./index.md#stellarhorizonnodeservicespec "Direct link to StellarHorizonNodeServiceSpec")

StellarHorizonNodeServiceSpec defines the desired state of StellarHorizonNodeService

*Appears in:*

- [StellarHorizonNodeService](./index.md#stellarhorizonnodeservice)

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
| `config` *[StellarHorizonNodeServiceConfig](./index.md#stellarhorizonnodeserviceconfig)* |  |

#### StellarNetwork[​](./index.md#stellarnetwork "Direct link to StellarNetwork")

StellarNetwork is the Schema for the stellarnetworks API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `StellarNetwork` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[StellarNetworkSpec](./index.md#stellarnetworkspec)* |  |

#### StellarNetworkConfig[​](./index.md#stellarnetworkconfig "Direct link to StellarNetworkConfig")

*Appears in:*

- [StellarNetworkSpec](./index.md#stellarnetworkspec)

| Field | Description |
| --- | --- |
| `chain` *string* |  |

#### StellarNetworkSpec[​](./index.md#stellarnetworkspec "Direct link to StellarNetworkSpec")

StellarNetworkSpec defines the desired state of BesuNetwork

*Appears in:*

- [StellarNetwork](./index.md#stellarnetwork)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `networkId` *string* | global network ID |
| `networkMemberId` *string* |  |
| `initConfig` *[FileSetRef](./index.md#filesetref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `config` *[StellarNetworkConfig](./index.md#stellarnetworkconfig)* |  |

#### StellarRPCNodeRuntime[​](./index.md#stellarrpcnoderuntime "Direct link to StellarRPCNodeRuntime")

StellarRPCNodeRuntime is the Schema for the stellarrpcnoderuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `StellarRPCNodeRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[StellarRPCNodeRuntimeSpec](./index.md#stellarrpcnoderuntimespec)* |  |

#### StellarRPCNodeRuntimeConfig[​](./index.md#stellarrpcnoderuntimeconfig "Direct link to StellarRPCNodeRuntimeConfig")

*Appears in:*

- [StellarRPCNodeRuntimeSpec](./index.md#stellarrpcnoderuntimespec)

#### StellarRPCNodeRuntimeSpec[​](./index.md#stellarrpcnoderuntimespec "Direct link to StellarRPCNodeRuntimeSpec")

StellarRPCNodeRuntimeSpec defines the desired state of StellarRPCNodeRuntime

*Appears in:*

- [StellarRPCNodeRuntime](./index.md#stellarrpcnoderuntime)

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
| `config` *[StellarRPCNodeRuntimeConfig](./index.md#stellarrpcnoderuntimeconfig)* |  |

#### StellarRPCNodeService[​](./index.md#stellarrpcnodeservice "Direct link to StellarRPCNodeService")

StellarRPCNodeService is the Schema for the stellarrpcnodeservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `StellarRPCNodeService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[StellarRPCNodeServiceSpec](./index.md#stellarrpcnodeservicespec)* |  |

#### StellarRPCNodeServiceConfig[​](./index.md#stellarrpcnodeserviceconfig "Direct link to StellarRPCNodeServiceConfig")

*Appears in:*

- [StellarRPCNodeServiceSpec](./index.md#stellarrpcnodeservicespec)

| Field | Description |
| --- | --- |
| `network` *[NetworkReference](./index.md#networkreference)* | Network is placeholder until service manager has a network construct |
| `mode` *[NetNodeMode](./index.md#netnodemode)* |  |

#### StellarRPCNodeServiceSpec[​](./index.md#stellarrpcnodeservicespec "Direct link to StellarRPCNodeServiceSpec")

StellarRPCNodeServiceSpec defines the desired state of StellarRPCNodeService

*Appears in:*

- [StellarRPCNodeService](./index.md#stellarrpcnodeservice)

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
| `config` *[StellarRPCNodeServiceConfig](./index.md#stellarrpcnodeserviceconfig)* |  |

#### SubNetwork[​](./index.md#subnetwork "Direct link to SubNetwork")

SubNetwork is the Schema for the blockchainsubnetworks API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `SubNetwork` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[SubNetworkSpec](./index.md#subnetworkspec)* |  |

#### SubNetworkGenesis[​](./index.md#subnetworkgenesis "Direct link to SubNetworkGenesis")

*Appears in:*

- [SubNetworkSpec](./index.md#subnetworkspec)

| Field | Description |
| --- | --- |
| `chainId` *integer* |  |
| `gasLimit` *integer* |  |
| `minBaseFee` *integer* |  |
| `targetBlockRate` *integer* |  |
| `targetGas` *integer* |  |
| `maxBlockGasCost` *integer* |  |

#### SubNetworkSpec[​](./index.md#subnetworkspec "Direct link to SubNetworkSpec")

SubNetworkSpec defines the desired state of SubNetwork

*Appears in:*

- [SubNetwork](./index.md#subnetwork)

| Field | Description |
| --- | --- |
| `networkRef` *[LocalObjectReference](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#localobjectreference-v1-core)* |  |
| `logicalName` *string* |  |
| `version` *string* |  |
| `genesis` *[SubNetworkGenesis](./index.md#subnetworkgenesis)* |  |
| `virtualMachine` *string* |  |
| `token` *string* |  |
| `precompiles` *string array* |  |

#### SubnetConsensusParams[​](./index.md#subnetconsensusparams "Direct link to SubnetConsensusParams")

*Appears in:*

- [SubnetNodeConfig](./index.md#subnetnodeconfig)

| Field | Description |
| --- | --- |
| `k` *integer* |  |
| `alpha` *integer* |  |
| `mixedQueryNumPushVdr` *integer* |  |

#### SubnetNodeConfig[​](./index.md#subnetnodeconfig "Direct link to SubnetNodeConfig")

*Appears in:*

- [Avalanche](./index.md#avalanche)

| Field | Description |
| --- | --- |
| `subnetID` *string* |  |
| `subnetName` *string* |  |
| `validator` *boolean* |  |
| `appGossipNonValidatorSize` *integer* |  |
| `consensusParameters` *[SubnetConsensusParams](./index.md#subnetconsensusparams)* |  |

#### SynchronizerNetworkType[​](./index.md#synchronizernetworktype "Direct link to SynchronizerNetworkType")

*Underlying type:* `string`

*Appears in:*

- [CantonSynchronizerNetworkConfig](./index.md#cantonsynchronizernetworkconfig)

#### TLSItem[​](./index.md#tlsitem-1 "Direct link to TLSItem")

*Appears in:*

- [Ingress](./index.md#ingress)

| Field | Description |
| --- | --- |
| `secretName` *string* |  |
| `hosts` *string array* |  |

#### TelemetryConfig[​](./index.md#telemetryconfig "Direct link to TelemetryConfig")

*Appears in:*

- [TempoNodeServiceConfig](./index.md#temponodeserviceconfig)

| Field | Description |
| --- | --- |
| `endpoint` *string* |  |
| `credentials` *[Credentials](./index.md#credentials)* |  |

#### TempoNetwork[​](./index.md#temponetwork "Direct link to TempoNetwork")

TempoNetwork is the Schema for the temponetworks API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `TempoNetwork` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[TempoNetworkSpec](./index.md#temponetworkspec)* | spec defines the desired state of TempoNetwork |

#### TempoNetworkConfig[​](./index.md#temponetworkconfig "Direct link to TempoNetworkConfig")

*Appears in:*

- [TempoNetworkSpec](./index.md#temponetworkspec)

| Field | Description |
| --- | --- |
| `chain` *string* |  |

#### TempoNetworkSpec[​](./index.md#temponetworkspec "Direct link to TempoNetworkSpec")

TempoNetworkSpec defines the desired state of TempoNetwork

*Appears in:*

- [TempoNetwork](./index.md#temponetwork)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `networkId` *string* | global network ID |
| `networkMemberId` *string* |  |
| `initConfig` *[FileSetRef](./index.md#filesetref)* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `fileSets` *object (keys:string, values:[FileSet](./index.md#fileset))* |  |
| `credSets` *object (keys:[CredSetRef](./index.md#credsetref), values:[CredSet](./index.md#credset))* |  |
| `config` *[TempoNetworkConfig](./index.md#temponetworkconfig)* |  |

#### TempoNodeRuntime[​](./index.md#temponoderuntime "Direct link to TempoNodeRuntime")

TempoNodeRuntime is the Schema for the temponoderuntimes API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `TempoNodeRuntime` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[TempoNodeRuntimeSpec](./index.md#temponoderuntimespec)* | spec defines the desired state of TempoNodeRuntime |

#### TempoNodeRuntimeConfig[​](./index.md#temponoderuntimeconfig "Direct link to TempoNodeRuntimeConfig")

*Appears in:*

- [TempoNodeRuntimeSpec](./index.md#temponoderuntimespec)

#### TempoNodeRuntimeSpec[​](./index.md#temponoderuntimespec "Direct link to TempoNodeRuntimeSpec")

TempoNodeRuntimeSpec defines the desired state of TempoNodeRuntime

*Appears in:*

- [TempoNodeRuntime](./index.md#temponoderuntime)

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
| `config` *[TempoNodeRuntimeConfig](./index.md#temponoderuntimeconfig)* |  |

#### TempoNodeService[​](./index.md#temponodeservice "Direct link to TempoNodeService")

TempoNodeService is the Schema for the temponodeservices API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `net.kaleido.io/v1beta1` |
| `kind` *string* | `TempoNodeService` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[TempoNodeServiceSpec](./index.md#temponodeservicespec)* | spec defines the desired state of TempoNodeService |

#### TempoNodeServiceConfig[​](./index.md#temponodeserviceconfig "Direct link to TempoNodeServiceConfig")

*Appears in:*

- [TempoNodeServiceSpec](./index.md#temponodeservicespec)

| Field | Description |
| --- | --- |
| `routable` *boolean* | Routable determines if the node should be included as a backend in a gateway. |
| Defaults to true if not set. |  |
| `network` *[NetworkReference](./index.md#networkreference)* |  |
| `validator` *boolean* |  |
| `validatorConfig` *[ValidatorConfig](./index.md#validatorconfig)* |  |
| `telemetry` *[TelemetryConfig](./index.md#telemetryconfig)* |  |
| `syncMode` *string* |  |
| `pruneBlockInterval` *integer* |  |
| `pruneDistance` *integer* |  |
| `rpcMethods` *string array* |  |
| `maxPeers` *integer* |  |
| `consensusKey` *[Credentials](./index.md#credentials)* |  |

#### TempoNodeServiceSpec[​](./index.md#temponodeservicespec "Direct link to TempoNodeServiceSpec")

TempoNodeServiceSpec defines the desired state of TempoNodeService

*Appears in:*

- [TempoNodeService](./index.md#temponodeservice)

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
| `config` *[TempoNodeServiceConfig](./index.md#temponodeserviceconfig)* |  |

#### UnlockEntry[​](./index.md#unlockentry "Direct link to UnlockEntry")

*Appears in:*

- [AvalancheLocalAllocation](./index.md#avalanchelocalallocation)

| Field | Description |
| --- | --- |
| `amount` *integer* |  |
| `locktime` *integer* |  |

#### ValidatorConfig[​](./index.md#validatorconfig "Direct link to ValidatorConfig")

*Appears in:*

- [TempoNodeServiceConfig](./index.md#temponodeserviceconfig)

| Field | Description |
| --- | --- |
| `kms` *[ServiceReference](./index.md#servicereference)* |  |
| `validatorAddress` *string* |  |
| `rewardRecipient` *string* |  |

#### ValidatorNetworkType[​](./index.md#validatornetworktype "Direct link to ValidatorNetworkType")

*Underlying type:* `string`

*Appears in:*

- [CantonValidatorNetworkConfig](./index.md#cantonvalidatornetworkconfig)
