pragma solidity >=0.7.3;

contract CarbonCreditFactory is Ownable {
    // ... (previous code)

    mapping(uint => bool) public retiredCredits;
    event CreditRetired(uint id, address retiree);

    // Add verifyRetirement here

    function retireCarbonCredit(uint _creditId) public payable {
        require(msg.value >= 0.01 ether, "Insufficient retirement fee");
        require(carbonCreditToOwner[_creditId] == msg.sender, "Not owner");
        require(!retiredCredits[_creditId], "Already retired");
        retiredCredits[_creditId] = true;
        emit CreditRetired(_creditId, msg.sender);
    }

    function withdraw() external onlyOwner {
        address payable _owner = payable(owner);
        _owner.transfer(address(this).balance);
    }
}
