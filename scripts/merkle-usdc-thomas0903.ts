import {
  AbiCoder,
  concat,
  formatUnits,
  getAddress,
  keccak256,
  parseUnits,
} from "ethers";

export const USDC_DECIMALS = 6;
export const OFFICIAL_SEPOLIA_USDC =
  "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238";

export type ClaimInput = {
  account: string;
  /** Human-readable USDC amount, for example "1" or "0.25". */
  amount: string;
};

export type ClaimArtifact = {
  index: number;
  account: string;
  amount: string;
  amountUsdc: string;
  proof: string[];
};

export type MerkleArtifact = {
  token: string;
  decimals: number;
  root: string;
  totalAllocation: string;
  claims: ClaimArtifact[];
};

const abiCoder = AbiCoder.defaultAbiCoder();

export function leafHash(index: number, account: string, amount: bigint): string {
  const encoded = abiCoder.encode(
    ["uint256", "address", "uint256"],
    [index, getAddress(account), amount]
  );
  return keccak256(keccak256(encoded));
}

function hashPair(first: string, second: string): string {
  const [left, right] = first.toLowerCase() <= second.toLowerCase()
    ? [first, second]
    : [second, first];
  return keccak256(concat([left, right]));
}

/**
 * Build a sorted-pair Merkle tree. If a level has an odd node, that node is
 * promoted unchanged to the next level. Proofs therefore contain only actual
 * siblings and work for any number of recipients.
 */
export function buildMerkleArtifact(
  entries: ClaimInput[],
  token = OFFICIAL_SEPOLIA_USDC
): MerkleArtifact {
  if (entries.length === 0) throw new Error("claim list must not be empty");

  const seen = new Set<string>();
  const claims = entries.map((entry, index) => {
    const account = getAddress(entry.account);
    if (seen.has(account.toLowerCase())) {
      throw new Error(`duplicate recipient: ${account}`);
    }
    seen.add(account.toLowerCase());

    const amount = parseUnits(entry.amount, USDC_DECIMALS);
    if (amount <= 0n) throw new Error(`amount must be positive at index ${index}`);
    return {
      index,
      account,
      amount,
      amountUsdc: formatUnits(amount, USDC_DECIMALS),
    };
  });

  const leaves = claims.map((claim) =>
    leafHash(claim.index, claim.account, claim.amount)
  );
  const proofs = claims.map(() => [] as string[]);
  let level = leaves;
  let positions = claims.map((_, index) => index);

  while (level.length > 1) {
    positions = positions.map((position, claimIndex) => {
      const sibling = position % 2 === 0 ? position + 1 : position - 1;
      if (sibling < level.length) proofs[claimIndex].push(level[sibling]);
      return Math.floor(position / 2);
    });

    const nextLevel: string[] = [];
    for (let index = 0; index < level.length; index += 2) {
      nextLevel.push(
        index + 1 < level.length
          ? hashPair(level[index], level[index + 1])
          : level[index]
      );
    }
    level = nextLevel;
  }

  const totalAllocation = claims.reduce(
    (total, claim) => total + claim.amount,
    0n
  );

  return {
    token: getAddress(token),
    decimals: USDC_DECIMALS,
    root: level[0],
    totalAllocation: totalAllocation.toString(),
    claims: claims.map((claim, index) => ({
      index: claim.index,
      account: claim.account,
      amount: claim.amount.toString(),
      amountUsdc: claim.amountUsdc,
      proof: proofs[index],
    })),
  };
}
