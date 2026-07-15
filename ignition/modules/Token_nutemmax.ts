import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("TokenNutemmaxModule", (m) => {
  const name = m.getParameter("name", "Nutemmax Fee Token");
  const symbol = m.getParameter("symbol", "NMAX");
  const initialSupply = m.getParameter(
    "initialSupply",
    100_000n * 10n ** 18n
  );
  const owner = m.getParameter("owner", m.getAccount(0));
  const treasury = m.getParameter("treasury", m.getAccount(0));
  const feeBps = m.getParameter("feeBps", 100);

  const token = m.contract("Token_nutemmax", [
    name,
    symbol,
    initialSupply,
    owner,
    treasury,
    feeBps,
  ]);

  return { token };
});
