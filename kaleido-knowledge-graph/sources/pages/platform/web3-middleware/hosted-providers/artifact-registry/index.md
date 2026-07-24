---
title: "Artifact registry"
source: https://docs.kaleido.io/platform/web3-middleware/hosted-providers/artifact-registry
scraped_at: 2026-07-23T15:55:31.545Z
---

# Artifact registry

The artifact registry is an OCI-compatible container registry hosted on the Kaleido platform. It stores the container images that power your custom [provider services](../provider-service/index.md). Images are organized into namespaces and repositories, following the same conventions as Docker Hub or any other OCI registry.

### Creating an artifact registry service[​](./index.md#creating-an-artifact-registry-service "Direct link to Creating an artifact registry service")

1. Navigate to your environment and click **Services** in the side navigation.
2. Click **Create service**.
3. Select **Artifact registry** from the service catalog.
4. Enter a name for your registry and click **Create**.

Wait for the service to reach `ready` status before pushing images.

### Dashboard[​](./index.md#dashboard "Direct link to Dashboard")

The artifact registry dashboard shows two summary cards:

- **Namespaces** — Your most recent namespaces with quick links to drill in.
- **Repositories** — Recent repositories across all namespaces.

Click any item in either card to navigate directly to its detail page.

### Managing namespaces[​](./index.md#managing-namespaces "Direct link to Managing namespaces")

Namespaces are the top-level organizational unit in the registry. Use them to group related repositories (e.g., by team, project, or handler type).

To create a namespace:

1. Click **Namespaces** in the side navigation.
2. Click **Add namespace**.
3. Enter a namespace name and optional description.
4. Click **Create**.

The namespace appears in the table. Click a namespace row to view its repositories.

### Managing repositories[​](./index.md#managing-repositories "Direct link to Managing repositories")

Repositories live inside namespaces and contain tagged versions of your container images.

To create a repository:

1. Navigate into a namespace by clicking its row.
2. Click **Add repository**.
3. Enter a repository name and optional description.
4. Click **Create**.

The repository appears in the table. Click a repository row to view its tags.

### Uploading artifacts[​](./index.md#uploading-artifacts "Direct link to Uploading artifacts")

Once you have a namespace and repository, you can upload container images. The artifact registry supports two upload methods.

#### Terminal mode[​](./index.md#terminal-mode "Direct link to Terminal mode")

Use standard Docker or ORAS CLI commands to push images directly from your terminal. The upload modal shows copy-pasteable commands with the correct registry hostname and environment variables for authentication.

Example workflow:

```
# Set up authentication using your Kaleido API keyexport REGISTRY_HOST=<your-registry-hostname>export API_KEY=<your-api-key># Log in to the registrydocker login $REGISTRY_HOST -u <key-name> -p $API_KEY# Tag your imagedocker tag my-handler:latest $REGISTRY_HOST/<namespace>/<repository>:v1# Push the imagedocker push $REGISTRY_HOST/<namespace>/<repository>:v1
```

#### Browser upload[​](./index.md#browser-upload "Direct link to Browser upload")

Upload a pre-built image tarball directly from your browser:

1. Navigate to the repository's tags page.
2. Click **Upload artifact**.
3. Select the **Upload from browser** option.
4. Drag and drop a `.tar` or `.tar.gz` file into the drop zone, or click to browse.
5. Enter a tag name (e.g., `v1`).
6. Click **Upload**.

The upload progress is tracked in the modal. Once complete, the new tag appears in the tags table.

### Viewing manifests[​](./index.md#viewing-manifests "Direct link to Viewing manifests")

To inspect the contents of a tagged image:

1. Navigate to a repository's tags page.
2. Click a tag row to open the manifest slide panel.

The manifest panel displays the image's layers, media types, and sizes. This is useful for verifying that the correct image was uploaded before deploying it as a provider service.

### Image path format[​](./index.md#image-path-format "Direct link to Image path format")

The full image path follows the standard OCI convention:

```
<namespace>/<repository>:<tag>
```

For example: `my-team/erc20-handler:v1`. This path is what you select when creating or updating a [provider service](../provider-service/index.md).
