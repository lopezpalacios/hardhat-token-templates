---
title: "Protocol & Full-Stack Services"
source: https://docs.kaleido.io/baas/kaleido-platform/maintenance/protocol-and-services
scraped_at: 2026-07-24T12:49:19.456Z
---

# Protocol & Full-Stack Services

## Stay in control and up to date[​](./index.md#stay-in-control-and-up-to-date "Direct link to Stay in control and up to date")

Kaleido *puts you in control* of when you apply upgrades to your Blockchain runtime, as well as the full-stack Kaleido and 3rd Party services in your environments.

- We test a set of versions together and package them into a "Release"
- We ship new releases regularly
- You can upgrade to the latest release at any time
- We use a rolling upgrade across the chain wherever possible to minimize downtime
- Stage your upgrades through your Kaleido environments (such as if you have Dev, Staging etc.)

We do require you to stay current on maintenance to ensure we fully test migration combinations, ensure we are able to roll out key infrastructure changes.

For this reason, we schedule baseline upgrades every few months to move everybody forwards to a common baseline. Customers who have not applied maintenance recently will be *upgraded automatically* to the new baseline after a notification period of *at least one* month via our [status page](https://status.kaleido.io/) and notifications in the UI.

## Rolling upgrades[​](./index.md#rolling-upgrades "Direct link to Rolling upgrades")

When you initiate an upgrade via the console, or via API, we update each node and service in the environment automatically.

For the blockchain nodes, we do this one-by-one, restarting each node in turn to avoid downtime of the network overall.

The upgrade restart is similar to our standard high-availability failover capabilities, and takes approximately 2 minutes per node or service.

## Release notes[​](./index.md#release-notes "Direct link to Release notes")

We publish [release notes](../../../release-notes/release-versions/index.md) for every release version, so you can see the version updates to the protocol components and full-stack services, as well as a list of any issues fixed as part of the maintenance.
