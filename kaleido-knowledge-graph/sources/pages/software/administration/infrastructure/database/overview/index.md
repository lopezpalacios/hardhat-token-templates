---
title: "Database"
source: https://docs.kaleido.io/software/administration/infrastructure/database/overview
scraped_at: 2026-07-24T12:51:37.904Z
---

# Database

The Kaleido platform requires PostgreSQL to persist platform state, and for each service that stores relational data. Run PostgreSQL in a highly available configuration for production, with regular backups for disaster recovery.

## Version support[​](./index.md#version-support "Direct link to Version support")

**Minimum version**: 15

PostgreSQL 14 and earlier are end of life and not supported.

## Extensions[​](./index.md#extensions "Direct link to Extensions")

The platform requires the [`uuid-ossp`](https://www.postgresql.org/docs/current/uuid-ossp.html) extension. Ensure it is enabled on the PostgreSQL the platform connects to.

AWS RDS, Google Cloud SQL, and Alibaba ApsaraDB RDS require no explicit action to enable it. Azure Database for PostgreSQL Flexible Server gates extensions, so `uuid-ossp` must be allowlisted on the `azure.extensions` server parameter. See [Azure Database for PostgreSQL](../azure-postgres/index.md).

## Access[​](./index.md#access "Direct link to Access")

The platform connects to PostgreSQL over the network and expects:

- **Network reachability**: the database is reachable from the cluster on its PostgreSQL port (5432 by default), typically over a private network. The per-provider guides cover the cloud-specific controls, such as security groups, private endpoints, and IP whitelists.
- **TLS in transit**: connections are encrypted.
- **A privileged user**: the platform connects as an administrative user whose credentials are supplied through a Kubernetes secret.

Create the credentials secret the platform reads:

```
apiVersion: v1kind: Secretmetadata:  name: postgres-adminstringData:  username: "postgres"  password: "<admin-password>"  host: "<database-hostname>"  port: "5432"
```

The per-provider guides show how to retrieve the host once the instance is provisioned.

## Automatic and manual database management[​](./index.md#automatic-and-manual-database-management "Direct link to Automatic and manual database management")

Each service that stores relational data, such as the key manager, asset manager, transaction manager, and block indexer, uses its own database.

- **Automatic** (default): the platform creates each service database, runs its schema migrations, and deletes the database when the service is removed. This requires the privileged user to have the `CREATEDB` privilege.
- **Manual**: you pre-create each database; the platform runs migrations against the existing databases but never creates or deletes them. Enable this only when creating a brand-new instance.

The toggle for manual management and the database naming rules are applied when [installing the platform](../../../installation/operator/index.md).

## Managed options[​](./index.md#managed-options "Direct link to Managed options")

- [AWS RDS PostgreSQL](../aws-rds/index.md)
- [Azure Database for PostgreSQL](../azure-postgres/index.md)
- [GCP Cloud SQL PostgreSQL](../gcp-cloudsql/index.md)
- [Alibaba ApsaraDB RDS](../alibaba-rds/index.md)

For development, a non-production PostgreSQL can run in-cluster; the per-provider tutorials include an example.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Provision a database with one of the managed options above.
- Continue to [Storage](../../storage/overview/index.md).
