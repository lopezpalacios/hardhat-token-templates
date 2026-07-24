---
title: "Encryption"
source: https://docs.kaleido.io/software/administration/configuration/encryption
scraped_at: 2026-07-24T12:51:31.767Z
---

# Encryption

Configure the encryption provider on the instance. For the key requirements, supported key types, and architecture, see [Encryption](../../security/encryption/overview/index.md). Set one provider under `spec.encryption`.

The platform reaches a cloud key management service using the instance's ServiceAccount and workload identity; see [Workload identities](../../security/workload-identities/overview/index.md) and set `spec.serviceAccount.name` to that ServiceAccount.

## AWS KMS[​](./index.md#aws-kms "Direct link to AWS KMS")

```
spec:  encryption:    type: awsKMS    awsKMS:      keyId: "<KMS_KEY_ID>"      region: "<AWS_REGION>"  serviceAccount:    name: kaleidoplatform
```

## Azure Key Vault[​](./index.md#azure-key-vault "Direct link to Azure Key Vault")

```
spec:  encryption:    type: azKeyVault    azKeyVault:      vaultName: "<KEYVAULT_NAME>"      keyName: "<KEY_NAME>"      keyVersion: "<KEY_VERSION>"  podLabels:    azure.workload.identity/use: "true"  serviceAccount:    name: kaleidoplatform
```

The default configuration works with an RSA 4096-bit key. To use an RSA 2048-bit key, set `twoPartEncryptionTriggerSize: 190` under `spec.encryption`.

## Google Cloud KMS[​](./index.md#google-cloud-kms "Direct link to Google Cloud KMS")

```
spec:  encryption:    type: gcloudKMS    gcloudKMS:      keyResourceName: "projects/<PROJECT_ID>/locations/<LOCATION>/keyRings/<KEYRING>/cryptoKeys/<KEY>"  serviceAccount:    name: kaleidoplatform
```

The key resource name must omit the key version; Google rejects a versioned resource name for symmetric decryption.

## Local AES (development only)[​](./index.md#local-aes-development-only "Direct link to Local AES (development only)")

```
spec:  encryption:    type: localAES    localAES:      secret:        name: kaleidoplatform-encryption        key: fieldEncryptionKey
```

The referenced Secret holds a 32-byte (64-character hex) key. This is not supported for production.

## Key rotation[​](./index.md#key-rotation "Direct link to Key rotation")

The platform re-encrypts stored secrets through an automated Kubernetes Job (the `secret-manager` `rotenc` utility). New data is always encrypted with the current primary key. There are two ways to trigger rotation, and they can be combined:

- **Automatic rotation to the latest key version** — set `automaticKeyRotationEnabled: true`. When your cloud provider rotates the key's underlying material to a new version, the platform re-encrypts existing data to the latest version, so all secrets use the most recent key material. This applies to providers that version keys automatically — **AWS KMS** (annual automatic rotation) and **Google Cloud KMS** (a rotation period on the key). Azure Key Vault and local AES do not auto-version; rotate those with a secondary key instead.
- **Rotation to a new key or provider** — add a `secondary` key alongside the primary. Data still encrypted under the secondary is re-encrypted to the primary. Because the secondary can be any supported provider, this also migrates from local encryption to a cloud service, or between clouds.

> Key rotation requires the `platform-secrets-manager-v2` feature, which is enabled by default. Installations upgraded from before v25.6.0 enable it as a [migration step](../../operations/migrations/index.md).

> Back up the PostgreSQL database, and any local key material, before rotating.

The rotation Job is keyed to the platform image and the encryption config, so it re-runs on every platform [upgrade](../../operations/upgrade/index.md) and whenever the encryption config changes — picking up new provider key versions when `automaticKeyRotationEnabled` is set.

### Automatic version rotation[​](./index.md#automatic-version-rotation "Direct link to Automatic version rotation")

```
spec:  encryption:    automaticKeyRotationEnabled: true    type: awsKMS    awsKMS:      keyId: "<KMS_KEY_ID>"      region: "<AWS_REGION>"  serviceAccount:    name: kaleidoplatform
```

Enable automatic rotation on the key itself at the provider: for AWS KMS, turn on key rotation (AWS rotates the key annually); for Google Cloud KMS, set a rotation period so the key creates new versions. The platform re-encrypts to the latest version on the next upgrade or config change.

### Rotation to a new key[​](./index.md#rotation-to-a-new-key "Direct link to Rotation to a new key")

```
spec:  encryption:    type: awsKMS    awsKMS:      keyId: "<new-primary-key-id>"      region: "<AWS_REGION>"    secondary:      type: awsKMS      awsKMS:        keyId: "<old-secondary-key-id>"        region: "<AWS_REGION>"
```

1. The platform creates a Kubernetes Job to perform the rotation.
2. The job re-encrypts data stored under the old key, or older key version, with the current primary.
3. During rotation, data is decrypted with whichever key it was encrypted under; new data uses the primary.
4. Once all data uses the primary key, the secondary can be removed. Keeping it until the next rotation allows for rollback.

### Verify[​](./index.md#verify "Direct link to Verify")

```
kubectl get jobs -n <NAMESPACE> -l app.kubernetes.io/subcomponent=key-rotationkubectl logs -n <NAMESPACE> -l app.kubernetes.io/subcomponent=key-rotation
```
