---
title: "Software access"
source: https://docs.kaleido.io/software/administration/accessing-software
scraped_at: 2026-07-24T12:51:30.179Z
---

# Software access

Kaleido distributes the platform as signed container images and Helm charts from its JFrog Artifactory registry. Mirror them into your own [image registry](../infrastructure/image-registry/index.md), which your cluster pulls from; do not configure clusters to pull from Artifactory directly.

Images are signed with [Cosign](https://docs.sigstore.dev/cosign/) and recorded on the [Rekor transparency log](https://docs.sigstore.dev/rekor/overview/), so their provenance can be verified before and after mirroring.

## Release manifests[​](./index.md#release-manifests "Direct link to Release manifests")

Each platform release is described by release manifests embedded in the operator Helm chart — versioned lists of every container image the operator deploys:

- The **`platform` manifest** defines the control plane images for the platform version: the operator itself and the core microservices such as the Access manager, Service manager, API gateway, and UI.
- The **`platform-environment` manifests** are a list of sub-release manifests, each defining the runtime images (blockchain nodes, middleware, and other runtimes) for one supported environment version within the platform version. A platform version supports multiple environment versions so existing environments can stay on the runtime version they were created with and upgrade on their own schedule.

The extraction script below reads these manifests from the chart, so the list of images you mirror is exactly what the operator will deploy — nothing more to track by hand.

For background on the control plane microservices these images run, see the [Architecture reference](../architecture/index.md); for the runtime images and which component each one belongs to, see [Internal orchestration](../internal-orchestration/index.md).

> If you are mirroring for the first time, there are no existing environments on older versions, so you only need the sub-release images for the latest environment version: set `MIRROR_ALL_ENVIRONMENT_VERSIONS=false` below. When upgrading an established installation, mirror all environment versions (the default) so environments still running older versions do not hit image pull errors.

## Tools[​](./index.md#tools "Direct link to Tools")

- A container client:
- [Docker](https://docs.docker.com/get-docker/)
- [Podman](https://podman.io/) (substitute `podman` for `docker`)
- [crane](https://github.com/google/go-containerregistry/blob/main/cmd/crane/doc/crane.md) for a daemonless registry-to-registry copy
- [Helm](https://helm.sh/docs/intro/install/) v3+
- [yq](https://github.com/mikefarah/yq#install)
- [Cosign](https://docs.sigstore.dev/cosign/system_config/installation/)

## Obtain Artifactory credentials[​](./index.md#obtain-artifactory-credentials "Direct link to Obtain Artifactory credentials")

> For access issues, see [Contact support](../../support/tickets/index.md).

1. Navigate to [https://kaleidoio.jfrog.io/ui/quick-setup](https://kaleidoio.jfrog.io/ui/quick-setup).
2. Select **Type**: `Docker` and **Repository**: `platform`, then **Set me up**.

This generates a token for the Artifactory Docker registry; use your email address as the username. Log in:

```
helm registry login kaleidoio.jfrog.iodocker login kaleidoio.jfrog.io   # or: podman login kaleidoio.jfrog.io
```

## Set environment variables[​](./index.md#set-environment-variables "Direct link to Set environment variables")

```
# Provided by Kaleido supportexport KALEIDO_VERSION=26.7.0-p14832# Source registry, always this valueexport SOURCE_REGISTRY="kaleidoio.jfrog.io/platform"# Your private registry to mirror intoexport TARGET_REGISTRY="<your-registry-url>"# Mirror every environment version (set false to copy only the latest)export MIRROR_ALL_ENVIRONMENT_VERSIONS="${MIRROR_ALL_ENVIRONMENT_VERSIONS:-true}"
```

> When `MIRROR_ALL_ENVIRONMENT_VERSIONS` is `false`, users can still select environment versions in the platform, but doing so causes image pull errors until those images are mirrored.

## Extract the image list[​](./index.md#extract-the-image-list "Direct link to Extract the image list")

```
rm -rf ./kaleido-helm-downloadhelm pull oci://kaleidoio.jfrog.io/platform/platform-operator-helm \  --version "$KALEIDO_VERSION" \  --untar --untardir ./kaleido-helm-downloadyq eval -r '.operator.manifestYaml' \  './kaleido-helm-download/platform-operator-helm/values.yaml' | \  yq eval -r '.config.images.[] | .repo + ":" + .tag' \  > platform_images.txtif [ "$MIRROR_ALL_ENVIRONMENT_VERSIONS" = "true" ]; then  yq eval -r '.operator.environmentManifestsYaml' \    './kaleido-helm-download/platform-operator-helm/values.yaml' | \    yq eval -r '.items.[].config.images.[] | .repo + ":" + .tag' \    > environment_images.txtelse  export PLATFORM_VERSION_PREFIX=$(yq eval -r '.operator.manifestYaml' \    './kaleido-helm-download/platform-operator-helm/values.yaml' | \    yq eval -r '.config.version | sub("-p[0-9]+$", "")')  yq eval -r '.operator.environmentManifestsYaml' \    './kaleido-helm-download/platform-operator-helm/values.yaml' | \    yq eval -r '.items[] | select(.config.version | test("^" + strenv(PLATFORM_VERSION_PREFIX) + "-")) | .config.images.[] | .repo + ":" + .tag' \    > environment_images.txtfiecho "Platform images: $(wc -l < platform_images.txt | tr -d ' '), environment images: $(wc -l < environment_images.txt | tr -d ' ')"
```

## Mirror the images[​](./index.md#mirror-the-images "Direct link to Mirror the images")

Log in to your target registry, then mirror with your preferred tool. Both approaches verify each image's signature before mirroring.

### Docker or Podman[​](./index.md#docker-or-podman "Direct link to Docker or Podman")

```
#!/bin/shset -eKEY=https://keys.kaleido.io/latest.pemCLI="${CONTAINER_CLI:-docker}"   # docker or podmanmirror() {  while read image; do    [ -z "$image" ] && continue    cosign verify --key "$KEY" "${SOURCE_REGISTRY}/${image}" >/dev/null    $CLI pull "${SOURCE_REGISTRY}/${image}"    $CLI tag  "${SOURCE_REGISTRY}/${image}" "${TARGET_REGISTRY}/${image}"    $CLI push "${TARGET_REGISTRY}/${image}"    echo "Mirrored ${image}"  done < "$1"}mirror platform_images.txtmirror environment_images.txt
```

### crane[​](./index.md#crane "Direct link to crane")

[crane](https://github.com/google/go-containerregistry/blob/main/cmd/crane/doc/crane.md) copies images registry-to-registry without a local daemon:

```
KEY=https://keys.kaleido.io/latest.pemcat platform_images.txt environment_images.txt | while read image; do  [ -z "$image" ] && continue  cosign verify --key "$KEY" "${SOURCE_REGISTRY}/${image}" >/dev/null  crane copy "${SOURCE_REGISTRY}/${image}" "${TARGET_REGISTRY}/${image}"done
```

> To also copy the Cosign signatures into your registry (so they can be verified at admission against your registry), use `cosign copy "${SOURCE_REGISTRY}/${image}" "${TARGET_REGISTRY}/${image}"` in place of `crane copy`.

## Verify an individual image[​](./index.md#verify-an-individual-image "Direct link to Verify an individual image")

To check any single image's signature by hand:

```
cosign verify --key=https://keys.kaleido.io/latest.pem kaleidoio.jfrog.io/platform/<image>:<tag>
```

A zero exit code indicates a valid signature. Signing keys are published at [https://keys.kaleido.io/](https://keys.kaleido.io/); `latest.pem` always points to the current key.

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

- Provision an [image registry](../infrastructure/image-registry/index.md) to mirror into.
- Verify your mirror in bulk and enforce signatures in the cluster: [Image verification](../security/image-verification/index.md).
- [Install the platform](../installation/overview/index.md).
