---
title: "Prerequisites"
source: https://docs.kaleido.io/software/quickstart/prerequisites
scraped_at: 2026-07-24T12:52:05.038Z
---

# Prerequisites

Ensure the system meets requirements and all necessary tools are installed.

## Required tools[​](./index.md#required-tools "Direct link to Required tools")

| Tool | Purpose | Installation |
| --- | --- | --- |
| **Docker** | Run KinD cluster | [Install Docker](https://docs.docker.com/get-docker/) |
| **kubectl** | Kubernetes CLI | [Install kubectl](https://kubernetes.io/docs/tasks/tools/) |
| **Helm** | Package manager | [Install Helm](https://helm.sh/docs/intro/install/) |
| **KinD** | Local Kubernetes | [Install KinD](https://kind.sigs.k8s.io/docs/user/quick-start/#installation) |
| **yq** | YAML processor | [Install yq](https://github.com/mikefarah/yq#install) |

Verify tools are installed:

```
docker --versionkubectl version --clienthelm version --shortkind --versionyq --version
```

---

## Mirror Kaleido images[​](./index.md#mirror-kaleido-images "Direct link to Mirror Kaleido images")

The Kubernetes cluster requires access to images from the Kaleido Artifactory server. Kaleido **requires** mirroring these images into a local Docker registry.

> **Important:** Do not configure Kubernetes clusters to pull images directly from JFrog Artifactory. Mirror images to your own registry.

### JFrog Artifactory credentials[​](./index.md#jfrog-artifactory-credentials "Direct link to JFrog Artifactory credentials")

> For access issues, see [Contact support](../../support/tickets/index.md).

Obtain credentials from the Kaleido Artifactory server:

1. Navigate to [https://kaleidoio.jfrog.io/ui/quick-setup](https://kaleidoio.jfrog.io/ui/quick-setup)
2. Select **Type**: `Docker`
3. Select **Repository**: `platform`
4. Click **Set me up**

This generates a token for authenticating with the Artifactory Docker registry. Use the email address as the username.

![JFrog Authentication Tokens](../../../../assets/docs.kaleido.io/software/images/jfrog-token.png)

Verify credentials with Helm:

```
helm registry login kaleidoio.jfrog.io
```

### Start local registry[​](./index.md#start-local-registry "Direct link to Start local registry")

Run a local Docker registry configured to mirror images from JFrog Artifactory:

> NOTE: you may need to add `-e HTTP_PROXY=<proxy>` and `-e HTTPS_PROXY=<proxy>` args to the command below if the container cannot reach [https://kaleidoio.jfrog.io](https://kaleidoio.jfrog.io/)

```
JFROG_EMAIL=<YOUR.EMAIL@YOUR-COMPANY.COM>JFROG_PASSWORD=<YOUR_TOKEN># NOTE: you may need to change the localhost port if you already are using port 6000REGISTRY_PORT="6000"docker run \  -d --restart=always \  -p "127.0.0.1:${REGISTRY_PORT}:5000" \  --name kaleido-reg \  -e REGISTRY_PROXY_REMOTEURL="https://kaleidoio.jfrog.io" \  -e REGISTRY_PROXY_USERNAME="$JFROG_EMAIL" \  -e REGISTRY_PROXY_PASSWORD="$JFROG_PASSWORD" \  registry:2
```

Verify registry is running:

```
docker ps --filter name=kaleido-regcurl http://127.0.0.1:6000/v2/_catalog
```

Expected: Registry container running, catalog returns `{"repositories":[]}` initially.

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

**[Continue to setup →](../kind-cluster/index.md)**

---

## Troubleshooting[​](./index.md#troubleshooting "Direct link to Troubleshooting")

Having issues? See [Troubleshooting - prerequisites](../troubleshooting/index.md#prerequisites).
