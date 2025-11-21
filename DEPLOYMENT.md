# Deployment Guide

## Prerequisites

1. Node.js installed
2. A Base network compatible wallet (MetaMask, Coinbase Wallet, etc.)
3. Some Base ETH for gas fees
4. A hosting account (Vercel recommended)

## Steps to Deploy

### 1. Install Dependencies

Run the setup script:
```
setup.bat
```

Or manually install dependencies:
```
npm install
```

### 2. Configure the App

Before deploying, you need to update the following:

1. **Developer Wallet Address**:
   - Open `src/lib/baseConfig.ts`
   - Replace the placeholder address with your actual wallet address

2. **Farcaster Manifest**:
   - Open `public/.well-known/farcaster.json`
   - Update all URLs to match your deployment domain
   - Update the app name and description if needed

### 3. Test Locally

Run the development server:
```
start.bat
```

Or manually start:
```
npm run dev
```

Visit `http://localhost:3000` to test the app locally.

### 4. Build for Production

Create a production build:
```
npm run build
```

### 5. Deploy to Vercel

1. Create an account at [Vercel](https://vercel.com/)
2. Install Vercel CLI: `npm install -g vercel`
3. Deploy: `vercel --prod`

### 6. Configure Farcaster Integration

1. Visit the [Base Build Account Association Tool](https://base.org/build/account-association)
2. Enter your deployed domain
3. Follow the instructions to verify ownership and sign the manifest

### 7. Update the Manifest

After verification, update the `accountAssociation` section in your `farcaster.json` file with the generated values.

## Troubleshooting

### Common Issues

1. **Wallet Connection Issues**:
   - Ensure you're on the Base network
   - Check that you have sufficient Base ETH for transactions

2. **Transaction Failures**:
   - Verify the developer wallet address is correct
   - Ensure the user has sufficient funds for the 0.0005 ETH transaction

3. **Farcaster Integration Issues**:
   - Double-check that the farcaster.json file is accessible at `/.well-known/farcaster.json`
   - Ensure all URLs in the manifest are HTTPS

## Updating the App

To update the app after deployment:

1. Make your changes
2. Commit and push to your repository
3. Redeploy using Vercel or your chosen hosting platform
4. If you changed the manifest, re-verify ownership

## Support

For issues with Base integration, visit [Base Documentation](https://docs.base.org/)
For issues with Farcaster integration, visit [Farcaster Documentation](https://docs.farcaster.xyz/)