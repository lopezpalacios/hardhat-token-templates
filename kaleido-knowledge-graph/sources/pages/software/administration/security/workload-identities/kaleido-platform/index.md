---
title: "Platform applications"
source: https://docs.kaleido.io/software/administration/security/workload-identities/kaleido-platform
scraped_at: 2026-07-24T12:51:59.974Z
---

# Platform applications

Workloads and infrastructure-as-code automation authenticate to the platform's own API the same way the platform authenticates to clouds: with OAuth 2.0 and JWTs verified against a JWKS endpoint. On the platform, these identities are **applications**.

An application is configured with an OAuth issuer and JWKS endpoint; callers present a JWT, for example a Kubernetes ServiceAccount token or a token from a cloud OIDC issuer, that the platform verifies and authorizes with a policy. The seed account's bootstrap application is the first such identity, created when the instance is provisioned.

See [Bootstrapping the seed account](../../../configuration/bootstrapping/index.md) for configuring the bootstrap application and the supported OIDC issuers, and the platform's [application identity provider concept](../../../../../platform/kaleido-platform/key-concepts/applications/index.md#identity-provider-oauth--jwt) for the OAuth and JWT model.
