import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

/**
 * Deploys the standalone whitelist RuleEngine (KYC gate) for CMTAT v3.
 * `owner` (issuer) manages the whitelist; defaults to the deployer.
 */
export default buildModule("RuleEngineMarmayerModule", (m) => {
  const owner = m.getParameter("owner", m.getAccount(0));

  const ruleEngine = m.contract("RuleEngine_marmayer", [owner]);

  return { ruleEngine };
});
