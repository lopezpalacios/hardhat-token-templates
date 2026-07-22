---
node: category-hub
category: reentrancy
count: 6
tags: [hub, cat/reentrancy]
---

# Category: reentrancy (6 detectors)

Back to [[index]].

- [[detectors/reentrancy-balance|reentrancy-balance]] — [[impact/HIGH|HIGH]] — Reentrancy leading to outdated balance check
- [[detectors/reentrancy-benign|reentrancy-benign]] — [[impact/LOW|LOW]] — Benign reentrancy (non-gating state write after external call)
- [[detectors/reentrancy-eth|reentrancy-eth]] — [[impact/HIGH|HIGH]] — Reentrancy leading to Ether theft
- [[detectors/reentrancy-events|reentrancy-events]] — [[impact/LOW|LOW]] — Reentrancy corrupting event order or values
- [[detectors/reentrancy-no-eth|reentrancy-no-eth]] — [[impact/MEDIUM|MEDIUM]] — Reentrancy without Ether transfer
- [[detectors/reentrancy-unlimited-gas|reentrancy-unlimited-gas]] — [[impact/INFORMATIONAL|INFORMATIONAL]] — Reentrancy limited by the send/transfer gas stipend
