---
node: impact-hub
impact: LOW
count: 17
tags: [hub, impact/low]
---

# Impact: LOW (17 detectors)

Back to [[index]].

- [[detectors/calls-loop|calls-loop]] — External calls inside a loop
- [[detectors/chainlink-feed-registry|chainlink-feed-registry]] — Chainlink Feed Registry is mainnet-only
- [[detectors/events-access|events-access]] — Critical access-control change emits no event
- [[detectors/events-maths|events-maths]] — Critical arithmetic parameter change emits no event
- [[detectors/incorrect-modifier|incorrect-modifier]] — Modifier path neither executes _ nor reverts
- [[detectors/incorrect-unary|incorrect-unary]] — Suspicious =+ / =- unary expression
- [[detectors/missing-zero-check|missing-zero-check]] — Address parameter stored without zero-address validation
- [[detectors/optimism-deprecation|optimism-deprecation]] — Call to a deprecated Optimism predeploy function
- [[detectors/reentrancy-benign|reentrancy-benign]] — Benign reentrancy (non-gating state write after external call)
- [[detectors/reentrancy-events|reentrancy-events]] — Reentrancy corrupting event order or values
- [[detectors/return-bomb|return-bomb]] — Low-level call copies unbounded returndata into memory
- [[detectors/shadowing-builtin|shadowing-builtin]] — Built-in symbol shadowing
- [[detectors/shadowing-local|shadowing-local]] — Local variable shadows a state variable, function or event
- [[detectors/timestamp|timestamp]] — Dangerous usage of block.timestamp
- [[detectors/uninitialized-fptr-cst|uninitialized-fptr-cst]] — Uninitialized function pointer call in a constructor
- [[detectors/variable-scope|variable-scope]] — Local variable used before its declaration is executed
- [[detectors/void-cst|void-cst]] — Explicit call to a base constructor that does nothing
