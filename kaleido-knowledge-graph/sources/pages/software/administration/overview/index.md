---
title: "Administration"
source: https://docs.kaleido.io/software/administration/overview
scraped_at: 2026-07-24T12:51:51.011Z
---

# Administration

This section is the comprehensive guide to deploying and operating the Kaleido platform in production on your own infrastructure. If you are evaluating the platform for the first time and wish to run it on your laptop, start with the [Quick start](../../quickstart/prerequisites/index.md) instead.

## How the platform is deployed[​](./index.md#how-the-platform-is-deployed "Direct link to How the platform is deployed")

Kaleido distributes the platform as signed container images and Helm charts, which you mirror into your own private registry (see [Software access](../accessing-software/index.md)). The platform runs on any conformant Kubernetes cluster, including managed offerings such as EKS, AKS, GKE, OpenShift, and ACK.

Two key players manage the installation:

- **The operator**: a Kubernetes operator, deployed via Helm, that watches the platform's custom resources and reconciles them into the platform's running services.
- **The Instance custom resource**: a single resource describing your platform's configuration, such as hostnames, database, encryption, and identity provider. Creating it in conjunction with the operator installs the platform onto the cluster.

The [Architecture](../architecture/index.md) reference shows how the platform's services fit together.

## Deployment lifecycle[​](./index.md#deployment-lifecycle "Direct link to Deployment lifecycle")

The sections follow the deployment lifecycle, in the order you work through them:

1. **[Infrastructure](../infrastructure/overview/index.md)**: the compute, network, data, and storage dependencies the platform runs on
2. **[Security](../security/overview/index.md)**: the trust and identity dependencies you provision around the platform
3. **[Installation](../installation/overview/index.md)**: installing the CRDs and the operator, and creating your platform Instance
4. **[Configuration](../configuration/overview/index.md)**: the Instance configuration options that tune the platform for production and wire in the dependencies set up earlier.
5. **[Operations](../operations/overview/index.md)**: day-two operations, including upgrades, version migrations, backups, high availability, and disaster recovery.

[Troubleshooting](../troubleshooting/overview/index.md) sits alongside these as reference material for when something does not work.

Infrastructure requirements

[Infrastructure](../infrastructure/overview/index.md) lists the set of requirements needed before a software installation can be started.

Infrastructure and Security prepare your environment; nothing from Kaleido runs yet. Installation brings the platform up, Configuration hardens it for production, and Operations helps manage the platform over time.

For *reference* examples on a specific cloud, see the tutorials for [AWS EKS](../../tutorials/aws/index.md), [Azure AKS](../../tutorials/azure/index.md), [GCP GKE](../../tutorials/google-cloud/index.md), [Red Hat OpenShift](../../tutorials/redhat-openshift/index.md), and [Alibaba Cloud ACK](../../tutorials/alibaba/index.md).

## Before you start[​](./index.md#before-you-start "Direct link to Before you start")

You will need:

- **Artifactory credentials** from Kaleido to pull the platform images and Helm charts; see [Software access](../accessing-software/index.md).
- **A private container registry** to mirror the images into; clusters must not pull from Kaleido's registry directly.
- **Cluster-admin access** to the target Kubernetes cluster, required to install the platform's CRDs.
- **A DNS domain** you can create records in, to route users to the platform's hostnames.

## Additional support[​](./index.md#additional-support "Direct link to Additional support")

If you have questions at any point, or want to confirm that a planned configuration is supported and will work, contact your Kaleido technical representative or open a [support ticket](../../support/tickets/index.md).

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Learn how to [access the software](../accessing-software/index.md).
- Review the [Architecture](../architecture/index.md) and [Internal orchestration](../internal-orchestration/index.md) to understand how the platform's services fit together on Kubernetes.
- Start with [Infrastructure](../infrastructure/overview/index.md) to get your environment ready.
