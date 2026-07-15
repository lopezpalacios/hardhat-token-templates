import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

// Aave v3 Sepolia (verified on-chain 2026-07-15)
const AAVE_POOL = "0x6Ae43d3271ff6888e7Fc43Fd7321a503ff738951";
const AAVE_USDC = "0x94a9D9AC8a22534E3FaCa9F4e7F2E2cf85d5E4C8";

export default buildModule("AaveVaultLopezpalaciosModule", (m) => {
  const pool = m.getParameter("pool", AAVE_POOL);
  const usdc = m.getParameter("usdc", AAVE_USDC);
  const owner = m.getParameter("owner", m.getAccount(0));

  const vault = m.contract("AaveVault_lopezpalacios", [pool, usdc, owner]);

  return { vault };
});
