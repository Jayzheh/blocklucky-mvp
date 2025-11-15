# BlockLucky Frontend

Modern, minimalistic Next.js frontend for the BlockLucky decentralized lottery.

## Features

- Connect MetaMask wallet
- View lottery stats in real-time
- Buy lottery tickets
- Pick winner (contract owner only)
- Modern gradient UI with Tailwind CSS

## Setup

1. Install dependencies:
```bash
npm install
```

2. Make sure your Hardhat local node is running:
```bash
# In the root blocklucky directory
npx hardhat node
```

3. Deploy the contract (if not already deployed):
```bash
npx hardhat run scripts/deploy.ts --network localhost
```

4. Update contract address in `lib/constants.ts` if needed (current: `0x5FbDB2315678afecb367f032d93F642f64180aa3`)

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## MetaMask Configuration

1. Add Hardhat Network to MetaMask:
   - Network Name: `Hardhat Local`
   - RPC URL: `http://127.0.0.1:8545`
   - Chain ID: `31337`
   - Currency Symbol: `ETH`

2. Import a test account from Hardhat node output (use the private key)
   - Example: Account #0 private key: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`

## Contract Details

- **Address**: `0x5FbDB2315678afecb367f032d93F642f64180aa3`
- **Network**: Hardhat Local (Chain ID: 31337)
- **ABI**: Located in `lib/constants.ts`

## Tech Stack

- Next.js 15
- TypeScript
- Tailwind CSS
- Ethers.js v6
- React Hooks

## Project Structure

```
frontend/
├── app/
│   ├── page.tsx          # Main lottery interface
│   └── globals.css       # Global styles
├── hooks/
│   └── useLottery.ts     # Custom hook for lottery contract interaction
├── lib/
│   └── constants.ts      # Contract address and ABI
└── types/
    └── ethereum.d.ts     # TypeScript declarations for window.ethereum
```
