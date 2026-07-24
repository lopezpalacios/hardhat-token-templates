---
title: "Automated triggers"
source: https://docs.kaleido.io/platform/digital-assets/tokenization/automation/triggers
scraped_at: 2026-07-23T15:53:52.037Z
---

# Automated triggers

Automated trigger patterns (Event -> Action) are a core capability of the Asset Manager, where you trigger some action(s) as a response to a stream of events coming from a blockchain or some other event source. The asyncronous nature of blockchain development makes this a crucial capability for any viable web3 application.

[![Trigger Event -&gt; Action](../../../../../../assets/docs.kaleido.io/platform/assets/images/trigger_event_action-90dd80de62bb4bad2aaf2516abd6328b.png)](https://docs.kaleido.io/platform/images/trigger_event_action.png/)

Automated triggers in the Asset Manager are typically comprised of:

- A set of critiera to begin the workflow, either contained within a listener or derived from an external system
- A task to be invoked once an event is captured by a listener
- A series of steps making up the task logic to be executed once the task is invoked
- Resulting change or action from the steps contained in the task, commonly an API call to FireFly, an update to the Data Model or a trigger to an external system

Common scenarios include:

- Invoking an external API to trigger a workflow - Core system integration
- Querying data from an external system - Oracle pattern
- Evaluating business rules / logic and triggering new blockchain transactions - Event-driven blockchain integration
- Triggering transactions in other blockchain networks - Bridging and interop
