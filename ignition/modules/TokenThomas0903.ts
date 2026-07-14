import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("TokenThomas0903Module", (m) => {
  const name = m.getParameter("name", "Thomas Capped Token");
  const symbol = m.getParameter("symbol", "TCT");
  const initialSupply = m.getParameter(
    "initialSupply",
    1_000_000n * 10n ** 18n
  );
  const cap = m.getParameter("cap", 10_000_000n * 10n ** 18n);
  const owner = m.getParameter("owner", m.getAccount(0));

  const token = m.contract("TokenThomas0903", [
    name,
    symbol,
    initialSupply,
    cap,
    owner,
  ]);

  return { token };
});
