import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

// Uniswap v3 Sepolia (confirmed against docs.uniswap.org deployments, 2026-07-16).
const NONFUNGIBLE_POSITION_MANAGER = "0x1238536071E1c677A632429e3655c799b22cDA52";
// Canonical token ordering for the CASINO/USDC pair (token0 < token1 by address):
//   token0 = Sepolia USDC (6 decimals)
//   token1 = marmayer CASINO (18 decimals)
const USDC = "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238";
const CASINO = "0x98aba14E18115B75F9FE23A00B26A2166a89810A";
const FEE = 3000; // 0.30% tier, tick spacing 60

export default buildModule("CasinoLpVaultMarmayerModule", (m) => {
  const positionManager = m.getParameter("positionManager", NONFUNGIBLE_POSITION_MANAGER);
  const token0 = m.getParameter("token0", USDC);
  const token1 = m.getParameter("token1", CASINO);
  const fee = m.getParameter("fee", FEE);
  const owner = m.getParameter("owner", m.getAccount(0));

  const vault = m.contract("CasinoLpVault_marmayer", [positionManager, token0, token1, fee, owner]);

  return { vault };
});
