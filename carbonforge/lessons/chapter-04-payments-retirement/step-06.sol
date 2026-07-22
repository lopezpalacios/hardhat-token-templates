pragma solidity >=0.7.3;

contract CarbonCreditFactory is Ownable {
    // ... (previous code)

    struct RetirementRecord {
        uint creditId;
        address retiree;
        uint timestamp;
        uint amountPaid;
    }

    RetirementRecord[] public retirementRecords;
    mapping(uint => bool) public retiredCredits;
    event CreditRetired(uint id, address retiree);

    // ... rest of functions
}
