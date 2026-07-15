import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

// Circle-issued USDC on Ethereum Sepolia (6 decimals).
const CIRCLE_SEPOLIA_USDC = "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238";

export default buildModule("UsdcEscrowSejmasijaricModule", (m) => {
  const usdc = m.getParameter("usdc", CIRCLE_SEPOLIA_USDC);
  const escrow = m.contract("UsdcEscrow_sejmasijaric", [usdc]);

  return { escrow };
});
