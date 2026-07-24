---
title: "AWS S3"
source: https://docs.kaleido.io/software/administration/infrastructure/storage/aws-s3
scraped_at: 2026-07-24T12:51:43.272Z
---

# AWS S3

Configure AWS S3 as object storage for the Kaleido Platform.

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

- S3 bucket created
- IAM role with S3 permissions configured via IRSA

See [Creating an S3 bucket](https://docs.aws.amazon.com/AmazonS3/latest/userguide/creating-bucket.html) for S3 setup.

---

## Instance configuration[​](./index.md#instance-configuration "Direct link to Instance configuration")

Enable S3 in the instance configuration. See [Object storage](../../../configuration/object-storage/index.md).

---

## IAM policy[​](./index.md#iam-policy "Direct link to IAM policy")

Ensure the platform's IAM role has S3 permissions:

```
{  "Statement": [    {      "Sid": "ListBuckets",      "Effect": "Allow",      "Action": "s3:ListBucket",      "Resource": "arn:aws:s3:::${S3_BUCKET_NAME}*"    },    {      "Sid": "S3ObjectManagement",      "Effect": "Allow",      "Action": [        "s3:PutObject",        "s3:GetObject",        "s3:DeleteObject"      ],      "Resource": "arn:aws:s3:::${S3_BUCKET_NAME}/*"    }  ]}
```

> **Note**: Combine this policy with [KMS permissions](../../../security/encryption/aws-kms/index.md) and managed signing permissions if using those features.

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Enable it in the [object storage configuration](../../../configuration/object-storage/index.md).
- Optionally configure [AWS KMS encryption](../../../security/encryption/aws-kms/index.md).
