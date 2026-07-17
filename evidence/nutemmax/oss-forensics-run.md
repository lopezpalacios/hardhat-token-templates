# OSS forensics demo — @nutemmax

Script: `scripts/oss-forensics-nutemmax.ts`

## Scope

- Target wallet: `0x7d5A0cABCcF994edB1B55fA1f156E67e8A34D094`
- Target wallet set: `0x664644392ecd16D81c8af69D548c7870D4436930`, `0x4f50A9d4EC8B1f7E616467668fCbBd6D4972da36`, `0xcBED6E8a9971baF761992cCC25f664875C1Ead52`, `0x092E95E1c987fF29129Aa2De9AC086447147Ecd3`, `0x7d5A0cABCcF994edB1B55fA1f156E67e8A34D094`
- Token contracts scanned: 10
- Block range scanned: 11270000 to 11278050
- Discovered transactions: 50
- Graph nodes: 24
- Decoded fund-flow edges: 59
- Ingestion method: custom `ethers` indexer over token `Transfer` logs plus native ETH transfers involving the target wallets in token-relevant blocks
- Ethereum-ETL-style export: [oss-forensics-ethereum-etl-style.json](oss-forensics-ethereum-etl-style.json)
- Tooling note: v1 focuses on Sepolia/EVM token-log analysis with a custom `ethers` indexer.

## Scope notes

- Ethereum-ETL support is a normalized export for downstream analysis.
- Native ETH tracing is limited to token-relevant blocks so the demo stays repeatable on free Sepolia RPC.
- Risk levels come from OFAC matches/exposure. Activity flags summarize observable graph patterns.

## Cluster summary

| Cluster | Nodes |
|---|---:|
| demo-contracts | 9 |
| demo-wallets | 6 |
| protocol-contracts | 3 |
| unlabeled-counterparties | 6 |

## Analyst annotations

Activity flags summarize observable graph patterns.

| Annotation | Nodes |
|---|---:|
| burn_sink | 1 |
| high_degree_counterparty | 4 |
| mint_source | 6 |
| multi_asset_counterparty | 6 |

## OFAC sanctions screening

- Source: OFAC SDN List digital currency identifiers
- Method: exact match against `Digital Currency Address - ETH`, then 1-2 hop exposure over the decoded graph
- OFAC ETH identifiers loaded: 96
- Addresses screened: 24
- Direct exact matches found: 0
- 1-hop exposures found: 0
- 2-hop exposures found: 0
- Source references: [OFAC Sanctions List Service](https://ofac.treasury.gov/sanctions-list-service), [OFAC virtual currency FAQs](https://ofac.treasury.gov/faqs/topic/1626)

Annotated addresses: none

No exact OFAC matches or 1-2 hop exposure found.

## Fund-flow edges

| Tx | Action | From | To | Value | Block |
|---|---|---|---|---:|---:|
| [0x5be223d1...](https://sepolia.etherscan.io/tx/0x5be223d16d582b98842b0032b89174171755093748a85e8ca50a9ec584919f9d) | mint MTK to lopezpalacios | Zero address | lopezpalacios | 1000000.0 MTK | 11270723 |
| [0x6426ccef...](https://sepolia.etherscan.io/tx/0x6426ccef8c3339c7eae2d95e81287ccdc7a26e5d45f28a923b405ba25465f44e) | mint MTK to lopezpalacios | Zero address | lopezpalacios | 50.0 MTK | 11270763 |
| [0x53c5a210...](https://sepolia.etherscan.io/tx/0x53c5a210828c1b3e539b0e9ff98664d8aa731ab40854b94206a9d9d99cd4f2d0) | mint MNFT to lopezpalacios | Zero address | lopezpalacios | #0 MNFT | 11270764 |
| [0x7fe92436...](https://sepolia.etherscan.io/tx/0x7fe924361bb57941b6028bbc97c7497b7163265435e920147bf912ed2d3f4789) | mint CMTAT to lopezpalacios | Zero address | lopezpalacios | 100 CMTAT | 11270765 |
| [0x9ccd6ff8...](https://sepolia.etherscan.io/tx/0x9ccd6ff830415bf588de47af0aadf80470c368ad84c591e21ee2d087225c8e25) | lopezpalacios transfers CMTAT to 0x000000000000000000000000000000000000dEaD | lopezpalacios | 0x000000000000000000000000000000000000dEaD | 20 CMTAT | 11271005 |
| [0xe7890874...](https://sepolia.etherscan.io/tx/0xe7890874473cc97ec43e619f96b850cfea794253fe10b30de876575fee5c7d0d) | 0x000000000000000000000000000000000000dEaD transfers CMTAT to lopezpalacios | 0x000000000000000000000000000000000000dEaD | lopezpalacios | 20 CMTAT | 11271010 |
| [0xca9c0885...](https://sepolia.etherscan.io/tx/0xca9c088506219f50d8855b4b8d4750389b792ed75cf11be730f8a2fb61b6d3a6) | 0x70E3Fb28e1794bb91D5bCEB7d66b731d0C61Af8e transfers USDC to sejmasijaric | 0x70E3Fb28e1794bb91D5bCEB7d66b731d0C61Af8e | sejmasijaric | 20.0 USDC | 11271076 |
| [0x623eb656...](https://sepolia.etherscan.io/tx/0x623eb656731a5ec5a7847e9e7dc4a267d5de4943f69127c37b7ec7dc8b5ddbd6) | lopezpalacios transfers MTK to thomas0903 | lopezpalacios | thomas0903 | 10.0 MTK | 11271242 |
| [0xe335d693...](https://sepolia.etherscan.io/tx/0xe335d69367f1a3415f72796166ef18adc44e9eb04a6574c859c72a6102bfacf5) | mint MNFT to thomas0903 | Zero address | thomas0903 | #1 MNFT | 11271243 |
| [0x595340e3...](https://sepolia.etherscan.io/tx/0x595340e32ee947c791559ab94b8ff296949a0fe535a1189091e58d51557642b8) | lopezpalacios transfers MTK to sejmasijaric | lopezpalacios | sejmasijaric | 10.0 MTK | 11271245 |
| [0x94f78728...](https://sepolia.etherscan.io/tx/0x94f7872826e245944fde21fe92b544bab66b99c1e67918b01804f2101882b08d) | mint MNFT to sejmasijaric | Zero address | sejmasijaric | #2 MNFT | 11271246 |
| [0xc4b1e422...](https://sepolia.etherscan.io/tx/0xc4b1e4229f3eea20e48fd81a242f7559c1ee3e0318d735f0dc7b072a9b0b3e7d) | lopezpalacios transfers MTK to marmayer | lopezpalacios | marmayer | 10.0 MTK | 11271248 |
| [0x7588236f...](https://sepolia.etherscan.io/tx/0x7588236fe8c82d7b10c603f9ae6d74ed7b617129e07f54ef55d3e0be340b9977) | mint MNFT to marmayer | Zero address | marmayer | #3 MNFT | 11271250 |
| [0xa5e4319c...](https://sepolia.etherscan.io/tx/0xa5e4319c75bf22f64e24c86fc6d65378591e5cde902d8bd77aa920003bfe19ed) | mint CMTAT to thomas0903 | Zero address | thomas0903 | 100 CMTAT | 11271287 |
| [0x75ea71b3...](https://sepolia.etherscan.io/tx/0x75ea71b3b09ccd220e6cd83c7aa9db86fcfcfd5c8a8013a3d5f31b15b16a3319) | sejmasijaric transfers MTK to 0xE993508070EB1EA74f88dbe5A99e6E2D5F1e6625 | sejmasijaric | 0xE993508070EB1EA74f88dbe5A99e6E2D5F1e6625 | 1.0 MTK | 11271296 |
| [0x670ce547...](https://sepolia.etherscan.io/tx/0x670ce5472337f214aca56d7e30883b9aabba9f9790021bd4961d933a0960629f) | mint CMTAT to sejmasijaric | Zero address | sejmasijaric | 100 CMTAT | 11271297 |
| [0x32fd193a...](https://sepolia.etherscan.io/tx/0x32fd193af62fae4065cd83b7925bc1102855d56a14589dad119aa333dd6973a1) | sejmasijaric transfers CMTAT to 0xE993508070EB1EA74f88dbe5A99e6E2D5F1e6625 | sejmasijaric | 0xE993508070EB1EA74f88dbe5A99e6E2D5F1e6625 | 10 CMTAT | 11271298 |
| [0x8c9db744...](https://sepolia.etherscan.io/tx/0x8c9db7447679514ffbc1516569e182fa3210e8f648d1f153c99d2f9915b13068) | marmayer transfers MTK to thomas0903 | marmayer | thomas0903 | 1.0 MTK | 11271298 |
| [0xe3a00305...](https://sepolia.etherscan.io/tx/0xe3a00305bb65f263d5ff69d4986456009ee8a8e0aa8acd2e2087a8cff2c0f507) | mint CMTAT to marmayer | Zero address | marmayer | 100 CMTAT | 11271301 |
| [0x90c0adbb...](https://sepolia.etherscan.io/tx/0x90c0adbb75fa9bb1237c6d64b853d34e7dbb01c3b35a602daa671a41f2a38504) | marmayer transfers CMTAT to thomas0903 | marmayer | thomas0903 | 10 CMTAT | 11271302 |
| [0x15a01122...](https://sepolia.etherscan.io/tx/0x15a011226be4de39cbcc69472aa8a839c91e9e75b94883e7a1e274a90f1bdbcc) | lopezpalacios transfers MTK to nutemmax | lopezpalacios | nutemmax | 10.0 MTK | 11271313 |
| [0xc790f8d1...](https://sepolia.etherscan.io/tx/0xc790f8d1be30cc0b8d192ebb62b12d333991e77ccbd7838bc172ba380d13b128) | sejmasijaric transfers MTK to 0xE993508070EB1EA74f88dbe5A99e6E2D5F1e6625 | sejmasijaric | 0xE993508070EB1EA74f88dbe5A99e6E2D5F1e6625 | 1.0 MTK | 11271313 |
| [0x6104a589...](https://sepolia.etherscan.io/tx/0x6104a589a04bc6c6ebc961cf963d06a26fe81ab8b6c8978b8d32e503768a4b96) | mint MNFT to nutemmax | Zero address | nutemmax | #4 MNFT | 11271314 |
| [0xa4e86cb6...](https://sepolia.etherscan.io/tx/0xa4e86cb697a4f7be88d7aeac06a91da085b345bf988e523c14c33405c4978f40) | mint CMTAT to sejmasijaric | Zero address | sejmasijaric | 100 CMTAT | 11271314 |
| [0x6b72f6fa...](https://sepolia.etherscan.io/tx/0x6b72f6fa0be355baed62fbe0b7147c4719bb8bea3809125c3ef882e43966e479) | thomas0903 transfers MTK to marmayer | thomas0903 | marmayer | 1.0 MTK | 11271316 |
| [0xb6b5487b...](https://sepolia.etherscan.io/tx/0xb6b5487bc38cb6ac092bf8b5ee1e8289367e72de1235013f21073c53d20194ae) | sejmasijaric transfers CMTAT to 0xE993508070EB1EA74f88dbe5A99e6E2D5F1e6625 | sejmasijaric | 0xE993508070EB1EA74f88dbe5A99e6E2D5F1e6625 | 10 CMTAT | 11271316 |
| [0xdd7c5d99...](https://sepolia.etherscan.io/tx/0xdd7c5d99bed7a14fc5acafaae8e15e66fdb6fbf0e7dc1ba001ab833c587dc676) | native ETH transfer | 0x6Cc9397c3B38739daCbfaA68EaD5F5D77Ba5F455 | marmayer | 0.138 ETH | 11271316 |
| [0xc01cdfb5...](https://sepolia.etherscan.io/tx/0xc01cdfb5c0d3423f08dd643e9a6fbf18f654bc6bf6c297f096d0200e5d99a9b0) | thomas0903 transfers CMTAT to marmayer | thomas0903 | marmayer | 10 CMTAT | 11271317 |
| [0x33b19f4d...](https://sepolia.etherscan.io/tx/0x33b19f4d570ab873ab4c49d6452a7284fdcd3c3b5c043595d1f08de281fc48be) | nutemmax transfers MTK to lopezpalacios | nutemmax | lopezpalacios | 1.0 MTK | 11271336 |
| [0xc80bc6d6...](https://sepolia.etherscan.io/tx/0xc80bc6d6673294bcf6a4dd9c5e4ac10ccce9fbbfb4333787fc204e2985a9aad0) | mint CMTAT to nutemmax | Zero address | nutemmax | 100 CMTAT | 11271337 |
| [0x74ff2a57...](https://sepolia.etherscan.io/tx/0x74ff2a57e7bb2fd7346a77fcac0749159e872ae59d51dd89057750a1310300c8) | nutemmax transfers CMTAT to lopezpalacios | nutemmax | lopezpalacios | 10 CMTAT | 11271338 |
| [0x54ffa324...](https://sepolia.etherscan.io/tx/0x54ffa324317bfb34977533fa69547b727b34139bb4516070766bc22894247c6b) | mint NMAX to nutemmax | Zero address | nutemmax | 100000.0 NMAX | 11271353 |
| [0x4020285d...](https://sepolia.etherscan.io/tx/0x4020285de39bf517a2716a2970cddf37724de22c466ffc7976cc143dd79c080b) | 0xD4c0B787aA2ff9Eb751Bb515c877EbBF2Daddaae transfers USDC to sejmasijaric | 0xD4c0B787aA2ff9Eb751Bb515c877EbBF2Daddaae | sejmasijaric | 20.0 USDC | 11276677 |
| [0xbbdb1437...](https://sepolia.etherscan.io/tx/0xbbdb1437d832995de5f067367ad29b585aded945acc81a940277bbd4f1ac5191) | mint AaveUSDC to lopezpalacios | Zero address | lopezpalacios | 1000.0 AaveUSDC | 11276708 |
| [0x26c6a079...](https://sepolia.etherscan.io/tx/0x26c6a0795d535a637a019d8349160221e054eda80ca7b0cb826a56fdf9654ee0) | mint LINK to lopezpalacios | Zero address | lopezpalacios | 100.0 LINK | 11276721 |
| [0xa222210d...](https://sepolia.etherscan.io/tx/0xa222210d8411f8070f19f1780685691f1114b7e486077a7c94dea3724e1552f9) | lopezpalacios transfers LINK to AaveVault_lopezpalacios | lopezpalacios | AaveVault_lopezpalacios | 100.0 LINK | 11276723 |
| [0xa222210d...](https://sepolia.etherscan.io/tx/0xa222210d8411f8070f19f1780685691f1114b7e486077a7c94dea3724e1552f9) | AaveVault_lopezpalacios transfers LINK to 0x3FfAf50D4F4E96eB78f2407c090b72e86eCaed24 | AaveVault_lopezpalacios | 0x3FfAf50D4F4E96eB78f2407c090b72e86eCaed24 | 100.0 LINK | 11276723 |
| [0xa222210d...](https://sepolia.etherscan.io/tx/0xa222210d8411f8070f19f1780685691f1114b7e486077a7c94dea3724e1552f9) | mint aEthLINK to AaveVault_lopezpalacios | Zero address | AaveVault_lopezpalacios | 100.0 aEthLINK | 11276723 |
| [0x0bfb1f92...](https://sepolia.etherscan.io/tx/0x0bfb1f9268224fb698789c7c43aec7915ef1c6ee0c5fcf93d1e46f59fac03124) | mint variableDebtUSDC to AaveVault_lopezpalacios | Zero address | AaveVault_lopezpalacios | 100.0 variableDebtUSDC | 11276724 |
| [0x0bfb1f92...](https://sepolia.etherscan.io/tx/0x0bfb1f9268224fb698789c7c43aec7915ef1c6ee0c5fcf93d1e46f59fac03124) | aEthUSDC transfers AaveUSDC to AaveVault_lopezpalacios | aEthUSDC | AaveVault_lopezpalacios | 100.0 AaveUSDC | 11276724 |
| [0x0bfb1f92...](https://sepolia.etherscan.io/tx/0x0bfb1f9268224fb698789c7c43aec7915ef1c6ee0c5fcf93d1e46f59fac03124) | AaveVault_lopezpalacios transfers AaveUSDC to lopezpalacios | AaveVault_lopezpalacios | lopezpalacios | 100.0 AaveUSDC | 11276724 |
| [0xf16f27d1...](https://sepolia.etherscan.io/tx/0xf16f27d16f922ff03e9338cf0d7ef79b98af204fd6a0a45d555c54d9c6d6a788) | lopezpalacios transfers AaveUSDC to AaveVault_lopezpalacios | lopezpalacios | AaveVault_lopezpalacios | 100.0 AaveUSDC | 11276727 |
| [0xf16f27d1...](https://sepolia.etherscan.io/tx/0xf16f27d16f922ff03e9338cf0d7ef79b98af204fd6a0a45d555c54d9c6d6a788) | burn variableDebtUSDC from AaveVault_lopezpalacios | AaveVault_lopezpalacios | Zero address | 99.999927 variableDebtUSDC | 11276727 |
| [0xf16f27d1...](https://sepolia.etherscan.io/tx/0xf16f27d16f922ff03e9338cf0d7ef79b98af204fd6a0a45d555c54d9c6d6a788) | AaveVault_lopezpalacios transfers AaveUSDC to aEthUSDC | AaveVault_lopezpalacios | aEthUSDC | 100.0 AaveUSDC | 11276727 |
| [0x60ea0b40...](https://sepolia.etherscan.io/tx/0x60ea0b40a80894e03a0592531029ada783b3877c3974ce886fa819f819f422c8) | lopezpalacios transfers AaveUSDC to AaveVault_lopezpalacios | lopezpalacios | AaveVault_lopezpalacios | 1.0 AaveUSDC | 11276730 |
| [0x60ea0b40...](https://sepolia.etherscan.io/tx/0x60ea0b40a80894e03a0592531029ada783b3877c3974ce886fa819f819f422c8) | burn variableDebtUSDC from AaveVault_lopezpalacios | AaveVault_lopezpalacios | Zero address | 0.000074 variableDebtUSDC | 11276730 |
| [0x60ea0b40...](https://sepolia.etherscan.io/tx/0x60ea0b40a80894e03a0592531029ada783b3877c3974ce886fa819f819f422c8) | AaveVault_lopezpalacios transfers AaveUSDC to aEthUSDC | AaveVault_lopezpalacios | aEthUSDC | 0.000074 AaveUSDC | 11276730 |
| [0x2c73c4fc...](https://sepolia.etherscan.io/tx/0x2c73c4fc6bbe432358c6e1200a0f254952c1dc7722db83295dc941602ce9f757) | burn aEthLINK from AaveVault_lopezpalacios | AaveVault_lopezpalacios | Zero address | 100.000000000000000006 aEthLINK | 11276731 |
| [0x2c73c4fc...](https://sepolia.etherscan.io/tx/0x2c73c4fc6bbe432358c6e1200a0f254952c1dc7722db83295dc941602ce9f757) | 0x3FfAf50D4F4E96eB78f2407c090b72e86eCaed24 transfers LINK to lopezpalacios | 0x3FfAf50D4F4E96eB78f2407c090b72e86eCaed24 | lopezpalacios | 100.00077952062239672 LINK | 11276731 |
| [0xbcf3b3c7...](https://sepolia.etherscan.io/tx/0xbcf3b3c73f2395c780890b21b18325977761a9a1c5f0eab87373cfcc31b4c0f6) | sejmasijaric transfers USDC to UsdcEscrow_sejmasijaric | sejmasijaric | UsdcEscrow_sejmasijaric | 1.0 USDC | 11276882 |
| [0x52d1bd57...](https://sepolia.etherscan.io/tx/0x52d1bd57e082528ce699e5bcd950b37225637b35db4977277376388db770243a) | thomas0903 MetaMask transfers USDC to thomas0903 | thomas0903 MetaMask | thomas0903 | 20.0 USDC | 11276890 |
| [0x9e2c03fc...](https://sepolia.etherscan.io/tx/0x9e2c03fc2280ff71604761da506a4a2577b8e67a86b672f07ade3a91792e6075) | thomas0903 transfers USDC to UsdcMerkleAirdrop | thomas0903 | UsdcMerkleAirdrop | 2.0 USDC | 11277102 |
| [0x3f700518...](https://sepolia.etherscan.io/tx/0x3f70051879d2420002e3b391f6b2b689d8dcb0857171ba9e2ac2c7410acfcb36) | UsdcMerkleAirdrop transfers USDC to thomas0903 | UsdcMerkleAirdrop | thomas0903 | 1.0 USDC | 11277104 |
| [0xc3a7a7bb...](https://sepolia.etherscan.io/tx/0xc3a7a7bb2635ef3d90a732fd671999921d630fe6e0a180780e32300e3b6d9990) | UsdcMerkleAirdrop transfers USDC to marmayer | UsdcMerkleAirdrop | marmayer | 1.0 USDC | 11277107 |
| [0xbc0328ad...](https://sepolia.etherscan.io/tx/0xbc0328ad43b5199b63e1ce3def87c2f0347659a2c506488acb9532d9aca30450) | thomas0903 transfers USDC to UsdcMerkleAirdrop | thomas0903 | UsdcMerkleAirdrop | 0.05 USDC | 11277424 |
| [0x6fa41c4e...](https://sepolia.etherscan.io/tx/0x6fa41c4e57195777d5734832d2fe2bc5fab8248737c605f9dbd524415a270c7c) | UsdcMerkleAirdrop transfers USDC to thomas0903 | UsdcMerkleAirdrop | thomas0903 | 0.01 USDC | 11277425 |
| [0x0d4c7939...](https://sepolia.etherscan.io/tx/0x0d4c79393ec7382faa3b3668a3b00c7a9b72140f5e19378c0e27a393c8a48bb8) | UsdcMerkleAirdrop transfers USDC to marmayer | UsdcMerkleAirdrop | marmayer | 0.01 USDC | 11277426 |
| [0x75d3130b...](https://sepolia.etherscan.io/tx/0x75d3130b5f62faf44ffbf541d35fcfbe04e68317fd9c98c69a6ebade281a330b) | UsdcMerkleAirdrop transfers USDC to sejmasijaric | UsdcMerkleAirdrop | sejmasijaric | 0.01 USDC | 11277429 |
| [0x2d048b95...](https://sepolia.etherscan.io/tx/0x2d048b95ac37efd6c77533a5a35c2a97b831fd8700f0f89ed62f7bb1d274b98f) | UsdcMerkleAirdrop transfers USDC to nutemmax | UsdcMerkleAirdrop | nutemmax | 0.01 USDC | 11277430 |

## Artifacts

- Raw graph data: [oss-forensics-data.json](oss-forensics-data.json)
- Ethereum-ETL-style export: [oss-forensics-ethereum-etl-style.json](oss-forensics-ethereum-etl-style.json)
- Static visual: [oss-forensics-graph.svg](oss-forensics-graph.svg)
- Interactive dashboard: [oss-forensics-dashboard.html](oss-forensics-dashboard.html)
