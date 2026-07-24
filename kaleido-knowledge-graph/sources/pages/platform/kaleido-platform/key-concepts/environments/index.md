---
title: "Environments"
source: https://docs.kaleido.io/platform/kaleido-platform/key-concepts/environments
scraped_at: 2026-07-23T15:54:13.496Z
---

# Environments

Environments group multiple [services](../services/index.md), [runtimes](../runtimes/index.md) and [network configurations](../networks/index.md) together in a single logical deployment.

Within an instance, using multiple environments allows you to group together services that are used for different purposes, without the administrative overhead of creating separate [accounts](../accounts/index.md) with separate overall administrators.

This is useful for grouping infrastructure being used by different teams within a single organization, such as multiple development environments within a single development account.

Separate RBAC access control rules can be applied to the services in these separate environments, such that access control can be managed between teams/projects sharing an account. See the platform's [Access control model](../../access-management/access-control-model/index.md) for details on what control can be enforced.

> Please contact us for details of linking environments across accounts and instances.

##

### Administering environments[​](./index.md#administering-environments "Direct link to Administering environments")

An environment has an administration lifecycle that allows for it to be renamed, stopped / started, and deleted. Only users with account administration privileges are able to administer environments (see the [Environments access control](../../access-management/access-control-model/index.md#environments)).

When you create a new environment it has a stopped state of `false`, and resources can be created within it. An environment can be administered to have a stopped state of `true`. When an environment is stopped the following behaviours are enforced:

- All services and runtimes within the stopped environment will themselves be stopped and won't be available for use.
- A service or runtime cannot be started and return to running state until their environment is moved out of a stopped state.
- The creation of service and runtime resources in a stopped environment is not possible, and the environment must be started in order to create new resources.
- When starting a stopped environment, this will start all resources that are not themselves in a stopped state.

Deleting an environment will mean that the environment is removed from the account. By default only an empty environment (one with no services, runtimes and network configurations) can be deleted. For environments that do have at least one of these resources at the time of deletion, an additional confirmation must be provided to permit the deletion. In the platform UI checking the **Force the deletion of the environment** allows for deletion to proceed. If administering the environment deletion using the platform API then the query parameter of `force=true` must be set.

> **WARNING**: Deleting an environment that contains resources will also result in the deletion of all those resources and cannot be undone.

### Environment versions[​](./index.md#environment-versions "Direct link to Environment versions")

An environment has a version associated with it. The environment version is represented in the form YY.MM.vv-e{buildId} where YY is the year of release, MM is the month of release, vv is the version of the release and {buildId} is an identifier for the specific build. A particular environment version represents a collection of services and runtimes at specific levels that have been tested together for compatibility. As Kaleido updates the platform new environment versions may become available and other environment versions may be removed. To provide a greater level of control over when updates are made to your specific resources each environment has an "upgrade strategy" property.

#### When the upgrade strategy is set to automatic[​](./index.md#when-the-upgrade-strategy-is-set-to-automatic "Direct link to When the upgrade strategy is set to automatic")

The environment will be automatically updated to the latest version as soon as new update become available. For most use cases this is the preferred option as it always ensures that your services and resources are running with the latest fixes and security updates.

#### When the upgrade strategy is set to manual[​](./index.md#when-the-upgrade-strategy-is-set-to-manual "Direct link to When the upgrade strategy is set to manual")

You may nominate a specific supported environment version for an environment and as long as this version remains supported the environment will not be automatically upgraded to a newer version. If the nominated environment version becomes unsupported then the environment will be automatically updated to the latest version. This option is best used when you want to synchronize updates of your infrastructure, for example if you want to update a test environment to validate changes before applying these to a production environment, if you have runtimes that need to be updated in synchronization with external services or if you need to make version upgrades within a maintenance window that you nominate.

#### How can I find out what environment versions are supported?[​](./index.md#how-can-i-find-out-what-environment-versions-are-supported "Direct link to How can I find out what environment versions are supported?")

The platform user interface will display a list of supported versions when you are viewing an environment that has it's update strategy set to manual. Additionally the `/api/v1/versions` API end point will return a list of all supported environment versions. Finally the release notes for the current platform release contain a list of the supported environment versions. The platform release notes are available at the following location: [Kaleido Platform Releases](https://help.kaleido.io/hc/en-us/articles/25542351157517-Kaleido-Platform-Releases)

#### How do I know when automatic updates will be applied?[​](./index.md#how-do-i-know-when-automatic-updates-will-be-applied "Direct link to How do I know when automatic updates will be applied?")

Automatic updates to envrionments will happen as soon as a new Kaleido platfrom release is available. The platform relese notes are avialable at the following location: [Kaleido platform releases](https://help.kaleido.io/hc/en-us/articles/25542351157517-Kaleido-Platform-Releases) The Kaleido service status page is also updated to show details of any scheduled maintenance windows: [Kaleido service status](https://status.kaleido.io/)
