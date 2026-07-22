pragma solidity >=0.7.3;

/*
GAS OPTIMIZATION NOTES:
- Gas is the fuel of Ethereum transactions
- Storage writes cost ~20,000 gas each
- Storage reads cost ~200 gas
- view functions are FREE when called externally
- Minimize storage writes to save money
*/

contract CarbonCreditFactory is Ownable {
    uint public vintageYear = 2026;
    uint dnaDigits = 16;
    uint dnaModulus = 10 ** dnaDigits;

    modifier onlyAdmin() {
        require(msg.sender == owner, "Not admin");
        _;
    }

    function setVintageYear(uint _year) public onlyAdmin {
        vintageYear = _year;
    }

    // ... rest of contract
}
