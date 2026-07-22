pragma solidity >=0.7.3;

contract CarbonCreditFactory is Ownable {
    uint public vintageYear = 2026;
    uint dnaDigits = 16;
    uint dnaModulus = 10 ** dnaDigits;

    struct CarbonCredit {
        uint16 vintage;
        uint32 tonnage;
        string standard;
        uint dna;
    }

    CarbonCredit[] public carbonCredits;
    uint public expiryTimestamp = block.timestamp + 5 years;

    modifier validCredit(uint _creditId) {
        require(!isExpired(_creditId), "Credit expired");
        _;
    }

    function _updateTonnage(CarbonCredit storage _credit, uint _newTonnage) internal {
        _credit.tonnage = uint32(_newTonnage);
    }

    function isExpired(uint _creditId) public view returns (bool) {
        return block.timestamp >= expiryTimestamp;
    }

    function getTotalTonnage() public view returns (uint) {
        uint total = 0;
        // Cache length to save gas
        uint len = carbonCredits.length;
        for (uint i = 0; i < len; i++) {
            total += carbonCredits[i].tonnage;
        }
        return total;
    }

    // ... rest of contract
}
