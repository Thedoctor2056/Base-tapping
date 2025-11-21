# Configuration Guide

This guide explains how to configure the Base Tapping Game for deployment.

## Required Configuration Changes

Before deploying your app, you must update the following placeholder values:

### 1. Developer Wallet Address

**File**: `src/lib/baseConfig.ts`

**Current Value**:
```typescript
export const DEVELOPER_WALLET_ADDRESS = '0x1234567890123456789012345678901234567890'
```

**Instructions**:
1. Replace the placeholder address with your actual Ethereum wallet address
2. Ensure the address is a valid Base network address
3. Double-check the address for accuracy to avoid lost funds

### 2. Farcaster Manifest Configuration

**File**: `public/.well-known/farcaster.json`

**Fields to Update**:
- `iconUrl`: URL to your app's icon (1024x1024 PNG)
- `homeUrl`: Your deployed app's main URL
- `splashImageUrl`: URL to your splash screen image (200x200)
- `heroImageUrl`: URL to your hero image (1200x630)
- `screenshotUrls`: URLs to app screenshots (1284x2778)

**Current Values**:
```json
"iconUrl": "https://base-tapping-game.vercel.app/icon.png",
"homeUrl": "https://base-tapping-game.vercel.app",
"splashImageUrl": "https://base-tapping-game.vercel.app/splash.png",
"heroImageUrl": "https://base-tapping-game.vercel.app/hero.png",
"screenshotUrls": [
  "https://base-tapping-game.vercel.app/screenshot1.png",
  "https://base-tapping-game.vercel.app/screenshot2.png"
]
```

### 3. Account Association (Post-Deployment)

After deploying your app, you'll need to update the account association section:

**Fields to Update**:
- `header`: Encoded header from the Base Build tool
- `payload`: Encoded payload from the Base Build tool
- `signature`: Signature from the Base Build tool

**Current Values**:
```json
"accountAssociation": {
  "header": "",
  "payload": "",
  "signature": ""
}
```

## How to Get Account Association Values

1. Deploy your app to a public URL
2. Visit the [Base Build Account Association Tool](https://base.org/build/account-association)
3. Enter your deployed domain
4. Follow the instructions to sign the manifest
5. Copy the generated values into your farcaster.json file

## Image Requirements

### Icon
- Format: PNG
- Size: 1024x1024 pixels
- Background: Preferably not transparent

### Splash Image
- Format: PNG
- Size: 200x200 pixels
- Background: Any color that matches your app's theme

### Hero Image
- Format: PNG or JPG
- Size: 1200x630 pixels (1.91:1 aspect ratio)
- Content: Promotional image for your app

### Screenshots
- Format: PNG or JPG
- Size: 1284x2778 pixels (portrait)
- Content: Actual screenshots of your app in action

## Testing Configuration

After updating all configuration values:

1. Run the app locally using `npm run dev`
2. Verify that all images load correctly
3. Test wallet connection
4. Test transaction sending
5. Verify the farcaster.json file is accessible at `/.well-known/farcaster.json`

## Common Issues and Solutions

### Wallet Connection Issues
- Ensure you're using a Base network compatible wallet
- Check that your wallet is connected to the Base network, not Ethereum mainnet

### Transaction Failures
- Verify the developer wallet address is correct
- Ensure users have sufficient Base ETH for gas fees
- Check that the transaction amount is correctly formatted in wei

### Farcaster Integration Issues
- Ensure the farcaster.json file is publicly accessible
- Verify all URLs in the manifest use HTTPS
- Check that the account association values are correctly formatted

## Need Help?

For issues with Base integration, visit [Base Documentation](https://docs.base.org/)
For issues with Farcaster integration, visit [Farcaster Documentation](https://docs.farcaster.xyz/)