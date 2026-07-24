---
title: "Azure AKS"
source: https://docs.kaleido.io/software/tutorials/azure
scraped_at: 2026-07-24T13:16:29.019Z
---

# Azure AKS

Deploy the Kaleido Platform on an Azure AKS cluster.

**If installing into an existing or self-managed AKS cluster, use this guide as a reference for required infrastructure and IAM policies.**

The example setup provisions:

- AKS cluster with ingress, storage, DNS, and TLS
- Azure PostgreSQL Server
- Azure Blob Storage
- Azure Key Vault for encryption and managed signing
- Keycloak identity server

An Azure User Assigned Identity is created along with a federated identity credential to implement Azure AD Workload Identity. Your AKS cluster should have Azure Workload Identity installed. The User Assigned Identity requires the following access to take advantage of all Kaleido Platform functionality:

- `Storage Blob Data Contributor` role assignment
- Key Vault Access Policy with `Get`, `WrapKey`, `UnwrapKey`, `Decrypt`, and `Encrypt` key permissions

> **Note**: all the provided configurations (AKS, Azure Database for PostgreSQL Flexible Servers, Keycloak etc.) are examples and are not to be considered as production-ready configurations.

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

### Required tools[​](./index.md#required-tools "Direct link to Required tools")

Install the following before proceeding:

- [Azure CLI](https://learn.microsoft.com/en-us/cli/azure/install-azure-cli)
- [Terraform](https://developer.hashicorp.com/terraform/install)
- [Docker](https://docs.docker.com/engine/install/)
- [kubectl](https://kubernetes.io/docs/tasks/tools/)
- [Helm](https://helm.sh/docs/intro/install/) (v3+)
- [yq](https://github.com/mikefarah/yq/#install)
- [jq](https://jqlang.github.io/jq/download/)

### Azure requirements[​](./index.md#azure-requirements "Direct link to Azure requirements")

- An Azure service principal with:
- `Contributor` role
- `Microsoft.Authorization/roleAssignments/write` permissions (e.g., `User Access Administrator` or `Role Based Access Control Administrator`)
- A valid domain for the platform ingress

---

## Define environment variables[​](./index.md#define-environment-variables "Direct link to Define environment variables")

Set these environment variables before proceeding. All subsequent steps reference them.

```
# Azure region for deploymentexport AZURE_REGION="<azure-region>"# Azure service principal credentialsexport ARM_CLIENT_ID="<service-principal-app-id>"export ARM_CLIENT_SECRET="<service-principal-secret>"export ARM_TENANT_ID="<azure-tenant-id>"export ARM_SUBSCRIPTION_ID="<azure-subscription-id>"# Cluster configurationexport CLUSTER_NAME=my-clusterexport CLUSTER_DOMAIN=my-cluster.myparent.mycompany.comexport RESOURCE_GROUP_NAME=cluster-resource-groupexport REGISTRY_NAME=kaleidoplatformexport POSTGRES_SERVER_NAME=kaleidoplatformexport NAMESPACE=default# Kaleido versionexport KALEIDO_VERSION=26.7.0-p14832
```

Verify all variables are set:

```
echo "CLUSTER_NAME: $CLUSTER_NAME"echo "CLUSTER_DOMAIN: $CLUSTER_DOMAIN"echo "RESOURCE_GROUP_NAME: $RESOURCE_GROUP_NAME"echo "ARM_SUBSCRIPTION_ID: $ARM_SUBSCRIPTION_ID"
```

---

## 1. Create AKS cluster and PostgreSQL[​](./index.md#1-create-aks-cluster-and-postgresql "Direct link to 1. Create AKS cluster and PostgreSQL")

Download the Terraform module and StorageClass manifest:

- [`kaleido-azure-aks.tgz`](../../../../assets/docs.kaleido.io/software/assets/files/kaleido-azure-aks-18481b110441cc2f99f52745dabf9622.tgz)
- [`storageclass-standard.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/storageclass-standard-2afbd8a0d6adbbe6fe9ddb4d0fa53a1c.yaml)

> You are encouraged to review `backend.tf` and store your terraform state in a reliable location, according to your DevOps standards.

### Extract Terraform module[​](./index.md#extract-terraform-module "Direct link to Extract Terraform module")

```
tar -xzf kaleido-azure-aks.tgzcd kaleido-azure-aks
```

### Configure Terraform variables[​](./index.md#configure-terraform-variables "Direct link to Configure Terraform variables")

Create `local.tfvars`:

```
cluster_name = "$CLUSTER_NAME"subdomain = "$CLUSTER_DOMAIN"resource_group_name = "$RESOURCE_GROUP_NAME"container_registry_name = "$REGISTRY_NAME" #default is kaleidoplatformpostgresql_server_name = "$POSTGRES_SERVER_NAME" #default is kaleidoplatform
```

> Review `backend.tf` and configure state storage according to your DevOps standards.

### Terraform module structure[​](./index.md#terraform-module-structure "Direct link to Terraform module structure")

```
.├── aks.tf├── backend.tf├── cert-manager-identity.tf├── disk_encryption_set.tf├── kaleidoplatform.tf├── postgresql.tf├── providers.tf├── resourcegroup.tf└── variables.tf└── local.tfvars
```

You will need to pick a subdomain of a domain that you control parent DNS records for, and can create an `NS` record within (see below).

For example `my-cluster.myparent.mycompany.com` would require you to have access to modify the DNS records in `myparent.mycompany.com`. The parent domain can be a Azure DNS zone, or a DNS domain managed in any other DNS provider.

### Apply Terraform[​](./index.md#apply-terraform "Direct link to Apply Terraform")

```
terraform initterraform apply -var-file local.tfvars
```

### Configure DNS delegation[​](./index.md#configure-dns-delegation "Direct link to Configure DNS delegation")

The Terraform module creates an Azure DNS Zone for your subdomain. Delegate DNS resolution from the parent domain:

1. Navigate to the newly created DNS Zone in the Azure portal
2. Note the four Name Server addresses
3. Create `NS` records in the parent domain pointing to these servers

See: [Azure DNS subdomain delegation](https://learn.microsoft.com/en-us/azure/dns/delegate-subdomain)

### Validate DNS[​](./index.md#validate-dns "Direct link to Validate DNS")

Verify DNS delegation is working:

```
dig -t TXT _cluster_confirmation.$CLUSTER_DOMAIN
```

**Do not proceed until DNS resolution works.**

### Connect to cluster[​](./index.md#connect-to-cluster "Direct link to Connect to cluster")

```
az aks get-credentials --resource-group ${RESOURCE_GROUP_NAME} --name ${CLUSTER_NAME} --adminkubectl config current-contextkubectl get pods -n kube-systemexport SUBSCRIPTION_ID=$ARM_SUBSCRIPTION_ID
```

### Configure CSI storage driver[​](./index.md#configure-csi-storage-driver "Direct link to Configure CSI storage driver")

Now that you can access the cluster, you must configure a storage driver for the prerequisite and Kaleido platform services to leverage. AKS provides a simple means of installing the [CSI storage driver](https://learn.microsoft.com/en-us/azure/aks/csi-storage-drivers):

> **Note**: If you wish to use a specific StorageClass for just the Kaleido platform, and do not wish to mark it as the default cluster-wide, later when configuring the platform instance you are able to configure the default storage class to be used specifically by the Kaleido platform.
>
> **Note**: It is recommended to use a StorageClass backed by SSDs due to the high-throughput IO requirements for blockchain nodes.

First, download the [`StorageClass` manifest](../../../../assets/docs.kaleido.io/software/assets/files/storageclass-standard-2afbd8a0d6adbbe6fe9ddb4d0fa53a1c.yaml) then install the CSI driver so that you can use the `StorageClass`:

```
az aks update -n ${CLUSTER_NAME} -g ${RESOURCE_GROUP_NAME} --enable-disk-driverAKS_SP_ID=$(az aks show --name ${CLUSTER_NAME} --query identity.principalId --output tsv --resource-group ${RESOURCE_GROUP_NAME})az role assignment create --role "Reader" --assignee $AKS_SP_ID --scope /subscriptions/$SUBSCRIPTION_ID/resourceGroups/$RESOURCE_GROUP_NAME# The following switches the default storage class from default, to standard managed by the newly installed CSI driverDISK_ENCRYPTION_SET_NAME="$CLUSTER_NAME-des"cat storageclass-standard.yaml \  | sed -e 's|@SUBSCRIPTION_ID@|'$SUBSCRIPTION_ID'|g' \        -e 's|@RESOURCE_GROUP_NAME@|'$RESOURCE_GROUP_NAME'|g' \        -e 's|@DISK_ENCRYPTION_SET_NAME@|'$DISK_ENCRYPTION_SET_NAME'|g' \  | kubectl apply -f -kubectl patch storageclass default -p '{"metadata":{"annotations":{"storageclass.kubernetes.io/is-default-class":"false"}}}'export CLUSTER_CSI=standard
```

---

## Step 2: Install prerequisite services[​](./index.md#step-2-install-prerequisite-services "Direct link to Step 2: Install prerequisite services")

### ExternalDNS[​](./index.md#externaldns "Direct link to ExternalDNS")

[ExternalDNS](https://github.com/kubernetes-sigs/external-dns) automatically provisions DNS records for Kubernetes Ingresses.

Download: [`external-dns-values.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/external-dns-values-1454dd79fdf768118f17b760bc82d2aa.yaml)

The steps below reference the instructions [here](https://github.com/kubernetes-sigs/external-dns/blob/master/docs/tutorials/azure.md#service-principal) to create a service principal with the minimum access rights to Azure DNS. The Azure DNS Zone was created by the Terraform run in step 1 based off your `$CLUSTER_DOMAIN`.

```
EXTERNALDNS_NEW_SP_NAME="${CLUSTER_NAME}-externaldns" # name for the service principal# Create the service principal - this requires Owner or User Access administrator role to create the service principalEXTERNALDNS_SP=$(az ad sp create-for-rbac --name $EXTERNALDNS_NEW_SP_NAME)EXTERNALDNS_SP_APP_ID=$(echo $EXTERNALDNS_SP | jq -r '.appId')EXTERNALDNS_SP_PASSWORD=$(echo $EXTERNALDNS_SP | jq -r '.password')EXTERNALDNS_SP_OBJ_ID=$(az ad sp show --id $EXTERNALDNS_SP_APP_ID | jq -r '.id')TENANT_ID="$(az account show --query tenantId -o tsv)"SUBSCRIPTION_ID="$(az account show --query id -o tsv)"az role assignment create --role "Reader" --assignee-object-id $EXTERNALDNS_SP_OBJ_ID --assignee-principal-type ServicePrincipal --scope /subscriptions/$SUBSCRIPTION_ID/resourceGroups/$RESOURCE_GROUP_NAMEaz role assignment create --role "DNS Zone Contributor" --assignee-object-id $EXTERNALDNS_SP_OBJ_ID --assignee-principal-type ServicePrincipal --scope /subscriptions/$SUBSCRIPTION_ID/resourceGroups/$RESOURCE_GROUP_NAMEhelm repo add external-dns https://kubernetes-sigs.github.io/external-dns/ || truecat <<EOF > azure.json{  "tenantId": "$TENANT_ID",  "subscriptionId": "$SUBSCRIPTION_ID",  "resourceGroup": "$RESOURCE_GROUP_NAME",  "aadClientId": "$EXTERNALDNS_SP_APP_ID",  "aadClientSecret": "$EXTERNALDNS_SP_PASSWORD"}EOFkubectl create secret generic azure-config-file -n kube-system --from-file azure.jsonhelm repo add external-dns https://kubernetes-sigs.github.io/external-dns/ || truecat external-dns-values.yaml \  | sed -e 's|@CLUSTER_DOMAIN@|'$CLUSTER_DOMAIN'|g' \  | helm upgrade -i external-dns -n kube-system external-dns/external-dns --version 1.20.0 -f -
```

### cert-manager[​](./index.md#cert-manager "Direct link to cert-manager")

Using ACME DNS challenges, your cluster can request verified TLS certificates for your domain using [Let's Encrypt](https://letsencrypt.org/). [cert-manager] ([https://cert-manager.io/docs/](https://cert-manager.io/docs/)) is the controller runtime which will use Azure DNS to submit ACME challenges to Let's Encrypt, and provision your TLS certificates.

Download:

- [`cert-manager-values.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/cert-manager-values-bb8cdd730bf9a9b3d4761fd27f52608c.yaml)
- [`issuers.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/issuers-fbe3f9e8eac9f7be71f732f4c7f91820.yaml)

Install cert-manager with the workload identity created by Terraform:

```
IDENTITY_CLIENT_ID=$(az identity show -g ${RESOURCE_GROUP_NAME} -n ${CLUSTER_NAME}-cert-manager --query clientId -o tsv)IDENTITY_TENANT_ID=$(az identity show -g ${RESOURCE_GROUP_NAME} -n ${CLUSTER_NAME}-cert-manager --query tenantId -o tsv)# Verify values are not emptyif [ -z "$IDENTITY_CLIENT_ID" ] || [ -z "$IDENTITY_TENANT_ID" ]; then  echo "ERROR: Identity values are empty. Check that Terraform created the cert-manager identity."  exit 1fiecho "IDENTITY_CLIENT_ID: $IDENTITY_CLIENT_ID"echo "IDENTITY_TENANT_ID: $IDENTITY_TENANT_ID"helm repo add jetstack https://charts.jetstack.io || truecat cert-manager-values.yaml \  | sed -e 's|@IDENTITY_CLIENT_ID@|'$IDENTITY_CLIENT_ID'|g' \        -e 's|@IDENTITY_TENANT_ID@|'$IDENTITY_TENANT_ID'|g' \  | helm upgrade -i cert-manager -n cert-manager jetstack/cert-manager \      --version v1.19.2 \      --create-namespace \      --set installCRDs=true \      -f -
```

Create cluster issuers:

> **Note**: The `IDENTITY_CLIENT_ID` variable must still be set from the previous step. The issuers use this ID to authenticate with Azure DNS for ACME DNS-01 challenges.

```
cat issuers.yaml \  | sed -e 's|@CLUSTER_DOMAIN@|'$CLUSTER_DOMAIN'|g' \        -e 's|@SUBSCRIPTION_ID@|'$SUBSCRIPTION_ID'|g' \        -e 's|@RESOURCE_GROUP_NAME@|'$RESOURCE_GROUP_NAME'|g' \        -e 's|@IDENTITY_CLIENT_ID@|'$IDENTITY_CLIENT_ID'|g' \        -e 's|@NAMESPACE@|'$NAMESPACE'|g' \  | kubectl apply -f -
```

Certificate issuance takes 1-5 minutes while DNS challenges propagate. Verify certificates are ready:

```
kubectl get certificates -A# Both cluster-domain and wildcard-tls should show READY=True
```

### NGINX Ingress[​](./index.md#nginx-ingress "Direct link to NGINX Ingress")

Now that you can have DNS records and TLS certificates automatically provisioned, your cluster is ready to expose public-facing services via [Kubernetes ingress](https://kubernetes.io/docs/concepts/services-networking/ingress/). Download: [`ingress-nginx-values.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/ingress-nginx-values-437d93fb718a0ad3eb50c8cfd01c8a1c.yaml)

> **Note**: The NGINX controller used here is suitable for the Kaleido platform but is not required. Alternative ingress controllers may be used in place of NGINX here, however you will need to make sure the platform instance created later is correctly configured to point to your ingressClass.

The following installs the [Ingress NGINX controller](https://kubernetes.github.io/ingress-nginx/) which is then fronted by an Azure Load Balancer:

```
helm repo add ingress-nginx https://kubernetes.github.io/ingress-nginx || truehelm upgrade -i ingress-nginx -n kube-system ingress-nginx/ingress-nginx \  --version 4.14.1 \  -f ingress-nginx-values.yaml
```

### Keycloak[​](./index.md#keycloak "Direct link to Keycloak")

> **Note**: This is a development-grade installation of Keycloak and is **not** intended for use outside of development. Migration of identity provider after installation and integration into the platform is a significant task.

The platform needs an Open ID Connect (OIDC) compliant identity & access management server to be integrated and establish the identity of users on the platform.

> **Important**: Do not deploy Keycloak in the same namespace as the Kaleido platform instance if [network policies](../../administration/configuration/network-policies/index.md) are enabled. The platform enforces a default deny policy that blocks the ingress controller from reaching keycloak (or any other non-platform service). Deploy keycloak in a namespace without restrictive policies, such as `kube-system`.

Download: [`keycloak.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/keycloak-919e356924f02d93153cbabed754ec87.yaml)

- An `admin` user to be able to administer the Keycloak instance
- See the `keycloak-admin` secret
- A `kaleido-admin` user that can log into the Kaleido console, and will become administrator
- See the `keycloak-kaleido-admin` secret
- An OAuth client for the Kaleido platform to use to authenticate

The server is then exposed via `Ingress` with the DNS and TLS automation configured in earlier steps:

```
# Deploy Keycloak in kube-system namespace (same as ingress-nginx)cat keycloak.yaml \  | sed -e 's|@CLUSTER_DOMAIN@|'$CLUSTER_DOMAIN'|g' \        -e 's|@NAMESPACE@|kube-system|g' \  | kubectl apply -f -
```

The installation creates:

- `keycloak-admin` secret - Keycloak admin credentials
- `keycloak-kaleido-admin` secret - Kaleido admin user credentials
- OAuth client for platform authentication

Verify Keycloak is accessible:

```
curl https://keycloak.$CLUSTER_DOMAIN
```

### Prometheus (optional)[​](./index.md#prometheus-optional "Direct link to Prometheus (optional)")

Prometheus integrations are configured by various components of the system, using the `ServiceMonitor` custom resource provided by the operator.

The [Prometheus operator](https://github.com/prometheus-operator/prometheus-operator) is installed as follows:

```
curl -sL https://github.com/prometheus-operator/prometheus-operator/releases/download/v0.74.0/bundle.yaml | \  sed 's/namespace: default/namespace: kube-system/g' | kubectl create -f -
```

> **Note**: This installs only the operator and CRDs. For a full monitoring stack, see [kube-prometheus-stack](https://github.com/prometheus-community/helm-charts/tree/main/charts/kube-prometheus-stack).

---

## 3. Next steps: Mirror container images[​](./index.md#3-next-steps-mirror-container-images "Direct link to 3. Next steps: Mirror container images")

Set the target registry and follow the container images guide:

```
az acr login --name $REGISTRY_NAMEexport TARGET_REGISTRY=$(az acr show --name $REGISTRY_NAME | jq -r '.loginServer')echo "TARGET_REGISTRY: $TARGET_REGISTRY"
```

Proceed to [Software access](../../administration/accessing-software/index.md) to mirror the platform images, then [Installation](../../administration/installation/overview/index.md) to deploy the platform.
