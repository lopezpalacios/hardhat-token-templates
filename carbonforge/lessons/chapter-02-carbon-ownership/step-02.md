# Chapter 2, Step 2: msg.sender

When someone mints a carbon credit, we need to know WHO did it.

`msg.sender` gives us the address of the person who called the function.

## Your Mission
Update `_createCarbonCredit` to:
- Set `carbonCreditToOwner[id] = msg.sender`
- Increment `ownerCarbonCreditCount[msg.sender]` by 1

## Concepts
- `msg.sender` = the address calling the function
- Mappings are updated with `mapping[key] = value`
