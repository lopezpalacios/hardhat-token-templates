---
title: "AWS EKS"
source: https://docs.kaleido.io/software/tutorials/aws
scraped_at: 2026-07-24T13:16:28.964Z
---

# AWS EKS

This document details how to deploy the software package on an example AWS EKS cluster.

**If you are installing the platform into an existing or self-managed EKS cluster, refer to the example setup as a guide for the infrastructure and IAM policies you must provision.**

This example setup provides you with the following:

- EKS cluster (ingress, storage, DNS, and TLS included)
- RDS instance
- KMS key for encryption
- S3 bucket for blob storage
- IAM policy allowing for assuming roles for managed signing
- Keycloak identity server

Optionally, you may keep your ingress tier internal and access it instead via PrivateLink.

> **Note**: all the provided configurations (EKS, RDS, PrivateLink, Keycloak, etc.) are examples and are not to be considered production-ready configurations. Consult your platform engineering team(s) to ensure the underlying infrastructure meets your organization's performance, security, and compliance standards.

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

### Tooling and access[​](./index.md#tooling-and-access "Direct link to Tooling and access")

- [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
- [Docker](https://docs.docker.com/engine/install/)
- [kubectl](https://kubernetes.io/docs/tasks/tools/)
- [Helm (version 3)](https://helm.sh/docs/intro/install/)
- [yq](https://github.com/mikefarah/yq/#install)
- An AWS profile configured with an IAM user or assume role
- A valid company domain or subdomain

> **Note**: The AWS IAM entity you are using must have sufficient privileges across the AWS account such as what's provided in the `PowerUserAccess` policy, as well as the ability to create IAM policies and roles needed by Kubernetes `ServiceAccounts`.

### Define your environment[​](./index.md#define-your-environment "Direct link to Define your environment")

Throughout this guide, you will need to refer to the AWS account you are within, the name of the cluster, the version of the Kaleido platform you wish to install, etc.

Set the following environment variables to define the environment you are creating your cluster within:

```
# set this to the region where your AWS EKS environment will be deployedexport AWS_REGION=us-east-2# set this, or otherwise set your AWS credentialsexport AWS_PROFILE=export AWS_ACCOUNT_ID=$(aws sts get-caller-identity --output text --query "Account")export CLUSTER_NAME=my-clusterexport CLUSTER_DOMAIN=my-cluster.myparent.mycompany.comexport KALEIDO_VERSION=26.7.0-p14832
```

Various steps will refer to these environment variables.

---

## 1. Create EKS cluster[​](./index.md#1-create-eks-cluster "Direct link to 1. Create EKS cluster")

### Terraform environment setup[​](./index.md#terraform-environment-setup "Direct link to Terraform environment setup")

Download the [`aws-eks`](../../../../assets/docs.kaleido.io/software/assets/files/kaleido-aws-eks-4ccba56d37889a99e9fefb5a200ab5af.tgz) module for the Terraform you will apply to create your EKS cluster and RDS instance.

> You are encouraged to review `backend.tf` and store your terraform state in a reliable location, according to your DevOps standards.

Untar the module, and within its folder create a `local.tfvars` with the following:

```
cluster_name = "$CLUSTER_NAME"subdomain = "$CLUSTER_DOMAIN"# this refers to an IAM role you wish to grant access to your EKS cluster.# This must be set to a valid role name in your account.eks_admin_aws_role = "your-admin-role"# additionally, if you want individual IAM users to have access to cluster,# you can provide their usernames here.eks_admin_aws_users = []
```

Terraform module components:

```
.├── backend.tf├── eks.tf├── iam.tf├── kaleidoplatform.tf├── providers.tf├── rds.tf└── variables.tf└── local.tfvars
```

You will need to pick a subdomain of a domain that you control parent DNS records for, and can create an `NS` record within (see below).

For example `my-cluster.myparent.mycompany.com` would require you to have access to modify the DNS records in `myparent.mycompany.com`. The parent domain can be a Route53 Hosted Zone, or a DNS domain managed in any other DNS provider.

### Apply Terraform[​](./index.md#apply-terraform "Direct link to Apply Terraform")

You can now apply the Terraform module to create your resources:

```
pushd kaleido-aws-eks  terraform init  terraform apply -var-file local.tfvarspopd
```

Once the apply is finished you can proceed with configuring DNS and storage for the cluster.

### Update NS records in Route53[​](./index.md#update-ns-records-in-route53 "Direct link to Update NS records in Route53")

The Terraform module has now created an EKS cluster, and a dedicated subdomain in Route53 that is automatically managed via the ExternalDNS provider in your new EKS cluster.

In order for external traffic to be routed to this domain, the parent DNS domain will need to be updated with `NS` records to delegate resolution of this subdomain to Route53.

Navigate to the newly created Route53 Hosted Zone, inside of the AWS account where you ran the above terraform.

Make note of the four servers listed for Name servers.

Then create an `NS` record in the parent domain.

See the AWS guide for full instructions: [Creating a subdomain](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/CreatingNewSubdomain.html)

### Validate DNS[​](./index.md#validate-dns "Direct link to Validate DNS")

If your NS records for your hosted zone are configured correctly you will be able to resolve the following DNS records:

```
dig -t TXT _cluster_confirmation.$CLUSTER_DOMAIN
```

Do not proceed with the following steps until you have confirmed DNS is working.

### Cluster access[​](./index.md#cluster-access "Direct link to Cluster access")

Now that the cluster is ready, you can login to using the AWS CLI:

```
aws eks update-kubeconfig --name $CLUSTER_NAME --region $AWS_REGIONkubectl config current-contextkubectl get pods -n kube-system
```

### AWS EBS CSI driver[​](./index.md#aws-ebs-csi-driver "Direct link to AWS EBS CSI driver")

Now that you can access the cluster, you must configure a storage driver for the prerequisite and Kaleido Platform services to leverage. EKS provides a simple means of installing the [EBS CSI driver](https://docs.aws.amazon.com/eks/latest/userguide/ebs-csi.html):

> **Note**: If you wish to use a specific StorageClass for just the Kaleido platform, and do not wish to mark it as the default cluster-wide, later when configuring the platform instance you are able to configure the default storage class to be used specifically by the Kaleido platform.
>
> **Note**: It is recommended to use a StorageClass backed by SSDs due to the high-throughput IO requirements for blockchain nodes.

First, download the [`StorageClass` manifest](../../../../assets/docs.kaleido.io/software/assets/files/storageclass-gp3-247bff286c87c206ca81b84d7cd32540.yaml) then install the EBS CSI driver so that you can use the `StorageClass`:

```
aws eks create-addon --cluster-name ${CLUSTER_NAME} \  --addon-name aws-ebs-csi-driver --region ${AWS_REGION} \  --service-account-role-arn arn:aws:iam::${AWS_ACCOUNT_ID}:role/${CLUSTER_NAME}-ebs-csi# The below switches the default storage class from GP2# to GP3 managed by the newly installed CSI driverkubectl apply -f storageclass-gp3.yamlkubectl patch storageclass gp2 \  -p '{ "metadata": { "annotations": { "storageclass.kubernetes.io/is-default-class": "false" }}}'export CLUSTER_CSI=gp3
```

### Core EKS add-ons[​](./index.md#core-eks-add-ons "Direct link to Core EKS add-ons")

Install the essential EKS add-ons for networking and DNS functionality. These add-ons are managed by AWS:

```
# Install VPC CNI add-on for pod networkingaws eks create-addon --cluster-name ${CLUSTER_NAME} \  --addon-name vpc-cni --region ${AWS_REGION} \  --service-account-role-arn arn:aws:iam::${AWS_ACCOUNT_ID}:role/${CLUSTER_NAME}-vpc-cni# Install CoreDNS add-on for cluster DNSaws eks create-addon --cluster-name ${CLUSTER_NAME} \  --addon-name coredns --region ${AWS_REGION} \  --service-account-role-arn arn:aws:iam::${AWS_ACCOUNT_ID}:role/${CLUSTER_NAME}-coredns# Install kube-proxy add-on for service networkingaws eks create-addon --cluster-name ${CLUSTER_NAME} \  --addon-name kube-proxy --region ${AWS_REGION} \  --service-account-role-arn arn:aws:iam::${AWS_ACCOUNT_ID}:role/${CLUSTER_NAME}-kube-proxy# Verify all add-ons are installed and activeaws eks describe-addon --cluster-name ${CLUSTER_NAME} --addon-name vpc-cni --region ${AWS_REGION}aws eks describe-addon --cluster-name ${CLUSTER_NAME} --addon-name coredns --region ${AWS_REGION}  aws eks describe-addon --cluster-name ${CLUSTER_NAME} --addon-name kube-proxy --region ${AWS_REGION}
```

---

## 2. Install prerequisite services[​](./index.md#2-install-prerequisite-services "Direct link to 2. Install prerequisite services")

### DNS: ExternalDNS[​](./index.md#dns-externaldns "Direct link to DNS: ExternalDNS")

DNS is required to access your exposed services (Keycloak and Kaleido Platform) via TLS. DNS records will be automatically provisioned for `Ingresses` within your cluster using [External DNS](https://github.com/kubernetes-sigs/external-dns).

> **Note**: you can skip this step if you are using PrivateLink since DNS will be managed within your VPC by AWS.

Download the [`external-dns-values.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/external-dns-values-90324794b7af9a2734dd6de2ef357f22.yaml) and then use Helm to install External DNS with access to an IAM role created via Terraform applied in Step 1:

```
helm repo add external-dns https://kubernetes-sigs.github.io/external-dns/ || truecat external-dns-values.yaml \  | sed -e 's|@CLUSTER_DOMAIN@|'$CLUSTER_DOMAIN'|g' -e 's|@AWS_ACCOUNT_ID@|'$AWS_ACCOUNT_ID'|g' -e 's|@CLUSTER_NAME@|'$CLUSTER_NAME'|g' \  | helm upgrade -i external-dns -n kube-system external-dns/external-dns --version 1.19.0 -f -
```

### TLS: cert-manager[​](./index.md#tls-cert-manager "Direct link to TLS: cert-manager")

Using ACME DNS challenges, your cluster can request verified TLS certificates for your domain using [Let's Encrypt](https://letsencrypt.org/). [cert-manager](https://cert-manager.io/docs/) is the controller runtime which will use Route53 to submit ACME challenges to Let's Encrypt, and provision your TLS certificates. Download the [`cert-manager-values.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/cert-manager-values-4040330b4af746cd0616662f40a9fb25.yaml) and [`issuers.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/issuers-72a198109f169abf62160f7908a32736.yaml) files for configuring your Cert-Manager installation with access to an IAM role created via Terraform applied in Step 1.

> **Note**: If you wish to use internal, self-signed certificates and avoid making ACME challenges via DNS to Let's Encrypt, download these [`cert-manager-values.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/cert-manager-values-e5ba2241a361917fdf4ae976b03abf1c.yaml) and [`issuers.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/issuers-c9461b26637e70cdfb6e0588c7e4007d.yaml) files for configuring your Cert-Manager installation instead. This may be preferred when using PrivateLink.

Now use Helm to install cert-manager:

```
helm repo add jetstack https://charts.jetstack.io || truecat cert-manager-values.yaml \  | sed -e 's|@AWS_ACCOUNT_ID@|'$AWS_ACCOUNT_ID'|g' -e 's|@CLUSTER_NAME@|'$CLUSTER_NAME'|g' \  | helm upgrade -i cert-manager -n cert-manager --version 1.18.2 --create-namespace=true jetstack/cert-manager -f -
```

Once cert-manager is installed, you can then create cluster-wide issuers and default certificates:

```
cat issuers.yaml \  | sed -e 's|@CLUSTER_DOMAIN@|'$CLUSTER_DOMAIN'|g' -e 's|@AWS_REGION@|'$AWS_REGION'|g' \  | kubectl apply -f -
```

### Ingress: NGINX[​](./index.md#ingress-nginx "Direct link to Ingress: NGINX")

Now that you can have DNS records and TLS certificates automatically provisioned, your cluster is ready to expose services via [Kubernetes ingress](https://kubernetes.io/docs/concepts/services-networking/ingress/). Download the [`ingress-nginx-values.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/ingress-nginx-values-78b561ac15b1fe3df36741153e4c46a0.yaml) for the public-facing configuration.

> **Note**: if you are using PrivateLink, download this [`ingress-nginx-values.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/ingress-nginx-values-6d5fea5fbe3863193b741eb0465c8478.yaml) to have ingress tier remain internal.

> **Note**: The NGINX controller used here is suitable for the Kaleido platform but is not required. Alternative ingress controllers may be used in place of NGINX here, however you will need to make sure the platform instance created later is correctly configured to point to your ingressClass.

The following installs the [Ingress NGINX controller](https://kubernetes.github.io/ingress-nginx/) which is then fronted by an [AWS NLB](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html):

```
helm repo add ingress-nginx https://kubernetes.github.io/ingress-nginx || truehelm upgrade -i ingress-nginx -n kube-system ingress-nginx/ingress-nginx \  --version 4.11.5 \  -f ingress-nginx-values.yaml
```

### AWS PrivateLink (optional)[​](./index.md#aws-privatelink-optional "Direct link to AWS PrivateLink (optional)")

#### VPCE Service[​](./index.md#vpce-service "Direct link to VPCE Service")

The NLB for your ingress controller must then be associated with a [VPCE Service](https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-share-your-services.html) in order for it to be available to your other VPCs via AWS PrivateLink.

Be sure to create a `local.tfvars` within the following:

```
cluster_name = "$CLUSTER_NAME"subdomain = "$CLUSTER_DOMAIN"// For getting started, this setup requires less steps if acceptance is not required, so that the VPCE can be made// with private DNS automatically enabled.// Please set this to true based on your own security needs.vpce_require_acceptance = false
```

Manage your variables and apply the Terraform for the VPCE Service:

```
pushd samples/terrform/nlb-ingress-vpce-service  vim local.tfvars  terraform init  terraform apply -var-file local.tfvars  terraform outputpopd
```

Your VPCE Service will automatically verify its private DNS configuration within 10 minutes. In the meantime, use the VPCE Service name output to configure VPCE connection.

#### VPCE[​](./index.md#vpce "Direct link to VPCE")

For the VPC that can access either via SSH or VPN, you can create and configure a VPCE connection. The following explains how to do so using the sample Terraform module provided.

Be sure to create a `local.tfvars` within the following:

```
// Please set to this whichever VPC you wish to connect fromvpc_id = ""// Please set this based on the VPCE Service name output from the previousvpce_svc_name = ""// Please initially set this to false if you require VPCE connection acceptance.enable_private_dns = true
```

The Kaleido platform relies on the existence of the AWSServiceRoleForAutoScaling service role. This allows EC2 auto scaling to use or manage AWS services and resources on your behalf. If you would like the terraform to create this role for you, set `create_autoscaling_iam_role = true` in `local.tfvars`.

Manage your variables and apply the Terraform for the VPCE:

```
pushd samples/terrform/nlb-ingress-vpce  vim local.tfvars  terraform init  terraform apply -var-file local.tfvarspopd
```

Once this succeeds, the VPCE will be automatically connected to your ingress' NLB. We will confirm connectivity through the AWS PrivateLink is working when setting up the Keycloak server.

### Identity server: Keycloak[​](./index.md#identity-server-keycloak "Direct link to Identity server: Keycloak")

> **Note**: This is a development-grade installation of Keycloak and is **not** intended for use outside of development. Migration of identity provider after installation and integration into the platform is a significant task.

The platform needs an Open ID Connect (OIDC) compliant identity & access management server to be integrated and establish the identity of users on the platform.

Download the [`keycloak.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/keycloak-dd6679fb84f4a34e147106988716ca47.yaml) file for configuring your Keycloak installation. The installation includes running the server, and also running a job that will configure the server with:

- An `admin` user to be able to administer the Keycloak instance
- See the `keycloak-admin` secret
- A `kaleido-admin` user that can log into the Kaleido console, and will become administrator
- See the `keycloak-kaleido-admin` secret
- An OAuth client for the Kaleido platform to use to authenticate

The server is then exposed via `Ingress` with the DNS and TLS automation configured in earlier steps:

```
cat keycloak.yaml \  | sed -e 's|@CLUSTER_DOMAIN@|'$CLUSTER_DOMAIN'|g' \  | kubectl apply -f -
```

Once the Keycloak pods are ready, you will be able to access Keycloak via your browser. You can test connectivity with the following:

```
curl https://keycloak.$CLUSTER_DOMAIN
```

### Metrics: Prometheus[​](./index.md#metrics-prometheus "Direct link to Metrics: Prometheus")

Prometheus integrations are configured by various components of the system, using the `ServiceMonitor` custom resource provided by the operator.

The [Prometheus operator](https://github.com/prometheus-operator/prometheus-operator) is installed as follows:

```
curl -sL https://github.com/prometheus-operator/prometheus-operator/releases/latest/download/bundle.yaml | \  sed 's/namespace: default/namespace: kube-system/g' | kubectl create -f -
```

> **Note**: the above only installs the operator and its CRDs. It does not install an actual Prometheus server. If you wish to create a Prometheus server and visualize its metrics via something like Grafana, see the [kube-prometheus-stack](https://github.com/prometheus-community/helm-charts/tree/main/charts/kube-prometheus-stack).

---

## 3. Next steps: Mirror Kaleido images[​](./index.md#3-next-steps-mirror-kaleido-images "Direct link to 3. Next steps: Mirror Kaleido images")

Log in to AWS ECR:

```
AWS_REGISTRY_ACCOUNT=$(aws ecr describe-registry --output text --query "registryId")export TARGET_REGISTRY="${AWS_REGISTRY_ACCOUNT}.dkr.ecr.${AWS_REGION}.amazonaws.com"aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $TARGET_REGISTRY
```

Proceed to [Software access](../../administration/accessing-software/index.md) to mirror the platform images, then [Installation](../../administration/installation/overview/index.md) to deploy the platform.
