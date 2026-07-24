---
title: "Hyperledger Fabric support"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/transactionmanagers/fabric
scraped_at: 2026-07-23T16:10:45.961Z
---

# Hyperledger Fabric support

The Kaleido platform provides a customizable transaction manager that is built to communicate with Fabric chains and interact with Hyperledger FireFly. When you create a transaction manager service, select Fabric from the dropdown.

The component provides 3 high level sets of API endpoints:

- Client [Membership Service Provider](https://hyperledger-fabric.readthedocs.io/en/latest/membership/membership.html): registering and enrolling identities to be used for signing transactions
- Transactions: submit transactions and query for transaction result/receipt
- Events: subscribe to events with regex based filter and stream to client apps via websocket or consume through FireFly

## Creating a Fabric network in the Kaleido console[​](./index.md#creating-a-fabric-network-in-the-kaleido-console "Direct link to Creating a Fabric network in the Kaleido console")

Run through the [Fabric quick start tutorial](../../../../../baas/using-kaleido/quick-start-fabric/first-blockchain/index.md). At the end of this tutorial you should have a Fabric network with at least an orderer and a peer node.

## Create your CA admin credentials[​](./index.md#create-your-ca-admin-credentials "Direct link to Create your CA admin credentials")

Alongside managing transactions and receipts from Fabric, the transaction manager will also allow you to create and manage identities. As such it will need special admin credentials and registrar permissions. To create those credentials within the Kaleido console follow these steps:

- Click on your Peer node
- Click on REST API Gateway
- Do a `POST` to `/identities` with the following payload:

```
{  "name": "admin2",  "type": "client",  "maxEnrollments": 0,  "attributes": {    "hf.Registrar.Attributes": "*",    "hf.Revoker": "true",    "hf.Registrar.Roles": "client"  }}
```

You'll get a response similar to:

```
{  "name": "admin2",  "secret": "gDVlpzdFqPyY"}
```

## Deploying a chaincode[​](./index.md#deploying-a-chaincode "Direct link to Deploying a chaincode")

Following the [Hyperledger Fabric on Kaleido](../../../../../baas/kaleido-platform/protocol/fabric/index.md) documentation, you can deploy your own chaincode. The [Hyperledger Fabric Samples](https://github.com/hyperledger/fabric-samples) are a great starting point.

## Configuring the transaction manager[​](./index.md#configuring-the-transaction-manager "Direct link to Configuring the transaction manager")

To configure a transaction manager to connect to your Fabric chain, you will need to gather some information:

- A [Connection Profile](https://hyperledger-fabric.readthedocs.io/en/release-2.2/developapps/connectionprofile.html) which will include all the information for the transaction manager to connect and communicate with Fabric.
- A [Membership Service Provider (MSP)](https://hyperledger-fabric.readthedocs.io/en/latest/membership/membership.html) archive containing the certificates and keys of the organisations. This will need to be a Tar GZ file.
- A set of extra files are needed to support the connection profile, these are normally the orderer and peer CA certificates.

Kaleido has a tool in [kaleido-fabric-samples](https://github.com/kaleido-io/kaleido-fabric-samples) for extracting the connection profile and member service provider from a Kaleido hosted Fabric instance.

### Setting up `kaleido-fabric-samples`[​](./index.md#setting-up-kaleido-fabric-samples "Direct link to setting-up-kaleido-fabric-samples")

Clone the repository and build the golang binary:

```
git clone git@github.com:kaleido-io/kaleido-fabric-samples.gitcd golanggo build
```

Configure an api key to your Kaleido console:

```
export API_KEY=<YOUR_API_KEY_HERE>
```

Create an signer ID which the tool will register and enroll (default will be user1)

```
export USER_ID=<SIGNER_ID>
```

> NOTE: If you set up your Fabric network in an environment other than `prod` you will also need to set `KALEIDO_URL` e.g.:
>
> ```
> export KALEIDO_URL=https://console.kaleido.io/api/v1
> ```

### Running the tool[​](./index.md#running-the-tool "Direct link to Running the tool")

Running the tool with the above configured environment variables:

```
./kaleido-fabric-go
```

This will print out the Connection Profile as yaml that you will be able to use in the next step. It will also store the MSPs under `~/kaleido-fabric-go` alongside newly generated certificates.

> NOTE: This will print out two different `yaml` documents. The bottom one is the one you want.

### Bundle the `msp` directory[​](./index.md#bundle-the-msp-directory "Direct link to bundle-the-msp-directory")

The `kaleido-fabric-go` tool should have created a directory under `~/kaleido-fabric-go/`. `cd` to that directory and create a `tar.gz` of the `msp` directory inside. Base64 encode the whole thing and save the output:

```
cd ~/kaleido-fabric-gotar -czvf msp.tar.gz -C msp .
```

You will upload this `tar.gz` when creating the Transaction Manager service.

### Configuring the connection profile[​](./index.md#configuring-the-connection-profile "Direct link to Configuring the connection profile")

The [Connection Profile](https://hyperledger-fabric.readthedocs.io/en/release-2.2/developapps/connectionprofile.html) contains a set of information about the members of the Fabric network and the certificates associated with such. A few modifications are needed for the transaction manager to consume this file:

- Within the file, a set of certificates are referenced as paths in the filesystem. The certificates might be added as part of the MSP archive or as extra files and the paths needs to be correctly constructed for the system to consume them.

- The MSP archive will be extracted at `/var/fabric/msp` so replace any path that references files in the MSP with that prefix.
- Files uploaded as extra CCP files will be mounted at `/etc/fabric` so replace the prefix of any path that reference those files with that prefix.
- The CA admin credentials created above would need to be added to the profile under the `certificateAuthorities` section as such:

```
"certificateAuthorities": {    "zzxdk4awvb": {        "tlsCACerts": {            "path": "/etc/fabric/kaleido_ca.pem"        },        "url": "https://zzedywrjgi-zzcdydlchj-fabric-ca.dev2.photic.io",        "registrar": {            "enrollId": "admin2",            "enrollSecret": "gDVlpzdFqPyY"        }    }}
```

### Creating the service[​](./index.md#creating-the-service "Direct link to Creating the service")

When you now create a transaction manager service, select `Fabric` as the type and fill in the required configuration with the information gathered from the previous steps.

Note: the signer is the name of an identity that should be available within the MSP.
