---
title: "Support tickets"
source: https://docs.kaleido.io/software/support/tickets
scraped_at: 2026-07-24T12:52:06.990Z
---

# Support tickets

## Opening a Kaleido support ticket[​](./index.md#opening-a-kaleido-support-ticket "Direct link to Opening a Kaleido support ticket")

### Through the Kaleido console[​](./index.md#through-the-kaleido-console "Direct link to Through the Kaleido console")

If you have a Kaleido ID, we recommend opening support tickets through the [Kaleido console](https://console.kaleido.io/). If you do not have a Kaleido ID, or if you are reporting a problem with the Kaleido console that prevents you opening tickets using the support center, contact your Kaleido representative or email [support@kaleido.io](mailto:support@kaleido.io).

Open the [Kaleido console](https://console.kaleido.io/), log in with your Kaleido ID, and click on the Help and Support button (highlighted below):

![Help and Support](../../../../assets/docs.kaleido.io/software/assets/images/help-and-support-new-828985de11216dd20a61bcd14615b209.png)

Click on the `Open a ticket` link, this will open the support widget in the bottom right hand corner of the screen. Fill in the form displayed in the support widget. Include in the form that the ticket is related to a self-hosted software deployment of the Kaleido Platform.

![Form](../../../../assets/docs.kaleido.io/software/assets/images/form-new-3ff9b41b202bc78075817713f8cad902.png)

Include the following information in the ticket message body:

- The fact that the issue relates to a self-hosted software deployment of the Kaleido Platform
- The type of cluster the platform is deployed to (AWS EKS, Azure AKS, KinD)
- The version of the Kaleido Platform that is installed
- A description of the issue
- Relevant information about how to recreate the issue
- Relevant screenshots of the issue
- Logs of the relevant platform components during the issue

#### Support ticket severity[​](./index.md#support-ticket-severity "Direct link to Support ticket severity")

- Sev 1 - Production Outage - Business Critical - Highest level of support for issues impacting production functionality, such as failing transactions, a network that's stopped mining block, failing RPC calls, etc. Should be used in cases of imminent and significant financial or reputational impact to the user. Setting a ticket's severity to **Sev 1 - Production Outage** immediately pages out an on-call engineer.
- Sev 2 - Production Impact - This priority is used for an issue where production is impacted but not unavailable. Examples include increased latency (but not timeouts), increasing transaction queue, issues with Kaleido services that aren't causing business outage, but aren't working as expected. This should be used in cases where imminent and moderate financial or reputational impact is expected for the user.
- Sev 3 - Non-Production System Down or System Impaired - Should be used in cases where dev or staging environments are non-functional and impacting the customer's ability to test their product on our platform or in cases where critical business functionality is not impacted and there is no immediate financial or reputational impact expected for the end user.
- Sev 4 - General Guidance or Feedback - Used in General inquiry about Kaleido services, guidance on best practices, and other related requests. This should not be used to report any production impacting incident.

#### Escalations[​](./index.md#escalations "Direct link to Escalations")

To escalate tickets through the Kaleido console, adjust the severity on the ticket through the support center. You can access the support center by clicking on the `Help and support` button and selecting the `View tickets` link.

![View tickets](../../../../assets/docs.kaleido.io/software/assets/images/viewtickets-4f8198ce7ced05813923194264723888.png)

Open the ticket and change its severity using the severity dropdown.

![Severity dropdown](../../../../assets/docs.kaleido.io/software/assets/images/severitydropdown-a27d01a04202184213d2a075d89bc1a2.png)

Raising the severity to **Sev 1 - Production Outage** immediately pages out an on-call engineer.

![Help and Support](../../../../assets/docs.kaleido.io/software/assets/images/help-and-support-new-828985de11216dd20a61bcd14615b209.png)

### Emailing [support@kaleido.io](mailto:support@kaleido.io)[​](./index.md#emailing-supportkaleidoio "Direct link to emailing-supportkaleidoio")

Open a ticket with Kaleido by emailing [support@kaleido.io](mailto:support@kaleido.io) directly.

Include the following in the email:

- The fact that the issue relates to a self-hosted software deployment of the Kaleido Platform
- The type of cluster the platform is deployed to (AWS EKS, Azure AKS, KinD)
- The version of the Kaleido Platform that is installed
- A description of the issue
- Relevant information about how to recreate the issue
- Relevant screenshots of the issue
- Logs of the relevant platform components during the issue

Tickets opened this way will show up in the requestor's personal org **Support Inbox** if the requestor has a login to the Kaleido console.

#### Escalations[​](./index.md#escalations-1 "Direct link to Escalations")

To escalate tickets, add [escalation@kaleido.io](mailto:escalation@kaleido.io) in the recipient field of the email. You will receive an automated email asking you to confirm the escalation. Once confirmed, the ticket is escalated to **Sev 1 - Production Outage**, which immediately pages out an on-call engineer.
