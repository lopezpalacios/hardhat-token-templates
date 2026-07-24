---
title: "TLS configuration"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/firefly/tls
scraped_at: 2026-07-23T15:55:38.348Z
---

# TLS configuration

When creating a FireFly Service, you can provide a set of TLS certificates. When provided these certificates will be used by the service when creating a subscription from your application to listen to events produced by FireFly, for example when using the webhooks mode and FireFly acts as the client. To enable this, reference the name of the TLS configuration when creating a subscription. This will result in FireFly using mutual TLS when calling your application.

See [FireFly Subscriptions](https://hyperledger.github.io/firefly/latest/reference/types/subscription/) for more detail.

From the FireFly Service create page, you should see a TLS Configuration field with an `Add` button.

![FireFly Service](../../../../../../assets/docs.kaleido.io/platform/assets/images/createfireflyservice-3d6b67cbc6e55ed6e3a99e17e3f983c6.png)

Clicking the `Add` button navigates you to a new page where you can upload the TLS Certificates and name the configuration. To use the certificates when connecting to the FireFly service, provide that name in the configuration when creating the subscription to FireFly.

The certificate authority pem file is always required, and please provide both the key and certificate .pem files if you would like to utilize mTLS.

![TLS Configuration](../../../../../../assets/docs.kaleido.io/platform/assets/images/tlsconfiguration-13062a520b3007e470fac5d721cf6f49.png)

Once you click `Add` on the bottom left you should see your new TLS Configuration added within the field in the FireFly Service create page.
