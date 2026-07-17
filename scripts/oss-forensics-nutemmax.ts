import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { ethers } from "ethers";

const RPC =
  process.env.SEPOLIA_RPC_URL || "https://sepolia.drpc.org";
const OUT_DIR = "evidence/nutemmax";
const TRANSFER_TOPIC = ethers.id("Transfer(address,address,uint256)");
const FROM_BLOCK = Number(process.env.FORENSICS_FROM_BLOCK || 11270000);
const TO_BLOCK = Number(process.env.FORENSICS_TO_BLOCK || 11278050);
const OFAC_SDN_XML =
  process.env.OFAC_SDN_XML_URL || "https://www.treasury.gov/ofac/downloads/sdn.xml";
const OFAC_SOURCE_URL = "https://ofac.treasury.gov/sanctions-list-service";
const OFAC_FAQ_URL = "https://ofac.treasury.gov/faqs/topic/1626";

type NodeKind = "wallet" | "contract" | "system" | "unknown";
type LabelSource = "local_repo" | "readme" | "contract_list" | "ofac_sdn" | "unlabeled";
type Cluster =
  | "demo-wallets"
  | "demo-contracts"
  | "protocol-contracts"
  | "unlabeled-counterparties"
  | "sanctions";

type AnalystAnnotation = {
  type: "mint_source" | "burn_sink" | "high_degree_counterparty" | "multi_asset_counterparty";
  note: string;
};

type RiskAnnotation = {
  address: string;
  level: "critical" | "high" | "medium";
  type: "ofac_exact_match" | "ofac_1hop_exposure" | "ofac_2hop_exposure";
  source: "OFAC SDN";
  matchType: "exact_digital_currency_address" | "exposure_path";
  listedAddress: string;
  name: string;
  programs: string[];
  sourceUrl: string;
  hopCount: 0 | 1 | 2;
  path: string[];
};

type Label = {
  name: string;
  kind: NodeKind;
  source?: LabelSource;
  cluster?: Cluster;
};

type Edge = {
  tx: string;
  block: number;
  timestamp: string;
  from: string;
  to: string;
  asset: string;
  amount: string;
  action: string;
};

type NodeMetrics = {
  degree: number;
  inTransfers: number;
  outTransfers: number;
  assetsTouched: string[];
  firstSeenBlock: number | null;
  lastSeenBlock: number | null;
};

type Summary = {
  generatedAt: string;
  rpc: string;
  chain: string;
  blockRange: { from: number; to: number };
  targetWallets: string[];
  tokenContracts: string[];
  tokenInfo: Record<string, { symbol: string; decimals: number; nft?: true }>;
  discoveredTransactions: number;
  riskAnnotations: RiskAnnotation[];
  analystAnnotations: ({ address: string } & AnalystAnnotation)[];
  clusterSummary: Record<string, number>;
  sanctionsSummary: {
    exactMatches: number;
    oneHopExposures: number;
    twoHopExposures: number;
    screenedAddresses: number;
    ofacEthIdentifiers: number;
    source: "OFAC SDN";
    sourceUrl: string;
    faqUrl: string;
  };
  nodes: ({ address: string; riskAnnotations?: RiskAnnotation[]; analystAnnotations?: AnalystAnnotation[]; metrics: NodeMetrics } & Required<Label>)[];
  edges: Edge[];
};

const labels = new Map<string, Label>();
const tokenMeta = new Map<string, { symbol: string; decimals: number; nft?: true }>();

function remember(address: string, label: Label) {
  labels.set(ethers.getAddress(address), label);
}

function token(address: string, symbol: string, decimals: number, nft = false) {
  tokenMeta.set(ethers.getAddress(address), { symbol, decimals, nft: nft || undefined });
}

remember(ethers.ZeroAddress, {
  name: "Zero address",
  kind: "system",
});
remember("0x664644392ecd16D81c8af69D548c7870D4436930", {
  name: "lopezpalacios",
  kind: "wallet",
});
remember("0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36", {
  name: "thomas0903",
  kind: "wallet",
});
remember("0xcBED6E8a9971baF761992cCC25f664875C1Ead52", {
  name: "marmayer",
  kind: "wallet",
});
remember("0x092E95E1c987fF29129Aa2De9AC086447147Ecd3", {
  name: "sejmasijaric",
  kind: "wallet",
});
remember("0x7d5A0cABCcF994edB1B55fA1f156E67e8A34D094", {
  name: "nutemmax",
  kind: "wallet",
});
remember("0x8c7640fc5AdfFd57D4d24523A3566914444Af473", {
  name: "thomas0903 MetaMask",
  kind: "wallet",
});

remember("0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58", {
  name: "MyERC20",
  kind: "contract",
});
remember("0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E", {
  name: "MyNFT",
  kind: "contract",
});
remember("0xb7B7ACFEb7c485143AC289315C8c7D441AF97201", {
  name: "CMTATStandalone",
  kind: "contract",
});
remember("0xd578cF6c41D46FE13B7AFBEAd8640B35ff4c5632", {
  name: "Token_nutemmax",
  kind: "contract",
});
remember("0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238", {
  name: "Circle USDC",
  kind: "contract",
});
remember("0x251Ffd6B7BB23604480750Fa13c5e57BA4de3EbE", {
  name: "UsdcMerkleAirdrop",
  kind: "contract",
});
remember("0x57ed466a6e778e878628FcA525B0fC26F70820bb", {
  name: "UsdcMerkleAirdrop",
  kind: "contract",
});
remember("0x8E1c55D149Ff28E42Eb83Db5754279023fC6d7A8", {
  name: "AaveVault_lopezpalacios",
  kind: "contract",
});
remember("0x9A5e5F24621B89Ba0950F95C932A560b47dc2632", {
  name: "UsdcEscrow_sejmasijaric",
  kind: "contract",
});
remember("0x6Ae43d3271ff6888e7Fc43Fd7321a503ff738951", {
  name: "Aave v3 Pool",
  kind: "contract",
});
remember("0xC959483DBa39aa9E78757139af0e9a2EDEb3f42D", {
  name: "Aave faucet",
  kind: "contract",
});
remember("0xf8Fb3713D459D7C1018BD0A49D19b4C44290EBE5", {
  name: "LINK",
  kind: "contract",
});
remember("0x94a9D9AC8a22534E3FaCa9F4e7F2E2cf85d5E4C8", {
  name: "Aave USDC",
  kind: "contract",
});
remember("0x16dA4541aD1807f4443d92D26044C1147406EB80", {
  name: "aEthUSDC",
  kind: "contract",
});
remember("0x36B5dE936eF1710E1d22EabE5231b28581a92ECc", {
  name: "variableDebtUSDC",
  kind: "contract",
});

token("0xbeB863d49B466B8CBfDDcFF4Fc77148f8a3efE58", "MTK", 18);
token("0x4c663d83D31aD0A15df44cDDC94a5cdfaFedB99E", "MNFT", 0, true);
token("0xb7B7ACFEb7c485143AC289315C8c7D441AF97201", "CMTAT", 0);
token("0xd578cF6c41D46FE13B7AFBEAd8640B35ff4c5632", "NMAX", 18);
token("0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238", "USDC", 6);
token("0xf8Fb3713D459D7C1018BD0A49D19b4C44290EBE5", "LINK", 18);
token("0x3FfAf50D4F4E96eB78f2407c090b72e86eCaed24", "aEthLINK", 18);
token("0x94a9D9AC8a22534E3FaCa9F4e7F2E2cf85d5E4C8", "AaveUSDC", 6);
token("0x16dA4541aD1807f4443d92D26044C1147406EB80", "aEthUSDC", 6);
token("0x36B5dE936eF1710E1d22EabE5231b28581a92ECc", "variableDebtUSDC", 6);

const targetWallets = [
  "0x664644392ecd16D81c8af69D548c7870D4436930",
  "0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36",
  "0xcBED6E8a9971baF761992cCC25f664875C1Ead52",
  "0x092E95E1c987fF29129Aa2De9AC086447147Ecd3",
  "0x7d5A0cABCcF994edB1B55fA1f156E67e8A34D094",
].map(ethers.getAddress);

const tokenContracts = [...tokenMeta.keys()];

function addressFromTopic(topic: string) {
  return ethers.getAddress(`0x${topic.slice(26)}`);
}

function addressTopic(address: string) {
  return ethers.zeroPadValue(ethers.getAddress(address), 32);
}

function knownOrUnknown(address: string): Label {
  const checksummed = ethers.getAddress(address);
  return (
    labels.get(checksummed) || {
      name: checksummed,
      kind: "unknown",
      source: "unlabeled",
      cluster: "unlabeled-counterparties",
    }
  );
}

function classifyLabel(address: string, label: Label, directOfacMatches: Map<string, RiskAnnotation>): Required<Label> {
  if (directOfacMatches.has(address.toLowerCase())) {
    return { ...label, source: "ofac_sdn", cluster: "sanctions" };
  }
  if (targetWallets.includes(address)) {
    return { ...label, source: label.source || "readme", cluster: label.cluster || "demo-wallets" };
  }
  if (address === ethers.ZeroAddress) {
    return { ...label, source: label.source || "local_repo", cluster: label.cluster || "protocol-contracts" };
  }
  if (tokenContracts.includes(address) || ["MyERC20", "MyNFT", "CMTATStandalone", "Token_nutemmax", "UsdcMerkleAirdrop", "UsdcEscrow_sejmasijaric"].includes(label.name)) {
    return { ...label, source: label.source || "contract_list", cluster: label.cluster || "demo-contracts" };
  }
  if (label.kind === "contract") {
    return { ...label, source: label.source || "contract_list", cluster: label.cluster || "protocol-contracts" };
  }
  if (label.kind === "wallet" && label.name !== address) {
    return { ...label, source: label.source || "readme", cluster: label.cluster || "demo-wallets" };
  }
  return { ...label, source: label.source || "unlabeled", cluster: label.cluster || "unlabeled-counterparties" };
}

function formatAmount(value: bigint, meta: { symbol: string; decimals: number; nft?: true }) {
  if (meta.nft) {
    return `#${value.toString()}`;
  }
  if (meta.decimals === 0) {
    return value.toString();
  }
  return ethers.formatUnits(value, meta.decimals);
}

function parseTransfer(log: ethers.Log) {
  if (log.topics[0] !== TRANSFER_TOPIC || log.topics.length < 3) {
    return undefined;
  }

  const contract = ethers.getAddress(log.address);
  const meta = tokenMeta.get(contract) || { symbol: contract.slice(0, 8), decimals: 0 };
  const from = addressFromTopic(log.topics[1]);
  const to = addressFromTopic(log.topics[2]);
  const value = meta.nft && log.topics[3] ? BigInt(log.topics[3]) : BigInt(log.data);

  return { from, to, asset: meta.symbol, amount: formatAmount(value, meta) };
}

function addNode(nodes: Map<string, Label>, address: string) {
  nodes.set(ethers.getAddress(address), knownOrUnknown(address));
}

function shortAddress(address: string) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function displayName(address: string, label: Label) {
  return label.name === address ? shortAddress(address) : label.name;
}

function describeTransfer(transfer: ReturnType<typeof parseTransfer>) {
  assert(transfer, "missing transfer");
  const from = knownOrUnknown(transfer.from).name;
  const to = knownOrUnknown(transfer.to).name;
  if (transfer.from === ethers.ZeroAddress) return `mint ${transfer.asset} to ${to}`;
  if (transfer.to === ethers.ZeroAddress) return `burn ${transfer.asset} from ${from}`;
  return `${from} transfers ${transfer.asset} to ${to}`;
}

async function discoverTransactions(provider: ethers.Provider) {
  const targetTopics = targetWallets.map(addressTopic);
  const seenLogs = new Set<string>();
  const txHashes = new Set<string>();

  for (const address of tokenContracts) {
    const filters = [
      { address, fromBlock: FROM_BLOCK, toBlock: TO_BLOCK, topics: [TRANSFER_TOPIC, targetTopics] },
      { address, fromBlock: FROM_BLOCK, toBlock: TO_BLOCK, topics: [TRANSFER_TOPIC, null, targetTopics] },
    ];

    for (const filter of filters) {
      const logs = await provider.getLogs(filter);
      for (const log of logs) {
        const key = `${log.transactionHash}:${log.index}`;
        if (seenLogs.has(key)) continue;
        seenLogs.add(key);
        txHashes.add(log.transactionHash);
      }
    }
  }

  return [...txHashes];
}

function hexBlock(block: number) {
  return `0x${block.toString(16)}`;
}

async function discoverNativeTransactions(provider: ethers.JsonRpcProvider, blockNumbers: number[]) {
  const txHashes = new Set<string>();
  const targets = new Set(targetWallets.map((address) => address.toLowerCase()));

  for (const blockNumber of [...new Set(blockNumbers)].sort((a, b) => a - b)) {
    const block = await provider.send("eth_getBlockByNumber", [hexBlock(blockNumber), true]);
    for (const tx of block?.transactions || []) {
      if (BigInt(tx.value || 0) === 0n) continue;
      const from = tx.from?.toLowerCase();
      const to = tx.to?.toLowerCase();
      if (targets.has(from) || targets.has(to)) txHashes.add(tx.hash);
    }
  }

  return [...txHashes];
}

function nodeMetrics(addresses: string[], edges: Edge[]) {
  const metrics = new Map<string, NodeMetrics>();
  const neighbors = new Map<string, Set<string>>();
  const assets = new Map<string, Set<string>>();
  for (const address of addresses) {
    metrics.set(address, {
      degree: 0,
      inTransfers: 0,
      outTransfers: 0,
      assetsTouched: [],
      firstSeenBlock: null,
      lastSeenBlock: null,
    });
    neighbors.set(address, new Set());
    assets.set(address, new Set());
  }

  for (const edge of edges) {
    for (const address of [edge.from, edge.to]) {
      const metric = metrics.get(address);
      if (!metric) continue;
      metric.firstSeenBlock = metric.firstSeenBlock === null ? edge.block : Math.min(metric.firstSeenBlock, edge.block);
      metric.lastSeenBlock = metric.lastSeenBlock === null ? edge.block : Math.max(metric.lastSeenBlock, edge.block);
      assets.get(address)!.add(edge.asset);
    }
    metrics.get(edge.from)!.outTransfers += 1;
    metrics.get(edge.to)!.inTransfers += 1;
    neighbors.get(edge.from)?.add(edge.to);
    neighbors.get(edge.to)?.add(edge.from);
  }

  for (const [address, metric] of metrics) {
    metric.degree = neighbors.get(address)?.size || 0;
    metric.assetsTouched = [...(assets.get(address) || [])].sort();
  }
  return metrics;
}

function analystAnnotations(nodes: ({ address: string; metrics: NodeMetrics } & Required<Label>)[], edges: Edge[]) {
  const annotations: ({ address: string } & AnalystAnnotation)[] = [];
  const maxDegree = Math.max(...nodes.map((node) => node.metrics.degree), 0);
  const highDegreeThreshold = Math.max(4, Math.ceil(maxDegree * 0.75));
  const hasMint = new Set(edges.filter((edge) => edge.from === ethers.ZeroAddress).map((edge) => edge.to));
  const hasBurn = new Set(edges.filter((edge) => edge.to === ethers.ZeroAddress).map((edge) => edge.from));

  for (const node of nodes) {
    if (hasMint.has(node.address)) {
      annotations.push({ address: node.address, type: "mint_source", note: "Received assets from the zero address in this graph." });
    }
    if (hasBurn.has(node.address)) {
      annotations.push({ address: node.address, type: "burn_sink", note: "Sent assets to the zero address in this graph." });
    }
    if (node.kind !== "system" && node.metrics.degree >= highDegreeThreshold && node.metrics.degree > 0) {
      annotations.push({ address: node.address, type: "high_degree_counterparty", note: `Connected to ${node.metrics.degree} graph counterparties.` });
    }
    if (node.kind !== "system" && node.metrics.assetsTouched.length >= 3) {
      annotations.push({ address: node.address, type: "multi_asset_counterparty", note: `Touched ${node.metrics.assetsTouched.length} assets in this graph.` });
    }
  }

  return annotations;
}

function clusterCounts(nodes: ({ cluster: Cluster })[]) {
  return nodes.reduce<Record<string, number>>((counts, node) => {
    counts[node.cluster] = (counts[node.cluster] || 0) + 1;
    return counts;
  }, {});
}

function ethereumEtlExport(summary: Summary) {
  return {
    metadata: {
      generatedAt: summary.generatedAt,
      chain: summary.chain,
      blockRange: summary.blockRange,
      method: "custom ethers indexer with Ethereum-ETL-style normalized output",
    },
    transactions: [...new Map(summary.edges.map((edge) => [edge.tx, {
      hash: edge.tx,
      block_number: edge.block,
      block_timestamp: edge.timestamp,
    }])).values()],
    token_transfers: summary.edges
      .filter((edge) => edge.asset !== "ETH" && edge.asset !== "CALL")
      .map((edge) => ({
        transaction_hash: edge.tx,
        block_number: edge.block,
        block_timestamp: edge.timestamp,
        from_address: edge.from,
        to_address: edge.to,
        token_symbol: edge.asset,
        value_display: edge.amount,
      })),
    native_transfers: summary.edges
      .filter((edge) => edge.asset === "ETH")
      .map((edge) => ({
        transaction_hash: edge.tx,
        block_number: edge.block,
        block_timestamp: edge.timestamp,
        from_address: edge.from,
        to_address: edge.to,
        value_eth: edge.amount,
      })),
    nodes: summary.nodes.map((node) => ({
      address: node.address,
      label: node.name,
      kind: node.kind,
      cluster: node.cluster,
      label_source: node.source,
      degree: node.metrics.degree,
    })),
    edges: summary.edges,
    labels: summary.nodes.map((node) => ({
      address: node.address,
      label: node.name,
      source: node.source,
      cluster: node.cluster,
    })),
    risk_annotations: summary.riskAnnotations,
    analyst_annotations: summary.analystAnnotations,
  };
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripXml(value: string) {
  return value
    .replace(/<!\[CDATA\[(.*?)\]\]>/gs, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function xmlValue(xml: string, tag: string) {
  const match = xml.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`));
  return match ? stripXml(match[1]) : "";
}

async function ofacEthAnnotations(addresses: string[]) {
  const response = await fetch(OFAC_SDN_XML);
  if (!response.ok) throw new Error(`OFAC SDN download failed: ${response.status}`);
  const xml = await response.text();
  const wanted = new Set(addresses.map((address) => address.toLowerCase()));
  const annotations = new Map<string, RiskAnnotation>();
  const ofacEthIdentifiers = new Set<string>();

  for (const entryMatch of xml.matchAll(/<sdnEntry>[\s\S]*?<\/sdnEntry>/g)) {
    const entry = entryMatch[0];
    const name = [xmlValue(entry, "firstName"), xmlValue(entry, "lastName")]
      .filter(Boolean)
      .join(" ") || xmlValue(entry, "title") || "OFAC SDN entry";
    const programs = [...entry.matchAll(/<program>([\s\S]*?)<\/program>/g)].map((match) =>
      stripXml(match[1]),
    );

    for (const idMatch of entry.matchAll(/<id>[\s\S]*?<\/id>/g)) {
      const id = idMatch[0];
      if (xmlValue(id, "idType") !== "Digital Currency Address - ETH") continue;
      const listedAddress = xmlValue(id, "idNumber");
      if (!ethers.isAddress(listedAddress)) continue;
      const checksummed = ethers.getAddress(listedAddress);
      ofacEthIdentifiers.add(checksummed.toLowerCase());
      if (!wanted.has(checksummed.toLowerCase())) continue;
      annotations.set(checksummed.toLowerCase(), {
        address: checksummed,
        level: "critical",
        type: "ofac_exact_match",
        source: "OFAC SDN",
        matchType: "exact_digital_currency_address",
        listedAddress: checksummed,
        name,
        programs,
        sourceUrl: OFAC_SOURCE_URL,
        hopCount: 0,
        path: [checksummed],
      });
    }
  }

  return { annotations, ofacEthIdentifiers: ofacEthIdentifiers.size };
}

function sanctionsExposureAnnotations(
  addresses: string[],
  edges: Edge[],
  directMatches: Map<string, RiskAnnotation>,
) {
  const graphAddresses = new Map(addresses.map((address) => [address.toLowerCase(), address]));
  const neighbors = new Map<string, Set<string>>();
  const annotations = new Map(directMatches);

  for (const address of addresses) neighbors.set(address.toLowerCase(), new Set());
  for (const edge of edges) {
    const from = edge.from.toLowerCase();
    const to = edge.to.toLowerCase();
    if (!neighbors.has(from) || !neighbors.has(to)) continue;
    neighbors.get(from)!.add(to);
    neighbors.get(to)!.add(from);
  }

  for (const direct of directMatches.values()) {
    const start = direct.address.toLowerCase();
    const queue = [{ address: start, path: [start] }];
    const seen = new Set([start]);

    for (let index = 0; index < queue.length; index += 1) {
      const current = queue[index];
      const hopCount = current.path.length - 1;
      if (hopCount >= 2) continue;
      for (const next of neighbors.get(current.address) || []) {
        if (seen.has(next)) continue;
        seen.add(next);
        const path = [...current.path, next];
        const nextHopCount = (path.length - 1) as 1 | 2;
        const existing = annotations.get(next);
        if (!existing || existing.hopCount > nextHopCount) {
          annotations.set(next, {
            address: graphAddresses.get(next)!,
            level: nextHopCount === 1 ? "high" : "medium",
            type: nextHopCount === 1 ? "ofac_1hop_exposure" : "ofac_2hop_exposure",
            source: "OFAC SDN",
            matchType: "exposure_path",
            listedAddress: direct.listedAddress,
            name: direct.name,
            programs: direct.programs,
            sourceUrl: direct.sourceUrl,
            hopCount: nextHopCount,
            path: path.map((address) => graphAddresses.get(address)!),
          });
        }
        queue.push({ address: next, path });
      }
    }
  }

  return annotations;
}

function shortenSegment(from: { x: number; y: number }, to: { x: number; y: number }, margin: number) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy) || 1;
  return {
    x1: from.x + (dx / length) * margin,
    y1: from.y + (dy / length) * margin,
    x2: to.x - (dx / length) * margin,
    y2: to.y - (dy / length) * margin,
  };
}

function clusterColor(label: Label) {
  if (label.cluster === "demo-wallets") return "#2563eb";
  if (label.cluster === "demo-contracts") return "#059669";
  if (label.cluster === "protocol-contracts") return "#7c3aed";
  if (label.cluster === "sanctions") return "#8a1f11";
  if (label.kind === "system") return "#64748b";
  return "#dc2626";
}

function svg(nodes: [string, Required<Label> & { riskAnnotations?: RiskAnnotation[] }][], edges: Edge[]) {
  const width = 1200;
  const height = 820;
  const cx = width / 2;
  const cy = height / 2;
  const radius = 310;
  const positions = new Map<string, { x: number; y: number }>();

  nodes.forEach(([address], index) => {
    const angle = (2 * Math.PI * index) / nodes.length - Math.PI / 2;
    positions.set(address, {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    });
  });

  const lines = edges
    .filter((edge) => positions.has(edge.from) && positions.has(edge.to))
    .map((edge) => {
      const from = positions.get(edge.from)!;
      const to = positions.get(edge.to)!;
      const line = shortenSegment(from, to, 28);
      return `<line x1="${line.x1}" y1="${line.y1}" x2="${line.x2}" y2="${line.y2}" stroke="#9aa4b2" stroke-width="1.5" marker-end="url(#arrow)"><title>${escapeXml(`${edge.amount} ${edge.asset} | ${edge.action}`)}</title></line>`;
    })
    .join("\n");

  const circles = nodes
    .map(([address, label]) => {
      const pos = positions.get(address)!;
      const fill = clusterColor(label);
      return `<g>
  <circle cx="${pos.x}" cy="${pos.y}" r="22" fill="${fill}"><title>${escapeXml(`${displayName(address, label)} | ${address}`)}</title></circle>
  ${(label.riskAnnotations || []).some((annotation) => annotation.hopCount === 0) ? `<text x="${pos.x}" y="${pos.y - 32}" text-anchor="middle" font-size="11" font-weight="700" fill="#8a1f11">OFAC</text>` : ""}
  ${(label.riskAnnotations || []).some((annotation) => annotation.hopCount === 1) && !(label.riskAnnotations || []).some((annotation) => annotation.hopCount === 0) ? `<text x="${pos.x}" y="${pos.y - 32}" text-anchor="middle" font-size="11" font-weight="700" fill="#8a1f11">1-hop</text>` : ""}
  <text x="${pos.x}" y="${pos.y + 39}" text-anchor="middle" font-size="13" fill="#111827">${escapeXml(displayName(address, label))}</text>
</g>`;
    })
    .join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
<defs>
  <marker id="arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M 0 0 L 10 5 L 0 10 z" fill="#9aa4b2"/>
  </marker>
</defs>
<rect width="100%" height="100%" fill="#f8fafc"/>
<text x="40" y="48" font-size="24" font-family="Arial, sans-serif" font-weight="700" fill="#0f172a">Nutemmax Sepolia Fund-Flow Graph</text>
<text x="40" y="78" font-size="14" font-family="Arial, sans-serif" fill="#475569">Blue = wallets, green = contracts, gray = zero address, red = other addresses.</text>
<g font-family="Arial, sans-serif">
${lines}
${circles}
</g>
</svg>
`;
}

function dashboard(summary: Summary) {
  const data = JSON.stringify(summary).replace(/</g, "\\u003c");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Nutemmax OSS Forensics Dashboard</title>
  <style>
    :root {
      color-scheme: light;
      --bg: #f6f7fb;
      --panel: #ffffff;
      --ink: #182033;
      --muted: #667085;
      --line: #d6dbe6;
      --strong: #1f6feb;
      --wallet: #1f6feb;
      --contract: #16865f;
      --system: #697386;
      --unknown: #c73e1d;
      --demo-wallets: #1f6feb;
      --demo-contracts: #16865f;
      --protocol-contracts: #7c3aed;
      --unlabeled-counterparties: #c73e1d;
      --sanctions: #8a1f11;
      --soft: #eef4ff;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--ink);
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    main {
      max-width: 1440px;
      margin: 0 auto;
      padding: 24px;
    }
    header {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 16px;
      align-items: end;
      margin-bottom: 16px;
    }
    h1, h2, p { margin: 0; }
    h1 { font-size: clamp(24px, 3vw, 38px); font-weight: 650; letter-spacing: 0; }
    h2 { font-size: 16px; font-weight: 650; }
    .subtitle { color: var(--muted); margin-top: 8px; max-width: 780px; }
    .grid {
      display: grid;
      grid-template-columns: 320px 1fr 360px;
      gap: 16px;
      align-items: start;
    }
    .panel {
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 8px;
      padding: 14px;
      box-shadow: 0 10px 24px rgba(24, 32, 51, 0.06);
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(5, minmax(110px, 1fr));
      gap: 10px;
      margin-bottom: 16px;
    }
    .stat {
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 8px;
      padding: 12px;
    }
    .stat strong { display: block; font-size: 24px; line-height: 1; margin-bottom: 5px; }
    .stat span { color: var(--muted); font-size: 13px; }
    .stat small {
      display: block;
      margin-top: 6px;
      color: var(--muted);
      font-size: 12px;
      line-height: 1.35;
      word-break: break-word;
    }
    label { display: block; color: var(--muted); font-size: 13px; margin-bottom: 6px; }
    input, select, button {
      width: 100%;
      border: 1px solid var(--line);
      border-radius: 7px;
      background: var(--panel);
      color: var(--ink);
      padding: 9px 10px;
      font: inherit;
    }
    button {
      cursor: pointer;
      background: var(--soft);
      border-color: #bdd3ff;
      color: #123c75;
      font-weight: 650;
    }
    button:hover { filter: brightness(0.98); }
    .controls {
      display: grid;
      gap: 12px;
    }
    .button-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .legend {
      display: grid;
      gap: 7px;
      margin-top: 12px;
      color: var(--muted);
      font-size: 13px;
    }
    .legend span { display: inline-flex; gap: 8px; align-items: center; }
    .dot { width: 10px; height: 10px; border-radius: 999px; display: inline-block; }
    .graph-wrap {
      position: relative;
      min-height: 650px;
      overflow: hidden;
    }
    svg { display: block; width: 100%; height: 650px; }
    .edge {
      stroke: #9aa4b2;
      stroke-width: 1.6;
      opacity: 0.28;
      marker-end: url(#arrow);
      transition: opacity 160ms ease, stroke-width 160ms ease;
    }
    .edge.active { opacity: 0.95; stroke-width: 3; stroke: var(--strong); marker-end: url(#arrow-active); }
    .edge.dim { opacity: 0.08; }
    .node circle {
      stroke: var(--panel);
      stroke-width: 3;
      transition: transform 160ms ease, opacity 160ms ease;
      transform-box: fill-box;
      transform-origin: center;
    }
    .node.active circle { transform: scale(1.22); stroke: var(--strong); }
    .node.dim { opacity: 0.22; }
    .node text {
      font-size: 12px;
      paint-order: stroke;
      stroke: var(--panel);
      stroke-width: 4px;
      stroke-linejoin: round;
      fill: var(--ink);
      pointer-events: none;
    }
    .node .risk-node {
      font-size: 10px;
      font-weight: 700;
      fill: #8a1f11;
      stroke: none;
    }
    .pulse {
      fill: var(--strong);
      opacity: 0;
      pointer-events: none;
    }
    .pulse.on { animation: travel 900ms ease-in-out; }
    @keyframes travel {
      0% { opacity: 0; r: 4; }
      20% { opacity: 1; r: 7; }
      100% { opacity: 0; r: 4; }
    }
    .details {
      min-height: 184px;
      display: grid;
      gap: 9px;
      align-content: start;
      min-width: 0;
    }
    .details h2 { font-size: 16px; }
    .details code {
      display: block;
      word-break: break-all;
      overflow-wrap: anywhere;
      color: var(--muted);
      font-size: 12px;
    }
    .details p,
    .details a {
      overflow-wrap: anywhere;
      word-break: break-word;
    }
    .pill {
      display: inline-flex;
      align-items: center;
      width: fit-content;
      border: 1px solid var(--line);
      border-radius: 999px;
      padding: 4px 8px;
      font-size: 12px;
      color: var(--muted);
      background: var(--panel);
    }
    .pill.risk {
      border-color: #e19a89;
      color: #8a1f11;
      background: #fff1ed;
      font-weight: 700;
    }
    .pill.exposure {
      border-color: #f1bd6c;
      color: #744200;
      background: #fff7e8;
      font-weight: 700;
    }
    .timeline {
      display: grid;
      gap: 8px;
      max-height: 380px;
      overflow: auto;
      padding-right: 4px;
    }
    .event {
      border: 1px solid var(--line);
      border-radius: 8px;
      padding: 9px;
      background: var(--panel);
      cursor: pointer;
      text-align: left;
    }
    .event strong { display: block; font-size: 13px; margin-bottom: 4px; }
    .event span { display: block; color: var(--muted); font-size: 12px; word-break: break-word; }
    .event.active {
      border-color: #8bb8ff;
      background: var(--soft);
    }
    .hint {
      margin-top: 10px;
      color: var(--muted);
      font-size: 13px;
    }
    @media (max-width: 1120px) {
      .grid { grid-template-columns: 300px 1fr; }
      .side-right { grid-column: 1 / -1; }
      .stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 760px) {
      main { padding: 14px; }
      header { grid-template-columns: 1fr; }
      .grid { grid-template-columns: 1fr; }
      .stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .graph-wrap { min-height: 520px; }
      svg { height: 520px; }
    }
  </style>
</head>
<body>
  <main>
    <header>
      <div>
        <h1>OSS Forensics Dashboard</h1>
        <p class="subtitle">Sepolia token flows for the target wallets.</p>
      </div>
      <div class="pill">Blocks ${summary.blockRange.from} to ${summary.blockRange.to}</div>
    </header>

    <section class="stats" aria-label="Run summary">
      <div class="stat"><strong id="statTx">0</strong><span>transactions discovered</span></div>
      <div class="stat"><strong id="statEdges">0</strong><span>decoded token flows</span></div>
      <div class="stat"><strong id="statNodes">0</strong><span>wallets and contracts</span></div>
      <div class="stat"><strong id="statOfac">0</strong><span>sanctions exposure</span><small id="statOfacDetail">Screening graph paths against OFAC SDN ETH identifiers.</small></div>
      <div class="stat"><strong id="statNotes">0</strong><span>activity flags</span><small id="statNotesDetail">Plain graph facts, not risk scores.</small></div>
    </section>

    <section class="grid">
      <aside class="panel">
        <div class="controls">
          <div>
            <label for="search">Search address, label, token, tx</label>
            <input id="search" type="search" placeholder="nutemmax, USDC, 0x...">
          </div>
          <div>
            <label for="assetFilter">Token</label>
            <select id="assetFilter"></select>
          </div>
          <div>
            <label for="clusterFilter">Cluster</label>
            <select id="clusterFilter"></select>
          </div>
          <div>
            <label for="annotationFilter">Risk / annotation</label>
            <select id="annotationFilter"></select>
          </div>
          <div class="button-row">
            <button id="playBtn" type="button">Play flows</button>
            <button id="resetBtn" type="button">Reset</button>
          </div>
          <button id="refreshBtn" type="button">Update from Sepolia</button>
          <div class="hint" id="refreshStatus">Snapshot block ${summary.blockRange.to}</div>
        </div>
        <div class="legend" aria-label="Legend">
          <span><i class="dot" style="background: var(--demo-wallets)"></i>demo-wallets</span>
          <span><i class="dot" style="background: var(--demo-contracts)"></i>demo-contracts</span>
          <span><i class="dot" style="background: var(--protocol-contracts)"></i>protocol-contracts</span>
          <span><i class="dot" style="background: var(--unlabeled-counterparties)"></i>unlabeled-counterparties</span>
          <span><i class="dot" style="background: var(--sanctions)"></i>sanctions</span>
        </div>
      </aside>

      <section class="panel graph-wrap" aria-label="Fund-flow graph">
        <svg id="graph" role="img" aria-label="Interactive fund-flow graph"></svg>
      </section>

      <aside class="panel side-right">
        <div class="details" id="details"></div>
        <h2 style="margin-top: 16px; margin-bottom: 10px;">Timeline</h2>
        <div class="timeline" id="timeline"></div>
      </aside>
    </section>
  </main>

  <script id="forensics-data" type="application/json">${data}</script>
  <script>
    let data = JSON.parse(document.getElementById("forensics-data").textContent);
    const transferTopic = "${TRANSFER_TOPIC}";
    let byAddress = new Map(data.nodes.map((node) => [node.address, node]));
    let byLower = new Map(data.nodes.map((node) => [node.address.toLowerCase(), node.address]));
    const svg = document.getElementById("graph");
    const timeline = document.getElementById("timeline");
    const details = document.getElementById("details");
    const search = document.getElementById("search");
    const assetFilter = document.getElementById("assetFilter");
    const playBtn = document.getElementById("playBtn");
    const resetBtn = document.getElementById("resetBtn");
    const refreshBtn = document.getElementById("refreshBtn");
    const refreshStatus = document.getElementById("refreshStatus");
    const statOfac = document.getElementById("statOfac");
    const statOfacDetail = document.getElementById("statOfacDetail");
    const statNotes = document.getElementById("statNotes");
    const statNotesDetail = document.getElementById("statNotesDetail");
    const clusterFilter = document.getElementById("clusterFilter");
    const annotationFilter = document.getElementById("annotationFilter");
    let filteredEdges = [...data.edges];
    let selectedEdge = filteredEdges[0];
    let selectedNodeAddress = "";
    let timer = 0;
    let playIndex = 0;

    updateStats();
    updateAssetFilter();
    updateClusterFilter();
    updateAnnotationFilter();

    function label(address) {
      return byAddress.get(address)?.name || address.slice(0, 8);
    }

    function shortAddress(address) {
      return address.length === 42 ? address.slice(0, 6) + "..." + address.slice(-4) : address;
    }

    function displayLabel(address) {
      const name = label(address);
      return name === address ? shortAddress(address) : name;
    }

    function displayAction(edge) {
      if (edge.from === "0x0000000000000000000000000000000000000000") {
        return \`mint \${edge.asset} to \${displayLabel(edge.to)}\`;
      }
      if (edge.to === "0x0000000000000000000000000000000000000000") {
        return \`burn \${edge.asset} from \${displayLabel(edge.from)}\`;
      }
      return \`\${displayLabel(edge.from)} transfers \${edge.asset} to \${displayLabel(edge.to)}\`;
    }

    function riskBadges(address) {
      return (byAddress.get(address)?.riskAnnotations || []).map((annotation) => {
        if (annotation.hopCount === 0) {
          return \`<span class="pill risk">OFAC SDN exact match: \${annotation.name}</span>\`;
        }
        const path = annotation.path.map(displayLabel).join(" -> ");
        return \`<span class="pill exposure">\${annotation.hopCount}-hop OFAC exposure: \${path}</span>\`;
      }).join("");
    }

    function annotationLabel(type) {
      return {
        mint_source: "New tokens received",
        burn_sink: "Tokens burned",
        high_degree_counterparty: "Many connections",
        multi_asset_counterparty: "Multiple assets",
      }[type] || type;
    }

    function noteBadges(address) {
      return (byAddress.get(address)?.analystAnnotations || []).map((annotation) =>
        \`<span class="pill">\${annotationLabel(annotation.type)}: \${annotation.note}</span>\`
      ).join("");
    }

    function nodeRiskLabel(node) {
      const annotations = node.riskAnnotations || [];
      if (annotations.some((annotation) => annotation.hopCount === 0)) return "OFAC";
      if (annotations.some((annotation) => annotation.hopCount === 1)) return "1-hop";
      return "";
    }

    function shortenLine(from, to, margin) {
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const length = Math.hypot(dx, dy) || 1;
      return {
        x1: from.x + (dx / length) * margin,
        y1: from.y + (dy / length) * margin,
        x2: to.x - (dx / length) * margin,
        y2: to.y - (dy / length) * margin,
      };
    }

    function canonical(address) {
      return byLower.get(address.toLowerCase()) || address;
    }

    function addNode(address) {
      const existing = canonical(address);
      if (byAddress.has(existing)) return existing;
      const node = { address, name: address, kind: "unknown" };
      data.nodes.push(node);
      byAddress.set(address, node);
      byLower.set(address.toLowerCase(), address);
      return address;
    }

    function updateStats() {
      document.getElementById("statTx").textContent = new Set(data.edges.map((edge) => edge.tx)).size;
      document.getElementById("statEdges").textContent = data.edges.length;
      document.getElementById("statNodes").textContent = data.nodes.length;
      const annotations = data.riskAnnotations || [];
      const direct = annotations.filter((annotation) => annotation.hopCount === 0).length;
      const oneHop = annotations.filter((annotation) => annotation.hopCount === 1).length;
      const twoHop = annotations.filter((annotation) => annotation.hopCount === 2).length;
      statOfac.textContent = String(annotations.length);
      statOfacDetail.textContent = annotations.length
        ? \`Direct \${direct} | 1-hop \${oneHop} | 2-hop \${twoHop}\`
        : \`No exact OFAC matches or 1-2 hop exposure found. \${data.sanctionsSummary?.ofacEthIdentifiers || 0} OFAC ETH identifiers loaded.\`;
      statNotes.textContent = String((data.analystAnnotations || []).length);
      statNotesDetail.textContent = Object.entries((data.analystAnnotations || []).reduce((counts, annotation) => {
        counts[annotation.type] = (counts[annotation.type] || 0) + 1;
        return counts;
      }, {})).map(([type, count]) => \`\${annotationLabel(type)}: \${count}\`).join(" | ") || "No activity flags.";
    }

    function updateAssetFilter() {
      const current = assetFilter.value;
      assetFilter.innerHTML = "";
      for (const asset of ["All tokens", ...new Set(data.edges.map((edge) => edge.asset).sort())]) {
        const option = document.createElement("option");
        option.value = asset === "All tokens" ? "" : asset;
        option.textContent = asset;
        assetFilter.appendChild(option);
      }
      assetFilter.value = [...assetFilter.options].some((option) => option.value === current) ? current : "";
    }

    function updateClusterFilter() {
      const clusters = [...new Set(data.nodes.map((node) => node.cluster).filter(Boolean).sort())];
      clusterFilter.innerHTML = "";
      for (const cluster of ["All clusters", ...clusters]) {
        const option = document.createElement("option");
        option.value = cluster === "All clusters" ? "" : cluster;
        option.textContent = cluster;
        clusterFilter.appendChild(option);
      }
    }

    function updateAnnotationFilter() {
      const values = [
        "All annotations",
        "OFAC direct/exposure",
        ...new Set((data.analystAnnotations || []).map((annotation) => annotation.type).sort()),
      ];
      annotationFilter.innerHTML = "";
      for (const value of values) {
        const option = document.createElement("option");
        option.value = value === "All annotations" ? "" : value;
        option.textContent = value;
        annotationFilter.appendChild(option);
      }
    }

    function nodeColor(node) {
      if (node.cluster) return "var(--" + node.cluster + ")";
      return node.kind === "wallet"
        ? "var(--wallet)"
        : node.kind === "contract"
          ? "var(--contract)"
          : node.kind === "system"
            ? "var(--system)"
            : "var(--unknown)";
    }

    function edgeHasAnnotation(edge, annotation) {
      if (!annotation) return true;
      const nodes = [byAddress.get(edge.from), byAddress.get(edge.to)].filter(Boolean);
      if (annotation === "OFAC direct/exposure") return nodes.some((node) => (node.riskAnnotations || []).length);
      return nodes.some((node) => (node.analystAnnotations || []).some((item) => item.type === annotation));
    }

    function matches(edge, term, asset, cluster, annotation) {
      if (asset && edge.asset !== asset) return false;
      if (cluster && byAddress.get(edge.from)?.cluster !== cluster && byAddress.get(edge.to)?.cluster !== cluster) return false;
      if (!edgeHasAnnotation(edge, annotation)) return false;
      if (!term) return true;
      const haystack = [
        edge.tx,
        edge.asset,
        edge.amount,
        edge.action,
        edge.from,
        edge.to,
        label(edge.from),
        label(edge.to),
        byAddress.get(edge.from)?.cluster,
        byAddress.get(edge.to)?.cluster,
      ].join(" ").toLowerCase();
      return haystack.includes(term.toLowerCase());
    }

    function applyFilters() {
      filteredEdges = data.edges.filter((edge) => matches(edge, search.value.trim(), assetFilter.value, clusterFilter.value, annotationFilter.value));
      selectedEdge = filteredEdges[0] || undefined;
      selectedNodeAddress = selectedEdge?.from || "";
      playIndex = 0;
      render();
    }

    function layoutNodes(width, height) {
      const activeAddresses = new Set(filteredEdges.flatMap((edge) => [edge.from, edge.to]));
      const nodes = data.nodes.filter((node) => activeAddresses.has(node.address));
      const center = nodes.find((node) => node.name === "nutemmax") || nodes[0];
      const others = nodes.filter((node) => node !== center);
      const positions = new Map();
      const radius = Math.max(150, Math.min(width, height) * 0.34);
      if (center) positions.set(center.address, { x: width / 2, y: height / 2 });
      others.forEach((node, index) => {
        const angle = (2 * Math.PI * index) / Math.max(others.length, 1) - Math.PI / 2;
        positions.set(node.address, {
          x: width / 2 + radius * Math.cos(angle),
          y: height / 2 + radius * Math.sin(angle),
        });
      });
      return { nodes, positions };
    }

    function renderGraph() {
      const width = svg.clientWidth || 800;
      const height = svg.clientHeight || 650;
      const { nodes, positions } = layoutNodes(width, height);
      const activeNodes = new Set(selectedNodeAddress ? [selectedNodeAddress] : selectedEdge ? [selectedEdge.from, selectedEdge.to] : []);
      svg.setAttribute("viewBox", \`0 0 \${width} \${height}\`);
      svg.innerHTML = \`
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#9aa4b2"></path>
          </marker>
          <marker id="arrow-active" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--strong)"></path>
          </marker>
        </defs>
      \`;

      for (const edge of filteredEdges) {
        const from = positions.get(edge.from);
        const to = positions.get(edge.to);
        if (!from || !to) continue;
        const edgeLine = shortenLine(from, to, 30);
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", edgeLine.x1);
        line.setAttribute("y1", edgeLine.y1);
        line.setAttribute("x2", edgeLine.x2);
        line.setAttribute("y2", edgeLine.y2);
        line.classList.add("edge");
        if (selectedEdge === edge) line.classList.add("active");
        if (selectedEdge && selectedEdge !== edge && edge.from !== selectedEdge.from && edge.to !== selectedEdge.to) {
          line.classList.add("dim");
        }
        line.addEventListener("click", () => selectEdge(edge));
        svg.appendChild(line);
      }

      for (const node of nodes) {
        const pos = positions.get(node.address);
        const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
        group.classList.add("node");
        if (activeNodes.has(node.address)) group.classList.add("active");
        if (selectedEdge && !activeNodes.has(node.address)) group.classList.add("dim");
        group.setAttribute("data-address", node.address);
        group.setAttribute("transform", \`translate(\${pos.x}, \${pos.y})\`);
        group.innerHTML = \`
          <circle r="23" fill="\${nodeColor(node)}"></circle>
          <text y="42" text-anchor="middle">\${node.name === node.address ? shortAddress(node.address) : node.name}</text>
          \${nodeRiskLabel(node) ? \`<text class="risk-node" y="-31" text-anchor="middle">\${nodeRiskLabel(node)}</text>\` : ''}
        \`;
        group.addEventListener("click", () => selectNode(node.address));
        svg.appendChild(group);
      }

      const pulse = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      pulse.classList.add("pulse");
      pulse.setAttribute("id", "pulse");
      svg.appendChild(pulse);
    }

    function renderTimeline() {
      timeline.innerHTML = "";
      const edges = filteredEdges.slice(0, 80);
      for (const edge of edges) {
        const item = document.createElement("button");
        item.className = "event" + (edge === selectedEdge ? " active" : "");
        item.type = "button";
        item.innerHTML = \`
          <strong>\${edge.amount} \${edge.asset}</strong>
          <span>\${displayLabel(edge.from)} -> \${displayLabel(edge.to)}</span>
          <span>block \${edge.block} | \${edge.tx.slice(0, 12)}...</span>
        \`;
        item.addEventListener("click", () => selectEdge(edge));
        timeline.appendChild(item);
      }
      if (!edges.length) {
        timeline.innerHTML = '<p class="hint">No flows match the current filters.</p>';
      }
    }

    function renderDetails() {
      const selectedNode = selectedNodeAddress ? byAddress.get(selectedNodeAddress) : undefined;
      if (selectedNode) {
        const related = data.edges.filter((edge) => edge.from === selectedNode.address || edge.to === selectedNode.address);
        details.innerHTML = \`
          <span class="pill">Selected node</span>
          <h2>\${displayLabel(selectedNode.address)}</h2>
          <code>\${selectedNode.address}</code>
          <p><strong>Cluster:</strong> \${selectedNode.cluster} | <strong>Source:</strong> \${selectedNode.source}</p>
          <p><strong>Degree:</strong> \${selectedNode.metrics.degree} | <strong>In:</strong> \${selectedNode.metrics.inTransfers} | <strong>Out:</strong> \${selectedNode.metrics.outTransfers}</p>
          <p><strong>Assets:</strong> \${selectedNode.metrics.assetsTouched.join(", ") || "none"}</p>
          \${riskBadges(selectedNode.address)}
          \${noteBadges(selectedNode.address)}
          <a href="https://sepolia.etherscan.io/address/\${selectedNode.address}" target="_blank" rel="noreferrer">Open address on Etherscan</a>
          <p class="hint">\${related.length} connected flows in current data.</p>
        \`;
        return;
      }
      if (!selectedEdge) {
        details.innerHTML = '<h2>No flow selected</h2><p class="hint">Change the filters or reset the dashboard.</p>';
        return;
      }
      details.innerHTML = \`
        <span class="pill">Selected flow</span>
        <h2>\${selectedEdge.amount} \${selectedEdge.asset}</h2>
        \${riskBadges(selectedEdge.from)}
        \${riskBadges(selectedEdge.to)}
        \${noteBadges(selectedEdge.from)}
        \${noteBadges(selectedEdge.to)}
        <p>\${displayLabel(selectedEdge.from)} -> \${displayLabel(selectedEdge.to)}</p>
        <p class="hint">\${displayAction(selectedEdge)}</p>
        <code>\${selectedEdge.tx}</code>
        <a href="https://sepolia.etherscan.io/tx/\${selectedEdge.tx}" target="_blank" rel="noreferrer">Open on Etherscan</a>
      \`;
    }

    function hexBlock(block) {
      return "0x" + block.toString(16);
    }

    function addressTopic(address) {
      return "0x" + "0".repeat(24) + address.toLowerCase().slice(2);
    }

    async function rpc(method, params) {
      const response = await fetch(data.rpc, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: Date.now(), method, params }),
      });
      const payload = await response.json();
      if (payload.error) throw new Error(payload.error.message);
      return payload.result;
    }

    function formatUnits(raw, decimals) {
      if (decimals === 0) return raw.toString();
      const base = 10n ** BigInt(decimals);
      const whole = raw / base;
      const fraction = (raw % base).toString().padStart(decimals, "0").replace(/0+$/, "");
      return fraction ? \`\${whole}.\${fraction}\` : \`\${whole}.0\`;
    }

    function parseTransferLog(log) {
      if (log.topics[0] !== transferTopic || log.topics.length < 3) return undefined;
      const contract = canonical(log.address);
      const meta = data.tokenInfo[contract] || data.tokenInfo[contract.toLowerCase()];
      if (!meta) return undefined;
      const from = addNode("0x" + log.topics[1].slice(26));
      const to = addNode("0x" + log.topics[2].slice(26));
      const raw = BigInt(meta.nft && log.topics[3] ? log.topics[3] : log.data);
      return {
        from,
        to,
        asset: meta.symbol,
        amount: meta.nft ? \`#\${raw}\` : formatUnits(raw, meta.decimals),
      };
    }

    function describe(transfer) {
      if (transfer.from === "0x0000000000000000000000000000000000000000") return \`mint \${transfer.asset} to \${label(transfer.to)}\`;
      if (transfer.to === "0x0000000000000000000000000000000000000000") return \`burn \${transfer.asset} from \${label(transfer.from)}\`;
      return \`\${label(transfer.from)} transfers \${transfer.asset} to \${label(transfer.to)}\`;
    }

    async function scanNewLogs() {
      const latestHex = await rpc("eth_blockNumber", []);
      const latest = Number(BigInt(latestHex));
      const start = Math.max(data.blockRange.to + 1, data.blockRange.from);
      if (start > latest) return 0;

      const targetTopics = data.targetWallets.map(addressTopic);
      const seenTxs = new Set();
      const maxChunk = 2000;
      for (let from = start; from <= latest; from += maxChunk + 1) {
        const to = Math.min(from + maxChunk, latest);
        for (const address of data.tokenContracts) {
          for (const topics of [[transferTopic, targetTopics], [transferTopic, null, targetTopics]]) {
            const logs = await rpc("eth_getLogs", [{ address, fromBlock: hexBlock(from), toBlock: hexBlock(to), topics }]);
            logs.forEach((log) => seenTxs.add(log.transactionHash));
          }
        }
      }

      const existing = new Set(data.edges.map((edge) => [edge.tx, edge.from, edge.to, edge.asset, edge.amount].join("|")));
      let added = 0;
      for (const txHash of seenTxs) {
        const receipt = await rpc("eth_getTransactionReceipt", [txHash]);
        if (!receipt || receipt.status !== "0x1") continue;
        const blockData = await rpc("eth_getBlockByNumber", [receipt.blockNumber, false]);
        const blockNumber = Number(BigInt(receipt.blockNumber));
        const timestamp = new Date(Number(BigInt(blockData.timestamp)) * 1000).toISOString();
        for (const log of receipt.logs) {
          const transfer = parseTransferLog(log);
          if (!transfer) continue;
          const edge = { tx: txHash, block: blockNumber, timestamp, action: describe(transfer), ...transfer };
          const key = [edge.tx, edge.from, edge.to, edge.asset, edge.amount].join("|");
          if (existing.has(key)) continue;
          existing.add(key);
          data.edges.push(edge);
          added += 1;
        }
      }

      data.blockRange.to = latest;
      data.discoveredTransactions = new Set(data.edges.map((edge) => edge.tx)).size;
      data.edges.sort((a, b) => a.block - b.block || a.tx.localeCompare(b.tx));
      return added;
    }

    function animate(edge) {
      const pulse = document.getElementById("pulse");
      if (!pulse || !edge) return;
      const fromNode = [...svg.querySelectorAll(".node")].find((node) => node.getAttribute("data-address") === edge.from);
      const toNode = [...svg.querySelectorAll(".node")].find((node) => node.getAttribute("data-address") === edge.to);
      if (!fromNode || !toNode) return;
      const from = fromNode.transform.baseVal.consolidate().matrix;
      const to = toNode.transform.baseVal.consolidate().matrix;
      pulse.classList.remove("on");
      pulse.setAttribute("cx", from.e);
      pulse.setAttribute("cy", from.f);
      pulse.animate([
        { cx: from.e, cy: from.f, opacity: 0 },
        { cx: from.e, cy: from.f, opacity: 1, offset: 0.18 },
        { cx: to.e, cy: to.f, opacity: 0 }
      ], { duration: 900, easing: "ease-in-out" });
    }

    function selectEdge(edge) {
      selectedEdge = edge;
      selectedNodeAddress = "";
      render();
      animate(edge);
    }

    function selectNode(address) {
      selectedNodeAddress = address;
      selectedEdge = filteredEdges.find((edge) => edge.from === address || edge.to === address) || selectedEdge;
      render();
    }

    function render() {
      updateStats();
      renderGraph();
      renderTimeline();
      renderDetails();
    }

    function play() {
      if (timer) {
        clearInterval(timer);
        timer = 0;
        playBtn.textContent = "Play flows";
        return;
      }
      playBtn.textContent = "Pause";
      timer = setInterval(() => {
        if (!filteredEdges.length) return;
        selectEdge(filteredEdges[playIndex % filteredEdges.length]);
        playIndex += 1;
      }, 1100);
    }

    search.addEventListener("input", applyFilters);
    assetFilter.addEventListener("change", applyFilters);
    clusterFilter.addEventListener("change", applyFilters);
    annotationFilter.addEventListener("change", applyFilters);
    playBtn.addEventListener("click", play);
    resetBtn.addEventListener("click", () => {
      search.value = "";
      assetFilter.value = "";
      clusterFilter.value = "";
      annotationFilter.value = "";
      applyFilters();
    });
    refreshBtn.addEventListener("click", async () => {
      refreshBtn.disabled = true;
      refreshStatus.textContent = "Updating...";
      try {
        const added = await scanNewLogs();
        updateAssetFilter();
        applyFilters();
        refreshStatus.textContent = \`Added \${added} flows. Latest block \${data.blockRange.to}\`;
      } catch (error) {
        refreshStatus.textContent = error.message;
      } finally {
        refreshBtn.disabled = false;
      }
    });
    window.addEventListener("resize", renderGraph);
    render();
  </script>
</body>
</html>
`;
}

async function main() {
  const provider = new ethers.JsonRpcProvider(RPC);
  const tokenTxs = await discoverTransactions(provider);
  const tokenReceipts: ethers.TransactionReceipt[] = [];
  for (const hash of tokenTxs) {
    const receipt = await provider.getTransactionReceipt(hash);
    assert(receipt, `missing receipt ${hash}`);
    tokenReceipts.push(receipt);
  }
  const tokenBlocks = tokenReceipts.map((receipt) => {
    return receipt.blockNumber;
  });
  const nativeTxs = await discoverNativeTransactions(provider, tokenBlocks);
  const discoveredTxs = [...new Set([...tokenTxs, ...nativeTxs])];
  const nodes = new Map<string, Label>();
  const edges: Edge[] = [];

  for (const hash of discoveredTxs) {
    const [tx, receipt] = await Promise.all([
      provider.getTransaction(hash),
      provider.getTransactionReceipt(hash),
    ]);
    assert(tx, `missing transaction ${hash}`);
    assert(receipt, `missing receipt ${hash}`);
    assert.equal(receipt.status, 1, `transaction failed ${hash}`);

    const block = await provider.getBlock(receipt.blockNumber);
    assert(block, `missing block ${receipt.blockNumber}`);
    const timestamp = new Date(block.timestamp * 1000).toISOString();
    const contractAddress = receipt.contractAddress
      ? ethers.getAddress(receipt.contractAddress)
      : undefined;
    const to = tx.to ? ethers.getAddress(tx.to) : contractAddress;

    addNode(nodes, tx.from);
    if (to) addNode(nodes, to);
    if (contractAddress) addNode(nodes, contractAddress);

    let decodedTransfer = false;
    for (const log of receipt.logs) {
      const transfer = parseTransfer(log);
      if (!transfer) continue;
      decodedTransfer = true;
      addNode(nodes, transfer.from);
      addNode(nodes, transfer.to);
      edges.push({
        tx: hash,
        block: receipt.blockNumber,
        timestamp,
        action: describeTransfer(transfer),
        ...transfer,
      });
    }

    if (tx.value > 0n && to) {
      edges.push({
        tx: hash,
        block: receipt.blockNumber,
        timestamp,
        from: ethers.getAddress(tx.from),
        to,
        asset: "ETH",
        amount: ethers.formatEther(tx.value),
        action: "native ETH transfer",
      });
    }

    if (!decodedTransfer && tx.value === 0n && to) {
      edges.push({
        tx: hash,
        block: receipt.blockNumber,
        timestamp,
        from: ethers.getAddress(tx.from),
        to,
        asset: "CALL",
        amount: "0",
        action: "contract call without decoded token transfer",
      });
    }
  }

  edges.sort((a, b) => a.block - b.block || a.tx.localeCompare(b.tx));
  const { annotations: directOfacAnnotations, ofacEthIdentifiers } = await ofacEthAnnotations([...nodes.keys()]);
  const ofacAnnotations = sanctionsExposureAnnotations([...nodes.keys()], edges, directOfacAnnotations);
  const riskAnnotations = [...ofacAnnotations.values()].sort((a, b) =>
    a.hopCount - b.hopCount || a.address.localeCompare(b.address),
  );
  const metrics = nodeMetrics([...nodes.keys()], edges);
  const sortedNodes = [...nodes.entries()].sort((a, b) => a[1].name.localeCompare(b[1].name));
  const summaryNodesBase = sortedNodes.map(([address, label]) => ({
    address,
    ...classifyLabel(address, label, directOfacAnnotations),
    metrics: metrics.get(address)!,
    riskAnnotations: riskAnnotations.filter((annotation) => annotation.address.toLowerCase() === address.toLowerCase()),
  }));
  const allAnalystAnnotations = analystAnnotations(summaryNodesBase, edges);
  const summaryNodes = summaryNodesBase.map((node) => ({
    ...node,
    analystAnnotations: allAnalystAnnotations.filter((annotation) => annotation.address === node.address),
  }));
  const directCount = riskAnnotations.filter((annotation) => annotation.hopCount === 0).length;
  const oneHopCount = riskAnnotations.filter((annotation) => annotation.hopCount === 1).length;
  const twoHopCount = riskAnnotations.filter((annotation) => annotation.hopCount === 2).length;
  const summary: Summary = {
    generatedAt: new Date().toISOString(),
    rpc: RPC,
    chain: "Ethereum Sepolia",
    blockRange: { from: FROM_BLOCK, to: TO_BLOCK },
    targetWallets,
    tokenContracts,
    tokenInfo: Object.fromEntries(tokenMeta.entries()),
    discoveredTransactions: discoveredTxs.length,
    riskAnnotations,
    analystAnnotations: allAnalystAnnotations,
    clusterSummary: clusterCounts(summaryNodes),
    sanctionsSummary: {
      exactMatches: directCount,
      oneHopExposures: oneHopCount,
      twoHopExposures: twoHopCount,
      screenedAddresses: summaryNodes.length,
      ofacEthIdentifiers,
      source: "OFAC SDN",
      sourceUrl: OFAC_SOURCE_URL,
      faqUrl: OFAC_FAQ_URL,
    },
    nodes: summaryNodes,
    edges,
  };

  const mdRows = edges
    .map(
      (edge) =>
        `| [${edge.tx.slice(0, 10)}...](https://sepolia.etherscan.io/tx/${edge.tx}) | ${edge.action} | ${knownOrUnknown(edge.from).name} | ${knownOrUnknown(edge.to).name} | ${edge.amount} ${edge.asset} | ${edge.block} |`,
    )
    .join("\n");
  const ofacRows = riskAnnotations
    .map(
      (annotation) =>
        `| \`${annotation.address}\` | ${annotation.hopCount} | \`${annotation.listedAddress}\` | ${annotation.name} | ${annotation.path.map((address) => `\`${address}\``).join(" -> ")} |`,
    )
    .join("\n");
  const clusterRows = Object.entries(summary.clusterSummary)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([cluster, count]) => `| ${cluster} | ${count} |`)
    .join("\n");
  const annotationCounts = allAnalystAnnotations.reduce<Record<string, number>>((counts, annotation) => {
    counts[annotation.type] = (counts[annotation.type] || 0) + 1;
    return counts;
  }, {});
  const annotationRows = Object.entries(annotationCounts)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([type, count]) => `| ${type} | ${count} |`)
    .join("\n");
  const markdown = `# OSS forensics demo — @nutemmax

Script: \`scripts/oss-forensics-nutemmax.ts\`

## Scope

- Target wallet: \`0x7d5A0cABCcF994edB1B55fA1f156E67e8A34D094\`
- Target wallet set: ${targetWallets.map((address) => `\`${address}\``).join(", ")}
- Token contracts scanned: ${tokenContracts.length}
- Block range scanned: ${FROM_BLOCK} to ${TO_BLOCK}
- Discovered transactions: ${discoveredTxs.length}
- Graph nodes: ${sortedNodes.length}
- Decoded fund-flow edges: ${edges.length}
- Ingestion method: custom \`ethers\` indexer over token \`Transfer\` logs plus native ETH transfers involving the target wallets in token-relevant blocks
- Ethereum-ETL-style export: [oss-forensics-ethereum-etl-style.json](oss-forensics-ethereum-etl-style.json)
- BlockSci note: not used in v1 because this demo is Sepolia/EVM/token-log focused, while BlockSci is primarily useful for Bitcoin-style chain analysis.

## V1 limitations

- Ethereum-ETL support is export-only; this demo does not import or run a full Ethereum-ETL pipeline.
- Native ETH tracing is limited to token-relevant blocks so the demo stays repeatable on free Sepolia RPC.
- Risk scoring is conservative: only OFAC matches/exposure create risk levels; activity flags are graph facts, not accusations.

## Cluster summary

| Cluster | Nodes |
|---|---:|
${clusterRows}

## Analyst annotations

These are factual graph notes, not accusations or sanctions findings.

| Annotation | Nodes |
|---|---:|
${annotationRows || "| none | 0 |"}

## OFAC sanctions screening

- Source: OFAC SDN List digital currency identifiers
- Method: exact match against \`Digital Currency Address - ETH\`, then 1-2 hop exposure over the decoded graph
- OFAC ETH identifiers loaded: ${ofacEthIdentifiers}
- Addresses screened: ${sortedNodes.length}
- Direct exact matches found: ${directCount}
- 1-hop exposures found: ${oneHopCount}
- 2-hop exposures found: ${twoHopCount}
- Source references: [OFAC Sanctions List Service](${OFAC_SOURCE_URL}), [OFAC virtual currency FAQs](${OFAC_FAQ_URL})

${riskAnnotations.length ? `Annotated addresses: ${riskAnnotations.map((annotation) => annotation.address).join(", ")}` : "Annotated addresses: none"}

${riskAnnotations.length ? `| Address | Hop count | Listed OFAC address | SDN name | Exposure path |
|---|---:|---|---|---|
${ofacRows}` : "No exact OFAC matches or 1-2 hop exposure found."}

## Fund-flow edges

| Tx | Action | From | To | Value | Block |
|---|---|---|---|---:|---:|
${mdRows}

## Artifacts

- Raw graph data: [oss-forensics-data.json](oss-forensics-data.json)
- Ethereum-ETL-style export: [oss-forensics-ethereum-etl-style.json](oss-forensics-ethereum-etl-style.json)
- Static visual: [oss-forensics-graph.svg](oss-forensics-graph.svg)
- Interactive dashboard: [oss-forensics-dashboard.html](oss-forensics-dashboard.html)
`;

  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(join(OUT_DIR, "oss-forensics-data.json"), `${JSON.stringify(summary, null, 2)}\n`);
  await writeFile(join(OUT_DIR, "oss-forensics-ethereum-etl-style.json"), `${JSON.stringify(ethereumEtlExport(summary), null, 2)}\n`);
  await writeFile(join(OUT_DIR, "oss-forensics-run.md"), markdown);
  await writeFile(
    join(OUT_DIR, "oss-forensics-graph.svg"),
    svg(summaryNodes.map((node) => [node.address, node]), edges),
  );
  await writeFile(join(OUT_DIR, "oss-forensics-dashboard.html"), dashboard(summary));

  assert(discoveredTxs.length > 0, "expected discovered target-wallet transactions");
  assert(edges.some((edge) => edge.from === ethers.ZeroAddress && edge.asset === "MNFT"));
  assert(edges.some((edge) => edge.asset === "MTK" && edge.amount === "1.0"));
  assert(edges.some((edge) => edge.asset === "CMTAT" && edge.amount === "10"));

  console.log(`wrote ${OUT_DIR}/oss-forensics-data.json`);
  console.log(`wrote ${OUT_DIR}/oss-forensics-ethereum-etl-style.json`);
  console.log(`wrote ${OUT_DIR}/oss-forensics-run.md`);
  console.log(`wrote ${OUT_DIR}/oss-forensics-graph.svg`);
  console.log(`wrote ${OUT_DIR}/oss-forensics-dashboard.html`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
