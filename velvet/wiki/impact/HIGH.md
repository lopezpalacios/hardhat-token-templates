---
node: impact-hub
impact: HIGH
count: 29
tags: [hub, impact/high]
---

# Impact: HIGH (29 detectors)

Back to [[index]].

- [[detectors/abiencoderv2-array|abiencoderv2-array]] — abi.encode on a multi-dimensional storage array (buggy encoder)
- [[detectors/arbitrary-send-erc20|arbitrary-send-erc20]] — transferFrom uses an arbitrary from address
- [[detectors/arbitrary-send-erc20-permit|arbitrary-send-erc20-permit]] — transferFrom with arbitrary from after permit
- [[detectors/arbitrary-send-eth|arbitrary-send-eth]] — Ether sent to an arbitrary, caller-controllable address
- [[detectors/array-by-reference|array-by-reference]] — Array passed by value to a function that modifies it
- [[detectors/controlled-array-length|controlled-array-length]] — Array length assigned from user-controlled value
- [[detectors/controlled-delegatecall|controlled-delegatecall]] — Controlled delegatecall destination
- [[detectors/delegatecall-loop|delegatecall-loop]] — Delegatecall inside a loop
- [[detectors/encode-packed-collision|encode-packed-collision]] — abi.encodePacked with multiple variable-length arguments
- [[detectors/incorrect-exp|incorrect-exp]] — Bitwise XOR ^ used where exponentiation ** was intended
- [[detectors/incorrect-return|incorrect-return]] — Assembly return inside an internal function
- [[detectors/incorrect-shift|incorrect-shift]] — Shift in inline assembly with swapped operands
- [[detectors/msg-value-loop|msg-value-loop]] — msg.value inside a loop
- [[detectors/multiple-constructors|multiple-constructors]] — Multiple constructor declarations
- [[detectors/name-reused|name-reused]] — Contract name reused across source units
- [[detectors/protected-vars|protected-vars]] — Protected state variable written without the documented guard
- [[detectors/public-mappings-nested|public-mappings-nested]] — Public mapping with nested structures (solc < 0.5.0)
- [[detectors/reentrancy-balance|reentrancy-balance]] — Reentrancy leading to outdated balance check
- [[detectors/reentrancy-eth|reentrancy-eth]] — Reentrancy leading to Ether theft
- [[detectors/return-leave|return-leave]] — Assembly return bypasses the Solidity return path
- [[detectors/rtlo|rtlo]] — Right-to-left-override control character in source
- [[detectors/shadowing-state|shadowing-state]] — State variable shadowing
- [[detectors/storage-array|storage-array]] — Negative value assigned to a signed integer storage array
- [[detectors/suicidal|suicidal]] — Unprotected selfdestruct (any caller can destroy the contract)
- [[detectors/unchecked-transfer|unchecked-transfer]] — Unchecked ERC-20 transfer return value
- [[detectors/uninitialized-state|uninitialized-state]] — Uninitialized state variable
- [[detectors/uninitialized-storage|uninitialized-storage]] — Uninitialized storage pointer
- [[detectors/unprotected-upgrade|unprotected-upgrade]] — Unprotected upgradeable initializer on the logic contract
- [[detectors/weak-prng|weak-prng]] — Weak pseudo-randomness from block variables
