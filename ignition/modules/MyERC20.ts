import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("MyERC20Module", (m) => {
  const name = m.getParameter("name", "My Token");
  const symbol = m.getParameter("symbol", "MTK");
  const initialSupply = m.getParameter("initialSupply", 1_000_000n * 10n ** 18n);
  const owner = m.getParameter("owner", m.getAccount(0));

  const token = m.contract("MyERC20", [name, symbol, initialSupply, owner]);

  return { token };
});
