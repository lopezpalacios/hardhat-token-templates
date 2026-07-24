---
title: "Red Hat OpenShift"
source: https://docs.kaleido.io/software/tutorials/redhat-openshift
scraped_at: 2026-07-24T13:16:29.733Z
---

# Red Hat OpenShift

This document details how to deploy the software package on an existing Red Hat OpenShift cluster.

---

## Prerequisites[​](./index.md#prerequisites "Direct link to Prerequisites")

### Tooling and access[​](./index.md#tooling-and-access "Direct link to Tooling and access")

- [OC CLI](https://docs.redhat.com/en/documentation/openshift_container_platform/4.18/html/cli_tools/openshift-cli-oc#cli-getting-started)
- [Docker](https://docs.docker.com/engine/install/)
- [Helm (version 3)](https://helm.sh/docs/intro/install/)
- [yq](https://github.com/mikefarah/yq/#install)
- Access to a running Red Hat OpenShift cluster
- A valid company domain or subdomain

### Define your environment[​](./index.md#define-your-environment "Direct link to Define your environment")

Throughout this guide, you will need to refer to various OpenShift configuration, the name of the cluster, the version of the Kaleido platform you wish to install, etc.

Set the following environment variables to define the environment you are creating your cluster within:

```
export OC_LOGIN_URL=_Replace_with_login_url_export OC_USER=_Replace_with_cluster_admin_username_export OC_PASSWORD=_Replace_with_cluster_admin_password_export OC_PROJECT=_Replace_with_project_you_want_to_install_Kaleido_Platform_into_export CLUSTER_DOMAIN=_Replace_with_the_cluster_domain_
```

Various steps will refer to these environment variables.

---

## 1. Prepare Red Hat OpenShift cluster[​](./index.md#1-prepare-red-hat-openshift-cluster "Direct link to 1. Prepare Red Hat OpenShift cluster")

### Cluster access[​](./index.md#cluster-access "Direct link to Cluster access")

Follow the Red Hat OpenShift documentation to login to your Red Hat OpenShift cluster using "oc" command. Check you are targeting the correct cluster and the namespace:

```
oc login $OC_LOGIN_URL --username $OC_USER --password $OC_PASSWORDoc project $OC_PROJECT
```

### CSI driver for persistent storage[​](./index.md#csi-driver-for-persistent-storage "Direct link to CSI driver for persistent storage")

You can find the available storage classes of the Red Hat OpenShift Cluster using:

```
oc get storageclass
```

> **Note**: If you wish to use a specific StorageClass for just the Kaleido platform, and do not wish to mark it as the default cluster-wide, later when configuring the platform instance you are able to configure the default storage class to be used specifically by the Kaleido platform.
>
> **Note**: It is recommended to use a StorageClass backed by SSDs due to the high-throughput IO requirements for blockchain nodes.

We recommend a SSD-based storage class to be used for optimal performance of blockchain nodes.

Select the storage driver that Kaleido Platform should use for storage provision by setting the following environment variable:

```
export CLUSTER_CSI=<select one from oc get storageclass command as the storage class>
```

---

## 2. Configure RBAC (if required)[​](./index.md#2-configure-rbac-if-required "Direct link to 2. Configure RBAC (if required)")

In restricted OpenShift environments, additional RBAC configuration may be required for the Kaleido Platform operator.

Download and apply the RBAC templates:

- [`rbac-template.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/rbac-template-99b9e57787b1c49065e524ee4980b5f3.yaml) - Roles and RoleBindings for the operator
- [`rbac-crds-template.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/rbac-crds-template-dfb1b76d3f08b713f9b3f4fcea208efd.yaml) - CRD management permissions

```
cat rbac-template.yaml \  | sed -e 's|@OC_USER@|'$OC_USER'|g' \  | oc apply -f -cat rbac-crds-template.yaml \  | sed -e 's|@OC_USER@|'$OC_USER'|g' \  | oc apply -f -
```

---

## 3. Install prerequisite services[​](./index.md#3-install-prerequisite-services "Direct link to 3. Install prerequisite services")

### TLS: cert-manager[​](./index.md#tls-cert-manager "Direct link to TLS: cert-manager")

A cert-manager is strongly preferred to issue certificates for internal mTLS certificates. You can install a cert-manager operator from the Red Hat OpenShift OperatorHub.

After the cert-manager is installed, download the [`issuers.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/issuers-76d3a43308ce01afa0fa3a995b5d19a1.yaml) and create the required issuers and certificates using:

```
oc apply -f issuers.yaml
```

### Database: PostgreSQL[​](./index.md#database-postgresql "Direct link to Database: PostgreSQL")

You can use the following command to create a k8s secret contains the connection credentials to your PostgreSQL service:

```
oc create secret generic -n ${OC_PROJECT} postgres-admin \  --from-literal="username=_Replace_with_username_" \  --from-literal="password=_Replace_with_password_"
```

For development purposes, you can use a simple PostgreSQL helm chart to create a database server, with admin credentials in a secret that the Kaleido platform can use to create database instances and run migrations.

> **Note**: this configuration for PostgreSQL is an example and is not to be considered as a production-ready configuration. If installing PostgreSQL from helm you should regenerate these admin credentials and review the scaling configuration you are using.

```
PSQL_ADMIN_PASSWORD="Kal3\!doplatform"helm upgrade --install -n ${OC_PROJECT} \  --set "global.postgresql.auth.postgresPassword=$PSQL_ADMIN_PASSWORD" \  --set "tls.enabled=true" \  --set "tls.autoGenerated=true" \  postgresql oci://registry-1.docker.io/bitnamicharts/postgresql --version 16.7.27oc create secret generic -n ${OC_PROJECT} postgres-admin \  --from-literal="username=postgres" \  --from-literal="password=$PSQL_ADMIN_PASSWORD"
```

### Identity server: Keycloak[​](./index.md#identity-server-keycloak "Direct link to Identity server: Keycloak")

> **Note**: This is a development-grade installation of Keycloak and is **not** intended for use outside of development. Migration of identity provider after installation and integration into the platform is a significant task.

The platform needs an Open ID Connect (OIDC) compliant identity & access management server to be integrated and establish the identity of users on the platform.

You can use the following command to create a k8s secret contains the connection credentials to your IAM service:

```
oc create secret generic -n ${OC_PROJECT} kaleidoplatform-oauth \  --from-literal="clientID=_Replace_with_client_ID_" \  --from-literal="secret=_Replace_with_client_secret_" \  --from-literal="redirectURI=https://idp1.kp.$CLUSTER_DOMAIN/oauth/callback" \  --from-literal="jwksURI=_Replace_with_JWKS_URI_" \  --from-literal="uri=_Replace_with_AUTH_URI_" \  --from-literal="issuerURI=_Replace_with_ISSUER_URI_" \  --from-literal="tokenURI=_Replace_with_TOKEN_URI_" \  --from-literal="logoutURI=_Replace_with_LOGOUT_URI_"
```

For development purposes, you can download the [`keycloak.yaml`](../../../../assets/docs.kaleido.io/software/assets/files/keycloak-e8b3f1e2f904a99f15376312cf248313.yaml) file for configuring your Keycloak installation. The installation includes running the server, and also running a job that will configure the server with:

- An `admin` user to be able to administer the Keycloak instance
- See the `keycloak-admin` secret
- A `kaleido-admin` user that can log into the Kaleido console, and will become administrator
- See the `keycloak-kaleido-admin` secret
- An OAuth client for the Kaleido platform to use to authenticate

```
cat keycloak.yaml \  | sed -e 's|@CLUSTER_DOMAIN@|'$CLUSTER_DOMAIN'|g' -e 's|@OC_PROJECT@|'$OC_PROJECT'|g' \  -e 's|@CLUSTER_CSI@|'$CLUSTER_CSI'|g' \  | oc apply -f -
```

Use a Red Hat OpenShift secured route to expose the keycloak URL to the public internet. To do this, firstly you need to obtain the TLS certificates for the keycloak host:

```
echo "The keycloak hostname is: keycloak.$CLUSTER_DOMAIN"
```

Once you have the certificate files, store them in `tls.key`,`tls.crt` and `ca.crt`, use the following command to create an edge route with custom certificates:

```
oc create route edge -n ${OC_PROJECT} --service=keycloak --port=http --insecure-policy=Redirect --cert=tls.crt --key=tls.key --ca-cert=ca.crt --hostname=keycloak.$CLUSTER_DOMAIN
```

Once the Keycloak pods are ready, you will be able to access Keycloak via your browser. You can test connectivity with the following:

```
curl https://keycloak.$CLUSTER_DOMAIN
```

### Metrics: Prometheus[​](./index.md#metrics-prometheus "Direct link to Metrics: Prometheus")

Prometheus integrations are configured by various components of the system, using the `ServiceMonitor` custom resource provided by the operator.

You can install the Prometheus operator from Red Hat OpenShift OperatorHub.

---

## 4. Mirror Kaleido images[​](./index.md#4-mirror-kaleido-images "Direct link to 4. Mirror Kaleido images")

Log in to OpenShift image registry:

```
# https://docs.redhat.com/en/documentation/openshift_container_platform/4.18/html/registry/accessing-the-registryexport TARGET_REGISTRY="image-registry.openshift-image-registry.svc:5000/$OC_PROJECT"docker login $TARGET_REGISTRY
```

Then follow the [Software access](../../administration/accessing-software/index.md) guide to mirror the platform images.

### Alternative: Mirror directly from OpenShift node[​](./index.md#alternative-mirror-directly-from-openshift-node "Direct link to Alternative: Mirror directly from OpenShift node")

For environments where external Docker access is limited, create a script to run on an OpenShift node:

```
#!/bin/bashSOURCE_REGISTRY=kaleidoio.jfrog.io/platformTARGET_REGISTRY=image-registry.openshift-image-registry.svc:5000/$OC_PROJECTecho "podman login -u kubeadmin -p $(oc whoami -t) image-registry.openshift-image-registry.svc:5000" > node-mirror.shecho "podman login https://kaleidoio.jfrog.io" >> node-mirror.shcat platform_images.txt | while read imagedo  destImage="$TARGET_REGISTRY/$image"  echo "podman pull ${SOURCE_REGISTRY}/$image" >> node-mirror.sh  echo "podman tag ${SOURCE_REGISTRY}/$image $destImage" >> node-mirror.sh  echo "podman push $destImage" >> node-mirror.shdonecat environment_images.txt | while read imagedo  destImage="$TARGET_REGISTRY/$image"  echo "podman pull ${SOURCE_REGISTRY}/$image" >> node-mirror.sh  echo "podman tag ${SOURCE_REGISTRY}/$image $destImage" >> node-mirror.sh  echo "podman push $destImage" >> node-mirror.shdone
```

Use the [OpenShift documentation](https://docs.redhat.com/en/documentation/openshift_container_platform/4.18/html/registry/accessing-the-registry) to get debug access to a node and run the mirroring script.

---

## Next steps[​](./index.md#next-steps "Direct link to Next steps")

Now that you have your OpenShift cluster configured, you can proceed to:

- [Software access](../../administration/accessing-software/index.md) - Mirror the platform images to your registry
- [Security](../../administration/security/overview/index.md) - Configure encryption, TLS certificates, and the identity provider
- [Installation](../../administration/installation/overview/index.md) - Install the Kaleido Platform
