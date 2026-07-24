---
title: "AWS KMS"
source: https://docs.kaleido.io/software/administration/security/encryption/aws-kms
scraped_at: 2026-07-24T12:51:51.917Z
---

# AWS KMS

Use an AWS KMS key to encrypt the platform's sensitive data at rest.

## Key requirements[​](./index.md#key-requirements "Direct link to Key requirements")

- A `SYMMETRIC_DEFAULT` KMS key (AES-256-GCM); this is the only supported KMS key spec.
- A multi-region key is recommended for disaster recovery.

See [Creating keys](https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html).

## Access[​](./index.md#access "Direct link to Access")

The platform's IAM role needs the following permissions on the key:

```
{  "Sid": "EncryptDecryptKMSKey",  "Effect": "Allow",  "Action": [    "kms:DescribeKey",    "kms:GetPublicKey",    "kms:Encrypt",    "kms:Decrypt"  ],  "Resource": [    "arn:aws:kms:${AWS_REGION}:${AWS_ACCOUNT_ID}:key/${KMS_KEY_ID}"  ]}
```

Grant the role to the platform through [workload identity](../../workload-identities/aws/index.md).

> Combine this with [S3 permissions](../../../infrastructure/storage/aws-s3/index.md) and managed signing permissions if those features are used.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Configure encryption on the instance: [Encryption configuration](../../../configuration/encryption/index.md).
