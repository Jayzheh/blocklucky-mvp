# ⚓ BlockLucky - Eitherbay's Decentralized Lottery

A transparent, smart contract-powered lottery system built for the fictional harbor town of Eitherbay. This MVP demonstrates a fair, on-chain lottery where all draws and transactions are publicly verifiable.

![Ethereum](https://img.shields.io/badge/Ethereum-Smart%20Contracts-3C3C3D?logo=ethereum)
![Solidity](https://img.shields.io/badge/Solidity-^0.8.24-363636?logo=solidity)
![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![Hardhat](https://img.shields.io/badge/Hardhat-Local%20Network-yellow)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running Locally](#running-locally)
- [Testing](#testing)
- [Contract Limitations](#contract-limitations)
- [Technologies Used](#technologies-used)
- [Assignment Context](#assignment-context)

---

## 🌊 Overview

**BlockLucky** is Eitherbay's official decentralized lottery — a demonstration of how blockchain technology can bring transparency and fairness to community gaming. Built on Ethereum smart contracts, every draw is verifiable, every transaction is public, and every citizen has an equal chance to win.

This project was developed as an MVP for the BlockLucky/Eitherbay assignment, showcasing:
- Smart contract development with Solidity
- Frontend integration with ethers.js
- Transparent, on-chain lottery mechanics
- Modern web3 dApp architecture

---

## ✨ Features

### Smart Contract
- **Fixed ticket price** per lottery round
- **Maximum player limit** before draw
- **Automatic winner selection** using pseudo-random on-chain data
- **Instant prize distribution** to winner
- **Event emission** for all major actions
- **Transparent state** - all data publicly readable

### Frontend (Next.js)
- 🎨 **Eitherbay-themed UI** with nautical harbor town aesthetics
- 🔗 **MetaMask integration** for wallet connection
- 📊 **Real-time stats** updating every 5 seconds
- 🎫 **Buy tickets** directly from the interface
- 🎲 **Draw winners** when lottery is full
- 🔍 **Public transparency panel** showing contract state
- ⚠️ **Contract limitations** clearly documented
- 📱 **Responsive design** for all screen sizes

---

## 📁 Project Structure

```
blocklucky/
├── contracts/
│   └── Lottery.sol              # Main lottery smart contract
├── test/
│   └── Lottery.test.ts          # Contract unit tests
├── scripts/
│   └── deploy.ts                # Deployment script
├── frontend/
│   ├── app/
│   │   ├── page.tsx             # Main lottery UI (Eitherbay themed)
│   │   └── globals.css          # Global styles
│   ├── hooks/
│   │   └── useLottery.ts        # Custom hook for contract interaction
│   ├── lib/
│   │   └── constants.ts         # Contract address and ABI
│   └── types/
│       └── ethereum.d.ts        # TypeScript declarations
├── hardhat.config.ts            # Hardhat configuration
└── package.json                 # Project dependencies
```

---

## 🚀 Installation

### Prerequisites

- **Node.js** v18.0.0 or higher (v22+ recommended for Hardhat)
- **npm** or **yarn**
- **MetaMask** browser extension

### Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd blocklucky
```

### Step 2: Install Dependencies

**Install root dependencies (Hardhat & smart contracts):**
```bash
npm install
```

**Install frontend dependencies:**
```bash
cd frontend
npm install
cd ..
```

---

## 🏃 Running Locally

### Step 1: Start Hardhat Local Network

Open a terminal and run:

```bash
npx hardhat node
```

This starts a local Ethereum network at `http://127.0.0.1:8545` with 20 test accounts, each funded with 10,000 ETH.

**Keep this terminal running** - this is your local blockchain.

### Step 2: Deploy the Contract

In a **new terminal**, deploy the lottery contract:

```bash
npx hardhat run scripts/deploy.ts --network localhost
```

You should see output like:
```
Lottery deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
ABI: [...]
```

**Important:** If you restart the Hardhat node, you'll need to redeploy the contract and update the address in `frontend/lib/constants.ts`.

### Step 3: Configure MetaMask

1. **Add Hardhat Network to MetaMask:**
   - Network Name: `Hardhat Local`
   - RPC URL: `http://127.0.0.1:8545`
   - Chain ID: `31337`
   - Currency Symbol: `ETH`

2. **Import a Test Account:**
   - Copy any private key from the Hardhat node output
   - In MetaMask: Account Menu → Import Account → Paste private key
   - Example: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`

### Step 4: Start the Frontend

In a **new terminal**:

```bash
cd frontend
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 5: Use the Lottery

1. **Connect your MetaMask** wallet (make sure you're on Hardhat Local network)
2. **Buy a ticket** - costs 0.01 ETH (or whatever ticket price was set during deployment)
3. **Wait for other players** - the lottery closes when `maxPlayers` is reached
4. **Draw winner** - once full, anyone can trigger the winner selection
5. **Winner gets the pot** - prize is automatically transferred

---

## 🧪 Testing

### Run All Tests

```bash
npx hardhat test
```

### Run Specific Test File

```bash
npx hardhat test test/Lottery.test.ts
```

### Test Coverage

The test suite includes:
- ✅ Deployment validation
- ✅ Ticket purchase functionality
- ✅ Winner selection mechanism
- ✅ Edge cases and error conditions
- ✅ Event emission verification

**Expected Output:**
```
  Lottery Contract
    Deployment
      ✓ Should set the correct ticket price
      ✓ Should set the correct max players
      ✓ Should start with lottery open
    Buying Tickets
      ✓ Should allow buying tickets with correct price
      ✓ Should close lottery when max players reached
      ✓ Should revert if wrong price sent
    Picking Winner
      ✓ Should pick a winner and transfer pot
      ✓ Should reset lottery after picking winner
```

---

## ⚠️ Contract Limitations

This is an **MVP for demonstration purposes**. Known limitations include:

### 1. **Randomness is NOT Production-Ready**
- Uses `block.prevrandao` for randomness
- **Vulnerable to miner manipulation**
- For production, use **Chainlink VRF** or similar oracle service

### 2. **No Access Control**
- Anyone can call `pickWinner()`
- No owner/admin privileges
- For production, add **role-based access control**

### 3. **Fixed Parameters**
- Ticket price and max players set at deployment
- Cannot be changed after deployment
- For production, make these **configurable by owner**

### 4. **Requires Exact Player Count**
- Lottery must have exactly `maxPlayers` to draw winner
- Cannot draw with fewer players
- For production, add **flexible draw conditions**

### 5. **No Ticket Refunds**
- If lottery doesn't fill, funds are stuck
- No mechanism to cancel and refund
- For production, add **timeout and refund mechanism**

### 6. **Local Testing Only**
- Designed for Hardhat local network (Chain ID: 31337)
- Not audited or tested on mainnet
- **DO NOT deploy to mainnet** with real funds

### 7. **Gas Optimization**
- Not optimized for gas efficiency
- Uses dynamic arrays which can be expensive
- For production, optimize storage and loops

---

## 🛠 Technologies Used

### Smart Contracts
- **Solidity** ^0.8.24 - Contract language
- **Hardhat** 3.x - Development environment
- **Ethers.js** v6 - Ethereum library
- **Mocha** - Testing framework

### Frontend
- **Next.js** 16 - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Ethers.js** v6 - Web3 integration
- **React Hooks** - State management

### Development Tools
- **ESLint** - Code linting
- **TypeScript** - Type checking
- **Git** - Version control

---

## 📝 Assignment Context

This MVP dApp was developed for the **BlockLucky/Eitherbay assignment** to demonstrate:

1. **Smart contract development** - Building a functional lottery on Ethereum
2. **Frontend integration** - Creating a user-friendly web3 interface
3. **Transparency** - All contract state and actions are publicly verifiable
4. **Storytelling** - Themed around the fictional harbor town of Eitherbay

**Eitherbay** is a fictional harbor town that values transparency and fairness in community activities. This lottery system exemplifies how blockchain technology can serve public good by ensuring every citizen has equal access and visibility into the system.

### Key Assignment Requirements Met:
- ✅ Transparent, on-chain lottery mechanism
- ✅ Public contract state viewable by anyone
- ✅ Smart contract with proper events and error handling
- ✅ Modern, responsive frontend with Eitherbay branding
- ✅ Clear documentation of limitations
- ✅ Complete installation and testing instructions

---

## 🔒 Security Notice

**⚠️ NOT FOR PRODUCTION USE**

This project is for **demonstration and educational purposes only**. It has:
- ❌ Not been audited
- ❌ Not been tested on mainnet
- ❌ Known security limitations (see Contract Limitations)
- ❌ Pseudo-random number generation unsuitable for real funds

**Do not use with real money or deploy to Ethereum mainnet.**

---

## 📜 License

MIT License - This is demonstration software for educational purposes.

---

## 👥 Contributing

This is an assignment project. For issues or questions:
1. Check the [Contract Limitations](#contract-limitations) section
2. Review the test suite for expected behavior
3. Ensure Hardhat node is running on correct port
4. Verify MetaMask is connected to Hardhat Local network

---

## 🎯 Quick Start Summary

```bash
# Terminal 1: Start local blockchain
npx hardhat node

# Terminal 2: Deploy contract
npx hardhat run scripts/deploy.ts --network localhost

# Terminal 3: Start frontend
cd frontend && npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) and connect MetaMask!

---

## 📊 Presentation

View the project presentation: [BlockLucky/Eitherbay Canva Presentation](https://www.canva.com/design/DAG4fXSmcm8/YOWXm0v7V_SSpyU9avXavQ/edit?utm_content=DAG4fXSmcm8&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton)

---

**Built with ⚓ for the harbor town of Eitherbay**
