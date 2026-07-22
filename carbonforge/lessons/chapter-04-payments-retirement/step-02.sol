pragma solidity >=0.7.3;

contract CarbonCreditFactory is Ownable {
    // ... (previous code)

    event CreditRetired(uint id, address retiree);

    function retireCarbonCredit(uint _creditId) public payable {
        require(msg.value >= 0.01 ether, "Insufficient retirement fee");
        require(carbonCreditToOwner[_creditId] == msg.sender, "Not owner");
        emit CreditRetired(_creditId, msg.sender);
    }

    // Add withdraw here

}
