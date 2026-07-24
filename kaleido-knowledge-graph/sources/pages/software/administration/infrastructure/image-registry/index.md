---
title: "Image registry"
source: https://docs.kaleido.io/software/administration/infrastructure/image-registry
scraped_at: 2026-07-24T12:51:40.068Z
---

# Image registry

The platform's container images and Helm charts are mirrored into a private container registry that your cluster pulls from. Clusters must not pull directly from Kaleido's Artifactory.

## Requirements[​](./index.md#requirements "Direct link to Requirements")

- **OCI-compliant**: stores OCI container images and OCI artifacts; the platform Helm charts are distributed and pulled as OCI artifacts.
- **Private and access-controlled**: only authorized principals can push and pull, and the cluster authenticates to pull images.
- **Reachable from the cluster**: nodes can pull from it over the network.
- **Sufficient capacity**: holds the platform images and, when environment versions are used, their images as well.

## Cloud registries[​](./index.md#cloud-registries "Direct link to Cloud registries")

The cluster tutorials provision a suitable registry for each provider:

- [AWS Elastic Container Registry (ECR)](../../../tutorials/aws/index.md)
- [Azure Container Registry (ACR)](../../../tutorials/azure/index.md)
- [Google Artifact Registry](../../../tutorials/google-cloud/index.md)
- [Alibaba Container Registry (ACR)](../../../tutorials/alibaba/index.md)
- [Red Hat OpenShift internal registry](../../../tutorials/redhat-openshift/index.md)

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Mirror the signed platform images into your registry: [Accessing the software](../../accessing-software/index.md).
