import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("TokenLopezpalaciosModule", (m) => {
  const name = m.getParameter("name", "Capped Token");
  const symbol = m.getParameter("symbol", "CAPT");
  const cap = m.getParameter("cap", 1_000_000n * 10n ** 18n);
  const initialSupply = m.getParameter("initialSupply", 100_000n * 10n ** 18n);
  const owner = m.getParameter("owner", m.getAccount(0));

  const token = m.contract("Token_lopezpalacios", [
    name,
    symbol,
    cap,
    initialSupply,
    owner,
  ]);

  return { token };
});
