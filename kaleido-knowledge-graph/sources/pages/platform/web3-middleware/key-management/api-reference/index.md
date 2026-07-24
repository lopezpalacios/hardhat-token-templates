---
title: "API reference"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/api-reference
scraped_at: 2026-07-23T16:10:49.630Z
---

# API reference

The key manager service has two versioned APIs:

- `/api/v1` - supports wallet resource as a container for keys (**deprecated** and not recommended for usage)
- `/api/v2` - supports keystore resource as a container for keys, and public identifiers for identifying keys

##

### v1 to v2 migration[​](./index.md#v1-to-v2-migration "Direct link to v1 to v2 migration")

Version 2 of the key manager API introduced several new API routes, resources to the service resource model, and a set of enhanced capabilities. Version 1 of the API is still supported but deprecated, and any consumer of the `v1` API is recommended to migrate to `v2`.

When migrating from `v1` to `v2` of the API there are some changes to the APIs that you might need to consider

- The `wallet` resource in the key manager is now called a `keystore` in `v2`. All previous references to the term `wallet` in the key manager service are now `keystore`.
- Routes managing keys that were previously available under the `wallets` resource path are not available in `v2` (e.g. `/api/v1/wallets/{wallet}/keys`). All routes for the management of keys are under `/api/v2/keys`.
- The `address` property of a key has been removed in`v2`. In `v1` this was equivalent to the `address_ethereum` public identifier value that was applicable to all keys. In `v2` it is possible to have public identifier types other than `address_ethereum`. An `address` property in `v2` will now be represented by the value for a public identifier of type `address_ethereum` for that key.
- When creating a key using one of the `/api/v2/keys` routes, the `path` property is not supported as a settable property for the key as was possible for `v1` and will be ignored. When needing to supply a keystore specific property for a key the API supports the use of the `attributes` property to specify keystore provider specific values. Please refer to the documentation for a specific keystore type for more information. Furthermore:
- When creating a new key in a keystore of type `fireblocks` (Fireblocks), you must now provide the identifier for the key as an attribute `account_name` value. Previously the `name` for the key was used. See [Key creation](../keystores/fireblocks/index.md#key-creation) for more information on creating keys in a Fireblocks keystore.
- When creating a new key in a keystore of type `gcpKms` (Google Cloud Key Management), you must now provide the identifier for the key as an attribute `resource_name` value. Previously it was possible to provide the value as the `path` attribute or as the `path` property. See [Key creation](../keystores/gcpkms/index.md#key-creation) for more information on creating keys in a Google Cloud Key Management keystore.
- When creating a new key in a keystore of type `hdwallet` (HD wallet), when wanting to (optionally) identify the key to create it was possible to either provide an attribute `path` value or as the `path` property. You must now provide the identifier for the key as an attribute `bip44_path` value. See [Key creation](../keystores/hdwallets/index.md#key-creation) for more information on creating keys in a HD wallet keystore.
- For fine-grained access control, any keystore permission policies the following inputs to a policy are now considered deprecated:
- `wallet.<property_name>` - due to the rename of wallets to keystores, the `wallet` parent property is superseeded by `keystore`, and thus using `keystore.<property_name>` is recommended over `wallet.<property_name>`.
- `key.address` - due to the removal of `address` property for a key. If a key has a public identifier of a valid ethereum address, then this property will still be set.
- `key.path` - due to the change of the `path` property for a key to `keyHandle`.
- `key.uri` - in `v2` the `v1` spelling of a key's platform URI (`kld:///wallet/{keystoreName}/key/{folderPath}/{keyName}`) is still available as an input but deprecated. The `v2` spelling of a key URI is not available as an input, but can be derived from other inputs to the policy (`keystore.name`, `key.keyPaths` and `key.name`).
- For key constructors the following inputs to a policy are now considered deprecated:
- `key.path` - due to the change of the `path` property for a key to `keyHandle`.

When creating a keystore in the platform, **configuration**, **credential** and **key discovery configuration** information about the keystore is provided that is applicable to the type being created.

When using the platform UI to create a keystore, the inputted values form the underlying request that is sent to the platform for keystore creation.

This document details the required API structure for all keystore types when creating a keystore.

> **JSON Payload Reference**: For detailed information about the standardized JSON request and response formats for resolve and sign operations, see the [JSON Payload Reference](../json-payload-reference/index.md).

## Keystore APIs[​](./index.md#keystore-apis "Direct link to Keystore APIs")

### Keystore creation[​](./index.md#keystore-creation "Direct link to Keystore creation")

All keystores that are created in the platform reside in a key manager. Any keystore creation request will target the respective service for that key manager using the `/api/v2/keystores` route. The payload sent in the **POST** request to create a keystore must be as follows:

```
{  "name": "<unique_keystore_name>",  "type": "<keystore_type>",  "configuration": "<keystore_configuration_information>", // optional depending on type  "credentials": "<keystore_credentials_information>", // optional depending on type  "keyDiscoveryConfig": "<keystore_key_discovery_information>", // optional  "defaultKeyAttributes": "<keystore_default_key_attributes>" // optional}
```

- **name** - a keystore must have a valid name that is unique in the scope of the key manager where it is being created.
- **type** - a keystore has a type that determines the underlying technology implementation for resolving and using signing keys in the platform, also known as it's keystore provider. See [Keystore type](./index.md#keystore-types) for the list of supported keystore types.
- **configuration** - a JSON object containing configuration information applicable to the keystore type. For example endpoint configuration for connecting to a third-party keystore provider.
- **credentials** - a JSON object containing sensitive configuration information applicable to the keystore type. For example credentials for connecting to a third-party keystore provider.
- **keyDiscoveryConfig** - an optional mapping of key specs to public identifier types that are supported by the keystore provider that are used as part of a keystore discover request. See [Keystore discovery](../introduction/index.md) for more information.
- **defaultKeyAttributes** - an optional list of name and value pairs (of type `string`) that are the default set of `attributes` used when keys are created in the keystore. See [Keystore default attributes](../keystores/overview/index.md#keystore-default-attributes) for more information.

### Keystore types[​](./index.md#keystore-types "Direct link to Keystore types")

The following are the valid values for a keystore type for the platform.

- [AWS CloudHSM](./index.md#aws-cloud-hsm) - `"awscloudhsm"`
- [AWS Key Manager Service (KMS)](./index.md#aws-kms) - `"awsKms"`
- [Azure Key Vault](./index.md#azure-key-vault) - `"azurekeyvault"`
- [Fireblocks](./index.md#fireblocks) - `"fireblocks"`
- [Google Cloud Key Management](./index.md#google-cloud-key-management) - `"gcpKms"`
- [HashiCorp](./index.md#hashicorp-vault) - `"hashicorp"`
- [HD wallet](./index.md#hd-wallet) - `"hdwallet"`
- [Remote module](./index.md#remote-module) - `"remotemodule"`

### AWS Cloud HSM[​](./index.md#aws-cloud-hsm "Direct link to AWS Cloud HSM")

For more information on creating a keystore of this type see [AWS CloudHSM integration](../keystores/awscloudhsm/index.md).

**Configuration**

There are no configuration properties for the AWS Cloud HSM keystore type.

**Credentials**

| Name | Type | Required | Additional details |
| --- | --- | --- | --- |
| targetAddress | `string` | Yes | The target address of the AWS Cloud HSM endpoint. |
| userId | `string` | Yes | The **username** for the crypto user associated with the HSM. |
| userSecret | `string` | Yes | The **password** for the crypto user associated with the HSM. |
| clusterCertificate | `string` | Yes | The signing certificate for the HSM. |
| sslClientCertificate | `string` | No | Optional SSL certificate for mTLS connections. |
| sslClientKey | `string` | No | Optional SSL key for mTLS connections. |

### AWS KMS[​](./index.md#aws-kms "Direct link to AWS KMS")

For more information on creating a keystore of this type see [AWS KMS integration](../keystores/awskms/index.md).

**Configuration**

There are no configuration properties for the AWS KMS keystore type.

**Credentials**

| Name | Type | Required | Additional details |
| --- | --- | --- | --- |
| region | `string` | Yes | The AWS Region in which the KMS is configured. |
| roleArn | `string` | Yes | The role ARN to be the ARN (Amazon Resource Name) of the IAM role to be used for accessing signing keys in AWS KMS. |
| externalId | `string` | No | A unique identifier used by the platform when assuming the IAM role that can then be enforced when granting permission to assume the role in AWS. |

### Azure Key Vault[​](./index.md#azure-key-vault "Direct link to Azure Key Vault")

For more information on creating a keystore of this type see [Azure Key Vault integration](../keystores/azurekeyvault/index.md).

**Configuration**

There are no configuration properties for the Azure Key Vault keystore type.

**Credentials**

| Name | Type | Required | Additional details |
| --- | --- | --- | --- |
| baseUrl | `string` | Yes | The base URL of the key vault in the Azure Key Vault service. |
| keyVaultName | `string` | Yes | The name of the key vault in the Azure Key Vault service. |
| tenantId | `string` | Yes | The tenant ID of the registered app providing access to the Azure Key Vault service. |
| clientId | `string` | Yes | The client ID of the registered app providing access to the Azure Key Vault service. |
| clientSecret | `string` | Yes | The client secret of the registered app providing access to the Azure Key Vault service. |

### Fireblocks[​](./index.md#fireblocks "Direct link to Fireblocks")

For more information on creating a keystore of this type see [Fireblocks integration](../keystores/fireblocks/index.md).

**Configuration**

| Name | Type | Required | Additional details |
| --- | --- | --- | --- |
| apiUrl | `string` | Yes | The URL of the Fireblocks API to use when connecting to Fireblocks. e.g. "[https://api.fireblocks.io](https://api.fireblocks.io/)" |
| timeout | `string` | No | The timeout value for signing a transaction. Defaults to `"120s"`. |
| pollingInterval | `string` | No | The time interval when polling for a transaction status update. Defaults to `"5s"`. |
| maxConcurrentRequests | `int` | No | The number of concurrent sign transaction requests for the keystore. Default is no maximum. |
| http | `object` | No | Optional HTTP configuration when connecting to the Fireblocks API. |
| --proxyUrl | `string` | No |  |
| --requestTimeout | `string` | No | Defaults to `"120s"`. |
| --connectTimeout | `string` | No | Defaults to `"15s"`. |
| --maxConnections | `int` | No | Defaults to `10`. |
| --retryEnabled | `boolean` | No | Defaults to `true`. |
| --retryCount | `int` | No | Defaults to `10`. |
| --retryInitialDelay | `string` | No | Defaults to `"500ms"`. |
| --retryMaximumDelay | `string` | No | Defaults to `"30s"`. |
| --retryErrorStatusCodeRegex | `string` | No |  |

**Credentials**

| Name | Type | Required | Additional details |
| --- | --- | --- | --- |
| assetId | `string` | Yes | The ID of the asset. e.g. "ETC_TEST" |
| apiKey | `string` | Yes | The API key for the API user that will be used to access Fireblocks. |
| apiPrivateKey | `string` | Yes | The private key for the API user that will be used to access Fireblocks. |

### Google Cloud Key Management[​](./index.md#google-cloud-key-management "Direct link to Google Cloud Key Management")

For more information on creating a keystore of this type see [Google Cloud Key Management integration](../keystores/gcpkms/index.md).

**Configuration**

| Name | Type | Required | Additional details |
| --- | --- | --- | --- |
| project | `string` | Yes | The ID of the project where the key ring is located in Google Cloud KMS. |
| location | `string` | Yes | The location of the key ring in the given project in Google Cloud KMS. |
| keyRing | `string` | Yes | The name of the key ring where the keys to be used reside in Google Cloud KMS. |

**Credentials**

| Name | Type | Required | Additional details |
| --- | --- | --- | --- |
| serviceAccountJSON | `string` | Yes | The service account access key to use when accessing keys in Google Cloud KMS. |

### HashiCorp vault[​](./index.md#hashicorp-vault "Direct link to HashiCorp vault")

For more information on creating a keystore of this type see [HashiCorp vault integration](../keystores/hashicorp/index.md).

**Configuration**

There are no configuration properties for the HashiCorp vault keystore type.

**Credentials**

| Name | Type | Required | Additional details |
| --- | --- | --- | --- |
| vaultUrl | `string` | Yes | The URL endpoint for the vault. |
| vaultToken | `string` | Yes | The authorization bearer token to use when authenticating with the vault, which is authorized to list keys and sign transactions. |
| secretPath | `string` | Yes | The root path to the location of the keys in the vault. |
| tlsConfig | `object` | No | Optional TLS configuration object. |
| --caCerts | `string` | No | Optional CA certificate for mTLS connections. |
| --clientCerts | `string` | No | Optional SSL certificate for mTLS connections. |
| --clientCertSecret | `string` | No | Optional SSL key for mTLS connections. |
| --insecureSkipVerify | `boolean` | No | Controls whether a client verifies the server's certificate chain and host name. |

### HD wallet[​](./index.md#hd-wallet "Direct link to HD wallet")

For more information on creating a keystore of this type see [HD wallet integration](../keystores/hdwallets/index.md).

**Configuration**

There are no configuration properties for the HD wallet type.

**Credentials**

| Name | Type | Required | Additional details |
| --- | --- | --- | --- |
| mnemonic | `string` | Yes | The seed phrase for the HD wallet. A BIP39 mnemonic sentence. |

### Remote module[​](./index.md#remote-module "Direct link to Remote module")

For more information on creating a keystore of this type see [Remote module integration](../keystores/remotemodule/index.md).

**Configuration**

| Name | Type | Required | Additional details |
| --- | --- | --- | --- |
| mode | `string` | Yes | The operation mode for the keystore, the communucation protocol used. `"rest"` or `"websockets"` |
| url | `string` | No | The endpoint for the remote signing module. This value is required when the mode is set to `"rest"`. |

**Credentials**

| Name | Type | Required | Additional details |
| --- | --- | --- | --- |
| authToken | `string` | No | An authentication token value that will be set on any request authorization header when the mode is set to `"rest"`. |
| tls | `object` | No | Optional TLS configuration object. |
| --caCerts | `string` | No | Optional CA certificate for mTLS connections. |
| --clientCerts | `string` | No | Optional SSL certificate for mTLS connections. |
| --clientCertSecret | `string` | No | Optional SSL key for mTLS connections. |
