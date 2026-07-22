# Chapter 2, Step 10: Feeding on Other Standards (CryptoKitties Parallel)

In CryptoZombies, zombies feed on CryptoKitties. In CarbonForge, our factory can "absorb" standards from other registries to create hybrid credits!

## Your Mission
Add a function `absorbStandard(string memory _standard, uint _tonnage, uint _externalDna) public` that:
- Verifies the standard using `IStandardRegistry`
- Creates a new credit with DNA = `_externalDna % dnaModulus`
- Only callable by owner

## Concepts
- Interacting with external contracts
- Using interfaces to call other contracts
- `onlyOwner` modifier

## Example
```solidity
function feedOnKitty(uint _zombieId, uint _kittyId) public onlyOwner {
    uint kittyDna = kittyContract.getKitty(_kittyId);
    _createZombie("KittyZombie", kittyDna);
}
```
