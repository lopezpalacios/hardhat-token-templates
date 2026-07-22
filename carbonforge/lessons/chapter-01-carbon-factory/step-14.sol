pragma solidity >=0.7.3;

contract CarbonCreditFactory {
    uint vintageYear = 2026;
    uint dnaDigits = 16;
    uint dnaModulus = 10 ** dnaDigits;

    struct CarbonCredit {
        uint vintage;
        uint tonnage;
        string standard;
        uint dna;
    }

    CarbonCredit[] public carbonCredits;

    event NewCarbonCredit(uint id, string standard, uint tonnage, uint dna);

    function _createCarbonCredit(string memory _standard, uint _tonnage, uint _dna) private {
        uint id = carbonCredits.push(CarbonCredit(vintageYear, _tonnage, _standard, _dna)) - 1;
        emit NewCarbonCredit(id, _standard, _tonnage, _dna);
    }

    function _generateRandomDna(string memory _str) private view returns (uint) {
        uint rand = uint(keccak256(abi.encodePacked(_str)));
        return rand % dnaModulus;
    }

    function getCarbonCreditCount() public view returns (uint) {
        return carbonCredits.length;
    }

    function createRandomCarbonCredit(string memory _standard, uint _tonnage) public {
        uint randDna = _generateRandomDna(_standard);
        _createCarbonCredit(_standard, _tonnage, randDna);
    }
}

/*
Web3.js Example:
var abi = [ ... ];
var CarbonCreditFactory = web3.eth.contract(abi);
var contract = CarbonCreditFactory.at("0x...");

// Listen for new credits
var event = contract.NewCarbonCredit(function(error, result) {
    if (error) return;
    console.log("New credit minted! ID: " + result.args.id);
});

// Mint a new credit
contract.createRandomCarbonCredit("VCS", 1000);
*/
