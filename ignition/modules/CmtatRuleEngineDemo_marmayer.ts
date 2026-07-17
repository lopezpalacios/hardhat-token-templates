import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";
import RuleEngineMarmayerModule from "./RuleEngine_marmayer";

const ZERO = "0x0000000000000000000000000000000000000000";
const ZERO_HASH =
  "0x0000000000000000000000000000000000000000000000000000000000000000";

/**
 * End-to-end demo for the CMTAT RuleEngine (KYC/whitelist gate).
 *
 * Deploys:
 *   1. A THROWAWAY standalone CMTAT (mirrors CMTATStandalone.ts constructor
 *      shape; decimals = 0 per CMTAT Swiss-law spec, engines default off) so we
 *      never touch the shared live token.
 *   2. The whitelist RuleEngine (via RuleEngine_marmayer module).
 *
 * Then wires the engine into the token with `setRuleEngine(engine)`
 * (requires DEFAULT_ADMIN_ROLE, which the `admin` holds).
 *
 * After this module runs, every transfer/mint/burn on the token is gated by the
 * whitelist. Whitelist the addresses you intend to use before moving tokens.
 */
export default buildModule("CmtatRuleEngineDemoMarmayerModule", (m) => {
  const admin = m.getParameter("admin", m.getAccount(0));
  const forwarder = m.getParameter("forwarder", ZERO);
  const name = m.getParameter("name", "Marmayer Demo Security Token");
  const symbol = m.getParameter("symbol", "MDST");

  // 1. Throwaway CMTAT (ruleEngine starts disabled = address(0)).
  const cmtat = m.contract("CMTATStandalone", [
    forwarder,
    admin,
    { name, symbol, decimalsIrrevocable: 0 },
    {
      tokenId: "",
      terms: { name: "", uri: "", documentHash: ZERO_HASH },
      information: "",
    },
    { ruleEngine: ZERO, snapshotEngine: ZERO, documentEngine: ZERO },
  ]);

  // 2. Whitelist RuleEngine (issuer = admin).
  const { ruleEngine } = m.useModule(RuleEngineMarmayerModule);

  // 3. Wire the engine into the token.
  m.call(cmtat, "setRuleEngine", [ruleEngine]);

  return { cmtat, ruleEngine };
});
