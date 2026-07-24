---
title: "Non-transferable tokens"
source: https://docs.kaleido.io/platform/using-the-platform/recipes/non-transferable-tokens
scraped_at: 2026-07-23T16:09:51.152Z
---

# Non-transferable tokens

Create tokens that are bound to a single address and cannot be transferred.

![non transferable tokens](../../../../../assets/docs.kaleido.io/platform/assets/images/non-transferable-tokens-5308710b5bf133e4bb09e20394f7e515.png)

- Digital content uploaded or generated via template
- Digital content published to shared storage system
- Digital content pinned on smart contract as a minted NFT
- NFT owned by single entity
- NFT ownership **can not** be transferred or traded

<details>
<summary>Good for</summary>

- Identity claims
- Credentials
- Non-changing information

</details>

<details>
<summary>Works well with</summary>

- Identity mapping
- Trusted bridge
- Asset indexer

</details>

<details>
<summary>Prerequisites &amp; corequisites</summary>

- None

</details>

<details>
<summary>Consider alternatives if</summary>

- there is a need to transfer the NFT after it is minted to an account.

</details>

## Implementation notes[​](./index.md#implementation-notes "Direct link to Implementation notes")

- Create NFTs that are assigned to a single wallet at minting time and can never be transferred away.
- Use them to represent identity claims, credentials, or other non-changing information.

## Preparation[​](./index.md#preparation "Direct link to Preparation")

#### Background

NFTs are a fundamental building block of blockchain ecosystems, and can be used to represent ownership of endless types of digital and physical items. Non-transferable tokens (NTTs) are a subclass of NFTs, with the important distinction that they can never be transferred. They are minted by a token creator directly into a recipient wallet, and are forever bound to that account.

These types of tokens can be used for representing non-transferable information about the person or entity that owns the account. Some examples could include tokens that represent:

- public verification of identity
- memberships and privileges
- attendance at an event
- achievements, credentials, and certifications

#### Co-requisites

This recipe builds on concepts of ERC-721 NFTs, and as such you should configure an [ERC-721 Indexer](../indexing/erc721-indexing/index.md) to index information about the tokens into the asset manager data model. However, because this recipe deals with the creation of a custom ERC-721 contract, it will be most beneficial to complete the steps here before configuring indexing.

## Usage[​](./index.md#usage "Direct link to Usage")

### Example implementation[​](./index.md#example-implementation "Direct link to Example implementation")

A simple form of NTT can be built by extending ERC-721 and adding logic to disallow transfers. To do this, use **Contract manager** to generate a new contract with the following parameters:

- Contract type: **Non-fungible: ERC-721**
- Name: **ERC721NonTransferable**
- Symbol: **ERC721NTT**
- Features: select **Mintable**, **Auto increment IDs**, and **Burnable**

Then select the "Open in Remix" button to begin customizing the contract.

The [OpenZeppelin samples](https://github.com/OpenZeppelin/openzeppelin-contracts) (upon which the generation wizard is based) provide an `_update` method that can be overridden to customize transfer behavior. Add this implementation to the contract code:

```
function _update(    address to,    uint256 tokenId,    address auth) internal virtual override returns (address) {    require(to == address(0) || _ownerOf(tokenId) == address(0), "Token is not transferable");    return super._update(to, tokenId, auth);}
```

Note: If Remix reports compilation errors, this method may be incompatible with the version of the samples selected (the names and parameters of the hook methods have changed frequently in different versions). In that case, check below for complete contracts verified against specific base versions of the ERC-721 samples.

<details>
<summary>View full code sample based on OpenZeppelin 5.0.2</summary>

```
pragma solidity ^0.8.9;import "@openzeppelin/contracts@^5.0.2/token/ERC721/ERC721.sol";import "@openzeppelin/contracts@^5.0.2/token/ERC721/extensions/ERC721Burnable.sol";import "@openzeppelin/contracts@^5.0.2/access/Ownable.sol";contract ERC721NonTransferable is ERC721, ERC721Burnable, Ownable {    uint256 private _nextTokenId;    constructor() ERC721("Token", "TKN") Ownable(_msgSender()) {}    function safeMint(address to) public onlyOwner {        uint256 tokenId = _nextTokenId++;        _safeMint(to, tokenId);    }    function _update(        address to,        uint256 tokenId,        address auth    ) internal virtual override returns (address) {        require(to == address(0) || _ownerOf(tokenId) == address(0), "Token is not transferable");        return super._update(to, tokenId, auth);    }}
```

</details>

<details>
<summary>View full code sample based on OpenZeppelin 4.7.3</summary>

```
pragma solidity ^0.8.9;import "@openzeppelin/contracts@4.7.3/token/ERC721/ERC721.sol";import "@openzeppelin/contracts@4.7.3/token/ERC721/extensions/ERC721Burnable.sol";import "@openzeppelin/contracts@4.7.3/access/Ownable.sol";import "@openzeppelin/contracts@4.7.3/utils/Counters.sol";contract ERC721NonTransferable is ERC721, ERC721Burnable, Ownable {    using Counters for Counters.Counter;    Counters.Counter private _tokenIdCounter;    constructor() ERC721("Token", "TKN") {}    function safeMint(address to) public onlyOwner {        uint256 tokenId = _tokenIdCounter.current();        _tokenIdCounter.increment();        _safeMint(to, tokenId);    }    function _beforeTokenTransfer(        address from,        address to,        uint256 tokenId    ) internal virtual override {        require(from == address(0) || to == address(0), "Token is not transferable");        super._beforeTokenTransfer(from, to, tokenId);    }}
```

</details>

After successfully compiling the contract in Remix, return to **Contract manager** and choose the option to "Upload ABI and bytecode". Copy and paste the ABI and bytecode from the "Solidity compiler" tab in Remix.

Deploy the build, then create a contract API in FireFly. Interact with the contract, and you'll see that minting is allowed, but all transfers should be blocked.

### Soulbound tokens[​](./index.md#soulbound-tokens "Direct link to Soulbound tokens")

The concept of NTTs is frequently tied into discussions around so-called "soulbound" tokens. The term "soulbound" originated with a 2022 paper titled ["Decentralized Society: Finding Web3's Soul"](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4105763). The paper discusses ideas and problems around a notion of "souls" in web3 as self-sovereign identities - these souls would be tied to an Ethereum account, would be fully provable to belong to a specific human in the world, would provide highly configurable management of one's web3 identity, and would never be possible to lose even in the event of a lost private key (due to a complex and decentralized social graph that would enable account recovery by voting from peers). If and when such a system of "souls" could be constructed, NTTs could provide an interesting part of the system as well, as a tool for attaching claims and achievements to a soul (hence the "soulbound" naming).

Many ERCs have also adopted the "soulbound" terminology, generally focusing on some form of NTT and proposing an extension to (or alternative to) ERC-721. Examples include [ERC-5114](https://eips.ethereum.org/EIPS/eip-5114), [ERC-5192](https://eips.ethereum.org/EIPS/eip-5192), and [ERC-5484](https://eips.ethereum.org/EIPS/eip-5484).

While none of these proposals help to solve the wider problems around establishing and maintaining a network of "soul" identities, at the very least they can provide additional starting points for implementing NTT functionality.

## Conclusion[​](./index.md#conclusion "Direct link to Conclusion")

Non-transferable tokens provide a useful variant of NFTs that can serve as an immutable record of claims, actions, and achievements. By leveraging the code samples in this recipe, you can begin to build applications that utilize them. Adding on a [token indexer](../indexing/erc721-indexing/index.md) will also allow you to track the creation and ownership of these tokens, to help build a complete picture of your data model.
