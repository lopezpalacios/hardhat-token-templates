---
title: "Alibaba ApsaraDB RDS PostgreSQL"
source: https://docs.kaleido.io/software/administration/infrastructure/database/alibaba-rds
scraped_at: 2026-07-24T12:51:36.327Z
---

# Alibaba ApsaraDB RDS PostgreSQL

Configure Alibaba Cloud ApsaraDB RDS for PostgreSQL as the database for your Kaleido Platform.

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

- Alibaba Cloud account with RDS permissions
- ACK cluster deployed
- VPC and VSwitch configured

See [Create an ApsaraDB RDS for PostgreSQL instance](https://www.alibabacloud.com/help/en/rds/apsaradb-rds-for-postgresql/create-an-apsaradb-rds-for-postgresql-instance) for database creation.

---

## aliyun CLI example[​](./index.md#aliyun-cli-example "Direct link to aliyun CLI example")

```
REGION="cn-hangzhou"ZONE_ID="cn-hangzhou-i"INSTANCE_CLASS="pg.x4.large.2c"STORAGE=500VPC_ID="vpc-xxxxx"VSWITCH_ID="vsw-xxxxx"# Create RDS instancealiyun rds CreateDBInstance \  --RegionId ${REGION} \  --ZoneId ${ZONE_ID} \  --Engine PostgreSQL \  --EngineVersion "15.0" \  --DBInstanceClass ${INSTANCE_CLASS} \  --DBInstanceStorage ${STORAGE} \  --DBInstanceStorageType cloud_essd \  --DBInstanceNetType Intranet \  --VPCId ${VPC_ID} \  --VSwitchId ${VSWITCH_ID} \  --SecurityIPList "10.0.0.0/8" \  --PayType Postpaid
```

---

## Create database and account[​](./index.md#create-database-and-account "Direct link to Create database and account")

```
# Create privileged accountaliyun rds CreateAccount \  --DBInstanceId <RDS_INSTANCE_ID> \  --AccountName kaleidoadmin \  --AccountPassword <DB_PASSWORD> \  --AccountType Super# Create databasealiyun rds CreateDatabase \  --DBInstanceId <RDS_INSTANCE_ID> \  --DBName platform \  --CharacterSetName UTF8
```

---

## Configure whitelist[​](./index.md#configure-whitelist "Direct link to Configure whitelist")

```
# Get ACK cluster CIDRACK_CIDR=$(kubectl cluster-info dump | grep -m 1 cluster-cidr | awk '{print $2}' | tr -d '"')# Update RDS whitelistaliyun rds ModifySecurityIps \  --DBInstanceId <RDS_INSTANCE_ID> \  --SecurityIps "${ACK_CIDR}"
```

---

## Create Kubernetes secret[​](./index.md#create-kubernetes-secret "Direct link to Create Kubernetes secret")

```
# Get RDS endpointRDS_ENDPOINT=$(aliyun rds DescribeDBInstanceNetInfo \  --DBInstanceId <RDS_INSTANCE_ID> \  --query 'DBInstanceNetInfos.DBInstanceNetInfo[?IPType==`Inner`].ConnectionString' \  --output text)# Create secretkubectl create secret generic postgres-admin -n ${NAMESPACE} \  --from-literal="username=kaleidoadmin" \  --from-literal="password=<DB_PASSWORD>" \  --from-literal="host=${RDS_ENDPOINT}" \  --from-literal="port=5432"
```

---

## Verify database accessibility[​](./index.md#verify-database-accessibility "Direct link to Verify database accessibility")

```
kubectl run psql-test --rm -it --image=postgres:15 -- \  psql "host=${RDS_ENDPOINT} port=5432 dbname=platform user=kaleidoadmin sslmode=require"
```

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Continue to [Storage](../../storage/overview/index.md).
