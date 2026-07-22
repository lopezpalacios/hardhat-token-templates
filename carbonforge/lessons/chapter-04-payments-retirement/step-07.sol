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

    function retireCarbonCredit(uint _creditId) public payable {
        uint fee = 0.01 ether;
        require(msg.value >= fee, "Insufficient retirement fee");
        require(carbonCreditToOwner[_creditId] == msg.sender, "Not owner");
        require(!retiredCredits[_creditId], "Already retired");
        if (msg.value > fee) {
            msg.sender.transfer(msg.value - fee);
        }
        retiredCredits[_creditId] = true;
        // Add retirement record here
        emit CreditRetired(_creditId, msg.sender);
    }

    // ... rest of functions
}
