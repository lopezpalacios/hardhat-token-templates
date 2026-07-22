pragma solidity >=0.7.3;

interface IStandardRegistry {
    function verifyStandard(string memory _standard) external view returns (bool);
}

import "./IStandardRegistry.sol";

contract Ownable {
    address public owner;
    constructor() { owner = msg.sender; }
    modifier onlyOwner() {
        require(msg.sender == owner);
        _;
    }
    function renounceOwnership() public onlyOwner {
        owner = address(0);
    }
}

contract CarbonCreditFactory is Ownable {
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
    mapping(address => uint) public ownerCarbonCreditCount;
    mapping(uint => address) public carbonCreditToOwner;

    event NewCarbonCredit(uint id, string standard, uint tonnage, uint dna);

    function getCarbonCredit(uint _id) public view returns (CarbonCredit memory) {
        return carbonCredits[_id];
    }

    function getCreditDetails(uint _id) public view returns (uint, uint, string memory, uint) {
        CarbonCredit memory c = carbonCredits[_id];
        return (c.vintage, c.tonnage, c.standard, c.dna);
    }

    function isHighTonnage(uint _id) public view returns (bool) {
        return carbonCredits[_id].tonnage > 1000;
    }

    function transferFrom(uint _fromCreditId, address _to) public {
        require(msg.sender == carbonCreditToOwner[_fromCreditId], "Not the owner");
        ownerCarbonCreditCount[msg.sender]--;
        ownerCarbonCreditCount[_to]++;
        carbonCreditToOwner[_fromCreditId] = _to;
    }

    function absorbStandard(string memory _standard, uint _tonnage, uint _externalDna) public onlyOwner {
        uint newDna = _externalDna % dnaModulus;
        _createCarbonCredit(_standard, _tonnage, newDna);
    }

    function _createCarbonCredit(string memory _standard, uint _tonnage, uint _dna) private {
        uint id = carbonCredits.push(CarbonCredit(vintageYear, _tonnage, _standard, _dna)) - 1;
        carbonCreditToOwner[id] = msg.sender;
        ownerCarbonCreditCount[msg.sender]++;
        emit NewCarbonCredit(id, _standard, _tonnage, _dna);
    }

    function _generateRandomDna(string memory _str) private view returns (uint) {
        uint rand = uint(keccak256(abi.encodePacked(_str)));
        return rand % dnaModulus;
    }

    function createRandomCarbonCredit(string memory _standard, uint _tonnage) public {
        require(ownerCarbonCreditCount[msg.sender] == 0, "You already own a carbon credit");
        uint randDna = _generateRandomDna(_standard);
        _createCarbonCredit(_standard, _tonnage, randDna);
    }
}
