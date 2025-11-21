# Base Tapping Game

A miniapp built on Base blockchain where users can play a tapping game after connecting their wallet and sending a small transaction.

## Features

- Wallet connection to Base network
- Transaction requirement (0.0005 ETH) to start playing
- Tap-based point earning system
- Leaderboard showing top 20 players
- Farcaster integration with farcaster.json manifest

## How to Play

1. Connect your wallet on Base network
2. Send 0.0005 ETH transaction to developer wallet
3. Start tapping to earn points
4. Compete on the leaderboard

## Development

### Prerequisites

- Node.js
- npm or yarn
- MetaMask or another Ethereum wallet

### Installation

```bash
npm install
```

### Running the App

```bash
npm run dev
```

The app will be available at http://localhost:3000

## Deployment

To deploy this app as a Base miniapp:

1. Update the farcaster.json file with your domain and app information
2. Deploy to a hosting service (Vercel, Netlify, etc.)
3. Verify ownership using the Base Build Account association tool
4. Sign the manifest with your wallet

## Configuration

Before deploying, make sure to update:

- Developer wallet address in `src/lib/baseConfig.ts`
- URLs in `public/.well-known/farcaster.json`
- App name and description in `public/.well-known/farcaster.json`

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- Wagmi
- Viem
- Base blockchain