import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("Token_sejmasijaricModule", (m) => {
  const name = m.getParameter("name", "Loyalty Token");
  const symbol = m.getParameter("symbol", "LOY");
  const initialSupply = m.getParameter("initialSupply", 1_000_000n * 10n ** 18n);
  const owner = m.getParameter("owner", m.getAccount(0));

  const token = m.contract("Token_sejmasijaric", [name, symbol, initialSupply, owner]);

  return { token };
});
