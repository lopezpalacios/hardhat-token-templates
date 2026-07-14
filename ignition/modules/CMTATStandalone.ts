import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const ZERO = "0x0000000000000000000000000000000000000000";
const ZERO_HASH =
  "0x0000000000000000000000000000000000000000000000000000000000000000";

/**
 * CMTAT v3.0.0 standalone (no proxy) deployment.
 * Engines (ruleEngine / snapshotEngine / documentEngine) default to
 * address(0) = disabled; set them post-deploy or via parameters.
 * decimals = 0 per CMTAT spec for Swiss-law compliance.
 */
export default buildModule("CMTATStandaloneModule", (m) => {
  const forwarder = m.getParameter("forwarder", ZERO);
  const admin = m.getParameter("admin", m.getAccount(0));
  const name = m.getParameter("name", "CMTA Token");
  const symbol = m.getParameter("symbol", "CMTAT");
  const tokenId = m.getParameter("tokenId", "");
  const termsName = m.getParameter("termsName", "");
  const termsURI = m.getParameter("termsURI", "");
  const information = m.getParameter("information", "");

  const cmtat = m.contract("CMTATStandalone", [
    forwarder,
    admin,
    { name, symbol, decimalsIrrevocable: 0 },
    {
      tokenId,
      terms: { name: termsName, uri: termsURI, documentHash: ZERO_HASH },
      information,
    },
    { ruleEngine: ZERO, snapshotEngine: ZERO, documentEngine: ZERO },
  ]);

  return { cmtat };
});
