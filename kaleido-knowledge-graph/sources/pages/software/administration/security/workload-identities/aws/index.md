---
title: "AWS (IRSA)"
source: https://docs.kaleido.io/software/administration/security/workload-identities/aws
scraped_at: 2026-07-24T12:51:58.893Z
---

# AWS (IRSA)

[IAM Roles for Service Accounts (IRSA)](https://docs.aws.amazon.com/eks/latest/userguide/iam-roles-for-service-accounts.html) lets a trusted Kubernetes ServiceAccount assume an AWS IAM role using its token. The cluster's OIDC issuer must be registered as an IAM OIDC provider; this is built in on EKS and can be configured on other distributions, such as [OpenShift](https://cloud.redhat.com/blog/running-pods-in-openshift-with-aws-iam-roles-for-service-accounts-aka-irsa).

Annotate the ServiceAccount the platform runs under with the IAM role:

```
apiVersion: v1kind: ServiceAccountmetadata:  name: kaleidoplatform  namespace: default  annotations:    eks.amazonaws.com/role-arn: "arn:aws:iam::<AWS_ACCOUNT_ID>:role/<KALEIDOPLATFORM_IAM_ROLE>"
```

Grant the role the permissions for the features you enable. A combined policy for [object storage](../../../infrastructure/storage/aws-s3/index.md), [encryption](../../encryption/aws-kms/index.md), and managed signing:

```
{  "Version": "2012-10-17",  "Statement": [    {      "Sid": "ListBuckets",      "Effect": "Allow",      "Action": "s3:ListBucket",      "Resource": "arn:aws:s3:::${S3_BUCKET_NAME}*"    },    {      "Sid": "S3ObjectManagement",      "Effect": "Allow",      "Action": ["s3:PutObject", "s3:GetObject", "s3:DeleteObject"],      "Resource": "arn:aws:s3:::${S3_BUCKET_NAME}/*"    },    {      "Sid": "EncryptDecryptKMSKey",      "Effect": "Allow",      "Action": ["kms:DescribeKey", "kms:GetPublicKey", "kms:Encrypt", "kms:Decrypt"],      "Resource": ["arn:aws:kms:${AWS_REGION}:${AWS_ACCOUNT_ID}:key/${KMS_KEY_ID}"]    },    {      "Sid": "PermissionToAssumeManagedSigningRoles",      "Effect": "Allow",      "Action": "sts:AssumeRole",      "Resource": "arn:aws:iam::${AWS_ACCOUNT_ID}:role/*"    }  ]}
```

Include only the statements for the features you use. `S3_BUCKET_NAME` and `KMS_KEY_ID` are your object storage bucket and encryption key.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Reference the ServiceAccount on the instance: [Encryption configuration](../../../configuration/encryption/index.md) and [Object storage configuration](../../../configuration/object-storage/index.md).
