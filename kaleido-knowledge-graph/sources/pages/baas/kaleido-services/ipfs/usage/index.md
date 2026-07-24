---
title: "IPFS Usage"
source: https://docs.kaleido.io/baas/kaleido-services/ipfs/usage
scraped_at: 2026-07-24T12:49:53.270Z
---

# IPFS Usage

IPFS allows you to securely store and share large files across multiple peer-to-peer file sharing protocol

## Interacting with IPFS[​](./index.md#interacting-with-ipfs "Direct link to Interacting with IPFS")

The easiest way to interact with IPFS is via the Kaleido console and the simple IPFS user interface. From your environment panel:

- Hover on **IPFS** in the left-hand navigation and click the runtime name that you wish to access.

![IPFS Selection](../../../../../assets/docs.kaleido.io/baas/assets/images/ipfs_select-7b81d0f47528b7364dae26ac59a0f82a.png)

- Click the **OPEN WEB UI** button at the side of the screen.

![Open IPFS Home](../../../../../assets/docs.kaleido.io/baas/assets/images/ipfs_ui_open-2ff295d829d2ba4be59bd0855e7d7196.png)

- This will open a new window within which you can interact with your IPFS node and the rest of the network.

## IPFS Web UI[​](./index.md#ipfs-web-ui "Direct link to IPFS Web UI")

### Home screen[​](./index.md#home-screen "Direct link to Home screen")

The Home screen within the IPFS UI will display specific details about the IPFS node. Namely it exposes: Peer ID, Protocol Version, Agent Version and Public Key.

![IPFS Home](../../../../../assets/docs.kaleido.io/baas/assets/images/ipfs_home-de4bb2e28ae47e0e3bb003e5a7c71a1f.png)

### Connections screen[​](./index.md#connections-screen "Direct link to Connections screen")

The Connections screen displays all other IPFS nodes that are active in the environment. A peer to peer gossip protocol allows all IPFS nodes to immediately discover newly joined peers.

![IPFS Connections](../../../../../assets/docs.kaleido.io/baas/assets/images/ipfs_connections-e3c579e9756080768ba5f0ebd4ed464e.png)

### Files screen[​](./index.md#files-screen "Direct link to Files screen")

Use the Files screen to create directory structures and upload files/images to the network. Create a new directory by clicking the Create Folder hyperlink and inputting a name for the folder. Add a new file to the network by clicking the Upload hyperlink and then selecting the desired file on your local system. If you want to upload the file into an existing directory, click into the folder and then use the Upload hyperlink.

![IPFS Files](../../../../../assets/docs.kaleido.io/baas/assets/images/ipfs_files-c196e575263c90a5a551617cfcac6670.png)

### Directed Acyclic Graph (DAG) screen[​](./index.md#directed-acyclic-graph-dag-screen "Direct link to Directed Acyclic Graph (DAG) screen")

Use the DAG screen to view directory contents and to see the various shards of specific files. The DAG screen is particularly useful when you want to see a listing of all files in a directory and/or you want to download specific portions of a file. For example, perhaps you only want the first five minutes of an uploaded video.

![IPFS DAG](../../../../../assets/docs.kaleido.io/baas/assets/images/ipfs_dag-66a49ff3337ea6b8e221d12e43a68cad.png)

## IPFS API[​](./index.md#ipfs-api "Direct link to IPFS API")

> Since `1.0.36` , IPFS version available on kaleido is `0.5.0`, which comes with some breaking API changes. See details [here](https://github.com/ipfs/kubo/blob/master/CHANGELOG.md#post-only)

If you prefer to programmatically interact with your IPFS node(s) there are two convenient endpoints for file upload and retrieval – `/add` & `/cat`

### Upload[​](./index.md#upload "Direct link to Upload")

To upload a file use the `/add` endpoint and specify the path to file on your local machine. This call is a --form entry with the name of the entry specified as “path” and the route to the local file supplied as a value. The IPFS endpoint must be fronted by a valid set of application credentials created against the same membership that provisioned the node.

For example, to upload a text file named `file.txt` from your `$HOME` directory:

```
curl --form "path=@/Users/johndoe/file.txt" https://u0kxkv4m7p:YFdCpp72cShpFqrhmy-EvBPUBzo9wgN1kVL5bs2e8Kg@zzol84uiv1-u0m93jbc8p-ipfs.kaleido.io/api/v0/add | jq
```

This will return a JSON object containing the file name, the hash and the file size.

For example:

```
{    "Name": "file.txt",    "Hash": "QmfM2r8seH2GiRaC4esTjeraXEachRt8ZsSeGaWTPLyMoG",    "Size": "21"}
```

### Download[​](./index.md#download "Direct link to Download")

Use the `/cat` endpoint along with a file hash to retrieve an uploaded file. By default files are returned as text representations of the referenced hash, therefore you are responsible for supplying a file name with the proper extension in order to successfully download properly formatted files. For example, to retrieve a .png file and output it into your `$HOME` directory:

#### Pre IPFS v0.5[​](./index.md#pre-ipfs-v05 "Direct link to Pre IPFS v0.5")

```
curl https://u0kxkv4m7p:YFdCpp72cShpFqrhmy-EvBPUBzo9wgN1kVL5bs2e8Kg@zzol84uiv1-u0m93jbc8p-ipfs.kaleido.io/api/v0/cat/{file-hash} -o /Users/johndoe/image.png
```

#### IPFS v0.5 or greater[​](./index.md#ipfs-v05-or-greater "Direct link to IPFS v0.5 or greater")

```
curl -X POST https://u0kxkv4m7p:YFdCpp72cShpFqrhmy-EvBPUBzo9wgN1kVL5bs2e8Kg@zzol84uiv1-u0m93jbc8p-ipfs.kaleido.io/api/v0/cat/{file-hash} -o /Users/johndoe/image.png
```
