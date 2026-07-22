# Chapter 2, Step 5: Import & Interacting with Other Contracts

Real carbon standards (like VCS or Gold Standard) have their own registries. Let's learn to interact with them.

## Your Mission
Create an interface `IStandardRegistry` with:
- `function verifyStandard(string memory _standard) external view returns (bool)`

Then import it in `CarbonCreditFactory` and call it in `_createCarbonCredit`.

## Concepts
- `interface` = contract skeleton with no implementation
- `import` = brings in external code
- Interacting with deployed contracts

## Example
```solidity
import "./IStandardRegistry.sol";
```
