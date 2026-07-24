---
title: "Resource model"
source: https://docs.kaleido.io/platform/kaleido-platform/key-concepts/resource-model
scraped_at: 2026-07-23T16:09:29.186Z
---

# Resource model

[![Resource Model](../../../../../assets/docs.kaleido.io/platform/assets/images/resource_model-5bac09b8a5ca5c13a415a06fe8ce7930.jpg)](https://docs.kaleido.io/platform/images/resource_model.jpg/)

A single unified resource model underpins each of Kaleido's three products.

The resource model allows you to partition, secure and organize your infrastructure using a consistent set of constructs described in this section. Within the [instance](../instances/index.md), each [account](../accounts/index.md) owns a set of [services](../services/index.md) that are secured to be available to [users](../users/index.md) and [applications](../applications/index.md).

Services are allocated to [runtimes](../runtimes/index.md) that are copies of the executable processes required for that service, and scoped to [environments](../environments/index.md) for grouping of services that coordinate together as part of a single logical deployment.

Some Web3 services, such as blockchain nodes, can be linked together via [network configurations](../networks/index.md). A network configuration provides an anchor, and set of configuration, that allows multiple services (through their runtimes) to link together.
