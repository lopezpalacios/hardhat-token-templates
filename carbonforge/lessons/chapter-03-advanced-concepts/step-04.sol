pragma solidity >=0.7.3;

contract CarbonCreditFactory is Ownable {
    uint public vintageYear = 2026;
    uint dnaDigits = 16;
    uint dnaModulus = 10 ** dnaDigits;

    // Rewrite CarbonCredit struct with smaller uints
    struct CarbonCredit {
        // Use uint16 for vintage
        // Use uint32 for tonnage
        string standard;
        uint dna;
    }

    // ... rest of contract
}
