---
title: "Endpoint mTLS (CA) certificates"
source: https://docs.kaleido.io/platform/kaleido-platform/key-concepts/endpoint-mtls-certificates
scraped_at: 2026-07-23T16:09:27.207Z
---

# Endpoint mTLS (CA) certificates

Endpoint mTLS certificates are used in combination with mTLS enabled service endpoint hostnames.

Multiple endpoint mTLS certificates can be added to one account. They define the valid CA certificates for incoming requests to mTLS endpoints. A request will be valid if the SSL certificate it presents is signed by any of the endpoint mTLS (CA) certificates on the owning account.

mTLS can be optionally configured when creating [service](../services/index.md) endpoint hostnames.
