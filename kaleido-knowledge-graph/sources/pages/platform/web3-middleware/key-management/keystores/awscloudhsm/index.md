---
title: "AWS CloudHSM integration"
source: https://docs.kaleido.io/platform/web3-middleware/key-management/keystores/awscloudhsm
scraped_at: 2026-07-23T15:55:48.953Z
---

# AWS CloudHSM integration

This guide will walk you through integrating Amazon Web Services CloudHSM (AWS CloudHSM) to the Kaleido platform. Note you must have an existing AWS account to follow along with this guide.

## AWS CloudHSM[​](./index.md#aws-cloudhsm "Direct link to AWS CloudHSM")

The AWS CloudHSM service uses dedicated Hardware Security Module (HSM) instances within the AWS cloud. It provides secure key storage and cryptographic operations, designed to securely store cryptographic key material and use the key material without exposing it outside the cryptographic boundary of the hardware.

The Kaleido platform communicates with the AWS CloudHSM to get a transaction signed by a signing account managed by the AWS CloudHSM. Under no circumstances would the Kaleido platform be able to retrieve the keys from the AWS Cloud, but instead uses the respective key handle and sends the payload to be signed to the cloud, which gets signed and returned.

To use keys for signing Kaleido platform transactions, you will need to establish a communication channel between the Kaleido platform and your AWS CloudHSM cluster. This channel is used by a component called AWS CloudHSM Client SDK which runs in the Kaleido platform. This is responsible for maintaining a secure end-to-end connection with the AWS CloudHSM. More information on the client SDK can be found at [https://docs.aws.amazon.com/cloudhsm/latest/userguide/client-tools-and-libraries.html](https://docs.aws.amazon.com/cloudhsm/latest/userguide/client-tools-and-libraries.html).

## Setting up AWS CloudHSM[​](./index.md#setting-up-aws-cloudhsm "Direct link to Setting up AWS CloudHSM")

### Create AWS CloudHSM Cluster[​](./index.md#create-aws-cloudhsm-cluster "Direct link to Create AWS CloudHSM Cluster")

To create an AWS CloudHSM cluster, follow the steps in [https://docs.aws.amazon.com/cloudhsm/latest/userguide/getting-started.html](https://docs.aws.amazon.com/cloudhsm/latest/userguide/getting-started.html). Start with setting up a Virtual Private Cloud (VPC), private subnet and the cluster as mentioned in the Getting Started guide.

When initializing the cluster, you will be provided with the opportunity to establish its identity that can be verified when your application communicates with it. This is done by you signing a Certificate Signing Request from the cluster and issuing a certificate for it to use. You will need to create a self-signed certificate as described in the instructions at [https://docs.aws.amazon.com/cloudhsm/latest/userguide/initialize-cluster.html](https://docs.aws.amazon.com/cloudhsm/latest/userguide/initialize-cluster.html). Make sure to save the signing certificate **customerCA.crt**, as it will be used to configure the Kaleido platform CloudHSM wallet to verify server certificates when connecting to your AWS CloudHSM.

#### Generating a custom SSL certificate and key for mutual TLS authentication (optional)[​](./index.md#generating-a-custom-ssl-certificate-and-key-for-mutual-tls-authentication-optional "Direct link to Generating a custom SSL certificate and key for mutual TLS authentication (optional)")

AWS CloudHSM uses a SSL certificate to establish a connection to your HSM. A default key and SSL certificate are used by the AWS CloudHSM Client SDK when leveraged from the Kaleido platform. You can, however, create and use your own by following the steps under the **Create a key, a CSR, and then sign the CSR** section in [https://docs.aws.amazon.com/cloudhsm/latest/userguide/getting-started-ssl.html](https://docs.aws.amazon.com/cloudhsm/latest/userguide/getting-started-ssl.html). Make sure you save the certificate **ssl-client.crt** and key **ssl-client.key** as you can use them when configuring the Kaleido platform CloudHSM wallet for TLS client-server mutual authentication when connecting to your AWS CloudHSM.

### Create a Crypto user and signing Keys[​](./index.md#create-a-crypto-user-and-signing-keys "Direct link to Create a Crypto user and signing Keys")

Once the CloudHSM is set-up you will need to use the EC2 client that you created in the previous step to create the Crypto User and secp256k1 signing keys that will be used by the Kaleido platform. The following section contains the commands for an Ubuntu 18.04 LTS client. Equivalent commands for other OS can be found in [https://docs.aws.amazon.com/cloudhsm/latest/userguide/command-line-tools.html](https://docs.aws.amazon.com/cloudhsm/latest/userguide/command-line-tools.html).

#### Create a Crypto User[​](./index.md#create-a-crypto-user "Direct link to Create a Crypto User")

You need to create a new Crypto User in the CloudHSM, which we will be used by the Kaleido platform to communicate with the AWS CloudHSM. Each Crypto User can only access the keys created by that user. To create a new user use the **cloudhsm_mgt_util** command line. Follow the instructions at [https://docs.aws.amazon.com/cloudhsm/latest/userguide/cmu-install-and-configure-client-linux.html](https://docs.aws.amazon.com/cloudhsm/latest/userguide/cmu-install-and-configure-client-linux.html) to install and configure the **cloudhsm_mgt_util**, and then activate the CloudHSM cluster (for activating the CloudHSM cluster see [https://docs.aws.amazon.com/cloudhsm/latest/userguide/activate-cluster.html](https://docs.aws.amazon.com/cloudhsm/latest/userguide/activate-cluster.html)).

Similarly to [https://docs.aws.amazon.com/cloudhsm/latest/userguide/cloudhsm_mgmt_util-getting-started.html](https://docs.aws.amazon.com/cloudhsm/latest/userguide/cloudhsm_mgmt_util-getting-started.html) perform the following to create a Crypto User:

- Start the cloudhsm_mgt_util:

```
/opt/cloudhsm/bin/cloudhsm_mgmt_util /opt/cloudhsm/etc/cloudhsm_mgmt_util.cfg
```

- Enable end-to-end encryption:

```
enable_e2e
```

- login to the Cryptographic Officer (CO) account you created when activating the cluster:

```
loginHSM CO admin <password>
```

- See the list of current users:

```
listUsers
```

- Create a Crypto User (CU) and specify a password. The username and password of the CU will need to be provided when configuring the Kaleido platform CloudHSM keystore:

```
createUser CU <username> <password>
```

- The above step will have added a new user to the list of users. Finally logout from the CO account and quit:

```
logoutHSMquit
```

#### Create Ethereum Signing Keys[​](./index.md#create-ethereum-signing-keys "Direct link to Create Ethereum Signing Keys")

Now that you have created a CU, it can be used to create secp256k1 keys.

- Ensure the cloudhsm-client is running by issuing the following command:

```
sudo service cloudhsm-client start
```

- Start the key_mgtm_util:

```
/opt/cloudhsm/bin/key_mgmt_util
```

- Login to the CU account you created earlier:

```
loginHSM -u CU -s <username> -p <password>
```

- Create an ecp256k1 key

```
genECCKeyPair -i 16 -l <key label>
```

The argument **-i** specifies the EC curve. Value 16 is for the secp256k1 curve used by Ethereum. The argument **-l** provides a user-defined string as the key label, which can be used to lookup the key. You can also use the argument **-id** to specify a user-defined string as the key ID.

- To confirm creation you can use the following command to see the key that was created:

```
findKey -l <key label>
```

### Allow access to the CloudHSM by setting up a Network Load Balancer[​](./index.md#allow-access-to-the-cloudhsm-by-setting-up-a-network-load-balancer "Direct link to Allow access to the CloudHSM by setting up a Network Load Balancer")

The CloudHSM instance resides in a Virtual Private Cloud (VPC) that by default is not accessible by the Kaleido platform. Setting up a Network Load Balancer (NLB) enables client connectivity from outside the AWS VPC. In our case, the AWS CloudHSM client daemon will be running in the Kaleido platform and will connect to the AWS CloudHSM cluster through the NLB.

Note: Before you create a NLB you will need to have available at least one Elastic IP address that can be used by the NLB. For instructions on allocating an Elastic IP address please follow the guide at [https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html#using-instance-addressing-eips-allocating](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html#using-instance-addressing-eips-allocating).

To setup the NLB for enabling AWS CloudHSM client connectivity perform the following steps:

1. Open the Amazon EC2 console at [https://console.aws.amazon.com/ec2/](https://console.aws.amazon.com/ec2/).
2. On the navigation pane, under Load Balancing, choose Load Balancers.
3. Then select Create load balancer, and select the Network Load Balancer.
4. Set a name for the load balancer.
5. In the Basic configuration section keep the default Scheme as Internet-facing and IP address type of IPv4.
6. Under Network mapping, for VPC select the one that is used for your CloudHSM. Under mappings for each Availability Zone that you used to launch your CloudHSM instance, select an Availability Zone. For each Availability Zone, select the subnet and then for IPv4 address select an available Elastic IP address. This IP address will be used by the Kaleido platform to communicate with your CloudHSM instance.
7. In the Listeners and routing section you need to add a listener for a range of TCP ports (2223 to 2225) that each forward to a specific target group.
8. To create the required target group for 2223:
9. Select Create target group to open a new tab
10. For target type select IP addresses
11. Give the target group a name (e.g. group2223)
12. Set the protocol to TCP and Port to 2223
13. Ensure the selected VPC is the one that is used for your CloudHSM.
14. Keep the default Health checks and click on Next to Register targets
15. For Network, select the VPC of the CloudHSM(s)
16. For IP, type the IP address of the CloudHSM(s) or specify a range that contains the IP address of the CloudHSM(s)
17. For port set the value to 2223
18. Then select Include as pending below to include in the target group
19. Create the target group
20. Repeat steps 9 to 19 for ports 2224 and 2225
21. After adding the target groups return to adding listeners for your NLB, create a listener for TCP ports 2223, 2224, and 2225, using the respective created target groups for each default action of forward to
22. Create your NLB by selecting Create load balancer

Now that your NLB is created you should verify that your instances are ready. If the status of an instance is initial, it's most likely because the instance is still in the process of being registered, or it has not passed the minimum number of health checks to be considered healthy. After the status of at least one instance is healthy, you can test your load balancer.

## Creating your AWS CloudHSM keystore[​](./index.md#creating-your-aws-cloudhsm-keystore "Direct link to Creating your AWS CloudHSM keystore")

Once the AWS CloudHSM and NLB have been created, and the Ethereum signing keys generated, the AWS CloudHSM keystore can be created.

To create an AWS CloudHSM keystore, navigate to the "Key management" section on the left navigation bar.

Navigate to the "Keystores" section and click "Add keystore".

Select the "AWS Cloud HSM" keystore type, click "Next" and provide a keystore name. Then:

- Set the Target address to be the IP address of the Elastic IP address that you associated with your CloudHSM
- Set the User id and User secret to be the username and password for the Crypto User that you created for your CloudHSM
- Upload the signing certificate customerCA.crt (the signing certificate you generated when initializing your CloudHSM) as the CA certificate
- Optionally you can upload your own sign signing certificate and key for TLS client-server mutual authentication
- Add the AWS CloudHSM keystore by clicking "Add"

Note: You can only have in existence a single AWS CloudHSM keystore on the platform at a time, irrespective of the number of key managers that you have.

## Key creation[​](./index.md#key-creation "Direct link to Key creation")

Once an AWS Cloud HSM keystore has been created, keys can only be created in that keystore by the discovery of existing keys from the associated keystore provider. Creation of new keys is not supported.

The `name` for a key created through discovery is set to the name of the key in the associated AWS Cloud HSM.

The `keyHandle` for a key created through discovery is set to the derived public identifier of type ethereum address for the key in the associated AWS Cloud HSM.
