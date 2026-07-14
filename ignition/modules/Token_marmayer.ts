import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("Token_marmayerModule", (m) => {
  const name = m.getParameter("name", "Casino Token");
  const symbol = m.getParameter("symbol", "CASINO");
  const initialSupply = m.getParameter("initialSupply", 1_000_000n * 10n ** 18n);
  const owner = m.getParameter("owner", m.getAccount(0));

  const token = m.contract("Token_marmayer", [name, symbol, initialSupply, owner]);

  return { token };
});
