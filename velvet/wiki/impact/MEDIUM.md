---
node: impact-hub
impact: MEDIUM
count: 28
tags: [hub, impact/medium]
---

# Impact: MEDIUM (28 detectors)

Back to [[index]].

- [[detectors/boolean-cst|boolean-cst]] — Boolean constant used as a condition
- [[detectors/chronicle-unchecked-price|chronicle-unchecked-price]] — Chronicle read() used without checking feed validity
- [[detectors/constant-function-asm|constant-function-asm]] — Constant/view/pure function contains inline assembly
- [[detectors/constant-function-state|constant-function-state]] — Constant/view/pure function changes the state
- [[detectors/divide-before-multiply|divide-before-multiply]] — Division before multiplication truncates precision
- [[detectors/domain-separator-collision|domain-separator-collision]] — DOMAIN_SEPARATOR declaration collides with EIP-2612
- [[detectors/enum-conversion|enum-conversion]] — Integer-to-enum conversion without range check (buggy compiler)
- [[detectors/erc20-interface|erc20-interface]] — Incorrect ERC-20 function interface
- [[detectors/erc721-interface|erc721-interface]] — Incorrect ERC-721 function interface
- [[detectors/gelato-unprotected-randomness|gelato-unprotected-randomness]] — Gelato VRF randomness request is unprotected
- [[detectors/incorrect-equality|incorrect-equality]] — Strict equality against a balance
- [[detectors/locked-ether|locked-ether]] — Contract locks received Ether
- [[detectors/mapping-deletion|mapping-deletion]] — Deletion on a struct containing a mapping
- [[detectors/out-of-order-retryable|out-of-order-retryable]] — Multiple retryable tickets assumed to execute in order
- [[detectors/pyth-deprecated-functions|pyth-deprecated-functions]] — Deprecated Pyth price-feed function used
- [[detectors/pyth-unchecked-confidence|pyth-unchecked-confidence]] — Pyth price used without checking the confidence interval
- [[detectors/pyth-unchecked-publishtime|pyth-unchecked-publishtime]] — Pyth Unsafe price used without checking publishTime
- [[detectors/reentrancy-no-eth|reentrancy-no-eth]] — Reentrancy without Ether transfer
- [[detectors/reused-constructor|reused-constructor]] — Base constructor called with arguments from multiple sites
- [[detectors/shadowing-abstract|shadowing-abstract]] — State variable shadows an abstract contract
- [[detectors/tautological-compare|tautological-compare]] — Comparison of identical expressions
- [[detectors/tautology|tautology]] — Comparison is a tautology or contradiction by type range
- [[detectors/tx-origin|tx-origin]] — tx.origin used for authorization
- [[detectors/unchecked-lowlevel|unchecked-lowlevel]] — Unchecked low-level call return value
- [[detectors/unchecked-send|unchecked-send]] — Unchecked send return value
- [[detectors/uninitialized-local|uninitialized-local]] — Uninitialized local variable read
- [[detectors/unused-return|unused-return]] — Return value of a pure/view call is discarded
- [[detectors/write-after-write|write-after-write]] — Variable written twice without an intervening read
