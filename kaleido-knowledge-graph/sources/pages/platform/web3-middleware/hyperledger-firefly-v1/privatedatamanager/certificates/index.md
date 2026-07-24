---
title: "Self-managed x509 certificates"
source: https://docs.kaleido.io/platform/web3-middleware/hyperledger-firefly-v1/privatedatamanager/certificates
scraped_at: 2026-07-23T15:55:40.269Z
---

# Self-managed x509 certificates

When self-managing the x509 certificates for private data exchange encryption, the certificate must be configured with certain settings (common name, distinguished name, etc.) in order to properly function.

> **NOTE**: self-signed certificates are not supported. Please ensure you have your certificates issued by a certificate authority (which can be self-signed) that allows you to customize your certificate subject and SANs as needed.

## Kaleido: End-to-end encrypted transfer over hosted Apache Kafka[​](./index.md#kaleido-end-to-end-encrypted-transfer-over-hosted-apache-kafka "Direct link to Kaleido: End-to-end encrypted transfer over hosted Apache Kafka")

When end-to-end encryption is used for messaging over Kaleido hosted Apache Kafka, the [PKCS #7](https://datatracker.ietf.org/doc/html/rfc2315) standard for cryptographic messaging is employed.

The private data manager uses the `Organization` section of the certificate's subject to verify peer certificates before validating signatures and decrypting messages. The specified `Organization` must match the peer identity returned by the settings API endpoint of the Kaleido Data Exchange endpoint.

> The certificate is discovered and trusted in a multi-party network via the FireFly identity broadcast that registers a node, and its certificate, within the network.

For example, if your peer ID is `peer.id` you could generate a CSR requesting a certificate valid for 10 years using OpenSSL with the following:

```
openssl req -newkey rsa:4096 -keyout tls.key -out tls.csr -sha256 -days 3650 -nodes -subj "/O=peer.id/"
```

Once you have sent the `tls.csr` to your certificate provider, it is recommended to name the CA and certificate you receive `ca.crt` and`tls.crt` respectively. You can then upload the `tls.key`, `tls.crt`, and `ca.crt` when creating the private data manager with the Advanced configuration section.

## HTTPS: Point-to-point transfer of data with mutual TLS[​](./index.md#https-point-to-point-transfer-of-data-with-mutual-tls "Direct link to HTTPS: Point-to-point transfer of data with mutual TLS")

For mTLS certificates, the value of the subject `Organization` can be whatever you prefer, it is only required that it is set. You will then need SANs for the DNS name(s) of the private data manager's hostnames its peers will use for connectivity.

Please contact Kaleido support if you wish to self-manage the x509 certificate for HTTPS mTLS mode of the private data manager and require assistance.
