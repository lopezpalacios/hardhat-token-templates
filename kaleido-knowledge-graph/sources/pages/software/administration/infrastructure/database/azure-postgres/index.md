---
title: "Azure Database for PostgreSQL"
source: https://docs.kaleido.io/software/administration/infrastructure/database/azure-postgres
scraped_at: 2026-07-24T12:51:36.682Z
---

# Azure Database for PostgreSQL

Configure Azure Database for PostgreSQL as the database for your Kaleido Platform.

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

- Azure subscription
- Resource group and Virtual Network configured
- Private endpoint or service endpoint configured

See [Create an Azure Database for PostgreSQL - Flexible Server](https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/quickstart-create-server-portal) for database creation.

---

## Azure CLI example[​](./index.md#azure-cli-example "Direct link to Azure CLI example")

```
RESOURCE_GROUP="kaleido-rg"LOCATION="eastus2"SERVER_NAME="kaleidoplatform-db"ADMIN_USER="kaleidoadmin"ADMIN_PASSWORD="<SECURE_PASSWORD>"# Create PostgreSQL Flexible Serveraz postgres flexible-server create \  --resource-group ${RESOURCE_GROUP} \  --name ${SERVER_NAME} \  --location ${LOCATION} \  --admin-user ${ADMIN_USER} \  --admin-password ${ADMIN_PASSWORD} \  --sku-name Standard_D4s_v3 \  --tier GeneralPurpose \  --storage-size 512 \  --version 15 \  --high-availability ZoneRedundant \  --backup-retention 30 \  --geo-redundant-backup Enabled# Create databaseaz postgres flexible-server db create \  --resource-group ${RESOURCE_GROUP} \  --server-name ${SERVER_NAME} \  --database-name platform
```

---

## Enable required extensions[​](./index.md#enable-required-extensions "Direct link to Enable required extensions")

Azure Database for PostgreSQL Flexible Server gates PostgreSQL extensions: an extension cannot be created until it is allowlisted on the `azure.extensions` server parameter. The platform requires [`uuid-ossp`](../overview/index.md#extensions), so allowlist it:

```
az postgres flexible-server parameter set \  --resource-group ${RESOURCE_GROUP} \  --server-name ${SERVER_NAME} \  --name azure.extensions \  --value UUID-OSSP
```

---

## Create Kubernetes secret[​](./index.md#create-kubernetes-secret "Direct link to Create Kubernetes secret")

```
# Get server FQDNDB_HOST=$(az postgres flexible-server show \  --resource-group ${RESOURCE_GROUP} \  --name ${SERVER_NAME} \  --query fullyQualifiedDomainName -o tsv)# Create secretkubectl create secret generic postgres-admin -n ${NAMESPACE} \  --from-literal="username=${ADMIN_USER}" \  --from-literal="password=${ADMIN_PASSWORD}" \  --from-literal="host=${DB_HOST}" \  --from-literal="port=5432"
```

---

## Verify database accessibility[​](./index.md#verify-database-accessibility "Direct link to Verify database accessibility")

```
kubectl run psql-test --rm -it --image=postgres:15 -- \  psql "host=${DB_HOST} port=5432 dbname=platform user=${ADMIN_USER} sslmode=require"
```

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Continue to [Storage](../../storage/overview/index.md).
- Optionally configure [Azure Blob Storage](../../storage/azure-blob/index.md) and [Azure Key Vault encryption](../../../security/encryption/azure-keyvault/index.md).
