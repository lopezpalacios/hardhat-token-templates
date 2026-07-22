pragma solidity >=0.7.3;

library SafeMath {
    function add(uint256 a, uint256 b) internal pure returns (uint256) {
        uint256 c = a + b;
        require(c >= a, "Overflow");
        return c;
    }
    function sub(uint256 a, uint256 b) internal pure returns (uint256) {
        require(b <= a, "Underflow");
        return a - b;
    }
    function mul(uint256 a, uint256 b) internal pure returns (uint256) {
        if (a == 0) return 0;
        uint256 c = a * b;
        require(c / a == b, "Overflow");
        return c;
    }
}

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
    using SafeMath for uint256;

    // ... (previous code)

    /// @dev Returns the number of carbon credits owned by an address
    /// @param _owner The address to query
    /// @return The number of carbon credits owned
    function balanceOf(address _owner) external view returns (uint256) {
        return ownerCarbonCreditCount[_owner];
    }

    /// @dev Returns the owner of a specific carbon credit
    /// @param _tokenId The ID of the carbon credit
    /// @return The address of the owner
    function ownerOf(uint256 _tokenId) external view returns (address) {
        return carbonCreditToOwner[_tokenId];
    }

    // ... (rest of contract)
}
