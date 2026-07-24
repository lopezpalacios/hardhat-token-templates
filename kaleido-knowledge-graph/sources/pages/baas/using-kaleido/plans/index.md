---
title: "Plans"
source: https://docs.kaleido.io/baas/using-kaleido/plans
scraped_at: 2026-07-24T12:50:13.951Z
---

# Plans

Kaleido offers subscription plans to match a project's needs from concept to production: Starter, Developer, Business, and Enterprise. Plans govern access to resources and actions within both the consortia and blockchain layers. For specific information on pricing, please refer to the [Kaleido Pricing](https://www.kaleido.io/pricing) site.

## Starter[​](./index.md#starter "Direct link to Starter")

Play around or build a PoC on top of various blockchain solutions and the Kaleido Marketplace services. The free Starter Subscription plan demonstrates Kaleido's commitment to accessibility to production-grade blockchain environments for projects in the concept stage. This tier is perfect for newcomers to the platform who want to perform lightweight experimentation with some core blockchain building blocks. Here are a just few example activities which can be performed in the Starter tier:

- Use the REST API Gateway for programmatic or manual transaction submission
- Utilize HD Wallets for deterministic key trees
- Set up event streams for reliable notification of on-chain state changes
- Test private and broadcast messaging within a consortium, and many additional Kaleido services
- Plus many more Kaleido services

**NOTE**: The below information details important limitations related to the starter plan and deployed resources.

To offer this entirely free tier of resource access, several key limitations are enforced. Specifically, environments are automatically locked 60 days after creation. If you wish to persist your starter plan resources and underlying blockchain state, you **must** upgrade to one of our paid tiers.

![Upgrade Plan](../../../../assets/docs.kaleido.io/baas/assets/images/pricing_plan-caad6296fdb89e547985508372b7a240.png)

Upon an upgrade, your resources will be automatically unlocked for continued development and usage. If an upgrade is not performed within 60 days of the lock, the environment will be automatically deleted. You will receive multiple email notifications in advance of these actions, and our customer success team will remain available to answer any questions surrounding a transition to a paid subscription.

Starter plan resources are also subject to intermittent failover that may occur automatically as directed by the platform to optimize cloud infrastructure usage. A byproduct of these cloud infrastructure optimizations may be a temporary lack of connectivity to your nodes and resources. As such, the starter plan **should not** be used for important workloads, nor should it be treated as a facsimile of a future production environment. Please refer to the [Infrastructure Maintenance](../../kaleido-platform/maintenance/infrastructure/index.md) documentation for more details on these actions.

The following limits allow us to offer this service for free:

- 60 days of active resource usage
- 1 centralized consortium
- 1 single region environment
- 2 non-signing small nodes
- 2 marketplace services (e.g., HD wallet, IPFS node, etc.)
- 5 application credentials
- Limited node features
- Limited support
- Intermittent failover resulting in brief resource unavailability
- [Automatic Pausing](https://docs.kaleido.io/faqs/why-is-my-environment-paused/)

The Kaleido console will display a notification for any resource action or operation that exceeds the enforced starter plan limitations.

## Developer[​](./index.md#developer "Direct link to Developer")

The Developer subscription plan is perfect for those looking to continue testing and development at the end of the Starter plan who may not be ready to move to a production-ready state. The following limitations of the starter plan are lifted in the Developer tier:

- Limits on consortia
- Limits on number of environments, allowing for individual environments for Development, QA, Production
- Limits on number of nodes and certain node features (e.g. creating validating nodes)

The Developer plan also provides the option to incorporate paid support into your subscription. This can prove useful for preliminary stage projects where consultation is required around smart contract logic, application architecture, load balancing, event streaming, etc.

Developer plan resources are still subject to intermittent failover that may occur automatically as directed by the platform to optimize cloud infrastructure usage. A byproduct of these cloud infrastructure optimizations may be a temporary lack of connectivity to your nodes and resources. As such, the developer plan **should not** be used for important workloads, nor should it be treated as a facsimile of a future production environment. Please refer to the [Infrastructure Maintenance](../../kaleido-platform/maintenance/infrastructure/index.md) documentation for more details on these actions.

## Business[​](./index.md#business "Direct link to Business")

The Business subscription plan unlocks the broader feature set of Kaleido which provide the confidence to bring an application into production. This includes:

- Decentralized Consortia Membership
- Multi-cloud and multi-region environments
- Higher transaction and API limits with Medium and Large Nodes
- Monitoring via Log Streaming
- Business Continuity and Disaster Recovery with Node Backups
- Support SLA with 24h escalation (optional)
- JSON/RPC role-based access control via the Blockchain Application Firewall

## Enterprise[​](./index.md#enterprise "Direct link to Enterprise")

The Enterprise Subscription plan provides access to features to meet policy and regulatory requirements of a larger business or regulated industries, including:

- Private Key control with KMS
- Protected communication with PrivateLink
- IAM integrations for OAuth based authentication and enforceable blockchain RBAC
- Permission-based consortia onboarding
- Cloud HSM signing
- Configurable block intervals

Please [contact us](https://www.kaleido.io/contact-us) for more information regarding our Enterprise Subscription packages.

## Managing your Plan[​](./index.md#managing-your-plan "Direct link to Managing your Plan")

You can change your Subscription Plan at any time. All usage is tracked by the hour, and will use the selected Subscription Plan during that hour for price calculations. If downgrading, certain Subscription plans may not be available if your organization uses features not available in the lower plan.

- Use the org switcher dropdown in the upper right-hand portion of the screen to open the **Manage** page

![Account Page](../../../../assets/docs.kaleido.io/baas/assets/images/account_header-3d750ad431d3261f196b459e88bea9bb.png)

- Open the **Subscription** tab

![Subscription Tab](../../../../assets/docs.kaleido.io/baas/assets/images/subscription_tab-bb69eb252ca3ae1d2534fa96108da541.png)

Select **Change Plan** and select the desired subscription plan

![Select a Plan](../../../../assets/docs.kaleido.io/baas/assets/images/pricing_upgrade-720a100567c8bbb2035b0d872dfe6adf.png)
