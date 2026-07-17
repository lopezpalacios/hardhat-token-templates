// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {IERC721Receiver} from "@openzeppelin/contracts/token/ERC721/IERC721Receiver.sol";

/// @dev Minimal slice of the Uniswap v3 NonfungiblePositionManager (NPM) used by
///      this vault. Declared inline so we don't have to add the uniswap npm
///      packages to package.json — the on-chain Sepolia NPM matches these selectors.
interface INonfungiblePositionManager {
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

    function mint(MintParams calldata params)
        external
        payable
        returns (uint256 tokenId, uint128 liquidity, uint256 amount0, uint256 amount1);

    function decreaseLiquidity(DecreaseLiquidityParams calldata params)
        external
        payable
        returns (uint256 amount0, uint256 amount1);

    function collect(CollectParams calldata params)
        external
        payable
        returns (uint256 amount0, uint256 amount1);

    function burn(uint256 tokenId) external payable;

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
        );
}

/// @title CasinoLpVault_marmayer — the casino house pool as a Uniswap v3 LP.
/// @notice Instead of letting the CASINO house pool sit idle, the owner parks it
///         as concentrated liquidity in a Uniswap v3 CASINO/USDC pool. The vault
///         holds the position NFT, earns swap fees, and can be unwound on demand.
///
///         Flow mirrors the standalone script (`scripts/uniswap-v3-marmayer.ts`):
///           openPosition  → NPM.mint    (NFT minted to this vault)
///           collectFees   → NPM.collect (fees swept to owner)
///           closePosition → NPM.decreaseLiquidity + collect + burn
///
///         token0/token1 must be passed in canonical Uniswap order (token0 < token1
///         by address). For CASINO/USDC on Sepolia that is USDC (token0, 6 dec) and
///         CASINO (token1, 18 dec) — the caller is responsible for the ordering.
contract CasinoLpVault_marmayer is Ownable, IERC721Receiver {
    using SafeERC20 for IERC20;

    INonfungiblePositionManager public immutable positionManager;
    IERC20 public immutable token0;
    IERC20 public immutable token1;
    uint24 public immutable fee;

    /// @notice tokenId of the currently-held position (0 = none open).
    uint256 public positionId;
    /// @notice Liquidity units currently held for `positionId`.
    uint128 public liquidity;

    event PositionOpened(uint256 indexed tokenId, uint128 liquidity, uint256 amount0, uint256 amount1);
    event FeesCollected(uint256 indexed tokenId, uint256 amount0, uint256 amount1);
    event PositionClosed(uint256 indexed tokenId, uint256 amount0, uint256 amount1);

    error PositionAlreadyOpen(uint256 tokenId);
    error NoPosition();

    constructor(address positionManager_, address token0_, address token1_, uint24 fee_, address owner_)
        Ownable(owner_)
    {
        positionManager = INonfungiblePositionManager(positionManager_);
        token0 = IERC20(token0_);
        token1 = IERC20(token1_);
        fee = fee_;
    }

    /// @notice Pull both tokens from the owner and mint a concentrated position held by this vault.
    /// @dev Any tokens not consumed by the mint are refunded to the owner so the vault never
    ///      holds idle balances (defeating the whole point of the house pool being LP'd).
    function openPosition(
        uint256 amount0Desired,
        uint256 amount1Desired,
        int24 tickLower,
        int24 tickUpper,
        uint256 amount0Min,
        uint256 amount1Min,
        uint256 deadline
    ) external onlyOwner returns (uint256 tokenId, uint128 mintedLiquidity) {
        if (positionId != 0) revert PositionAlreadyOpen(positionId);

        token0.safeTransferFrom(msg.sender, address(this), amount0Desired);
        token1.safeTransferFrom(msg.sender, address(this), amount1Desired);
        token0.forceApprove(address(positionManager), amount0Desired);
        token1.forceApprove(address(positionManager), amount1Desired);

        uint256 used0;
        uint256 used1;
        (tokenId, mintedLiquidity, used0, used1) = positionManager.mint(
            INonfungiblePositionManager.MintParams({
                token0: address(token0),
                token1: address(token1),
                fee: fee,
                tickLower: tickLower,
                tickUpper: tickUpper,
                amount0Desired: amount0Desired,
                amount1Desired: amount1Desired,
                amount0Min: amount0Min,
                amount1Min: amount1Min,
                recipient: address(this),
                deadline: deadline
            })
        );

        positionId = tokenId;
        liquidity = mintedLiquidity;

        // Clear approvals and refund any unused dust back to the owner.
        token0.forceApprove(address(positionManager), 0);
        token1.forceApprove(address(positionManager), 0);
        _refund(token0, amount0Desired - used0);
        _refund(token1, amount1Desired - used1);

        emit PositionOpened(tokenId, mintedLiquidity, used0, used1);
    }

    /// @notice Sweep accrued swap fees from the position to the owner.
    function collectFees() external onlyOwner returns (uint256 amount0, uint256 amount1) {
        uint256 tokenId = positionId;
        if (tokenId == 0) revert NoPosition();

        (amount0, amount1) = positionManager.collect(
            INonfungiblePositionManager.CollectParams({
                tokenId: tokenId,
                recipient: msg.sender,
                amount0Max: type(uint128).max,
                amount1Max: type(uint128).max
            })
        );

        emit FeesCollected(tokenId, amount0, amount1);
    }

    /// @notice Fully unwind: remove all liquidity, sweep principal + fees to owner, burn the NFT.
    function closePosition(uint256 amount0Min, uint256 amount1Min, uint256 deadline)
        external
        onlyOwner
        returns (uint256 amount0, uint256 amount1)
    {
        uint256 tokenId = positionId;
        if (tokenId == 0) revert NoPosition();

        positionManager.decreaseLiquidity(
            INonfungiblePositionManager.DecreaseLiquidityParams({
                tokenId: tokenId,
                liquidity: liquidity,
                amount0Min: amount0Min,
                amount1Min: amount1Min,
                deadline: deadline
            })
        );

        // collect() sweeps both the freed principal and any accrued fees.
        (amount0, amount1) = positionManager.collect(
            INonfungiblePositionManager.CollectParams({
                tokenId: tokenId,
                recipient: msg.sender,
                amount0Max: type(uint128).max,
                amount1Max: type(uint128).max
            })
        );

        positionManager.burn(tokenId);

        positionId = 0;
        liquidity = 0;

        emit PositionClosed(tokenId, amount0, amount1);
    }

    function _refund(IERC20 token, uint256 amount) private {
        if (amount > 0) token.safeTransfer(owner(), amount);
    }

    /// @dev Accept the position NFT minted to this vault.
    function onERC721Received(address, address, uint256, bytes calldata) external pure override returns (bytes4) {
        return IERC721Receiver.onERC721Received.selector;
    }
}
