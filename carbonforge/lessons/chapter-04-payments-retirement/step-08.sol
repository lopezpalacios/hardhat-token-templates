pragma solidity >=0.7.3;

contract CarbonCreditFactory is Ownable {
    // ... (all previous code)

    struct RetirementRecord {
        uint creditId;
        address retiree;
        uint timestamp;
        uint amountPaid;
    }

    RetirementRecord[] public retirementRecords;
    mapping(uint => bool) public retiredCredits;
    event CreditRetired(uint id, address retiree);

    function verifyRetirement(uint _creditId) public view returns (bool) {
        uint rand = uint(keccak256(abi.encodePacked(block.timestamp, _creditId)));
        return rand % 100 < 95;
    }

    function retireCarbonCredit(uint _creditId) public payable {
        uint fee = 0.01 ether;
        require(msg.value >= fee, "Insufficient retirement fee");
        require(carbonCreditToOwner[_creditId] == msg.sender, "Not owner");
        require(!retiredCredits[_creditId], "Already retired");
        if (msg.value > fee) {
            msg.sender.transfer(msg.value - fee);
        }
        retiredCredits[_creditId] = true;
        retirementRecords.push(RetirementRecord(_creditId, msg.sender, block.timestamp, msg.value));
        emit CreditRetired(_creditId, msg.sender);
    }

    function withdraw() external onlyOwner {
        address payable _owner = payable(owner);
        _owner.transfer(address(this).balance);
    }
}
