---
title: "Rotating Block Signers Introduction"
source: https://docs.kaleido.io/baas/kaleido-services/rotate-signers/introduction
scraped_at: 2026-07-24T12:49:56.699Z
---

# Rotating Block Signers Introduction

![Rotating Block Signers Service](../../../../../assets/docs.kaleido.io/baas/assets/images/infographic_rotatesigners-025208079d9ec27a6971468dbe658cd7.png)

The rotate signers service is an inclusion and optimization service for environments running IBFT consensus. Kaleido caps the active signers limit at 16 to ensure the stability and performance of the algorithm, and as such this service allows for environments with more than 16 signing nodes to achieve equitable participation in the voting and block signing processes. For environments with 16 or fewer signing nodes, the active signer count can be lowered to optimize the algorithm’s threads while still maintaining maximum byzantine fault tolerance.
