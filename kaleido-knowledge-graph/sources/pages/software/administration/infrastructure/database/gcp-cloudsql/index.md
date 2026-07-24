---
title: "GCP Cloud SQL PostgreSQL"
source: https://docs.kaleido.io/software/administration/infrastructure/database/gcp-cloudsql
scraped_at: 2026-07-24T12:51:37.102Z
---

# GCP Cloud SQL PostgreSQL

Configure Google Cloud SQL PostgreSQL as the database for your Kaleido Platform.

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

- Google Cloud project with Cloud SQL API enabled
- GKE cluster deployed
- VPC configured with private services access

See [Create a Cloud SQL instance](https://cloud.google.com/sql/docs/postgres/create-instance) for database creation.

---

## gcloud CLI example[​](./index.md#gcloud-cli-example "Direct link to gcloud CLI example")

```
PROJECT_ID="your-project-id"INSTANCE_NAME="kaleidoplatform-db"REGION="us-central1"VPC_NAME="your-vpc"DB_PASSWORD="<SECURE_PASSWORD>"# Create Cloud SQL instancegcloud sql instances create ${INSTANCE_NAME} \  --project=${PROJECT_ID} \  --database-version=POSTGRES_15 \  --tier=db-n1-standard-4 \  --region=${REGION} \  --network=projects/${PROJECT_ID}/global/networks/${VPC_NAME} \  --no-assign-ip \  --storage-type=SSD \  --storage-size=500GB \  --storage-auto-increase \  --availability-type=REGIONAL \  --backup-start-time=03:00 \  --retained-backups-count=30 \  --enable-point-in-time-recovery# Set postgres user passwordgcloud sql users set-password postgres \  --instance=${INSTANCE_NAME} \  --password=${DB_PASSWORD}# Create databasegcloud sql databases create platform \  --instance=${INSTANCE_NAME}
```

---

## Create Kubernetes secret[​](./index.md#create-kubernetes-secret "Direct link to Create Kubernetes secret")

```
# Get Cloud SQL private IPDB_HOST=$(gcloud sql instances describe ${INSTANCE_NAME} \  --format="value(ipAddresses[0].ipAddress)")# Create secretkubectl create secret generic postgres-admin -n ${NAMESPACE} \  --from-literal="username=postgres" \  --from-literal="password=${DB_PASSWORD}" \  --from-literal="host=${DB_HOST}" \  --from-literal="port=5432"
```

---

## Verify database accessibility[​](./index.md#verify-database-accessibility "Direct link to Verify database accessibility")

```
kubectl run psql-test --rm -it --image=postgres:15 -- \  psql -h ${DB_HOST} -U postgres -d platform
```

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Continue to [Storage](../../storage/overview/index.md).
- Optionally configure [GCP Cloud Storage](../../storage/gcp-storage/index.md) and [GCP Cloud KMS encryption](../../../security/encryption/gcp-kms/index.md).
