# ⚓ BlockLucky Frontend - Eitherbay Edition

Modern, Eitherbay-themed Next.js frontend for the BlockLucky decentralized lottery. Features a nautical harbor town design with navy, gold, and sky blue color scheme.

## Features

### User Interface
- 🎨 **Eitherbay Branding** - Harbor town themed with anchor motifs and wave patterns
- 🌊 **Nautical Design** - Navy/gold/sky blue color scheme with subtle wave SVG background
- 🔗 **MetaMask Integration** - Seamless wallet connection
- 📊 **Real-time Stats** - Auto-updating every 5 seconds
- 🎫 **Buy Tickets** - One-click ticket purchase
- 🎲 **Draw Winners** - Trigger winner selection when lottery is full
- 📱 **Responsive Design** - Works on all screen sizes

### Dashboard Panels
- **About Lottery** - Collapsible panel explaining Eitherbay's lottery system
- **Public Transparency** - Shows contract address and verification features
- **Contract Limitations** - Clear documentation of MVP limitations
- **Assignment Context** - Footer acknowledging educational/demonstration purpose

### Smart Features
- ✅ Network detection (automatically checks for Hardhat local network)
- ✅ Contract validation (verifies contract is deployed before loading)
- ✅ Helpful error messages (guides users when things go wrong)
- ✅ Visual feedback (loading states, disabled buttons with tooltips)
- ✅ Account change detection (auto-updates when switching MetaMask accounts)

## Eitherbay Theme Elements

### Branding
- **Title**: "BlockLucky - Eitherbay's Official Decentralized Lottery"
- **Tagline**: Harbor town community lottery theme
- **Language**: "Citizens" instead of "Players", "Town Jackpot" instead of "Pot"
- **Icons**: Anchors (⚓), waves (🌊), ships (⛵), and nautical motifs

### Color Palette
- **Navy Blue**: Primary background gradients
- **Gold/Amber**: Accent colors for highlights and CTAs
- **Sky Blue**: Info panels and borders
- **Slate**: Secondary backgrounds

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Hardhat Node

In the root `blocklucky` directory:

```bash
npx hardhat node
```

### 3. Deploy Contract

```bash
npx hardhat run scripts/deploy.ts --network localhost
```

### 4. Update Contract Address (if needed)

If the deployed address differs from `0x5FbDB2315678afecb367f032d93F642f64180aa3`, update it in:

```typescript
// lib/constants.ts
export const CONTRACT_ADDRESS = "0xYourNewAddress";
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## MetaMask Configuration

### Add Hardhat Network

1. Open MetaMask
2. Click network dropdown → "Add Network"
3. Enter details:
   - **Network Name**: `Hardhat Local`
   - **RPC URL**: `http://127.0.0.1:8545`
   - **Chain ID**: `31337`
   - **Currency Symbol**: `ETH`

### Import Test Account

1. Copy a private key from Hardhat node output
2. MetaMask → Account icon → "Import Account"
3. Paste private key
4. Example: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`

## Usage

1. **Connect Wallet** - Click "Connect MetaMask" button
2. **Check Status** - View current lottery round stats
3. **Buy Ticket** - Click "Buy Ticket" when lottery is open
4. **Wait for Full** - Lottery closes when max citizens reached
5. **Draw Winner** - Click "Draw Winner" when lottery is full
6. **View Results** - Winner address shown in "Last Lucky Eitherbay Resident" panel

## Project Structure

```
frontend/
├── app/
│   ├── page.tsx          # Main Eitherbay-themed lottery UI
│   └── globals.css       # Global styles
├── hooks/
│   └── useLottery.ts     # Custom hook for contract interaction
│                         # - Wallet connection
│                         # - Stats loading with error handling
│                         # - Buy ticket function
│                         # - Pick winner function
│                         # - Network & contract validation
├── lib/
│   └── constants.ts      # Contract address and ABI
├── types/
│   └── ethereum.d.ts     # TypeScript declarations for window.ethereum
└── package.json          # Dependencies and scripts
```

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Ethers.js v6** - Ethereum interaction
- **React Hooks** - State management

## Error Handling

The app provides helpful error messages for common issues:

- ❌ **MetaMask not installed** - Prompts user to install
- ❌ **Wrong network** - Asks to switch to Hardhat Local (Chain ID 31337)
- ❌ **Contract not deployed** - Shows deployment command
- ❌ **Lottery still open** - Explains more players needed
- ❌ **Transaction failures** - Displays user-friendly error messages

## Building for Production

```bash
npm run build
```

Note: This is for demonstration purposes only. Do not deploy to production or use with real funds.

## Key Files

### `lib/constants.ts`
Contains contract address and ABI. Update this if you redeploy the contract.

### `hooks/useLottery.ts`
Main logic for:
- Connecting to MetaMask
- Loading lottery stats
- Buying tickets
- Picking winners
- Network/contract validation

### `app/page.tsx`
UI components including:
- Eitherbay branding
- Wallet connection
- Stats dashboard
- Action buttons
- Transparency panels
- Assignment footer

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Environment Variables

Create `.env.local` for custom configuration (optional):

```bash
# Example - not currently used, values are in constants.ts
NEXT_PUBLIC_CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
NEXT_PUBLIC_RPC_URL=http://127.0.0.1:8545
```

## Troubleshooting

### "Contract not deployed" error
- Ensure Hardhat node is running
- Redeploy contract: `npx hardhat run scripts/deploy.ts --network localhost`
- Update contract address in `lib/constants.ts` if it changed

### "Please switch to Hardhat Local network" error
- Check MetaMask is connected to the right network
- Verify Chain ID is `31337`
- Verify RPC URL is `http://127.0.0.1:8545`

### Stats not loading
- Check browser console for errors
- Verify Hardhat node is running
- Refresh the page
- Try disconnecting and reconnecting wallet

### Transaction fails
- Ensure you have enough ETH (test accounts start with 10,000 ETH)
- Check if lottery is open
- Verify correct ticket price is being sent
- Check browser console for detailed error

## Assignment Context

This frontend was built for the **BlockLucky/Eitherbay assignment** with the following requirements:

✅ Eitherbay branding throughout the UI
✅ Storytelling elements (harbor town, citizens, community lottery)
✅ Public transparency panel showing contract state
✅ Clear documentation of contract limitations
✅ Educational/demonstration disclaimer in footer
✅ Nautical theme with appropriate color scheme

**Note**: This is demonstration software for educational purposes only. Not for production use or real funds.

---

**Built with ⚓ for the harbor town of Eitherbay**
