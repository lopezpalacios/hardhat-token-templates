---
title: "Google Cloud Key Management integration"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/keystores/gcpkms
scraped_at: 2026-07-23T15:55:50.600Z
---

# Google Cloud Key Management integration

This guide will walk you through integrating Google Cloud Key Management with the Kaleido platform.

> Note: You must have an existing Google Cloud account to follow along in the guide.

## Google Cloud Key Management[​](./index.md#google-cloud-key-management "Direct link to Google Cloud Key Management")

Google Cloud Key Management provides hardware security modules (HSM) that are maintained in the Google Cloud Platform. This allows clients total control of their cryptographic materials in hardware and firmware without being exposed to any operators, including Google. Using a HSM based keys management provides the highest level of security.

The Kaleido platform supports using keys maintained by Google Cloud Key Management to sign transactions. The Kaleido platform communicates with Google Cloud Key Management via HTTP over TLS to discover the list of signing accounts and sends it payloads to sign. During the entire process the signing keys remain inside the customer's Google Cloud Key Management instance and are never shared with Kaleido.

## Configure Google Cloud Key Management[​](./index.md#configure-google-cloud-key-management "Direct link to Configure Google Cloud Key Management")

To get started with Google Cloud Key Management, you must have enabled the Google Cloud Key Management APIs and created a key ring. Under this key ring you must have created a key specified to be using the `Elliptic Curve secp256k1 - SHA256 Digest` algorithm type. For more information on creating key rings, keys, and key versions, please refer to the [Google Cloud documentation](https://cloud.google.com/kms/docs/create-key#create-asymmetric-sign).

### Authentication[​](./index.md#authentication "Direct link to Authentication")

When configuring the Kaleido platform to use keys hosted within Google Cloud Key Management, the platform must have access to the Google APIs to be able to perform actions on those keys.

Authentication for the platform to access keys in Google Cloud Key Management is possible through two mechanisms:

- Service Account JSON Keys
- Workload Identity (only applicable for customers self-hosting the Kaleido platform)

#### Required IAM roles[​](./index.md#required-iam-roles "Direct link to Required IAM roles")

The following IAM roles must be applied to the service account or Workload Identity:

| Role | Purpose | Required |
| --- | --- | --- |
| Cloud KMS Viewer | Enables automatic key discovery via LIST APIs | Optional |
| Cloud KMS Crypto Key Signer | Enables signing using asymmetric keys | Yes |
| Cloud KMS CryptoKey Public Key Viewer | Enables viewing public keys | Yes |

If you need to create a custom IAM role, the following permissions are required:

| Permission | Operation | Required |
| --- | --- | --- |
| `cloudkms.cryptoKeys.list` | List keys in a keyring | Optional |
| `cloudkms.cryptoKeyVersions.list` | List key versions | Optional |
| `cloudkms.cryptoKeyVersions.viewPublicKey` | Retrieve public key (resolve keys) | Yes |
| `cloudkms.cryptoKeyVersions.useToSign` | Sign with asymmetric key | Yes |

> Note: The list permissions are optional. Without them, automatic key discovery is disabled and the keystore initializes with an empty cache. In this case, keys can still be added by creating a mapping to them in the keystore. See [Key creation (with restrictive IAM)](./index.md#key-creation-with-restrictive-iam) for details.

#### Service account JSON keys[​](./index.md#service-account-json-keys "Direct link to Service account JSON keys")

First, you must create a service account in Google Cloud. Review the [Google documentation](https://cloud.google.com/iam/docs/service-accounts-create) on creating service accounts. Once the account has been created, apply the [required IAM roles](./index.md#required-iam-roles) to the service account.

To generate an access key for the service account that can be used within the Kaleido platform, refer to the [Google documentation for creating service account keys](https://cloud.google.com/iam/docs/keys-create-delete). Once the access key has been generated, save it to your machine as it will need to be supplied to the platform later.

#### Workload Identity[​](./index.md#workload-identity "Direct link to Workload Identity")

For customers self-hosting the Kaleido platform, it is recommended to use Google's Workload Identity for authentication. By default, the Kaleido platform creates a Service Account on Kubernetes which must be bound to a service account in the Google Cloud Platform. Apply the [required IAM roles](./index.md#required-iam-roles) to allow the platform to use Google Cloud Key Management keys.

Additionally, Google's Workload Identity Federation allows workloads running on other cloud providers (such as AWS or Azure) to authenticate with Google Cloud using their native identity mechanisms. This is an advanced configuration; contact Kaleido support for more information.

#### Note on restrictive IAM permissions[​](./index.md#note-on-restrictive-iam-permissions "Direct link to Note on restrictive IAM permissions")

In some use cases with strict IAM permissions in Google Cloud, it might not be possible to grant list permissions on key rings. The Kaleido platform gracefully handles this scenario: when list permission is denied, the keystore will initialize successfully with an empty key cache. You can then add specific keys manually by creating a mapping to them in the keystore. See the section [Key creation (with restrictive IAM)](./index.md#key-creation-with-restrictive-iam) below for more information.

## Creating your Google Cloud Key Management keystore[​](./index.md#creating-your-google-cloud-key-management-keystore "Direct link to Creating your Google Cloud Key Management keystore")

To create an Google Cloud Key Management keystore, navigate to the "Key management" section on the left navigation bar.

Navigate to the "Keystores" section and click "Add keystore".

Select the "Google Cloud Key Management" keystore type, click "Next" and provide a keystore name. Fill in project ID, location, key ring name and upload the service account JSON saved earlier when configuring the service account. Add the Google Cloud Key Management keystore by clicking "Add".

## Key creation[​](./index.md#key-creation "Direct link to Key creation")

Once a Google Cloud Key Management keystore has been created, keys can be created in that keystore by both the creation of new keys or the discovery of existing keys from the associated keystore provider.

Key creation is possible but it does not support the creation of a new key in Google Cloud Key Management. When creating a key the keystore provider will attempt to retrieve the key specified in the request from the associated Google Cloud Key Management. If that key does not exist (or the keystore provider does not have permission to get that key) then any create request will return an error. This is to support the scenario whereby the keystore provider doesn't have permission to list existing keys, but does have permission to get a specific key so that it can then resolve it as a key in the keystore.

When creating a key in a Google Cloud Key Management keystore the key is identified in Google Cloud Key Management by its full GCP resource name when retrieving its [public key](https://cloud.google.com/kms/docs/retrieve-public-key). This will also be the `keyHandle` for the key in the keystore. The resource name will typically be of the format:

`projects/{project_name}/locations/{location_name}/keyRings/{keyring_name}` `/cryptoKeys/{key_name}/cryptoKeyVersions/{key_version}`

For a key named:

`projects/dev_project/locations/us-east1/keyRings/dev_keyring` `/cryptoKeys/dev_key/cryptoKeyVersions/1`

in the associated Google Cloud Key Management keystore provider, that name identity must be provided as a `resource_name` value in the `attributes` of a create request, for example:

```
{  "attributes": {    "resource_name": "projects/dev_project/locations/us-east1/keyRings/dev_keyring/cryptoKeys/dev_key/cryptoKeyVersions/1"  },  "name": "new_gcp_key",  "keystoreName": "gcp_keystore"}
```

If the resource name of the key to locate is not provided the create request will error.

> Note: As the contents of the `attributes` are used to determine the identity of the key to be resolved in the keystore, then key creation behaviour can be influenced by the existance of a [key constructor](../../keycreation/index.md#key-constructors) for a keystore of this type.

The `name` for a key created through discovery is set to the name of the key in the associated Google Cloud Key Management.

The `keyHandle` for a key created through discovery is set to the full resource name for the key in the associated Google Cloud Key Management.

## Key creation (with restrictive IAM)[​](./index.md#key-creation-with-restrictive-iam "Direct link to Key creation (with restrictive IAM)")

In some specific situations where it is not possible to grant list permissions on a GCP key ring, you can still create and use a GCP keystore. When the platform detects that list permission is denied, it will log a warning and initialize the keystore with an empty key cache. Keys can then be added individually by creating a mapping to them in the keystore.

From a high level, you must:

1. Create a keystore within the platform to group specific keys referenced in Google Cloud
2. Add specific keys from Google Cloud to the keystore individually

To create a keystore within the platform that will group the specific keys imported, make the following request from the Key Manager API:

POST `/v2/keystore`

```
{  "name": "@KeystoreName@",  "type": "gcpKms",  "keyDiscoveryConfig": {    "secp256k1": [      "address_ethereum",      "address_ethereum_checksum"    ]  },  "credentials": {    "serviceAccountJSON": "{... <optional if you are not using Workload Identity> ...}"  },  "configuration": {    "project": "@GCPProjectName@",    "location": "@GCPRegion@",    "keyring": "@GCPKeyRing@",  }}
```

Note: Keyring name is required to ensure that only keys from a single named keyring can be added to this keystore

Now reference specific keys in Google Cloud by adding keys to the keystore within the Kaleido platform:

POST `/keys`

```
{  "keystoreName": "@KeystoreName@",  "name": "@KeyName@",  "publicIdentifierTypes": [    "address_ethereum",    "address_ethereum_checksum"  ],  "spec": "secp256k1"}
```
