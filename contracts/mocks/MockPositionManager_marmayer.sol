// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

/// @dev Test-only stand-in for the Uniswap v3 NonfungiblePositionManager.
///      It is a real ERC-721 (so the vault's `onERC721Received` path is exercised),
///      holds real ERC-20s, and tracks liquidity + owed fees. It is NOT a real AMM:
///      liquidity is just `amount0Used + amount1Used`, mint consumes the full desired
///      amounts, and fees are whatever a test manually credits via `accrueFees`.
///      Enough to drive CasinoLpVault_marmayer's approve/transfer/collect/burn paths.
contract MockPositionManager_marmayer is ERC721 {
    using SafeERC20 for IERC20;

    struct Position {
        address token0;
        address token1;
        uint24 fee;
        int24 tickLower;
        int24 tickUpper;
        uint128 liquidity;
        uint256 amount0; // remaining deposited principal (token0)
        uint256 amount1; // remaining deposited principal (token1)
        uint128 tokensOwed0;
        uint128 tokensOwed1;
    }

    struct MintParams {
        address token0;
        address token1;
        uint24 fee;
        int24 tickLower;
        int24 tickUpper;
        uint256 amount0Desired;
        uint256 amount1Desired;
        uint256 amount0Min;
        uint256 amount1Min;
        address recipient;
        uint256 deadline;
    }

    struct DecreaseLiquidityParams {
        uint256 tokenId;
        uint128 liquidity;
        uint256 amount0Min;
        uint256 amount1Min;
        uint256 deadline;
    }

    struct CollectParams {
        uint256 tokenId;
        address recipient;
        uint128 amount0Max;
        uint128 amount1Max;
    }

    uint256 public nextId = 1;
    mapping(uint256 => Position) public position;

    error DeadlinePassed();

    constructor() ERC721("Mock Uniswap V3 Positions", "MOCK-UNI-V3") {}

    function mint(MintParams calldata p)
        external
        returns (uint256 tokenId, uint128 liquidity, uint256 amount0, uint256 amount1)
    {
        if (p.deadline < block.timestamp) revert DeadlinePassed();

        // Pull the full desired amounts (this mock consumes everything).
        IERC20(p.token0).safeTransferFrom(msg.sender, address(this), p.amount0Desired);
        IERC20(p.token1).safeTransferFrom(msg.sender, address(this), p.amount1Desired);

        amount0 = p.amount0Desired;
        amount1 = p.amount1Desired;
        liquidity = uint128(amount0 + amount1);

        tokenId = nextId++;
        position[tokenId] = Position({
            token0: p.token0,
            token1: p.token1,
            fee: p.fee,
            tickLower: p.tickLower,
            tickUpper: p.tickUpper,
            liquidity: liquidity,
            amount0: amount0,
            amount1: amount1,
            tokensOwed0: 0,
            tokensOwed1: 0
        });

        _safeMint(p.recipient, tokenId);
    }

    /// @dev Test hook: simulate swap fees accruing to a position.
    function accrueFees(uint256 tokenId, uint128 fee0, uint128 fee1) external {
        Position storage pos = position[tokenId];
        pos.tokensOwed0 += fee0;
        pos.tokensOwed1 += fee1;
    }

    function decreaseLiquidity(DecreaseLiquidityParams calldata p)
        external
        returns (uint256 amount0, uint256 amount1)
    {
        if (p.deadline < block.timestamp) revert DeadlinePassed();
        Position storage pos = position[p.tokenId];
        require(pos.liquidity >= p.liquidity, "insufficient liquidity");
        require(p.liquidity > 0, "zero liquidity");

        // Free principal proportional to the liquidity fraction being removed.
        // Bounded by deposited principal, so the mock's balances always suffice.
        amount0 = (pos.amount0 * p.liquidity) / pos.liquidity;
        amount1 = (pos.amount1 * p.liquidity) / pos.liquidity;
        require(amount0 >= p.amount0Min && amount1 >= p.amount1Min, "slippage");

        pos.liquidity -= p.liquidity;
        pos.amount0 -= amount0;
        pos.amount1 -= amount1;
        pos.tokensOwed0 += uint128(amount0);
        pos.tokensOwed1 += uint128(amount1);
    }

    function collect(CollectParams calldata p) external returns (uint256 amount0, uint256 amount1) {
        Position storage pos = position[p.tokenId];
        amount0 = pos.tokensOwed0 < p.amount0Max ? pos.tokensOwed0 : p.amount0Max;
        amount1 = pos.tokensOwed1 < p.amount1Max ? pos.tokensOwed1 : p.amount1Max;
        pos.tokensOwed0 -= uint128(amount0);
        pos.tokensOwed1 -= uint128(amount1);
        if (amount0 > 0) IERC20(pos.token0).safeTransfer(p.recipient, amount0);
        if (amount1 > 0) IERC20(pos.token1).safeTransfer(p.recipient, amount1);
    }

    function burn(uint256 tokenId) external {
        Position storage pos = position[tokenId];
        require(pos.liquidity == 0 && pos.tokensOwed0 == 0 && pos.tokensOwed1 == 0, "not cleared");
        delete position[tokenId];
        _burn(tokenId);
    }

    function positions(uint256 tokenId)
        external
        view
        returns (
            uint96 nonce,
            address operator,
            address token0,
            address token1,
            uint24 fee,
            int24 tickLower,
            int24 tickUpper,
            uint128 liquidity,
            uint256 feeGrowthInside0LastX128,
            uint256 feeGrowthInside1LastX128,
            uint128 tokensOwed0,
            uint128 tokensOwed1
        )
    {
        Position memory pos = position[tokenId];
        return (
            0,
            address(0),
            pos.token0,
            pos.token1,
            pos.fee,
            pos.tickLower,
            pos.tickUpper,
            pos.liquidity,
            0,
            0,
            pos.tokensOwed0,
            pos.tokensOwed1
        );
    }
}
