import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("MyNFTModule", (m) => {
  const name = m.getParameter("name", "My NFT");
  const symbol = m.getParameter("symbol", "MNFT");
  const baseURI = m.getParameter("baseURI", "ipfs://REPLACE_ME/");
  const owner = m.getParameter("owner", m.getAccount(0));

  const nft = m.contract("MyNFT", [name, symbol, baseURI, owner]);

  return { nft };
});
