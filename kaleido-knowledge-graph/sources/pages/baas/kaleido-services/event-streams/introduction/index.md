---
title: "Event Streams Introduction"
source: https://docs.kaleido.io/baas/kaleido-services/event-streams/introduction
scraped_at: 2026-07-24T12:49:47.071Z
---

# Event Streams Introduction

![Kaleido Event Streams](../../../../../assets/docs.kaleido.io/baas/assets/images/infographic_eventstreams-3dbf2527480f4cb7e567a311b982cb45.png)

Define the target to deliver the events to, and we take care of the rest

- Subscribe to events on a single contract, or on all contracts matching an event signature
- Trivially simple JSON payloads and types
- Ideal for “serverless” functions like AWS Lambda or Azure functions
- Process events one-by-one, or in efficient batches
- Efficiently stream to analytics pipelines, such as AWS Kinesis
- Exponential backoff retry of delivery
- At-least once delivery of events via checkpointing
