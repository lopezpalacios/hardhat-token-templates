import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("UsdcMerkleAirdropThomas0903Module", (m) => {
  const token = m.getParameter(
    "token",
    "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238"
  );
  const merkleRoot = m.getParameter(
    "merkleRoot",
    "0x51c2cc12e77a397f6091eae3f69f9ed5c5831959a0504cc2299fdae1ed138568"
  );
  const totalAllocation = m.getParameter("totalAllocation", 2_000_000n);

  const airdrop = m.contract("UsdcMerkleAirdrop", [
    token,
    merkleRoot,
    totalAllocation,
  ]);

  return { airdrop };
});
