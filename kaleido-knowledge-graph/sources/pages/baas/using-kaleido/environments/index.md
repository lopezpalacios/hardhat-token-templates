---
title: "Environments"
source: https://docs.kaleido.io/baas/using-kaleido/environments
scraped_at: 2026-07-24T12:50:11.079Z
---

# Environments

Each Network can contain one or multiple environments containing the following elements:

- A firewall isolated network within which all resources run
- A permissioned blockchain, with its own genesis configuration
- The full-stack of services that make up your decentralized solution

## Configuring the Blockchain[​](./index.md#configuring-the-blockchain "Direct link to Configuring the Blockchain")

![Environment Type](../../../../assets/docs.kaleido.io/baas/assets/images/environment_type-b30679868f0e751391aad78d7f774857.png)

The first element of environment configuration is choosing the Type of your Environment. Kaleido provides the following environment types:

- Standard Blockchain
- Standard Blockchain + FireFly Supernodes

> For more information about the FireFly offering, refer to the documentation [here](../../kaleido-platform/firefly/index.md).

![Environment Protocols](../../../../assets/docs.kaleido.io/baas/assets/images/select_protocol-64456166daf17d04d8f8122fb73d669a.png)

The second piece of environment configuration is to choose the enterprise blockchain protocol. The choices are:

- Enterprise Ethereum
- Hyperledger Fabric
- Corda OS

[Learn more about protocol providers and consensus algorithms](../../kaleido-platform/protocol/multi-protocol-support/index.md)

## Multi-region, multi-cloud environments[​](./index.md#multi-region-multi-cloud-environments "Direct link to Multi-region, multi-cloud environments")

![Environment Regions](../../../../assets/docs.kaleido.io/baas/assets/images/env_regions-41ad2307deb78b8143a1bcbf1f42d248.png)

The deployment scheme for environments is either cloud-only or hybrid. A cloud-only deployment means that resources (nodes, services, etc.) are all created in a single deployment zone in AWS and Azure. A hybrid deployment model will allow for resources to be created both on-premise and in private cloud VPCs.

- If your current plan does not support hybrid, please [contact us](https://www.kaleido.io/contact-us) to learn more.
- Regions must be whitelisted into a consortium before being available in the environments of that consortium.

## Protocol Settings[​](./index.md#protocol-settings "Direct link to Protocol Settings")

![Environment Providers Ethereum](../../../../assets/docs.kaleido.io/baas/assets/images/ethereum_provider-70c0a3d2e2a4c20580b0ef05ead00e7e.png)

If you have elected for Enterprise Ethereum, you can choose between a wide selection of node clients - Hyperledger Besu, Geth, and Quorum - and their supported consensus algorithms.

- [Geth](../../kaleido-platform/protocol/ethereum/geth/index.md) is the hardened Go implementation of the core Ethereum node. Compatible with clique PoA consensus.
- [Quorum](../../kaleido-platform/protocol/ethereum/quorum/index.md) is a fork of Geth offering support for private transactions through its "constellation" module. Compatible with Raft and Istanbul BFT.
- [Hyperledger Besu](../../kaleido-platform/protocol/ethereum/besu/index.md) is a modular Java-based client designed specifically for enterprise requirements. Besu also supports private transactions and is compatible with clique PoA and Istanbul BFT.

![Environment Providers Corda](../../../../assets/docs.kaleido.io/baas/assets/images/provider_notary_config-7aacd17c7d1f0c36197285dcdfc05c44.png)

If you have elected for Corda, there is only a single choice:

- Corda OS with a managed notary. For more information on the Corda offering, please refer to the [Corda protocol documentation](../../kaleido-platform/protocol/corda/corda-os/index.md) or our [Corda Quick Start Guide](../quick-start-corda/first-corda/index.md).

## Pausing an Environment[​](./index.md#pausing-an-environment "Direct link to Pausing an Environment")

Environments can be manually paused by clicking the **Pause** button on an environment's dashboard, then selecting **Pause** again from the sub-menu. The environment's status will temporarily show `Pause_pending` before changing to `Paused`.

![Environment Status](../../../../assets/docs.kaleido.io/baas/assets/images/environment_pause-7bab250da0a6d4ab3cb778fc0ec09b41.png)

> If you did not make a request to pause your environment and are wondering how it might have reached that state, please read this [FAQ article](https://docs.kaleido.io/faqs/why-is-my-environment-paused/).

## Resuming a Paused Environment[​](./index.md#resuming-a-paused-environment "Direct link to Resuming a Paused Environment")

To wake an environment in the `Paused` state, click the **Start** button on an environment's dashboard, then select **Start** again from the sub-menu. The environment's status will temporarily show `Resume_pending` before changing to `Live`.

## Upgrading an Environment[​](./index.md#upgrading-an-environment "Direct link to Upgrading an Environment")

Your environment is eligible for an upgrade to a newer release if you see an orange circular icon with a white up-arrow next to your `Release version` when viewing the environment web-page. Click on the orange/white arrow icon and follow the pop-up instructions to complete an upgrade to the latest release.

![Environment Upgrade](../../../../assets/docs.kaleido.io/baas/assets/images/environment_upgrade-fe7f8a8d778d6b89162ff50bbc936dbd.png)

To perform a hard fork upgrade of your environment so that your chain is configured with any newly available EIPs, refer to the steps [here](https://docs.kaleido.io/faqs/how-do-i-select-a-hard-fork-of-my-environment/).
