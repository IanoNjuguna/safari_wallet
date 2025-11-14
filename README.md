# safari_wallet

![React](https://img.shields.io/badge/-React-333333?style=for-the-badge&logo=react&logoColor=61dbfb)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![TypeScript](https://img.shields.io/badge/-TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![SCSS](https://img.shields.io/badge/-SCSS-cd6799?style=for-the-badge&logo=SASS&logoColor=white)
![Base](https://img.shields.io/badge/Coinbase-0052FF?style=for-the-badge&logo=Coinbase&logoColor=white)
![Pnpm](https://img.shields.io/badge/pnpm-yellow?style=for-the-badge&logo=pnpm&logoColor=white)


A non-custodial wallet that works anywhere; even where NFC fails.

`Built for the next billion users.`

## Cashless ≠ Inclusive

At ETH Safari 2025, payments went fully cashless, but with a catch: you needed NFC.

This created hidden barriers:

 1. >Popular budget devices don't have NFC.

 2. >NFC is unreliable in crowded places.

 3. >No fallback, no access. If your phone lacks NFC or the terminal glitches, you’re locked out.

For crypto’s promise of universal financial access to become a reality, payments need to work on all devices.

Safari Wallet is a non-custodial EVM wallet designed for the real world.

We complement NFC dependency with a resilient and accessible alternatives, so you never miss a payment.

On Safari Wallet, even $50 phones without NFC can send, receive, and interact with dApps.

## Key Features

*Asset Tracking*:

	Fetches the native cryptocurrency balance (e.g., ETH, MATIC) for a specified chain.

	Retrieves the current holdings and historical balances for ERC20 tokens (like stablecoins or other custom tokens).

*Transaction Data*:

	Fetches a detailed list of all past transactions associated with a wallet address.

	Retrieves records for specific ERC20 token transfers and NFT transfers (sends and receipts).

*NFT Management*:

	Fetches all NFTs owned by the wallet, complete with their enriched metadata and optimized images.

*Identity/Security*:

	The blueprint will typically include integration steps for authenticating users, often using solutions like `WalletConnect` to verify on-chain identity and manage session security.

	Support for resolving human-readable names like ENS (Ethereum Name Service) or Unstoppable Domains to their corresponding wallet addresses.

## Technologies Used

We use the Moralis Web3 Data API for fetching and displaying blockchain data.

*Moralis API Integration*:

	The application initializes the Moralis SDK by providing an API key. This API key grants the app access to Moralis’s indexed, cross-chain blockchain data.

*Data Fetching*:

	When the user navigates the app (e.g., views their balance or transaction history), the code makes secure API calls to the appropriate Moralis EVM API endpoints.

*Data Processing*:

	Moralis processes these requests, retrieving highly optimized and decoded data from various blockchains (Ethereum Virtual Machine chains like Ethereum, Polygon, BSC, etc.).

*Frontend Display*:

	The app receives the structured data (e.g., token balances, transaction lists, NFT metadata) and renders, creating the user interface for the wallet.

## Prerequisites

- Git
- NodeJs
- pnpm

## Run the Frontend

- Install dependencies

```sh
pnpm i
```

- Fill in the environment variables in the `.env` file, refer to the `.env.example` file for the required variables.
- Make sure [configs](./src/configs/) is updated

## Run Dev

```sh
pnpm run dev
```

## Build Prod

```sh
pnpm run build
```

## Run the Backend

```bash
$ cd backend
```

```bash
pnpm i
```

- Fill in the environment variables in the `.env` file, refer to the `.env.example` file for the required variables.
- Create a [CDP API key](https://portal.cdp.coinbase.com/access/api) and save it as `cdp_api_key.json` in the root of the repository, refer to [cdp_api_key.example.json](./cdp_api_key.example.json).

---
### Usage `(in development mode)`

Start the Express Server

```bash
pnpm run dev
```
---

### Usage `(in production mode)`

Build the project

```bash
pnpm run build
```

Start the Express Server

```bash
pnpm start
```
