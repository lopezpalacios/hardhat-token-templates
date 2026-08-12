// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

library Math {
    function twice(uint256 x) internal pure returns (uint256) {
        return x * 2;
    }
}

interface IPriceFeed {
    function latestPrice() external view returns (uint256);
}

interface IAccountData {
    function snapshot(address user)
        external
        view
        returns (uint256 collateral, uint256 debt, uint256 healthFactor);
}

/// Original fixture: return values of pure/view calls silently dropped.
contract Calc {
    using Math for uint256;

    IPriceFeed public feed;
    IAccountData public accounts;

    /// VULNERABLE: the computation is a no-op; v is returned unchanged.
    function run(uint256 v) external pure returns (uint256) {
        v.twice();
        return v;
    }

    /// VULNERABLE: the external view call's result is discarded.
    function refresh() external view returns (uint256) {
        feed.latestPrice();
        return 0;
    }

    /// VULNERABLE: `debt` is used, but `collateral` and `healthFactor` are
    /// silently dropped from the same multi-value call.
    function checkDebt(address user) external view returns (uint256) {
        (, uint256 debt, ) = accounts.snapshot(user);
        return debt;
    }
}
