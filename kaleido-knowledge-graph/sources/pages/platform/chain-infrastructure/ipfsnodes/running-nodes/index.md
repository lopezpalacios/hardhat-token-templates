---
title: "Running IPFS nodes"
source: https://docs.kaleido.io/platform/chain-infrastructure/ipfsnodes/running-nodes
scraped_at: 2026-07-23T16:09:12.209Z
---

# Running IPFS nodes

### IPFS in the Kaleido platform[​](./index.md#ipfs-in-the-kaleido-platform "Direct link to IPFS in the Kaleido platform")

To add a IPFS node, click *Add Service* and select *IPFS Node*.

![IPFS Node](../../../../../assets/docs.kaleido.io/platform/assets/images/selectipfs-be5a5c865175f8bb0910b6163bd86a99.png)

You will be prompted to give your IPFS node a name, select a IPFS network, and customize your IPFS node via the different properties. If you do not have a IPFS network already, create an IPFS network. Give it a name and a swarm key will be automatically generated if you do not provide one. Properties that may be configured are below:

![Create IPFS Node](../../../../../assets/docs.kaleido.io/platform/assets/images/createipfsnode-064385e96c3498a9d72cbc465f3a01d3.png)

###### Node Mode[​](./index.md#node-mode "Direct link to Node Mode")

- **`Node mode`:** Active or standby determines if the node can receive API requests.

###### IPFS Profile[​](./index.md#ipfs-profile "Direct link to IPFS Profile")

- **`server`**: Disables local host discovery, recommended for IPFS on machines with public IPv4 addresses.
- **`flatfs`**: A simple, reliable datastore. Ideal for small (<= 10GiB) datastores; prioritizes garbage collection efficiency and low memory usage. Slower but more stable compared to `badgerds`.
- **`default-network`**: Standard network setup for IPFS nodes, balancing data exchange efficiency with network stability. Includes peer connections and data transfer protocols.
- **`lowpower`**: Suitable for power-constrained devices (mobile, IoT), reducing power consumption and resource usage.
- **`badgerds`**: High performance, suitable for large data volumes. Less efficient for datastores under several gigabytes. May consume several gigabytes of memory.

###### Garbage Collection[​](./index.md#garbage-collection "Direct link to Garbage Collection")

- **`Garbage collection period`:** Interval for removing unnecessary data, optimizing storage utilization.
- **`Garbage collection limit`:** Threshold for initiating storage cleanup, based on data size or quantity.

###### Node Storage Size[​](./index.md#node-storage-size "Direct link to Node Storage Size")

- **`Node Storage Size`:** Total data capacity, dependent on the device's storage capabilities. Influences data hosting and retrieval capacity.

### Running nodes in separate networks[​](./index.md#running-nodes-in-separate-networks "Direct link to Running nodes in separate networks")

It is possible to run multiple separate IPFS nodes in a Kaleido platform instance. To run IPFS nodes that are not connected to each other, first create a new network for each blockchain. Then create nodes in the appropriate network. Nodes in different networks will not be part of the same chain.
