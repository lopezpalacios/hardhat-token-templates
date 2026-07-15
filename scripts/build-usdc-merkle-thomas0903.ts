import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  buildMerkleArtifact,
  type ClaimInput,
} from "./merkle-usdc-thomas0903";

const inputPath = resolve(
  process.argv[2] ?? "scripts/data/usdc-claims-thomas0903.json"
);
const outputPath = resolve(
  process.argv[3] ?? "scripts/data/usdc-claims-thomas0903.proofs.json"
);

const entries = JSON.parse(readFileSync(inputPath, "utf8")) as ClaimInput[];
const artifact = buildMerkleArtifact(entries);
writeFileSync(outputPath, `${JSON.stringify(artifact, null, 2)}\n`);

console.log(`Wrote ${artifact.claims.length} claims to ${outputPath}`);
console.log(`Merkle root: ${artifact.root}`);
console.log(`Total allocation: ${artifact.totalAllocation} base units`);
