---
title: "Platform API reference"
source: https://docs.kaleido.io/software/api-references/core-api
scraped_at: 2026-07-24T12:52:02.814Z
---

# Platform API reference

## Packages[​](./index.md#packages "Direct link to Packages")

- [common.kaleido.io/common](./index.md#commonkaleidoiocommon)
- [externaldns.k8s.io/v1alpha1](./index.md#externaldnsk8siov1alpha1)
- [platform.kaleido.io/v1alpha1](./index.md#platformkaleidoiov1alpha1)
- [traefik.io/v1alpha1](./index.md#traefikiov1alpha1)

## common.kaleido.io/common[​](./index.md#commonkaleidoiocommon "Direct link to common.kaleido.io/common")

Package common contains API Schema definitions for the assetplatform v1alpha1 API group

#### APIGatewayConfig[​](./index.md#apigatewayconfig "Direct link to APIGatewayConfig")

*Appears in:*

- [PlatformConfig](./index.md#platformconfig)

| Field | Description |
| --- | --- |
| `externalEndpointEnabled` *boolean* |  |
| `externalEndpointTLSSecret` *string* |  |
| `maxConnections` *integer* | MaxConnections defines the max HTTP connections (or really concurrent requests) that can be made to the API Gateway per account |
| `requestsPerSecond` *integer* | RequestsPerSecond defines the allowed HTTP request rate that can be made to the API Gateway per account |

#### APILimit[​](./index.md#apilimit "Direct link to APILimit")

*Appears in:*

- [APILimits](./index.md#apilimits)

| Field | Description |
| --- | --- |
| `rate` *integer* |  |
| `connections` *integer* |  |

#### APILimits[​](./index.md#apilimits "Direct link to APILimits")

*Appears in:*

- [RuntimeOverride](./index.md#runtimeoverride)
- [RuntimeResourceOverrideSpec](./index.md#runtimeresourceoverridespec)

| Field | Description |
| --- | --- |
| `http` *[APILimit](./index.md#apilimit)* |  |
| `websocket` *[APILimit](./index.md#apilimit)* |  |

#### AWSKMSEncryptionConfig[​](./index.md#awskmsencryptionconfig "Direct link to AWSKMSEncryptionConfig")

*Appears in:*

- [DeprecatedEncryptionConfig](./index.md#deprecatedencryptionconfig)
- [EncryptionConfig](./index.md#encryptionconfig)
- [EncryptionKeyConfig](./index.md#encryptionkeyconfig)
- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `keyId` *string* |  |
| `region` *string* |  |
| `accessKeyId` *string* | Deprecated |
| `secretAccessKey` *string* | Deprecated |
| `accessKey` *[SecretRef](./index.md#secretref)* |  |

#### AWSS3[​](./index.md#awss3 "Direct link to AWSS3")

*Appears in:*

- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `region` *string* |  |
| `bucket` *string* |  |
| `pathPrefix` *string* |  |
| `accessKey` *[SecretRef](./index.md#secretref)* |  |
| `accessRole` *string* |  |
| `serverSideEncryption` *string* | If set, all PUT requests to S3 buckets will include the x-amz-server-side-encryption header with this value |

#### AccessControl[​](./index.md#accesscontrol "Direct link to AccessControl")

AccessControl defines the mechanism for implementing authorisation

*Appears in:*

- [InstanceAccessControl](./index.md#instanceaccesscontrol)

| Field | Description |
| --- | --- |
| `enabled` *boolean* |  |
| `seed` *[Seed](./index.md#seed)* |  |

#### ArtifactRegistryInternalOCIConfig[​](./index.md#artifactregistryinternalociconfig "Direct link to ArtifactRegistryInternalOCIConfig")

ArtifactRegistryInternalOCIConfig defines the configuration for the internal OCI registry port that is exposed to allow containerd to pull images from the registries within the same Kubernetes cluster.

*Appears in:*

- [PlatformConfig](./index.md#platformconfig)

| Field | Description |
| --- | --- |
| `networking` *[ArtifactRegistryOCINetworkingMode](./index.md#artifactregistryocinetworkingmode)* | Networking controls how the internal registries are made available to the cluster - either via NodePort (KinD only currently) or ClusterIP. |
| `tlsSecret` *[SecretRef](./index.md#secretref)* | TLSSecret provides the TLS secret for the hostname(s) in use by the internal registries - it must be |
| signed by a CA the worker nodes trust in order for containerd to pull images from the registries. |  |
| `dnsDomain` *string* | DNSDomain is the domain to be used for deriving the FQDNs for the internal registries. For ClusterIP and |
| and other networking modes, this is appended to the registry name to form the FQDN. Note this requires the |  |
| 'externaldns' operator option to be enabled. |  |
| `staticHostname` *string* | StaticHostname is the hostname to be used for the internal registries. For NodePort networking, this is |
| the hostname of the node port service such as localhost. |  |

#### ArtifactRegistryOCINetworkingMode[​](./index.md#artifactregistryocinetworkingmode "Direct link to ArtifactRegistryOCINetworkingMode")

*Underlying type:* `string`

*Appears in:*

- [ArtifactRegistryInternalOCIConfig](./index.md#artifactregistryinternalociconfig)

#### AutoscalerConfig[​](./index.md#autoscalerconfig "Direct link to AutoscalerConfig")

*Appears in:*

- [PlatformConfig](./index.md#platformconfig)

| Field | Description |
| --- | --- |
| `minReplicas` *integer* |  |
| `maxReplicas` *integer* |  |

#### AzureBlob[​](./index.md#azureblob "Direct link to AzureBlob")

*Appears in:*

- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `accountName` *string* |  |
| `accountKey` *[SecretRef](./index.md#secretref)* |  |
| `storageContainer` *string* |  |
| `pathPrefix` *string* |  |

#### AzureKeyVaultEncryptionConfig[​](./index.md#azurekeyvaultencryptionconfig "Direct link to AzureKeyVaultEncryptionConfig")

*Appears in:*

- [DeprecatedEncryptionConfig](./index.md#deprecatedencryptionconfig)
- [EncryptionConfig](./index.md#encryptionconfig)
- [EncryptionKeyConfig](./index.md#encryptionkeyconfig)
- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `vaultName` *string* |  |
| `keyName` *string* |  |
| `keyVersion` *string* |  |

#### Basic[​](./index.md#basic "Direct link to Basic")

*Appears in:*

- [Auth](./index.md#auth)

| Field | Description |
| --- | --- |
| `username` *string* |  |
| `password` *string* |  |
| `passwordfile` *string* |  |

#### Catalog[​](./index.md#catalog "Direct link to Catalog")

*Appears in:*

- [ServiceProvider](./index.md#serviceprovider)

| Field | Description |
| --- | --- |
| `secret` *[SecretRef](./index.md#secretref)* |  |
| `file` *string* |  |

#### ConfigMapKeyRef[​](./index.md#configmapkeyref "Direct link to ConfigMapKeyRef")

ConfigMapKeyRef references a specific key within a Kubernetes ConfigMap. If Key is omitted, defaults are determined by the consuming field (typically "ca.crt").

*Appears in:*

- [SeedBootstrapOAuth](./index.md#seedbootstrapoauth)

| Field | Description |
| --- | --- |
| `name` *string* | Name of the ConfigMap. |
| `key` *string* | Key within the ConfigMap data. Optional; the consumer defines the default. |

#### Connection[​](./index.md#connection "Direct link to Connection")

*Appears in:*

- [Status](./index.md#status)

| Field | Description |
| --- | --- |
| `type` *string* |  |
| `value` *string* |  |

#### CredSet[​](./index.md#credset "Direct link to CredSet")

*Appears in:*

- [Network](./index.md#network)
- [Service](./index.md#service)

| Field | Description |
| --- | --- |
| `secret` *[SecretRef](./index.md#secretref)* | internal (crd) |

#### CredSetRef[​](./index.md#credsetref "Direct link to CredSetRef")

*Underlying type:* `string`

*Appears in:*

- [Credentials](./index.md#credentials)
- [Network](./index.md#network)
- [Service](./index.md#service)

#### CredentialsConfig[​](./index.md#credentialsconfig "Direct link to CredentialsConfig")

*Appears in:*

- [Credentials](./index.md#credentials)

| Field | Description |
| --- | --- |
| `password` *string* |  |
| `username` *string* |  |

#### DNSResolver[​](./index.md#dnsresolver "Direct link to DNSResolver")

*Appears in:*

- [DeploymentZoneNetworkConnectivityDNSNameserver](./index.md#deploymentzonenetworkconnectivitydnsnameserver)
- [NameserverSpec](./index.md#nameserverspec)

| Field | Description |
| --- | --- |
| `domain` *string* | Domain is the domain to be resolved. It is required. |
| `nameservers` *string array* | Can be a list of IPs or a list of hostnames, max 3 matching the resov.conf format. |

#### Deployment[​](./index.md#deployment "Direct link to Deployment")

*Appears in:*

- [Runtime](./index.md#runtime)

| Field | Description |
| --- | --- |
| `zone` *string* |  |
| `subZone` *string* |  |
| `dnsRegistrations` *string array* | DNSRegistrations is a list of bindings to existing DNSRegistration resources. A Runtime refers to these, |
| in order to have the resulting host(s) from the registrations be "attached" to the Runtime's connectivity. |  |

#### DeploymentMode[​](./index.md#deploymentmode "Direct link to DeploymentMode")

*Underlying type:* `string`

*Appears in:*

- [PlatformConfig](./index.md#platformconfig)

#### DeploymentZone[​](./index.md#deploymentzone "Direct link to DeploymentZone")

*Appears in:*

- [RuntimesConfig](./index.md#runtimesconfig)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `displayName` *string* |  |
| `selector` *[NodeSelectorTerm](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#nodeselectorterm-v1-core)* |  |
| `applicability` *[DeploymentZoneApplicability](./index.md#deploymentzoneapplicability)* |  |
| `networkConnectivity` *[DeploymentZoneNetworkConnectivity](./index.md#deploymentzonenetworkconnectivity)* |  |
| `subZones` *[DeploymentZoneConfig](./index.md#deploymentzoneconfig) array* |  |

#### DeploymentZoneApplicability[​](./index.md#deploymentzoneapplicability "Direct link to DeploymentZoneApplicability")

*Appears in:*

- [DeploymentZone](./index.md#deploymentzone)
- [DeploymentZoneConfig](./index.md#deploymentzoneconfig)

| Field | Description |
| --- | --- |
| `deprecated` *boolean* |  |
| `restricted` *boolean* |  |
| `applicableTypes` *string* |  |

#### DeploymentZoneConfig[​](./index.md#deploymentzoneconfig "Direct link to DeploymentZoneConfig")

*Appears in:*

- [DeploymentZone](./index.md#deploymentzone)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `displayName` *string* |  |
| `selector` *[NodeSelectorTerm](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#nodeselectorterm-v1-core)* |  |
| `applicability` *[DeploymentZoneApplicability](./index.md#deploymentzoneapplicability)* |  |
| `networkConnectivity` *[DeploymentZoneNetworkConnectivity](./index.md#deploymentzonenetworkconnectivity)* |  |

#### DeploymentZoneNetworkConnection[​](./index.md#deploymentzonenetworkconnection "Direct link to DeploymentZoneNetworkConnection")

*Appears in:*

- [DeploymentZoneNetworkConnectivity](./index.md#deploymentzonenetworkconnectivity)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `type` *[DeploymentZoneNetworkConnectionType](./index.md#deploymentzonenetworkconnectiontype)* |  |
| `cidrs` *string array* |  |
| `additionalNetworkPolicyPeers` *[NetworkPolicyPeer](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#networkpolicypeer-v1-networking) array* |  |

#### DeploymentZoneNetworkConnectionType[​](./index.md#deploymentzonenetworkconnectiontype "Direct link to DeploymentZoneNetworkConnectionType")

*Underlying type:* `string`

*Appears in:*

- [DeploymentZoneNetworkConnection](./index.md#deploymentzonenetworkconnection)

#### DeploymentZoneNetworkConnectivity[​](./index.md#deploymentzonenetworkconnectivity "Direct link to DeploymentZoneNetworkConnectivity")

*Appears in:*

- [DeploymentZone](./index.md#deploymentzone)
- [DeploymentZoneConfig](./index.md#deploymentzoneconfig)

| Field | Description |
| --- | --- |
| `type` *[DeploymentZoneNetworkConnectivityType](./index.md#deploymentzonenetworkconnectivitytype)* |  |
| `serviceLoadBalancer` *[DeploymentZoneNetworkConnectivityServiceLoadBalancer](./index.md#deploymentzonenetworkconnectivityserviceloadbalancer)* |  |
| `connection` *[DeploymentZoneNetworkConnection](./index.md#deploymentzonenetworkconnection)* |  |
| `ipPoolName` *string* |  |
| `reservedIPs` *string array* |  |
| `dns` *[DeploymentZoneNetworkConnectivityDNS](./index.md#deploymentzonenetworkconnectivitydns)* |  |
| `connections` *[DeploymentZoneNetworkConnection](./index.md#deploymentzonenetworkconnection) array* | deprecated |

#### DeploymentZoneNetworkConnectivityDNS[​](./index.md#deploymentzonenetworkconnectivitydns "Direct link to DeploymentZoneNetworkConnectivityDNS")

*Appears in:*

- [DeploymentZoneNetworkConnectivity](./index.md#deploymentzonenetworkconnectivity)

| Field | Description |
| --- | --- |
| `registrationDomains` *[DeploymentZoneNetworkConnectivityDNSDomains](./index.md#deploymentzonenetworkconnectivitydnsdomains)* | RegistrationDomains are appended to subdomains of DNSRegistrations, providing Runtimes with one or more |
| static hostnames via ExternalDNS's DNSEndpoints. |  |
| `nameserver` *[DeploymentZoneNetworkConnectivityDNSNameserver](./index.md#deploymentzonenetworkconnectivitydnsnameserver)* | Nameservers is used to define an optional, internal nameserver for the zone. It useful for resolving private/internal |
| domains and providing basic DNS security in the form of blackholing. |  |

#### DeploymentZoneNetworkConnectivityDNSDomains[​](./index.md#deploymentzonenetworkconnectivitydnsdomains "Direct link to DeploymentZoneNetworkConnectivityDNSDomains")

*Appears in:*

- [DeploymentZoneNetworkConnectivityDNS](./index.md#deploymentzonenetworkconnectivitydns)

| Field | Description |
| --- | --- |
| `primary` *string* | Primary is the first domain to be used for DNS registrations and building endpoints/advertisements/etc. It is required. |
| `additional` *string array* | Additional is a list of additional domains to be used for DNS registrations. It is optional and intended to be used for blue-green migration scenarios. |

#### DeploymentZoneNetworkConnectivityDNSNameserver[​](./index.md#deploymentzonenetworkconnectivitydnsnameserver "Direct link to DeploymentZoneNetworkConnectivityDNSNameserver")

*Appears in:*

- [DeploymentZoneNetworkConnectivityDNS](./index.md#deploymentzonenetworkconnectivitydns)

| Field | Description |
| --- | --- |
| `resolvers` *[DNSResolver](./index.md#dnsresolver) array* | Resolvers are used to define upstream nameservers for specific domains. They are required, and configure |
| the underlying CoreDNS server with forwarder rules. Unlike, Kubernetes DNS config, hostnames can be provided |  |
| for the nameservers, assuming the hostnames are on resolvable domains.. |  |
| `blockedDomains` *string array* | BlockedDomains are domains which are not allowed to be resolved by the nameserver. If provided, |
| they will be blackholed and not forwarded to upstream nameservers nor the cluster's default nameserver. |  |

#### DeploymentZoneNetworkConnectivityServiceLoadBalancer[​](./index.md#deploymentzonenetworkconnectivityserviceloadbalancer "Direct link to DeploymentZoneNetworkConnectivityServiceLoadBalancer")

*Appears in:*

- [DeploymentZoneNetworkConnectivity](./index.md#deploymentzonenetworkconnectivity)

| Field | Description |
| --- | --- |
| `provider` *[DeploymentZoneNetworkConnectivityServiceLoadBalancerProvider](./index.md#deploymentzonenetworkconnectivityserviceloadbalancerprovider)* |  |
| `cidrs` *string array* |  |
| `annotations` *object (keys:string, values:string)* |  |

#### DeploymentZoneNetworkConnectivityServiceLoadBalancerProvider[​](./index.md#deploymentzonenetworkconnectivityserviceloadbalancerprovider "Direct link to DeploymentZoneNetworkConnectivityServiceLoadBalancerProvider")

*Underlying type:* `string`

*Appears in:*

- [DeploymentZoneNetworkConnectivityServiceLoadBalancer](./index.md#deploymentzonenetworkconnectivityserviceloadbalancer)

#### DeploymentZoneNetworkConnectivityType[​](./index.md#deploymentzonenetworkconnectivitytype "Direct link to DeploymentZoneNetworkConnectivityType")

*Underlying type:* `string`

*Appears in:*

- [DeploymentZoneNetworkConnectivity](./index.md#deploymentzonenetworkconnectivity)

#### DeprecatedEncryptionConfig[​](./index.md#deprecatedencryptionconfig "Direct link to DeprecatedEncryptionConfig")

*Appears in:*

- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `twoPartEncryptionTriggerSize` *integer* |  |
| `kms` *[AWSKMSEncryptionConfig](./index.md#awskmsencryptionconfig)* |  |
| `keyVault` *[AzureKeyVaultEncryptionConfig](./index.md#azurekeyvaultencryptionconfig)* |  |
| `gcpKMS` *[GoogleCloudKMSEncryptionConfig](./index.md#googlecloudkmsencryptionconfig)* |  |
| `plainTextKey` *string* |  |
| `local` *[LocalAESEncryptionConfig](./index.md#localaesencryptionconfig)* |  |

#### EncryptionConfig[​](./index.md#encryptionconfig "Direct link to EncryptionConfig")

*Appears in:*

- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `automaticKeyRotationEnabled` *boolean* |  |
| `twoPartEncryptionTriggerSize` *integer* |  |
| `type` *[EncryptionProviderType](./index.md#encryptionprovidertype)* |  |
| `awsKMS` *[AWSKMSEncryptionConfig](./index.md#awskmsencryptionconfig)* |  |
| `azKeyVault` *[AzureKeyVaultEncryptionConfig](./index.md#azurekeyvaultencryptionconfig)* |  |
| `gcloudKMS` *[GoogleCloudKMSEncryptionConfig](./index.md#googlecloudkmsencryptionconfig)* |  |
| `localAES` *[LocalAESEncryptionConfig](./index.md#localaesencryptionconfig)* |  |
| `secondary` *[EncryptionKeyConfig](./index.md#encryptionkeyconfig)* | Secondary encryption configuration (optional, used for key rotation) |

#### EncryptionKeyConfig[​](./index.md#encryptionkeyconfig "Direct link to EncryptionKeyConfig")

EncryptionKeyConfig defines a single encryption key configuration Only one of the encryption types should be specified

*Appears in:*

- [EncryptionConfig](./index.md#encryptionconfig)

| Field | Description |
| --- | --- |
| `twoPartEncryptionTriggerSize` *integer* |  |
| `type` *[EncryptionProviderType](./index.md#encryptionprovidertype)* |  |
| `awsKMS` *[AWSKMSEncryptionConfig](./index.md#awskmsencryptionconfig)* |  |
| `azKeyVault` *[AzureKeyVaultEncryptionConfig](./index.md#azurekeyvaultencryptionconfig)* |  |
| `gcloudKMS` *[GoogleCloudKMSEncryptionConfig](./index.md#googlecloudkmsencryptionconfig)* |  |
| `localAES` *[LocalAESEncryptionConfig](./index.md#localaesencryptionconfig)* |  |

#### EncryptionProviderType[​](./index.md#encryptionprovidertype "Direct link to EncryptionProviderType")

*Underlying type:* `string`

EncryptionProviderType defines the supported encryption provider types

*Appears in:*

- [EncryptionConfig](./index.md#encryptionconfig)
- [EncryptionKeyConfig](./index.md#encryptionkeyconfig)

#### Endpoint[​](./index.md#endpoint "Direct link to Endpoint")

*Underlying type:* `string`

*Appears in:*

- [Service](./index.md#service)

#### EnvVar[​](./index.md#envvar "Direct link to EnvVar")

[https://pkg.go.dev/k8s.io/api/core/v1#EnvVar](https://pkg.go.dev/k8s.io/api/core/v1#EnvVar)

*Appears in:*

- [APIGatewaySpec](./index.md#apigatewayspec)
- [AccessManagerSpec](./index.md#accessmanagerspec)
- [NATSServerSpec](./index.md#natsserverspec)
- [NameserverSpec](./index.md#nameserverspec)
- [ObservabilityManagerSpec](./index.md#observabilitymanagerspec)
- [Override](./index.md#override)
- [PlatformOverride](./index.md#platformoverride)
- [ServiceManagerSpec](./index.md#servicemanagerspec)
- [UISpec](./index.md#uispec)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `value` *string* |  |
| `valueFrom` *[EnvVarSource](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#envvarsource-v1-core)* |  |

#### FFRestyProxy[​](./index.md#ffrestyproxy "Direct link to FFRestyProxy")

*Appears in:*

- [FFRestyHTTPClientEndpointConfig](./index.md#ffrestyhttpclientendpointconfig)

| Field | Description |
| --- | --- |
| `url` *string* | URL of the proxy |

#### FFRestyRetry[​](./index.md#ffrestyretry "Direct link to FFRestyRetry")

*Appears in:*

- [FFRestyHTTPClientConnectionConfig](./index.md#ffrestyhttpclientconnectionconfig)

| Field | Description |
| --- | --- |
| `enabled` *boolean* | Whether retry is enabled on the actions performed over this HTTP request (does not disable retry at higher layers) |
| `count` *integer* | The maximum number of retries |
| `initWaitTime` *string* | The initial retry delay |
| `maxWaitTime` *string* | The maximum retry delay |
| `errorStatusCodeRegex` *string* | Regex matched against the full HTTP status line (e.g. "502 Bad Gateway") to decide whether to retry. |
| When nil or empty string, all non-2xx responses are retried. |  |

#### FFRestyThrottle[​](./index.md#ffrestythrottle "Direct link to FFRestyThrottle")

*Appears in:*

- [FFRestyHTTPClientConnectionConfig](./index.md#ffrestyhttpclientconnectionconfig)

| Field | Description |
| --- | --- |
| `burst` *integer* | The maximum number of requests that can be made in a short period of time before the throttling kicks in. |
| `requestsPerSecond` *integer* | The average rate at which requests are allowed to pass through over time. |

#### Features[​](./index.md#features "Direct link to Features")

*Appears in:*

- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `override` *string array* | Replaces the full toggle list (manifest defaults are not used). When set, additional and exclude are ignored. |
| `additional` *string array* | Appended to manifest defaults (replaces top-level toggles); group names expand to member toggles. |
| `exclude` *string array* | Removed after manifest + additional are merged (and groups expanded). On clash with additional, exclude wins. Ignored when override is set. |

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

#### FileRef[​](./index.md#fileref "Direct link to FileRef")

Reference to a File from a FileSet The convention is `#<file set name>.<file name>`

*Appears in:*

- [RSAKeyPair](./index.md#rsakeypair)
- [Secp256k1KeyPair](./index.md#secp256k1keypair)
- [X509Certificate](./index.md#x509certificate)

| Field | Description |
| --- | --- |
| `fileRef` *string* | External |

#### FileSet[​](./index.md#fileset "Direct link to FileSet")

*Appears in:*

- [Network](./index.md#network)
- [Service](./index.md#service)

| Field | Description |
| --- | --- |
| `secret` *[InternalSecretRef](./index.md#internalsecretref)* | internal (crd) |

#### FileSetRef[​](./index.md#filesetref "Direct link to FileSetRef")

*Appears in:*

- [Network](./index.md#network)

| Field | Description |
| --- | --- |
| `fileSetRef` *string* | External |

#### GCPCloudStorage[​](./index.md#gcpcloudstorage "Direct link to GCPCloudStorage")

*Appears in:*

- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `projectId` *string* |  |
| `accountKey` *[SecretRef](./index.md#secretref)* |  |
| `bucket` *string* |  |
| `pathPrefix` *string* |  |

#### GolangDebugTuning[​](./index.md#golangdebugtuning "Direct link to GolangDebugTuning")

*Appears in:*

- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `enabled` *boolean* |  |
| `port` *integer* |  |
| `address` *string* |  |

#### GoogleCloudKMSEncryptionConfig[​](./index.md#googlecloudkmsencryptionconfig "Direct link to GoogleCloudKMSEncryptionConfig")

*Appears in:*

- [DeprecatedEncryptionConfig](./index.md#deprecatedencryptionconfig)
- [EncryptionConfig](./index.md#encryptionconfig)
- [EncryptionKeyConfig](./index.md#encryptionkeyconfig)
- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `keyResourceName` *string* |  |
| `serviceAccountJSON` *string* | deprecated |
| `serviceAccount` *[SecretRef](./index.md#secretref)* |  |

#### HTTP[​](./index.md#http "Direct link to HTTP")

*Appears in:*

- [APIGatewayConfig](./index.md#apigatewayconfig)
- [AccessManagerConfig](./index.md#accessmanagerconfig)
- [ServiceManagerConfig](./index.md#servicemanagerconfig)

| Field | Description |
| --- | --- |
| `auth` *string* |  |
| `publicURL` *string* |  |

#### Host[​](./index.md#host "Direct link to Host")

*Underlying type:* `string`

*Appears in:*

- [Service](./index.md#service)

#### HostItem[​](./index.md#hostitem "Direct link to HostItem")

*Appears in:*

- [Ingress](./index.md#ingress)

| Field | Description |
| --- | --- |
| `host` *string* |  |
| `type` *[HostType](./index.md#hosttype)* |  |

#### HostType[​](./index.md#hosttype "Direct link to HostType")

*Underlying type:* `string`

HostType describes the configuration types for a host

*Appears in:*

- [HostItem](./index.md#hostitem)

#### Ingress[​](./index.md#ingress "Direct link to Ingress")

Ingress defines the configurations for ingressing traffic to the APIGateway. It is required in order to expose the APIGateway to the outside world, making it aware of the DNS zone hosts it expects to serve traffic for. Optionally, it can be configured to manage an Kubernetes Ingress resource automatically, disable the conventional Ingress resource, or ignore Ingress resources altogether.

*Appears in:*

- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `managementMode` *[IngressManagementMode](./index.md#ingressmanagementmode)* |  |
| `enabled` *boolean* | Deprecated: use ManagementMode instead |
| `className` *string* | ClassName defines what IngressClass to use for the managed Ingress, it is recommended to set this rather than falling back to your cluster's default. |
| `controller` *[IngressSupportedController](./index.md#ingresssupportedcontroller)* | Controller explicitly identifies the ingress controller reconciling this Ingress, telling the operator |
| which annotation dialect (nginx / haproxy / traefik) to emit. When unset the operator falls back to |  |
| suffix-matching on ClassName ("...nginx", "...haproxy", "...traefik"). |  |

Supported values match each project's canonical IngressClass.spec.controller string:

- k8s.io/ingress-nginx ([https://kubernetes.github.io/ingress-nginx/](https://kubernetes.github.io/ingress-nginx/))
- haproxy-ingress.github.io/controller ([https://haproxy-ingress.github.io/](https://haproxy-ingress.github.io/))
- traefik.io/ingress-controller ([https://doc.traefik.io/traefik/](https://doc.traefik.io/traefik/))

Traefik notes:

- Selecting `traefik.io/ingress-controller` engages the operator's native Traefik integration, which manages TLSOption, Middleware and ServersTransport CRDs for mTLS / gRPC. This requires the `traefik-ingress` operator option to be enabled and matching RBAC granted; the validating webhook will reject Instances that target Traefik without the option set.
- If you instead enable Traefik's kubernetesIngressNGINX provider (which translates `nginx.ingress.kubernetes.io/*` annotations into Traefik configuration), set Controller to `k8s.io/ingress-nginx` (or use a class name suffixed with "nginx"). That path does not require the `traefik-ingress` operator option or any Traefik CRDs. | | `annotations` *object (keys:string, values:string)* | Annotations allows for merging additional annotations to managed Ingress, configuring performance and security settings of the Ingress primarily. | | `hosts` *[HostItem](./index.md#hostitem) array* | Hosts is required in order to configure APIGateway to serve traffic for the specified hosts. | | `tls` *[TLSItem](./index.md#tlsitem) array* | | | `disableDefaultAnnotations` *boolean* | | | `from` *[NetworkPolicyPeer](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#networkpolicypeer-v1-networking)* | From appends an additional network policy rule to the APIGW allowing traffic from the expected Ingress controller. This is recommended when the 'networkpolicies' operator option is enabled, regardless of the ManagementMode / Enabled. |

#### IngressManagementMode[​](./index.md#ingressmanagementmode "Direct link to IngressManagementMode")

*Underlying type:* `string`

IngressManagementMode defines how ingress resources should be managed

*Appears in:*

- [Ingress](./index.md#ingress)

#### IngressSupportedController[​](./index.md#ingresssupportedcontroller "Direct link to IngressSupportedController")

*Underlying type:* `string`

IngressSupportedController defines the name/type of the Ingress controller being used to reconcile the Ingress resource and the class being used. Values match the canonical IngressClass.spec.controller string published by each project:

- NGINX Ingress: [https://kubernetes.github.io/ingress-nginx/](https://kubernetes.github.io/ingress-nginx/)
- HAProxy Ingress (jcmoraisjr): [https://haproxy-ingress.github.io/](https://haproxy-ingress.github.io/)
- Traefik: [https://doc.traefik.io/traefik/](https://doc.traefik.io/traefik/)

*Appears in:*

- [Ingress](./index.md#ingress)

#### InstanceConfig[​](./index.md#instanceconfig "Direct link to InstanceConfig")

common config - goes into config map - so that it can be used by dynamic CRs later

*Appears in:*

- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `podAnnotations` *object (keys:string, values:string)* | Allows for adding extra annotations specifically for all Pods associated with the Instance and managed by the operator |
| `podLabels` *object (keys:string, values:string)* | Allows for adding extra labels specifically for all Pods associated with the Instance and managed by the operator, does not affect selector labels |
| `podSecurityContext` *[PodSecurityContext](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#podsecuritycontext-v1-core)* | Allows for controlling the pod-level security context for all Pods associated with the Instance and managed by the operator |
| `securityContext` *[SecurityContext](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#securitycontext-v1-core)* | Allows for controlling the container-level security context for all containers in all Pods associated with the Instance and managed by the operator |
| `tolerations` *[Toleration](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#toleration-v1-core) array* | Allows for controlling the tolerations for all Pods associated with the Instance and managed by the operator |
| `affinity` *[Affinity](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#affinity-v1-core)* | Allows for controlling the affinity (node and pod) for all Pods associated with the Instance and managed by the operator |
| `clusterDomain` *string* | Allows specifying the custom cluster domain as opposed to the default 'cluster.local' |
| `dnsConfig` *[PodDNSConfig](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#poddnsconfig-v1-core)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `goDebug` *[GolangDebugTuning](./index.md#golangdebugtuning)* |  |
| `serviceAccount` *[ObjectReference](./index.md#objectreference)* | Specifies the Kubernetes service account to use for all Pods associated with the Instance and managed by the operator |
| `awsS3` *[AWSS3](./index.md#awss3)* | global instance resource config |
| `azureBlob` *[AzureBlob](./index.md#azureblob)* |  |
| `gcpCloudStorage` *[GCPCloudStorage](./index.md#gcpcloudstorage)* |  |
| `postgres` *[PostgresDatabaseConfig](./index.md#postgresdatabaseconfig)* |  |
| `issuer` *[IssuerRef](./index.md#issuerref)* | Issuer defines the CA which will be used to dynamically provision x509 certificates for private data managers, securing either mTLS or PKCS7 communications |
| `encryption` *[EncryptionConfig](./index.md#encryptionconfig)* | global instance encryption config |
| `encryptionConfig` *[DeprecatedEncryptionConfig](./index.md#deprecatedencryptionconfig)* | deprecated use Encryption instead |
| `mtlsEnabled` *boolean* | moved to mtls config section |
| `globalWebhookTlsConfig` *[LocalObjectReference](./index.md#localobjectreference)* | global MTLS config |
| `internalIssuerName` *string* |  |
| `internalIssuerKind` *string* |  |
| `internalMTLSSecret` *[LocalObjectReference](./index.md#localobjectreference)* |  |
| `paused` *boolean* |  |
| `organizationId` *string* |  |
| `instanceId` *string* |  |
| `ingress` *[Ingress](./index.md#ingress)* | Ingress defines the platform ingress config and routing controls, it is required. |
| `metrics` *[MetricsConfig](./index.md#metricsconfig)* |  |
| `features` *[Features](./index.md#features)* | features |
| `quota` *[QuotaConfig](./index.md#quotaconfig)* | instance quota |
| `runtimes` *[RuntimesConfig](./index.md#runtimesconfig)* | runtimes config |
| `platform` *[PlatformConfig](./index.md#platformconfig)* | platform config |
| `podIsolation` *[PodIsolationConfig](./index.md#podisolationconfig)* | pod isolation config |
| `storage` *[Storage](./index.md#storage)* | Deprecated: Storage config is defined on the RuntimesConfig.StorageTypes or PlatformConfig.Storage |
| `overrides` *[Overrides](./index.md#overrides)* | deprecated |
| `nodeSelector` *object (keys:string, values:string)* | deprecated - use Affinity and RuntimesConfig.DeploymentZones |
| `size` *[Size](./index.md#size)* | deprecated - use PlatformConfig.Size |
| `defaultRuntimeSize` *[Size](./index.md#size)* | deprecated - use RuntimesConfig.DefaultSize |
| `toggles` *string array* | Deprecated: use features.additional when possible. If both are set, additional wins (not combined). Still used when features.additional is empty (legacy). |
| `storageClass` *string* | deprecated |
| `accessManager` *[ObjectReference](./index.md#objectreference)* | INTERNAL - ought not be in the CR ... |
| `apiGateway` *[ObjectReference](./index.md#objectreference)* |  |
| `accessControlEnabled` *boolean* |  |

#### InstanceConfigRef[​](./index.md#instanceconfigref "Direct link to InstanceConfigRef")

*Underlying type:* `[ObjectReference](./index.md#objectreference)`

*Appears in:*

- [APIGatewaySpec](./index.md#apigatewayspec)
- [AccessManagerSpec](./index.md#accessmanagerspec)
- [EnvironmentSpec](./index.md#environmentspec)
- [HostnameSpec](./index.md#hostnamespec)
- [NATSServerSpec](./index.md#natsserverspec)
- [NameserverSpec](./index.md#nameserverspec)
- [Network](./index.md#network)
- [NetworkAuthenticatedNodeSetSpec](./index.md#networkauthenticatednodesetspec)
- [ObservabilityManagerSpec](./index.md#observabilitymanagerspec)
- [Runtime](./index.md#runtime)
- [Service](./index.md#service)
- [ServiceManagerSpec](./index.md#servicemanagerspec)
- [UISpec](./index.md#uispec)

| Field | Description |
| --- | --- |
| `kind` *string* |  |
| `namespace` *string* |  |
| `name` *string* |  |
| `apiVersion` *string* |  |
| `resourceVersion` *string* |  |

#### InternalSecretRef[​](./index.md#internalsecretref "Direct link to InternalSecretRef")

*Appears in:*

- [FileSet](./index.md#fileset)

| Field | Description |
| --- | --- |
| `name` *string* |  |

#### IssuerRef[​](./index.md#issuerref "Direct link to IssuerRef")

*Appears in:*

- [Certificate](./index.md#certificate)
- [InstanceAccessControl](./index.md#instanceaccesscontrol)
- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)
- [MTLS](./index.md#mtls)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `kind` *string* |  |

#### JSON[​](./index.md#json "Direct link to JSON")

*Appears in:*

- [Log](./index.md#log)

| Field | Description |
| --- | --- |
| `enabled` *boolean* |  |
| `fields` *[Fields](./index.md#fields)* |  |

#### LocalAESEncryptionConfig[​](./index.md#localaesencryptionconfig "Direct link to LocalAESEncryptionConfig")

*Appears in:*

- [DeprecatedEncryptionConfig](./index.md#deprecatedencryptionconfig)
- [EncryptionConfig](./index.md#encryptionconfig)
- [EncryptionKeyConfig](./index.md#encryptionkeyconfig)
- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `secret` *[SecretKeySelector](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#secretkeyselector-v1-core)* |  |

#### LocalObjectReference[​](./index.md#localobjectreference "Direct link to LocalObjectReference")

[https://pkg.go.dev/k8s.io/api/core/v1#LocalObjectReference](https://pkg.go.dev/k8s.io/api/core/v1#LocalObjectReference)

*Appears in:*

- [AccessManagerSpec](./index.md#accessmanagerspec)
- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)
- [MTLS](./index.md#mtls)
- [NameserverSpec](./index.md#nameserverspec)
- [Override](./index.md#override)

| Field | Description |
| --- | --- |
| `name` *string* |  |

#### LogLevel[​](./index.md#loglevel "Direct link to LogLevel")

*Underlying type:* `string`

*Appears in:*

- [APIGatewaySpec](./index.md#apigatewayspec)
- [AccessManagerSpec](./index.md#accessmanagerspec)
- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)
- [Log](./index.md#log)
- [NATSServerSpec](./index.md#natsserverspec)
- [NameserverSpec](./index.md#nameserverspec)
- [ObservabilityManagerSpec](./index.md#observabilitymanagerspec)
- [Override](./index.md#override)
- [PlatformOverride](./index.md#platformoverride)
- [Runtime](./index.md#runtime)
- [RuntimeResourceOverrideSpec](./index.md#runtimeresourceoverridespec)
- [ServiceManagerSpec](./index.md#servicemanagerspec)
- [UISpec](./index.md#uispec)

#### MetricsCardinality[​](./index.md#metricscardinality "Direct link to MetricsCardinality")

*Underlying type:* `string`

*Appears in:*

- [MetricsConfig](./index.md#metricsconfig)

#### MetricsConfig[​](./index.md#metricsconfig "Direct link to MetricsConfig")

*Appears in:*

- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `enabled` *boolean* |  |
| `cardinality` *[MetricsCardinality](./index.md#metricscardinality)* |  |
| `scrapeInterval` *[Duration](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#duration-v1-meta)* |  |

#### NATType[​](./index.md#nattype "Direct link to NATType")

*Underlying type:* `string`

*Appears in:*

- [RuntimeConnectivityEndpoint](./index.md#runtimeconnectivityendpoint)

#### NetworkRef[​](./index.md#networkref "Direct link to NetworkRef")

*Appears in:*

- [ExternalPeersSpec](./index.md#externalpeersspec)
- [NetworkAuthenticatedNodeSetSpec](./index.md#networkauthenticatednodesetspec)
- [Service](./index.md#service)

| Field | Description |
| --- | --- |
| `kind` *string* |  |
| `namespace` *string* |  |
| `name` *string* |  |
| `apiVersion` *string* |  |
| `resourceVersion` *string* |  |

#### ObjectReference[​](./index.md#objectreference "Direct link to ObjectReference")

[https://pkg.go.dev/k8s.io/api/core/v1#ObjectReference](https://pkg.go.dev/k8s.io/api/core/v1#ObjectReference)

*Appears in:*

- [APIGatewayConfig](./index.md#apigatewayconfig)
- [APIGatewaySpec](./index.md#apigatewayspec)
- [AccessManagerSpec](./index.md#accessmanagerspec)
- [EnvironmentRef](./index.md#environmentref)
- [InstanceConfig](./index.md#instanceconfig)
- [InstanceConfigRef](./index.md#instanceconfigref)
- [InstanceRef](./index.md#instanceref)
- [InstanceSpec](./index.md#instancespec)
- [NetworkRef](./index.md#networkref)
- [ObservabilityManagerSpec](./index.md#observabilitymanagerspec)
- [RuntimeRef](./index.md#runtimeref)
- [ServiceBinding](./index.md#servicebinding)
- [ServiceManagerSpec](./index.md#servicemanagerspec)
- [UISpec](./index.md#uispec)

| Field | Description |
| --- | --- |
| `kind` *string* |  |
| `namespace` *string* |  |
| `name` *string* |  |
| `apiVersion` *string* |  |
| `resourceVersion` *string* |  |

#### Override[​](./index.md#override "Direct link to Override")

*Appears in:*

- [Overrides](./index.md#overrides)

| Field | Description |
| --- | --- |
| `image` *[Image](./index.md#image)* |  |
| `imagePullSecrets` *[LocalObjectReference](./index.md#localobjectreference) array* |  |
| `env` *[EnvVar](./index.md#envvar) array* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `resources` *[ResourceRequirements](./index.md#resourcerequirements)* |  |
| `persistentVolume` *[PersistentVolume](./index.md#persistentvolume)* | deprecated |
| `replicas` *integer* |  |

#### Overrides[​](./index.md#overrides "Direct link to Overrides")

*Underlying type:* `[map[string]*Override](#map[string]*override)`

*Appears in:*

- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)

#### PersistentVolume[​](./index.md#persistentvolume "Direct link to PersistentVolume")

*Appears in:*

- [BootstrappedPVC](./index.md#bootstrappedpvc)
- [Override](./index.md#override)

| Field | Description |
| --- | --- |
| `annotations` *object (keys:string, values:string)* |  |
| `accessModes` *[PersistentVolumeAccessMode](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#persistentvolumeaccessmode-v1-core) array* |  |
| `storageClass` *string* |  |
| `size` *[Quantity](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#quantity-resource-api)* |  |

#### PlatformBackgroundReconcilerQueues[​](./index.md#platformbackgroundreconcilerqueues "Direct link to PlatformBackgroundReconcilerQueues")

*Appears in:*

- [PlatformReconcilerConfig](./index.md#platformreconcilerconfig)

| Field | Description |
| --- | --- |
| `networkWorkers` *integer* |  |
| `runtimeWorkers` *integer* |  |
| `serviceWorkers` *integer* |  |
| `credsetWorkers` *integer* |  |
| `filesetWorkers` *integer* |  |
| `environmentWorkers` *integer* |  |

#### PlatformConfig[​](./index.md#platformconfig "Direct link to PlatformConfig")

*Appears in:*

- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `deploymentMode` *[DeploymentMode](./index.md#deploymentmode)* |  |
| `autoscalers` *[AutoscalerConfig](./index.md#autoscalerconfig)* |  |
| `size` *[Size](./index.md#size)* |  |
| `reconciler` *[PlatformReconcilerConfig](./index.md#platformreconcilerconfig)* |  |
| `apiGateway` *[APIGatewayConfig](./index.md#apigatewayconfig)* |  |
| `artifactRegistry` *[ArtifactRegistryInternalOCIConfig](./index.md#artifactregistryinternalociconfig)* | ArtifactRegistry configures the internal OCI registries for custom runtimes images run on Kubernetes |
| by the platform. |  |

#### PlatformReconcilerAutoPause[​](./index.md#platformreconcilerautopause "Direct link to PlatformReconcilerAutoPause")

*Appears in:*

- [PlatformReconcilerConfig](./index.md#platformreconcilerconfig)

| Field | Description |
| --- | --- |
| `enabled` *boolean* |  |
| `interval` *integer* |  |
| `ignoredAccounts` *string array* |  |
| `ignoredEnvironments` *string array* |  |

#### PlatformReconcilerConfig[​](./index.md#platformreconcilerconfig "Direct link to PlatformReconcilerConfig")

*Appears in:*

- [PlatformConfig](./index.md#platformconfig)

| Field | Description |
| --- | --- |
| `resyncInterval` *integer* |  |
| `autoPause` *[PlatformReconcilerAutoPause](./index.md#platformreconcilerautopause)* |  |
| `k8sClientQPS` *integer* |  |
| `k8sClientBurst` *integer* |  |
| `foregroundQueues` *[PlatformReconcilerQueues](./index.md#platformreconcilerqueues)* |  |
| `backgroundQueues` *[PlatformBackgroundReconcilerQueues](./index.md#platformbackgroundreconcilerqueues)* |  |

#### PlatformReconcilerQueues[​](./index.md#platformreconcilerqueues "Direct link to PlatformReconcilerQueues")

*Appears in:*

- [PlatformBackgroundReconcilerQueues](./index.md#platformbackgroundreconcilerqueues)
- [PlatformReconcilerConfig](./index.md#platformreconcilerconfig)

| Field | Description |
| --- | --- |
| `networkWorkers` *integer* |  |
| `runtimeWorkers` *integer* |  |
| `serviceWorkers` *integer* |  |
| `credsetWorkers` *integer* |  |
| `filesetWorkers` *integer* |  |

#### PodIsolationConfig[​](./index.md#podisolationconfig "Direct link to PodIsolationConfig")

*Appears in:*

- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `egress` *[NetworkPolicyEgressRule](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#networkpolicyegressrule-v1-networking)* |  |

#### PostgresDatabaseConfig[​](./index.md#postgresdatabaseconfig "Direct link to PostgresDatabaseConfig")

*Appears in:*

- [AccessManagerConfig](./index.md#accessmanagerconfig)
- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)
- [ServiceManagerConfig](./index.md#servicemanagerconfig)

| Field | Description |
| --- | --- |
| `hostname` *string* |  |
| `port` *integer* |  |
| `auth` *[SecretRef](./index.md#secretref)* |  |
| `sslmode` *[SSLMode](./index.md#sslmode)* |  |
| `tlscertificates` *[SecretRef](./index.md#secretref)* |  |
| `caCertificates` *[SecretRef](./index.md#secretref)* |  |
| `clientCertificates` *[SecretRef](./index.md#secretref)* |  |
| `databaseNamePrefix` *string* |  |
| `dbname` *string* | Deprecated: use DatabaseNamePrefix instead |

#### QuotaConfig[​](./index.md#quotaconfig "Direct link to QuotaConfig")

*Appears in:*

- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `runtimeCredits` *integer* |  |
| `storageLimit` *integer* |  |

#### RedisClientType[​](./index.md#redisclienttype "Direct link to RedisClientType")

*Underlying type:* `string`

Deprecated

*Appears in:*

- [RedisConfig](./index.md#redisconfig)

#### RedisTLSConfig[​](./index.md#redistlsconfig "Direct link to RedisTLSConfig")

*Appears in:*

- [RedisConfig](./index.md#redisconfig)

| Field | Description |
| --- | --- |
| `enabled` *boolean* |  |

#### ReplicaCount[​](./index.md#replicacount "Direct link to ReplicaCount")

*Underlying type:* `integer`

*Appears in:*

- [APIGatewaySpec](./index.md#apigatewayspec)
- [AccessManagerSpec](./index.md#accessmanagerspec)
- [NATSServerSpec](./index.md#natsserverspec)
- [NameserverSpec](./index.md#nameserverspec)
- [ObservabilityManagerSpec](./index.md#observabilitymanagerspec)
- [PlatformOverride](./index.md#platformoverride)
- [Runtime](./index.md#runtime)
- [ServiceManagerSpec](./index.md#servicemanagerspec)
- [UISpec](./index.md#uispec)

#### ResourceRequirements[​](./index.md#resourcerequirements "Direct link to ResourceRequirements")

[https://pkg.go.dev/k8s.io/api/core/v1#ResourceRequirements](https://pkg.go.dev/k8s.io/api/core/v1#ResourceRequirements)

*Appears in:*

- [APIGatewaySpec](./index.md#apigatewayspec)
- [AccessManagerSpec](./index.md#accessmanagerspec)
- [NATSServerSpec](./index.md#natsserverspec)
- [NameserverSpec](./index.md#nameserverspec)
- [ObservabilityManagerSpec](./index.md#observabilitymanagerspec)
- [Override](./index.md#override)
- [PlatformOverride](./index.md#platformoverride)
- [RuntimeOverride](./index.md#runtimeoverride)
- [RuntimeResourceOverrideSpec](./index.md#runtimeresourceoverridespec)
- [ServiceManagerSpec](./index.md#servicemanagerspec)
- [UISpec](./index.md#uispec)

#### RuntimeConnectivityEndpoint[​](./index.md#runtimeconnectivityendpoint "Direct link to RuntimeConnectivityEndpoint")

*Appears in:*

- [ServiceConnectivity](./index.md#serviceconnectivity)

| Field | Description |
| --- | --- |
| `host` *string* |  |
| `port` *integer* |  |
| `protocol` *string* |  |
| `scheme` *string* |  |
| `nat` *[NATType](./index.md#nattype)* |  |
| `ca` *string* |  |
| `cert` *string* |  |

#### RuntimeRef[​](./index.md#runtimeref "Direct link to RuntimeRef")

*Appears in:*

- [DNSRegistrationSpec](./index.md#dnsregistrationspec)
- [Service](./index.md#service)

| Field | Description |
| --- | --- |
| `kind` *string* |  |
| `namespace` *string* |  |
| `name` *string* |  |
| `apiVersion` *string* |  |
| `resourceVersion` *string* |  |

#### RuntimeStorage[​](./index.md#runtimestorage "Direct link to RuntimeStorage")

*Appears in:*

- [Runtime](./index.md#runtime)

| Field | Description |
| --- | --- |
| `type` *string* |  |
| `size` *[Quantity](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#quantity-resource-api)* |  |

#### RuntimesConfig[​](./index.md#runtimesconfig "Direct link to RuntimesConfig")

*Appears in:*

- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `paused` *boolean* |  |
| `deploymentZones` *[DeploymentZone](./index.md#deploymentzone) array* |  |
| `storageTypes` *[StorageType](./index.md#storagetype) array* |  |
| `defaultDeploymentZone` *string* |  |
| `defaultSize` *[Size](./index.md#size)* |  |
| `defaultStorageType` *string* |  |
| `scratchStorage` *[ScratchStorageConfig](./index.md#scratchstorageconfig)* |  |

#### SSLMode[​](./index.md#sslmode "Direct link to SSLMode")

*Underlying type:* `string`

*Appears in:*

- [PostgresDatabaseConfig](./index.md#postgresdatabaseconfig)

#### ScratchStorageConfig[​](./index.md#scratchstorageconfig "Direct link to ScratchStorageConfig")

*Appears in:*

- [RuntimesConfig](./index.md#runtimesconfig)

| Field | Description |
| --- | --- |
| `type` *[ScratchStorageType](./index.md#scratchstoragetype)* |  |
| `ephemeral` *[ScratchStorageEphemeral](./index.md#scratchstorageephemeral)* |  |

#### ScratchStorageEphemeral[​](./index.md#scratchstorageephemeral "Direct link to ScratchStorageEphemeral")

*Appears in:*

- [ScratchStorageConfig](./index.md#scratchstorageconfig)

| Field | Description |
| --- | --- |
| `className` *string* |  |
| `annotations` *object (keys:string, values:string)* |  |
| `accessModes` *[PersistentVolumeAccessMode](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#persistentvolumeaccessmode-v1-core) array* |  |

#### ScratchStorageType[​](./index.md#scratchstoragetype "Direct link to ScratchStorageType")

*Underlying type:* `string`

*Appears in:*

- [ScratchStorageConfig](./index.md#scratchstorageconfig)

#### SecretKeyRef[​](./index.md#secretkeyref "Direct link to SecretKeyRef")

SecretKeyRef references a specific key within a Kubernetes Secret. If Key is omitted, defaults are determined by the consuming field (typically "ca.crt").

*Appears in:*

- [SeedBootstrapOAuth](./index.md#seedbootstrapoauth)

| Field | Description |
| --- | --- |
| `name` *string* | Name of the Secret. |
| `key` *string* | Key within the Secret data. Optional; the consumer defines the default. |

#### SecretRef[​](./index.md#secretref "Direct link to SecretRef")

*Appears in:*

- [AWSKMSEncryptionConfig](./index.md#awskmsencryptionconfig)
- [AWSS3](./index.md#awss3)
- [AccessManagerSpec](./index.md#accessmanagerspec)
- [ArtifactRegistryInternalOCIConfig](./index.md#artifactregistryinternalociconfig)
- [AzureBlob](./index.md#azureblob)
- [Catalog](./index.md#catalog)
- [CredSet](./index.md#credset)
- [GCPCloudStorage](./index.md#gcpcloudstorage)
- [GoogleCloudKMSEncryptionConfig](./index.md#googlecloudkmsencryptionconfig)
- [MountedSecret](./index.md#mountedsecret)
- [PostgresDatabaseConfig](./index.md#postgresdatabaseconfig)
- [RedisConfig](./index.md#redisconfig)

| Field | Description |
| --- | --- |
| `secretName` *string* |  |

#### Seed[​](./index.md#seed "Direct link to Seed")

Seed configures the initial identity provider and root account created on first Instance reconciliation. These settings are immutable after the Instance is created; subsequent changes must be made via the platform UI or API.

*Appears in:*

- [AccessControl](./index.md#accesscontrol)
- [AccessManagerConfig](./index.md#accessmanagerconfig)
- [InstanceAccessControl](./index.md#instanceaccesscontrol)

| Field | Description |
| --- | --- |
| `accountName` *string* | Name of the root account. Defaults to "account1". |
| `idpName` *string* | Name of the initial identity provider. Defaults to "idp1". |
| `userJITEnabled` *boolean* | Whether user just-in-time (JIT) provisioning is enabled for the root account. |
| Mutually exclusive with SCIMEnabled. |  |
| `userJITDefaultGroup` *string* | Group to add users to when JIT provisioning is enabled. |
| `validationPolicy` *string* | Rego policy for validating claims in ID/access tokens or user info for the root account. |
| `scimEnabled` *boolean* | Whether SCIM provisioning is enabled for the root account. |
| Mutually exclusive with UserJITEnabled. |  |
| `bootstrapApplication` *[SeedBootstrapApplication](./index.md#seedbootstrapapplication)* | Bootstrap application configuration for automated platform setup via OAuth. |

#### SeedBootstrapApplication[​](./index.md#seedbootstrapapplication "Direct link to SeedBootstrapApplication")

SeedBootstrapApplication configures an account-admin OAuth application created automatically within the root account, intended for IaC automation (e.g. Terraform).

*Appears in:*

- [Seed](./index.md#seed)

| Field | Description |
| --- | --- |
| `name` *string* | Name of the bootstrap application. |
| `oauth` *[SeedBootstrapOAuth](./index.md#seedbootstrapoauth)* | OAuth identity provider configuration for verifying the bootstrap application's JWT. |
| `validationPolicy` *string* | Rego policy for validating claims within the bearer JWT presented by the bootstrap application. |

#### SeedBootstrapOAuth[​](./index.md#seedbootstrapoauth "Direct link to SeedBootstrapOAuth")

SeedBootstrapOAuth configures how the platform verifies JWTs presented by the bootstrap application.

*Appears in:*

- [SeedBootstrapApplication](./index.md#seedbootstrapapplication)

| Field | Description |
| --- | --- |
| `issuer` *string* | Expected 'iss' claim in JWTs presented to the platform. |
| `jwksEndpoint` *string* | URL endpoint to download the JWKS signing keys from. |
| `jwks` *string* | In-line JWKS object, used when a remote endpoint is not available. |
| `audience` *string* | Required 'aud' (Audience) claim for application access tokens. |
| `authorizedParty` *string* | Required 'azp' (Authorized Party) claim for application access tokens. |
| `caCertificate` *string* | PEM-encoded CA certificate to trust the TLS certificates of the OIDC/JWKS endpoints. |
| `caCertificateRef` *[SecretKeyRef](./index.md#secretkeyref)* | Reference to a Secret containing the CA certificate, as an alternative to inline CACertificate. |
| If Key is omitted, defaults to "ca.crt". |  |
| `caCertificateConfigMapRef` *[ConfigMapKeyRef](./index.md#configmapkeyref)* | Reference to a ConfigMap containing the CA certificate, as an alternative to inline CACertificate. |
| If Key is omitted, defaults to "ca.crt". Useful for the auto-populated kube-root-ca.crt ConfigMap. |  |

#### ServiceBinding[​](./index.md#servicebinding "Direct link to ServiceBinding")

*Appears in:*

- [Service](./index.md#service)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `type` *string* |  |
| `service` *[ObjectReference](./index.md#objectreference)* |  |
| `network` *[ObjectReference](./index.md#objectreference)* |  |

#### ServiceProvider[​](./index.md#serviceprovider "Direct link to ServiceProvider")

*Appears in:*

- [InstanceSpec](./index.md#instancespec)
- [ServiceManagerConfig](./index.md#servicemanagerconfig)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `catalog` *[Catalog](./index.md#catalog)* |  |

#### ServiceReference[​](./index.md#servicereference "Direct link to ServiceReference")

*Appears in:*

- [AssetManagerServiceReference](./index.md#assetmanagerservicereference)
- [FireflyServiceReference](./index.md#fireflyservicereference)

| Field | Description |
| --- | --- |
| `binding` *string* | internal |
| `id` *string* | external |

#### ServiceRetryConfig[​](./index.md#serviceretryconfig "Direct link to ServiceRetryConfig")

ServiceRetryConfig is the user-facing retry settings for a service reference. Omit retry entirely to use only translator defaults; set retry to override specific fields.

*Appears in:*

- [ServiceReferenceWithRetryConfig](./index.md#servicereferencewithretryconfig)

| Field | Description |
| --- | --- |
| `attempts` *integer* |  |
| `initialDelay` *string* |  |
| `maxDelay` *string* |  |
| `errorStatusCodeRegex` *string* |  |

#### SimpleEnv[​](./index.md#simpleenv "Direct link to SimpleEnv")

*Appears in:*

- [Runtime](./index.md#runtime)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `value` *string* |  |

#### Size[​](./index.md#size "Direct link to Size")

*Underlying type:* `string`

*Appears in:*

- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)
- [PlatformConfig](./index.md#platformconfig)
- [Runtime](./index.md#runtime)
- [RuntimesConfig](./index.md#runtimesconfig)

#### Storage[​](./index.md#storage "Direct link to Storage")

deprecated

*Appears in:*

- [InstanceConfig](./index.md#instanceconfig)
- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `className` *string* | Name of the storage class |
| `annotations` *object (keys:string, values:string)* | Additional annotations to be added onto PVC as default values, they can be overridden by runtime configurations |
| `quotaPerRuntime` *[Quantity](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#quantity-resource-api)* | Specifies the max size of PVC any runtime can request in Kaleido Platform |

#### StorageProvisioner[​](./index.md#storageprovisioner "Direct link to StorageProvisioner")

*Underlying type:* `string`

*Appears in:*

- [StorageType](./index.md#storagetype)

#### StorageType[​](./index.md#storagetype "Direct link to StorageType")

*Appears in:*

- [RuntimesConfig](./index.md#runtimesconfig)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `className` *string* |  |
| `displayName` *string* |  |
| `description` *string* |  |
| `annotations` *object (keys:string, values:string)* |  |
| `defaultSize` *[Quantity](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#quantity-resource-api)* |  |
| `minSize` *[Quantity](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#quantity-resource-api)* |  |
| `maxSize` *[Quantity](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#quantity-resource-api)* |  |
| `fixedSize` *[Quantity](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#quantity-resource-api)* |  |
| `quota` *[Quantity](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#quantity-resource-api)* |  |
| `accessModes` *[PersistentVolumeAccessMode](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#persistentvolumeaccessmode-v1-core) array* |  |
| `applicability` *[StorageTypeApplicability](./index.md#storagetypeapplicability)* |  |
| `storageProvisioner` *[StorageProvisioner](./index.md#storageprovisioner)* |  |

#### StorageTypeApplicability[​](./index.md#storagetypeapplicability "Direct link to StorageTypeApplicability")

*Appears in:*

- [StorageType](./index.md#storagetype)

| Field | Description |
| --- | --- |
| `enabled` *boolean* |  |
| `deprecated` *boolean* |  |
| `restricted` *boolean* |  |
| `applicableTypes` *string* |  |

#### TLS[​](./index.md#tls "Direct link to TLS")

*Appears in:*

- [FFRestyHTTPClientTLSConfig](./index.md#ffrestyhttpclienttlsconfig)

| Field | Description |
| --- | --- |
| `insecureSkipHostVerify` *boolean* |  |
| `caFile` *string* |  |
| `certFile` *string* |  |
| `clientAuth` *boolean* |  |
| `enabled` *boolean* |  |
| `keyFile` *string* |  |

#### TLSItem[​](./index.md#tlsitem "Direct link to TLSItem")

*Appears in:*

- [Ingress](./index.md#ingress)

| Field | Description |
| --- | --- |
| `secretName` *string* |  |
| `hosts` *string array* |  |

#### ToggleType[​](./index.md#toggletype "Direct link to ToggleType")

*Underlying type:* `string`

*Appears in:*

- [DeprecatedReleaseToggle](./index.md#deprecatedreleasetoggle)

## externaldns.k8s.io/v1alpha1[​](./index.md#externaldnsk8siov1alpha1 "Direct link to externaldns.k8s.io/v1alpha1")

#### Labels[​](./index.md#labels "Direct link to Labels")

*Underlying type:* `object`

*Appears in:*

- [Endpoint](./index.md#endpoint)

#### TTL[​](./index.md#ttl "Direct link to TTL")

*Underlying type:* `integer`

*Appears in:*

- [Endpoint](./index.md#endpoint)

#### Targets[​](./index.md#targets "Direct link to Targets")

*Underlying type:* `string array`

*Appears in:*

- [Endpoint](./index.md#endpoint)

## platform.kaleido.io/v1alpha1[​](./index.md#platformkaleidoiov1alpha1 "Direct link to platform.kaleido.io/v1alpha1")

Package v1alpha1 contains API Schema definitions for the firefly v1alpha1 API group

### Resource Types[​](./index.md#resource-types "Direct link to Resource Types")

- [APIGateway](./index.md#apigateway)
- [AccessManager](./index.md#accessmanager)
- [DNSRegistration](./index.md#dnsregistration)
- [Environment](./index.md#environment)
- [ExternalPeers](./index.md#externalpeers)
- [Hostname](./index.md#hostname)
- [Instance](./index.md#instance)
- [NATSServer](./index.md#natsserver)
- [Nameserver](./index.md#nameserver)
- [NetworkAuthenticatedNodeSet](./index.md#networkauthenticatednodeset)
- [ObservabilityManager](./index.md#observabilitymanager)
- [RuntimeResourceOverride](./index.md#runtimeresourceoverride)
- [ServiceManager](./index.md#servicemanager)
- [UI](./index.md#ui)

#### APIGateway[​](./index.md#apigateway "Direct link to APIGateway")

APIGateway is the Schema for the apigateways API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `platform.kaleido.io/v1alpha1` |
| `kind` *string* | `APIGateway` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[APIGatewaySpec](./index.md#apigatewayspec)* |  |

#### APIGatewayConfig[​](./index.md#apigatewayconfig-1 "Direct link to APIGatewayConfig")

*Appears in:*

- [APIGatewaySpec](./index.md#apigatewayspec)

| Field | Description |
| --- | --- |
| `http` *[HTTP](./index.md#http)* |  |
| `instance` *[ObjectReference](./index.md#objectreference)* |  |
| `maxConnections` *integer* | MaxConnections defines the max HTTP connections (or really concurrent requests) that can be made to the API Gateway per account |
| `requestsPerSecond` *integer* | RequestsPerSecond defines the allowed HTTP request rate that can be made to the API Gateway per account |

#### APIGatewaySpec[​](./index.md#apigatewayspec "Direct link to APIGatewaySpec")

APIGatewaySpec defines the desired state of APIGateway

*Appears in:*

- [APIGateway](./index.md#apigateway)

| Field | Description |
| --- | --- |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* | instance common config map |
| `serviceManager` *[ObjectReference](./index.md#objectreference)* |  |
| `accessManager` *[ObjectReference](./index.md#objectreference)* |  |
| `ui` *[ObjectReference](./index.md#objectreference)* |  |
| `natsServer` *[ObjectReference](./index.md#objectreference)* |  |
| `config` *[APIGatewayConfig](./index.md#apigatewayconfig)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* | Replicas tunes the number of replicas for the override, recommend to use autoscaling or min-3 instead. |
| `env` *[EnvVar](./index.md#envvar)* | Env applies extra environment variables to the workload, useful for adding proxy and service mesh configuration |
| `logLevel` *[LogLevel](./index.md#loglevel)* | LogLevel controls the logging level for the individual workload, overrides the platform's global logging level. Options are error,warn,info,debug,trace. |
| `resources` *[ResourceRequirements](./index.md#resourcerequirements)* | Resources overrides the workload CPU and memory |

#### AccessManager[​](./index.md#accessmanager "Direct link to AccessManager")

AccessManager is the Schema for the accessmanagers API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `platform.kaleido.io/v1alpha1` |
| `kind` *string* | `AccessManager` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[AccessManagerSpec](./index.md#accessmanagerspec)* |  |

#### AccessManagerConfig[​](./index.md#accessmanagerconfig "Direct link to AccessManagerConfig")

*Appears in:*

- [AccessManagerSpec](./index.md#accessmanagerspec)

| Field | Description |
| --- | --- |
| `http` *[HTTP](./index.md#http)* |  |
| `postgres` *[PostgresDatabaseConfig](./index.md#postgresdatabaseconfig)* | deprecated - comes from instance config map |
| `seed` *[Seed](./index.md#seed)* |  |

#### AccessManagerSpec[​](./index.md#accessmanagerspec "Direct link to AccessManagerSpec")

AccessManagerSpec defines the desired state of AccessManager

*Appears in:*

- [AccessManager](./index.md#accessmanager)

| Field | Description |
| --- | --- |
| `jwtSigning` *[SecretRef](./index.md#secretref)* | deprecated |
| `config` *[AccessManagerConfig](./index.md#accessmanagerconfig)* | Access manager specific configurations |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* | instance common config map |
| `oauth` *[LocalObjectReference](./index.md#localobjectreference)* |  |
| `serviceManager` *[ObjectReference](./index.md#objectreference)* |  |
| `natsServer` *[ObjectReference](./index.md#objectreference)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* | Replicas tunes the number of replicas for the override, recommend to use autoscaling or min-3 instead. |
| `env` *[EnvVar](./index.md#envvar)* | Env applies extra environment variables to the workload, useful for adding proxy and service mesh configuration |
| `logLevel` *[LogLevel](./index.md#loglevel)* | LogLevel controls the logging level for the individual workload, overrides the platform's global logging level. Options are error,warn,info,debug,trace. |
| `resources` *[ResourceRequirements](./index.md#resourcerequirements)* | Resources overrides the workload CPU and memory |

#### DNSRegistration[​](./index.md#dnsregistration "Direct link to DNSRegistration")

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `platform.kaleido.io/v1alpha1` |
| `kind` *string* | `DNSRegistration` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[DNSRegistrationSpec](./index.md#dnsregistrationspec)* |  |

#### DNSRegistrationSpec[​](./index.md#dnsregistrationspec "Direct link to DNSRegistrationSpec")

*Appears in:*

- [DNSRegistration](./index.md#dnsregistration)

| Field | Description |
| --- | --- |
| `registeredHosts` *string array* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `runtime` *[RuntimeRef](./index.md#runtimeref)* |  |

#### Environment[​](./index.md#environment "Direct link to Environment")

Environment is the Schema for the envrionments API.

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `platform.kaleido.io/v1alpha1` |
| `kind` *string* | `Environment` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[EnvironmentSpec](./index.md#environmentspec)* |  |

#### EnvironmentSpec[​](./index.md#environmentspec "Direct link to EnvironmentSpec")

EnvironmentSpec defines the desired state of Environment.

*Appears in:*

- [Environment](./index.md#environment)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `accountId` *string* |  |
| `memberId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `version` *string* |  |
| `stopped` *boolean* |  |

#### ExternalIdentity[​](./index.md#externalidentity "Direct link to ExternalIdentity")

*Appears in:*

- [ExternalPeer](./index.md#externalpeer)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `identity` *object (keys:string, values:string)* |  |

#### ExternalPeer[​](./index.md#externalpeer "Direct link to ExternalPeer")

*Appears in:*

- [ExternalPeersSpec](./index.md#externalpeersspec)

| Field | Description |
| --- | --- |
| `hostname` *string* |  |
| `role` *[ExternalPeerRole](./index.md#externalpeerrole)* |  |
| `identities` *[ExternalIdentity](./index.md#externalidentity) array* |  |
| `ports` *[ExternalPeerPort](./index.md#externalpeerport) array* |  |

#### ExternalPeerPort[​](./index.md#externalpeerport "Direct link to ExternalPeerPort")

*Appears in:*

- [ExternalPeer](./index.md#externalpeer)

| Field | Description |
| --- | --- |
| `protocol` *string* |  |
| `name` *string* |  |
| `port` *integer* |  |
| `externalPort` *integer* |  |

#### ExternalPeerRole[​](./index.md#externalpeerrole "Direct link to ExternalPeerRole")

*Underlying type:* `string`

*Appears in:*

- [ExternalPeer](./index.md#externalpeer)

#### ExternalPeers[​](./index.md#externalpeers "Direct link to ExternalPeers")

Deprecated: replaced by NetworkAuthenticatedNodeSet ExternalPeers is the Schema for the externalpeers API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `platform.kaleido.io/v1alpha1` |
| `kind` *string* | `ExternalPeers` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[ExternalPeersSpec](./index.md#externalpeersspec)* |  |

#### ExternalPeersSpec[​](./index.md#externalpeersspec "Direct link to ExternalPeersSpec")

ExternalPeersSpec defines the desired state of ExternalPeers

*Appears in:*

- [ExternalPeers](./index.md#externalpeers)

| Field | Description |
| --- | --- |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `peers` *[ExternalPeer](./index.md#externalpeer) array* |  |

#### Hostname[​](./index.md#hostname "Direct link to Hostname")

Hostname is the Schema for the hostnames API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `platform.kaleido.io/v1alpha1` |
| `kind` *string* | `Hostname` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[HostnameSpec](./index.md#hostnamespec)* |  |

#### HostnameSpec[​](./index.md#hostnamespec "Direct link to HostnameSpec")

HostnameSpec defines the desired state of Hostname

*Appears in:*

- [Hostname](./index.md#hostname)

| Field | Description |
| --- | --- |
| `id` *string* |  |
| `host` *string* |  |
| `subdomain` *string* |  |
| `mtls` *boolean* |  |
| `denyBasicAuth` *boolean* |  |
| `grpc` *boolean* |  |
| `caCertsSecret` *string* |  |
| `type` *[HostnameType](./index.md#hostnametype)* |  |
| `accountId` *string* |  |
| `environmentId` *string* |  |
| `serviceId` *string* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |

#### HostnameType[​](./index.md#hostnametype "Direct link to HostnameType")

*Underlying type:* `string`

*Appears in:*

- [HostnameSpec](./index.md#hostnamespec)

#### Instance[​](./index.md#instance "Direct link to Instance")

Instance is the Schema for the Instance API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `platform.kaleido.io/v1alpha1` |
| `kind` *string* | `Instance` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[InstanceSpec](./index.md#instancespec)* |  |

#### InstanceAccessControl[​](./index.md#instanceaccesscontrol "Direct link to InstanceAccessControl")

Depreacted: InstanceAccessControl defines the mechanism for implementing authorisation

*Appears in:*

- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `enabled` *boolean* |  |
| `seed` *[Seed](./index.md#seed)* |  |
| `certificateIssuer` *[IssuerRef](./index.md#issuerref)* | Deprecated: unused |

#### InstanceSpec[​](./index.md#instancespec "Direct link to InstanceSpec")

InstanceSpec defines the desired state of Instance

*Appears in:*

- [Instance](./index.md#instance)

| Field | Description |
| --- | --- |
| `oauth` *[LocalObjectReference](./index.md#localobjectreference)* | OAuth refers to a local Secret containing the configuration for the platform's initial OIDC client |
| `accessControl` *[InstanceAccessControl](./index.md#instanceaccesscontrol)* | Deprecated: AccessControl is always enabled |
| `mtls` *[MTLS](./index.md#mtls)* | MTLS enables mTLS-secured communications between platform microservices and runtimes, allowing either an Issuer for cert-manager, or a provided shared mTLS Secret, to be used |
| `awsKMS` *[AWSKMSEncryptionConfig](./index.md#awskmsencryptionconfig)* | Deprecated: Use Encryption.AWSKMS instead |
| `localEncryption` *[LocalAESEncryptionConfig](./index.md#localaesencryptionconfig)* | Deprecated: Use Encryption.LocalAES instead |
| `keyVault` *[AzureKeyVaultEncryptionConfig](./index.md#azurekeyvaultencryptionconfig)* | Deprecated: Use Encryption.AzureKeyVault instead |
| `gcpKMS` *[GoogleCloudKMSEncryptionConfig](./index.md#googlecloudkmsencryptionconfig)* | Deprecated: Use Encryption.GCPKMS instead |
| `serviceProviders` *ServiceProvider array* | ServiceProviders is optional, allowing for disabling the default catalogs or enabling custom catalogs |
| `observability` *[PlatformObservabilityManagerBackend](./index.md#platformobservabilitymanagerbackend)* | Observability enables the platform for optional log serving and metrics queries given a properly configured backend. |
| `accessManager` *[PlatformOverride](./index.md#platformoverride)* | AccessManager configures workload overrides for the access-manager microservice. Tuning performance, reliability, and proxies related to logins and permissions. |
| `ui` *[PlatformOverride](./index.md#platformoverride)* | UI configures workload overrides for the ui-server microservice. Tuning performance for frontend serving. |
| `apiGateway` *[PlatformOverride](./index.md#platformoverride)* | APIGateway configures workload overrides for the api-gateway microservice. Tuning performance and reliability for all HTTP/gRPC requests served by the platform. |
| `serviceManager` *[PlatformOverride](./index.md#platformoverride)* | ServiceManager configures workload overrides for the service-manager microservice. Tuning resources for the service resolution and resource reconciliation. |
| `observabilityManager` *[PlatformOverride](./index.md#platformoverride)* | ObservabilityManager configures workload overrides for the observability-manager microservice. Tuning performance for the optional observability features. |
| `podAnnotations` *object (keys:string, values:string)* | Allows for adding extra annotations specifically for all Pods associated with the Instance and managed by the operator |
| `podLabels` *object (keys:string, values:string)* | Allows for adding extra labels specifically for all Pods associated with the Instance and managed by the operator, does not affect selector labels |
| `podSecurityContext` *[PodSecurityContext](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#podsecuritycontext-v1-core)* | Allows for controlling the pod-level security context for all Pods associated with the Instance and managed by the operator |
| `securityContext` *[SecurityContext](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#securitycontext-v1-core)* | Allows for controlling the container-level security context for all containers in all Pods associated with the Instance and managed by the operator |
| `tolerations` *[Toleration](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#toleration-v1-core) array* | Allows for controlling the tolerations for all Pods associated with the Instance and managed by the operator |
| `affinity` *[Affinity](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#affinity-v1-core)* | Allows for controlling the affinity (node and pod) for all Pods associated with the Instance and managed by the operator |
| `clusterDomain` *string* | Allows specifying the custom cluster domain as opposed to the default 'cluster.local' |
| `dnsConfig` *[PodDNSConfig](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#poddnsconfig-v1-core)* |  |
| `logLevel` *[LogLevel](./index.md#loglevel)* |  |
| `goDebug` *[GolangDebugTuning](./index.md#golangdebugtuning)* |  |
| `serviceAccount` *[ObjectReference](./index.md#objectreference)* | Specifies the Kubernetes service account to use for all Pods associated with the Instance and managed by the operator |
| `awsS3` *[AWSS3](./index.md#awss3)* | global instance resource config |
| `azureBlob` *[AzureBlob](./index.md#azureblob)* |  |
| `gcpCloudStorage` *[GCPCloudStorage](./index.md#gcpcloudstorage)* |  |
| `postgres` *[PostgresDatabaseConfig](./index.md#postgresdatabaseconfig)* |  |
| `issuer` *[IssuerRef](./index.md#issuerref)* | Issuer defines the CA which will be used to dynamically provision x509 certificates for private data managers, securing either mTLS or PKCS7 communications |
| `encryption` *[EncryptionConfig](./index.md#encryptionconfig)* | global instance encryption config |
| `encryptionConfig` *[DeprecatedEncryptionConfig](./index.md#deprecatedencryptionconfig)* | deprecated use Encryption instead |
| `mtlsEnabled` *boolean* | moved to mtls config section |
| `globalWebhookTlsConfig` *[LocalObjectReference](./index.md#localobjectreference)* | global MTLS config |
| `internalIssuerName` *string* |  |
| `internalIssuerKind` *string* |  |
| `internalMTLSSecret` *[LocalObjectReference](./index.md#localobjectreference)* |  |
| `paused` *boolean* |  |
| `organizationId` *string* |  |
| `instanceId` *string* |  |
| `ingress` *[Ingress](./index.md#ingress)* | Ingress defines the platform ingress config and routing controls, it is required. |
| `metrics` *[MetricsConfig](./index.md#metricsconfig)* |  |
| `features` *[Features](./index.md#features)* | features |
| `quota` *[QuotaConfig](./index.md#quotaconfig)* | instance quota |
| `runtimes` *[RuntimesConfig](./index.md#runtimesconfig)* | runtimes config |
| `platform` *[PlatformConfig](./index.md#platformconfig)* | platform config |
| `podIsolation` *[PodIsolationConfig](./index.md#podisolationconfig)* | pod isolation config |
| `storage` *[Storage](./index.md#storage)* | Deprecated: Storage config is defined on the RuntimesConfig.StorageTypes or PlatformConfig.Storage |
| `overrides` *[Overrides](./index.md#overrides)* | deprecated |
| `nodeSelector` *object (keys:string, values:string)* | deprecated - use Affinity and RuntimesConfig.DeploymentZones |
| `size` *[Size](./index.md#size)* | deprecated - use PlatformConfig.Size |
| `defaultRuntimeSize` *[Size](./index.md#size)* | deprecated - use RuntimesConfig.DefaultSize |
| `toggles` *string array* | Deprecated: use features.additional when possible. If both are set, additional wins (not combined). Still used when features.additional is empty (legacy). |
| `storageClass` *string* | deprecated |
| `accessManager` *[ObjectReference](./index.md#objectreference)* | INTERNAL - ought not be in the CR ... |
| `apiGateway` *[ObjectReference](./index.md#objectreference)* |  |
| `accessControlEnabled` *boolean* |  |

#### LogManagerBackend[​](./index.md#logmanagerbackend "Direct link to LogManagerBackend")

*Appears in:*

- [ObservabilityManagerSpec](./index.md#observabilitymanagerspec)
- [PlatformObservabilityManagerBackend](./index.md#platformobservabilitymanagerbackend)

| Field | Description |
| --- | --- |
| `type` *[LogManagerBackendType](./index.md#logmanagerbackendtype)* |  |
| `loki` *[LogManagerLoki](./index.md#logmanagerloki)* |  |
| `maxDownloadInterval` *[Duration](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#duration-v1-meta)* |  |

#### LogManagerBackendType[​](./index.md#logmanagerbackendtype "Direct link to LogManagerBackendType")

*Underlying type:* `string`

*Appears in:*

- [LogManagerBackend](./index.md#logmanagerbackend)

#### LogManagerLoki[​](./index.md#logmanagerloki "Direct link to LogManagerLoki")

*Appears in:*

- [LogManagerBackend](./index.md#logmanagerbackend)

| Field | Description |
| --- | --- |
| `host` *string* |  |
| `port` *integer* |  |
| `labelFilters` *object (keys:string, values:string)* |  |
| `accountLabel` *string* |  |
| `environmentLabel` *string* |  |
| `componentLabel` *string* |  |
| `runtimeLabel` *string* |  |
| `maxBytesPerRequest` *integer* |  |

#### MTLS[​](./index.md#mtls "Direct link to MTLS")

MTLS enables mTLS-secured communications between platform microservices and runtimes, allowing either an Issuer for cert-manager, or a provided shared mTLS Secret, to be used

*Appears in:*

- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `enabled` *boolean* | Enabled controls whether every microservice and runtime expects internal mTLS connections, see below for certificate management options |
| `issuer` *[IssuerRef](./index.md#issuerref)* | Issuer for using cert-manager to dynamically provision and automatically rotate mTLS certificates for every microservice and runtime |
| `tlsSecret` *[LocalObjectReference](./index.md#localobjectreference)* | TLSSecret for providing a pre-signed wildcard certificate to the platform, must be valid for '*.${NAMESPACE}.svc.${CLUSTER_DOMAIN}' |

#### MetricManagerBackend[​](./index.md#metricmanagerbackend "Direct link to MetricManagerBackend")

*Appears in:*

- [ObservabilityManagerSpec](./index.md#observabilitymanagerspec)
- [PlatformObservabilityManagerBackend](./index.md#platformobservabilitymanagerbackend)

| Field | Description |
| --- | --- |
| `type` *[MetricManagerBackendType](./index.md#metricmanagerbackendtype)* |  |
| `prometheus` *[MetricManagerPrometheus](./index.md#metricmanagerprometheus)* |  |

#### MetricManagerBackendType[​](./index.md#metricmanagerbackendtype "Direct link to MetricManagerBackendType")

*Underlying type:* `string`

*Appears in:*

- [MetricManagerBackend](./index.md#metricmanagerbackend)

#### MetricManagerPrometheus[​](./index.md#metricmanagerprometheus "Direct link to MetricManagerPrometheus")

*Appears in:*

- [MetricManagerBackend](./index.md#metricmanagerbackend)

| Field | Description |
| --- | --- |
| `host` *string* |  |
| `port` *integer* |  |
| `accountLabel` *string* |  |
| `environmentLabel` *string* |  |
| `runtimeLabel` *string* |  |
| `componentLabel` *string* |  |
| `maxBytesPerRequest` *integer* |  |

#### MissingSecret[​](./index.md#missingsecret "Direct link to MissingSecret")

MissingSecret describes a secret that should exist but doesn't

*Appears in:*

- [SecretCheckResult](./index.md#secretcheckresult)

| Field | Description |
| --- | --- |
| `RequiredSecret` *[RequiredSecret](./index.md#requiredsecret)* |  |
| `Error` *string* |  |

#### NATSServer[​](./index.md#natsserver "Direct link to NATSServer")

NATSServer is the Schema for the natsservers API.

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `platform.kaleido.io/v1alpha1` |
| `kind` *string* | `NATSServer` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[NATSServerSpec](./index.md#natsserverspec)* |  |

#### NATSServerConfig[​](./index.md#natsserverconfig "Direct link to NATSServerConfig")

*Appears in:*

- [NATSServerSpec](./index.md#natsserverspec)

#### NATSServerSpec[​](./index.md#natsserverspec "Direct link to NATSServerSpec")

NATSServerSpec defines the desired state of NATSServer.

*Appears in:*

- [NATSServer](./index.md#natsserver)

| Field | Description |
| --- | --- |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* | instance common config map |
| `config` *[NATSServerConfig](./index.md#natsserverconfig)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* | Replicas tunes the number of replicas for the override, recommend to use autoscaling or min-3 instead. |
| `env` *[EnvVar](./index.md#envvar)* | Env applies extra environment variables to the workload, useful for adding proxy and service mesh configuration |
| `logLevel` *[LogLevel](./index.md#loglevel)* | LogLevel controls the logging level for the individual workload, overrides the platform's global logging level. Options are error,warn,info,debug,trace. |
| `resources` *[ResourceRequirements](./index.md#resourcerequirements)* | Resources overrides the workload CPU and memory |

#### NATType[​](./index.md#nattype-1 "Direct link to NATType")

*Underlying type:* `string`

*Appears in:*

- [NetworkEndpoint](./index.md#networkendpoint)

#### Nameserver[​](./index.md#nameserver "Direct link to Nameserver")

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `platform.kaleido.io/v1alpha1` |
| `kind` *string* | `Nameserver` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[NameserverSpec](./index.md#nameserverspec)* |  |

#### NameserverSpec[​](./index.md#nameserverspec "Direct link to NameserverSpec")

*Appears in:*

- [Nameserver](./index.md#nameserver)

| Field | Description |
| --- | --- |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `resolvers` *[DNSResolver](./index.md#dnsresolver) array* |  |
| `blockedDomains` *string array* |  |
| `allowedIngress` *[NetworkPolicyPeer](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#networkpolicypeer-v1-networking) array* |  |
| `zone` *[LocalObjectReference](./index.md#localobjectreference)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* | Replicas tunes the number of replicas for the override, recommend to use autoscaling or min-3 instead. |
| `env` *[EnvVar](./index.md#envvar)* | Env applies extra environment variables to the workload, useful for adding proxy and service mesh configuration |
| `logLevel` *[LogLevel](./index.md#loglevel)* | LogLevel controls the logging level for the individual workload, overrides the platform's global logging level. Options are error,warn,info,debug,trace. |
| `resources` *[ResourceRequirements](./index.md#resourcerequirements)* | Resources overrides the workload CPU and memory |

#### NetworkAuthenticatedNodeSet[​](./index.md#networkauthenticatednodeset "Direct link to NetworkAuthenticatedNodeSet")

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `platform.kaleido.io/v1alpha1` |
| `kind` *string* | `NetworkAuthenticatedNodeSet` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[NetworkAuthenticatedNodeSetSpec](./index.md#networkauthenticatednodesetspec)* |  |

#### NetworkAuthenticatedNodeSetSpec[​](./index.md#networkauthenticatednodesetspec "Direct link to NetworkAuthenticatedNodeSetSpec")

*Appears in:*

- [NetworkAuthenticatedNodeSet](./index.md#networkauthenticatednodeset)

| Field | Description |
| --- | --- |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* |  |
| `network` *[NetworkRef](./index.md#networkref)* |  |
| `zone` *[LocalObjectReference](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#localobjectreference-v1-core)* |  |
| `peers` *[NetworkPeerNode](./index.md#networkpeernode) array* | Peers is a special, "structured" or expect node role set that most networks will need in order to function |
| `connection` *[LocalObjectReference](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#localobjectreference-v1-core)* | Deprecated, connection is now inferred from the zone |

#### NetworkEndpoint[​](./index.md#networkendpoint "Direct link to NetworkEndpoint")

Can either be a URL/mutiaddr or port,hostname,protocol Used for peering, permissioning, and firewalls

*Appears in:*

- [NetworkPeerNode](./index.md#networkpeernode)

| Field | Description |
| --- | --- |
| `host` *string* |  |
| `port` *integer* |  |
| `hostname` *string* |  |
| `protocol` *string* |  |
| `scheme` *string* |  |
| `nat` *[NATType](./index.md#nattype)* |  |

#### NetworkNode[​](./index.md#networknode "Direct link to NetworkNode")

*Appears in:*

- [NetworkNodeSet](./index.md#networknodeset)
- [NetworkPeerNode](./index.md#networkpeernode)

| Field | Description |
| --- | --- |
| `identity` *string* |  |
| `attributes` *object (keys:string, values:string)* |  |
| `ownerRef` *string* |  |
| `service` *[TypedLocalObjectReference](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#typedlocalobjectreference-v1-core)* |  |
| `accountId` *string* |  |

#### NetworkPeerNode[​](./index.md#networkpeernode "Direct link to NetworkPeerNode")

*Appears in:*

- [NetworkAuthenticatedNodeSetSpec](./index.md#networkauthenticatednodesetspec)

| Field | Description |
| --- | --- |
| `identity` *string* |  |
| `attributes` *object (keys:string, values:string)* |  |
| `ownerRef` *string* |  |
| `service` *[TypedLocalObjectReference](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#typedlocalobjectreference-v1-core)* |  |
| `accountId` *string* |  |
| `endpoints` *[NetworkEndpoint](./index.md#networkendpoint) array* | can be empty for instance-local peering |

#### ObservabilityManager[​](./index.md#observabilitymanager "Direct link to ObservabilityManager")

ObservabilityManager is the Schema for the ObservabilityManagers API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `platform.kaleido.io/v1alpha1` |
| `kind` *string* | `ObservabilityManager` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[ObservabilityManagerSpec](./index.md#observabilitymanagerspec)* |  |

#### ObservabilityManagerRunType[​](./index.md#observabilitymanagerruntype "Direct link to ObservabilityManagerRunType")

*Underlying type:* `string`

*Appears in:*

- [PlatformObservabilityManagerBackend](./index.md#platformobservabilitymanagerbackend)

#### ObservabilityManagerSpec[​](./index.md#observabilitymanagerspec "Direct link to ObservabilityManagerSpec")

ObservabilityManagerSpec defines the desired state of ObservabilityManager

*Appears in:*

- [ObservabilityManager](./index.md#observabilitymanager)

| Field | Description |
| --- | --- |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* | Instance common config map |
| `accessManager` *[ObjectReference](./index.md#objectreference)* |  |
| `serviceManager` *[ObjectReference](./index.md#objectreference)* |  |
| `logBackend` *[LogManagerBackend](./index.md#logmanagerbackend)* |  |
| `metricBackend` *[MetricManagerBackend](./index.md#metricmanagerbackend)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* | Replicas tunes the number of replicas for the override, recommend to use autoscaling or min-3 instead. |
| `env` *[EnvVar](./index.md#envvar)* | Env applies extra environment variables to the workload, useful for adding proxy and service mesh configuration |
| `logLevel` *[LogLevel](./index.md#loglevel)* | LogLevel controls the logging level for the individual workload, overrides the platform's global logging level. Options are error,warn,info,debug,trace. |
| `resources` *[ResourceRequirements](./index.md#resourcerequirements)* | Resources overrides the workload CPU and memory |

#### OverrideScope[​](./index.md#overridescope "Direct link to OverrideScope")

*Underlying type:* `string`

*Appears in:*

- [RuntimeResourceOverrideSpec](./index.md#runtimeresourceoverridespec)

#### PlatformObservabilityManagerBackend[​](./index.md#platformobservabilitymanagerbackend "Direct link to PlatformObservabilityManagerBackend")

*Appears in:*

- [InstanceSpec](./index.md#instancespec)

| Field | Description |
| --- | --- |
| `runType` *[ObservabilityManagerRunType](./index.md#observabilitymanagerruntype)* | RunType configures whether logging, metrics, or both backends are enabled |
| `logBackend` *[LogManagerBackend](./index.md#logmanagerbackend)* | LogBackend configures which logging backend to use. Currently only Grafana Loki is supported. |
| `metricBackend` *[MetricManagerBackend](./index.md#metricmanagerbackend)* | MetricBackend configures which metrics backend to use. Currently only Prometheus query APIs are supported. |

#### PlatformOverride[​](./index.md#platformoverride "Direct link to PlatformOverride")

*Appears in:*

- [APIGatewaySpec](./index.md#apigatewayspec)
- [AccessManagerSpec](./index.md#accessmanagerspec)
- [InstanceSpec](./index.md#instancespec)
- [NATSServerSpec](./index.md#natsserverspec)
- [NameserverSpec](./index.md#nameserverspec)
- [ObservabilityManagerSpec](./index.md#observabilitymanagerspec)
- [ServiceManagerSpec](./index.md#servicemanagerspec)
- [UISpec](./index.md#uispec)

| Field | Description |
| --- | --- |
| `replicas` *[ReplicaCount](./index.md#replicacount)* | Replicas tunes the number of replicas for the override, recommend to use autoscaling or min-3 instead. |
| `env` *[EnvVar](./index.md#envvar)* | Env applies extra environment variables to the workload, useful for adding proxy and service mesh configuration |
| `logLevel` *[LogLevel](./index.md#loglevel)* | LogLevel controls the logging level for the individual workload, overrides the platform's global logging level. Options are error,warn,info,debug,trace. |
| `resources` *[ResourceRequirements](./index.md#resourcerequirements)* | Resources overrides the workload CPU and memory |

#### RequiredSecret[​](./index.md#requiredsecret "Direct link to RequiredSecret")

RequiredSecret describes a secret that must exist for the Instance to function

*Appears in:*

- [MissingSecret](./index.md#missingsecret)
- [SecretCheckResult](./index.md#secretcheckresult)

| Field | Description |
| --- | --- |
| `Name` *string* |  |
| `Description` *string* |  |
| `Field` *string* |  |

#### RuntimeResourceOverride[​](./index.md#runtimeresourceoverride "Direct link to RuntimeResourceOverride")

RuntimeResourceOverride is the Schema for the RuntimeResourceOverride API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `platform.kaleido.io/v1alpha1` |
| `kind` *string* | `RuntimeResourceOverride` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[RuntimeResourceOverrideSpec](./index.md#runtimeresourceoverridespec)* |  |

#### RuntimeResourceOverrideSpec[​](./index.md#runtimeresourceoverridespec "Direct link to RuntimeResourceOverrideSpec")

RuntimeResourceOverrideSpec defines the desired state of RuntimeResourceOverride

*Appears in:*

- [RuntimeResourceOverride](./index.md#runtimeresourceoverride)

| Field | Description |
| --- | --- |
| `scope` *[OverrideScope](./index.md#overridescope)* |  |
| `runtime` *string* | runtime ref |
| `environment` *string* | Scopes to runtimes by reference to environment by kube friendly ID |
| `instance` *string* | Scopes to whole instance by name reference |
| `runtimeType` *string* | Reference to runtimes by type |
| `resources` *[map\[string\]ResourceRequirements](index.md#map%5Bstring%5Dresourcerequirements)* | Resources overrides the workload CPU and memory for each runtime workload |
| `logLevel` *[LogLevel](./index.md#loglevel)* | LogLevel overrides the logging level for each runtime workload |
| `apiLimits` *[APILimits](./index.md#apilimits)* | APILimits overrides the HTTP and WS rate and connection limits for each runtime |
| `image` *[Image](./index.md#image)* | Image overrides the image for each runtime workload |

#### ServiceManager[​](./index.md#servicemanager "Direct link to ServiceManager")

ServiceManager is the Schema for the servicemanagers API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `platform.kaleido.io/v1alpha1` |
| `kind` *string* | `ServiceManager` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[ServiceManagerSpec](./index.md#servicemanagerspec)* |  |

#### ServiceManagerConfig[​](./index.md#servicemanagerconfig "Direct link to ServiceManagerConfig")

*Appears in:*

- [ServiceManagerSpec](./index.md#servicemanagerspec)

| Field | Description |
| --- | --- |
| `http` *[HTTP](./index.md#http)* |  |
| `serviceProviders` *ServiceProvider array* |  |
| `postgres` *[PostgresDatabaseConfig](./index.md#postgresdatabaseconfig)* | deprecated - comes from instance config map |
| `organizationId` *string* |  |
| `instanceId` *string* |  |

#### ServiceManagerSpec[​](./index.md#servicemanagerspec "Direct link to ServiceManagerSpec")

ServiceManagerSpec defines the desired state of ServiceManager

*Appears in:*

- [ServiceManager](./index.md#servicemanager)

| Field | Description |
| --- | --- |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* | Instance common config map |
| `api` *[ObjectReference](./index.md#objectreference)* |  |
| `accessManager` *[ObjectReference](./index.md#objectreference)* |  |
| `LogManager` *[ObjectReference](./index.md#objectreference)* | deprecated - replaced with ObservabilityManager |
| `observabilityManager` *[ObjectReference](./index.md#objectreference)* |  |
| `ui` *[ObjectReference](./index.md#objectreference)* |  |
| `config` *[ServiceManagerConfig](./index.md#servicemanagerconfig)* |  |
| `replicas` *[ReplicaCount](./index.md#replicacount)* | Replicas tunes the number of replicas for the override, recommend to use autoscaling or min-3 instead. |
| `env` *[EnvVar](./index.md#envvar)* | Env applies extra environment variables to the workload, useful for adding proxy and service mesh configuration |
| `logLevel` *[LogLevel](./index.md#loglevel)* | LogLevel controls the logging level for the individual workload, overrides the platform's global logging level. Options are error,warn,info,debug,trace. |
| `resources` *[ResourceRequirements](./index.md#resourcerequirements)* | Resources overrides the workload CPU and memory |

#### UI[​](./index.md#ui "Direct link to UI")

UI is the Schema for the kapuis API

| Field | Description |
| --- | --- |
| `apiVersion` *string* | `platform.kaleido.io/v1alpha1` |
| `kind` *string* | `UI` |
| `metadata` *[ObjectMeta](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.31/#objectmeta-v1-meta)* | Refer to Kubernetes API documentation for fields of `metadata`. |
| `spec` *[UISpec](./index.md#uispec)* |  |

#### UIBranding[​](./index.md#uibranding "Direct link to UIBranding")

*Appears in:*

- [UIConfig](./index.md#uiconfig)

| Field | Description |
| --- | --- |
| `displayName` *string* |  |
| `faviconURL` *string* |  |
| `darkMode` *[UIMode](./index.md#uimode)* |  |
| `lightMode` *[UIMode](./index.md#uimode)* |  |

#### UIInstanceMetadata[​](./index.md#uiinstancemetadata "Direct link to UIInstanceMetadata")

*Appears in:*

- [UIConfig](./index.md#uiconfig)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `id` *string* |  |
| `version` *string* |  |
| `managed` *boolean* |  |

#### UIMode[​](./index.md#uimode "Direct link to UIMode")

*Appears in:*

- [UIBranding](./index.md#uibranding)

| Field | Description |
| --- | --- |
| `logoURL` *string* |  |
| `primaryColor` *string* |  |
| `primaryContrastColor` *string* |  |
| `secondaryColor` *string* |  |
| `secondaryContrastColor` *string* |  |

#### UIRoute[​](./index.md#uiroute "Direct link to UIRoute")

*Appears in:*

- [UIService](./index.md#uiservice)

| Field | Description |
| --- | --- |
| `path` *string* |  |
| `rewrite` *string* |  |

#### UIService[​](./index.md#uiservice "Direct link to UIService")

*Appears in:*

- [UIConfig](./index.md#uiconfig)

| Field | Description |
| --- | --- |
| `name` *string* |  |
| `target` *string* |  |
| `routes` *[UIRoute](./index.md#uiroute) array* |  |

#### UISpec[​](./index.md#uispec "Direct link to UISpec")

UISpec defines the desired state of UI

*Appears in:*

- [UI](./index.md#ui)

| Field | Description |
| --- | --- |
| `api` *[ObjectReference](./index.md#objectreference)* |  |
| `features` *string array* |  |
| `instance` *[InstanceConfigRef](./index.md#instanceconfigref)* | instance common config map |
| `replicas` *[ReplicaCount](./index.md#replicacount)* | Replicas tunes the number of replicas for the override, recommend to use autoscaling or min-3 instead. |
| `env` *[EnvVar](./index.md#envvar)* | Env applies extra environment variables to the workload, useful for adding proxy and service mesh configuration |
| `logLevel` *[LogLevel](./index.md#loglevel)* | LogLevel controls the logging level for the individual workload, overrides the platform's global logging level. Options are error,warn,info,debug,trace. |
| `resources` *[ResourceRequirements](./index.md#resourcerequirements)* | Resources overrides the workload CPU and memory |

#### ValidationError[​](./index.md#validationerror "Direct link to ValidationError")

ValidationError represents a blocking validation error

*Appears in:*

- [ValidationResult](./index.md#validationresult)

| Field | Description |
| --- | --- |
| `Field` *string* |  |
| `Message` *string* |  |

#### ValidationWarning[​](./index.md#validationwarning "Direct link to ValidationWarning")

ValidationWarning represents a non-blocking validation warning

*Appears in:*

- [ValidationResult](./index.md#validationresult)

| Field | Description |
| --- | --- |
| `Field` *string* |  |
| `Message` *string* |  |

## traefik.io/v1alpha1[​](./index.md#traefikiov1alpha1 "Direct link to traefik.io/v1alpha1")

#### ClientAuth[​](./index.md#clientauth "Direct link to ClientAuth")

ClientAuth configures client-side TLS authentication for incoming connections.

*Appears in:*

- [TLSOptionSpec](./index.md#tlsoptionspec)

| Field | Description |
| --- | --- |
| `secretNames` *string array* | SecretNames is the list of Secret names (in the same namespace as the TLSOption) containing |
| trusted client CAs under the `tls.ca` or `ca.crt` key. |  |
| `clientAuthType` *string* | ClientAuthType is one of: NoClientCert, RequestClientCert, RequireAnyClientCert, |
| VerifyClientCertIfGiven, RequireAndVerifyClientCert. |  |

#### ForwardingTimeouts[​](./index.md#forwardingtimeouts "Direct link to ForwardingTimeouts")

*Appears in:*

- [ServersTransportSpec](./index.md#serverstransportspec)

| Field | Description |
| --- | --- |
| `dialTimeout` *string* | DialTimeout as Go duration string (e.g. "30s"). |
| `responseHeaderTimeout` *string* | ResponseHeaderTimeout as Go duration string. |
| `idleConnTimeout` *string* | IdleConnTimeout as Go duration string. |
| `readIdleTimeout` *string* | ReadIdleTimeout as Go duration string (HTTP/2). |
| `pingTimeout` *string* | PingTimeout as Go duration string (HTTP/2). |

#### MiddlewareSpec[​](./index.md#middlewarespec "Direct link to MiddlewareSpec")

*Appears in:*

- [Middleware](./index.md#middleware)

| Field | Description |
| --- | --- |
| `passTLSClientCert` *[PassTLSClientCert](./index.md#passtlsclientcert)* | PassTLSClientCert adds the selected data from the passed client TLS certificate to a header. |
| Equivalent to nginx.ingress.kubernetes.io/auth-tls-pass-certificate-to-upstream. |  |

#### PassTLSClientCert[​](./index.md#passtlsclientcert "Direct link to PassTLSClientCert")

*Appears in:*

- [MiddlewareSpec](./index.md#middlewarespec)

| Field | Description |
| --- | --- |
| `pem` *boolean* | PEM sets the X-Forwarded-Tls-Client-Cert header to the URL-encoded PEM of the client cert. |
| `info` *[TLSClientCertificateInfo](./index.md#tlsclientcertificateinfo)* | Info selects which fields of the client cert to extract into the X-Forwarded-Tls-Client-Cert-Info header. |

#### RootCA[​](./index.md#rootca "Direct link to RootCA")

*Appears in:*

- [ServersTransportSpec](./index.md#serverstransportspec)

| Field | Description |
| --- | --- |
| `secret` *string* |  |
| `configMap` *string* |  |

#### ServersTransportSpec[​](./index.md#serverstransportspec "Direct link to ServersTransportSpec")

*Appears in:*

- [ServersTransport](./index.md#serverstransport)

| Field | Description |
| --- | --- |
| `serverName` *string* | ServerName is the server name used to verify the backend certificate (equivalent to |
| nginx.ingress.kubernetes.io/proxy-ssl-name). |  |
| `insecureSkipVerify` *boolean* | InsecureSkipVerify disables backend certificate verification. |
| `rootCAs` *[RootCA](./index.md#rootca) array* | RootCAsSecrets is a list of Secret names containing trusted CAs for backend verification |
| under the `tls.ca` or `ca.crt` key. |  |
| `certificatesSecrets` *string array* | CertificatesSecrets is a list of Secret names containing client certificates presented to |
| the backend (kubernetes.io/tls type secrets). Equivalent to nginx.ingress.kubernetes.io/proxy-ssl-secret. |  |
| `maxIdleConnsPerHost` *integer* | MaxIdleConnsPerHost controls the maximum idle (keep-alive) connections per host. |
| `disableHTTP2` *boolean* | DisableHTTP2 disables HTTP/2 for connections to backend servers. |
| `peerCertURI` *string* | PeerCertURI defines an URI used to match against SAN URI during the peer certificate verification. |
| `forwardingTimeouts` *[ForwardingTimeouts](./index.md#forwardingtimeouts)* | ForwardingTimeouts defines the timeouts for requests forwarded to backend servers. |

#### TLSClientCertificateInfo[​](./index.md#tlsclientcertificateinfo "Direct link to TLSClientCertificateInfo")

*Appears in:*

- [PassTLSClientCert](./index.md#passtlsclientcert)

| Field | Description |
| --- | --- |
| `notAfter` *boolean* |  |
| `notBefore` *boolean* |  |
| `sans` *boolean* |  |
| `serialNumber` *boolean* |  |
| `subject` *[TLSClientCertificateSubjectDNInfo](./index.md#tlsclientcertificatesubjectdninfo)* |  |
| `issuer` *[TLSClientCertificateIssuerDNInfo](./index.md#tlsclientcertificateissuerdninfo)* |  |

#### TLSClientCertificateIssuerDNInfo[​](./index.md#tlsclientcertificateissuerdninfo "Direct link to TLSClientCertificateIssuerDNInfo")

*Appears in:*

- [TLSClientCertificateInfo](./index.md#tlsclientcertificateinfo)

| Field | Description |
| --- | --- |
| `country` *boolean* |  |
| `province` *boolean* |  |
| `locality` *boolean* |  |
| `organization` *boolean* |  |
| `commonName` *boolean* |  |
| `serialNumber` *boolean* |  |
| `domainComponent` *boolean* |  |

#### TLSClientCertificateSubjectDNInfo[​](./index.md#tlsclientcertificatesubjectdninfo "Direct link to TLSClientCertificateSubjectDNInfo")

*Appears in:*

- [TLSClientCertificateInfo](./index.md#tlsclientcertificateinfo)

| Field | Description |
| --- | --- |
| `country` *boolean* |  |
| `province` *boolean* |  |
| `locality` *boolean* |  |
| `organization` *boolean* |  |
| `organizationalUnit` *boolean* |  |
| `commonName` *boolean* |  |
| `serialNumber` *boolean* |  |
| `domainComponent` *boolean* |  |

#### TLSOptionSpec[​](./index.md#tlsoptionspec "Direct link to TLSOptionSpec")

*Appears in:*

- [TLSOption](./index.md#tlsoption)

| Field | Description |
| --- | --- |
| `minVersion` *string* |  |
| `maxVersion` *string* |  |
| `cipherSuites` *string array* |  |
| `curvePreferences` *string array* |  |
| `clientAuth` *[ClientAuth](./index.md#clientauth)* |  |
| `sniStrict` *boolean* |  |
| `alpnProtocols` *string array* |  |
