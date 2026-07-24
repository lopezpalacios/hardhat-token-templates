---
title: "AWS RDS PostgreSQL"
source: https://docs.kaleido.io/software/administration/infrastructure/database/aws-rds
scraped_at: 2026-07-24T12:51:36.353Z
---

# AWS RDS PostgreSQL

Configure Amazon RDS PostgreSQL as the database for your Kaleido Platform.

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

- AWS account with RDS permissions
- VPC and subnets configured
- Security groups allowing PostgreSQL traffic (port 5432)

See [Creating an Amazon RDS DB instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_CreateDBInstance.html) for database creation.

---

## Terraform example[​](./index.md#terraform-example "Direct link to Terraform example")

```
resource "aws_db_instance" "kaleidoplatform" {  identifier = "kaleidoplatform-db"    engine         = "postgres"  engine_version = "15.4"  instance_class = "db.r5.2xlarge"    allocated_storage     = 500  max_allocated_storage = 1000  storage_type          = "io1"  iops                  = 10000  storage_encrypted     = true  kms_key_id           = aws_kms_key.rds.arn    db_name  = "platform"  username = "postgres"  password = var.db_password  port     = 5432    vpc_security_group_ids = [aws_security_group.rds.id]  db_subnet_group_name   = aws_db_subnet_group.rds.name    multi_az               = true  publicly_accessible    = false    backup_retention_period = 30  backup_window          = "03:00-04:00"  maintenance_window     = "sun:04:00-sun:05:00"    skip_final_snapshot       = false  final_snapshot_identifier = "kaleidoplatform-db-final"    enabled_cloudwatch_logs_exports = ["postgresql", "upgrade"]}
```

---

## Configure security group[​](./index.md#configure-security-group "Direct link to Configure security group")

Allow EKS cluster nodes to access RDS:

```
# Get RDS security group IDRDS_SG=$(aws rds describe-db-instances \  --db-instance-identifier kaleidoplatform-db \  --query 'DBInstances[0].VpcSecurityGroups[0].VpcSecurityGroupId' \  --output text)# Get EKS node security group IDEKS_NODE_SG=$(aws eks describe-cluster \  --name ${CLUSTER_NAME} \  --query 'cluster.resourcesVpcConfig.securityGroupIds[0]' \  --output text)# Allow PostgreSQL traffic from EKS nodesaws ec2 authorize-security-group-ingress \  --group-id ${RDS_SG} \  --protocol tcp \  --port 5432 \  --source-group ${EKS_NODE_SG}
```

---

## Create Kubernetes secret[​](./index.md#create-kubernetes-secret "Direct link to Create Kubernetes secret")

```
# Get RDS endpointRDS_ENDPOINT=$(aws rds describe-db-instances \  --db-instance-identifier kaleidoplatform-db \  --query 'DBInstances[0].Endpoint.Address' \  --output text)# Create secretkubectl create secret generic postgres-admin -n ${NAMESPACE} \  --from-literal="username=postgres" \  --from-literal="password=<DB_PASSWORD>" \  --from-literal="host=${RDS_ENDPOINT}" \  --from-literal="port=5432"
```

---

## Verify database accessibility[​](./index.md#verify-database-accessibility "Direct link to Verify database accessibility")

```
kubectl run psql-test --rm -it --image=postgres:15 -- \  psql -h ${RDS_ENDPOINT} -U postgres -d platform
```

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Continue to [Storage](../../storage/overview/index.md).
- Optionally configure [AWS S3 object storage](../../storage/aws-s3/index.md) and [AWS KMS encryption](../../../security/encryption/aws-kms/index.md).
