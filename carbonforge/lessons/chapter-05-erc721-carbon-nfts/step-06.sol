pragma solidity >=0.7.3;

interface IERC721 {
    event Transfer(address indexed _from, address indexed _to, uint256 indexed _tokenId);
    event Approval(address indexed _owner, address indexed _approved, uint256 indexed _tokenId);
    function balanceOf(address _owner) external view returns (uint256);
    function ownerOf(uint256 _tokenId) external view returns (address);
    function transferFrom(address _from, address _to, uint256 _tokenId) external;
    function approve(address _approved, uint256 _tokenId) external;
}

contract Ownable {
    address public owner;
    constructor() { owner = msg.sender; }
    modifier onlyOwner() {
        require(msg.sender == owner);
        _;
    }
}

contract CarbonCreditFactory is Ownable, IERC721 {
    // ... (previous code)

    mapping(uint256 => address) public creditApprovals;

    function balanceOf(address _owner) external view returns (uint256) {
        return ownerCarbonCreditCount[_owner];
    }

    function ownerOf(uint256 _tokenId) external view returns (address) {
        return carbonCreditToOwner[_tokenId];
    }

    function approve(address _approved, uint256 _tokenId) external {
        require(msg.sender == carbonCreditToOwner[_tokenId], "Not owner");
        creditApprovals[_tokenId] = _approved;
        emit Approval(msg.sender, _approved, _tokenId);
    }

    // Add transferFrom here

}
