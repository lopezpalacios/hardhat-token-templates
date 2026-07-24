---
title: "Google Cloud KMS"
source: https://docs.kaleido.io/software/administration/security/encryption/gcp-kms
scraped_at: 2026-07-24T12:51:52.655Z
---

# Google Cloud KMS

Use a Google Cloud KMS key to encrypt the platform's sensitive data at rest.

## Key requirements[​](./index.md#key-requirements "Direct link to Key requirements")

- A Cloud KMS key ring and a symmetric encrypt/decrypt key.

See [Creating keys](https://cloud.google.com/kms/docs/create-key).

## Access[​](./index.md#access "Direct link to Access")

The platform's service account needs encrypt and decrypt permission on the key. Bind it through [workload identity](../../workload-identities/gcloud/index.md).

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Configure encryption on the instance: [Encryption configuration](../../../configuration/encryption/index.md). The key resource name must omit the key version.
