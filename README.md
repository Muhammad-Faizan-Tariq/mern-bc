# ERC-20 Token Manager

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing ERC-20 tokens on Ethereum-compatible blockchains. Connect your MetaMask wallet, check token balances, and transfer tokens seamlessly.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![React](https://img.shields.io/badge/react-19.2.0-blue.svg)

## 🚀 Features

### 1. **MetaMask Wallet Integration**
   - Connect/disconnect MetaMask wallet
   - Display connected wallet address
   - Show current network (Ethereum, Polygon, BSC, or testnets)
   - Real-time network switching detection

### 2. **Token Balance Checking**
   - Fetch ERC-20 token information by contract address
   - Display token name, symbol, decimals, and balance
   - Support for multiple networks (Mainnet & Testnets)
   - Quick-select buttons for popular test tokens
   - Detailed error messages with helpful suggestions

### 3. **Token Transfer**
   - Transfer ERC-20 tokens to any address
   - Real-time balance validation
   - Gas estimation before transfer
   - Transaction status tracking
   - Backend transaction verification
   - Quick-select test receiver addresses
   - Max amount button for easy transfers

### 4. **User Experience**
   - Modern, responsive UI with Tailwind CSS
   - Tabbed interface for better organization
   - Real-time status updates
   - Color-coded transaction statuses
   - Loading states and error handling
   - Mobile-friendly design

## 📋 Table of Contents

- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [API Endpoints](#-api-endpoints)
- [How It Works](#-how-it-works)
- [Features Breakdown](#-features-breakdown)
- [Testing](#-testing)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)

## 🛠 Tech Stack

### Frontend
- **React 19.2.0** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS 4.1.17** - Utility-first CSS framework
- **Ethers.js 6.15.0** - Ethereum library for blockchain interactions
- **React Query (@tanstack/react-query)** - Data fetching and caching
- **Axios** - HTTP client for API calls
- **MetaMask** - Web3 wallet integration

### Backend
- **Node.js** - Runtime environment
- **Express.js 5.1.0** - Web framework
- **Ethers.js 6.15.0** - Blockchain interaction library
- **Express-validator** - Request validation middleware
- **Winston** - Logging library
- **Chalk** - Terminal string styling
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment variable management

### Development Tools
- **Nodemon** - Auto-restart for development
- **ESLint** - Code linting
- **Git** - Version control

## 📁 Project Structure

```
mern-bc/
├── backend/
│   ├── controllers/
│   │   └── tokenController.js      # Business logic for token operations
│   ├── middlewares/
│   │   ├── validation.js           # Express-validator middleware
│   │   ├── errorHandler.js         # Global error handler
│   │   └── notFound.js             # 404 handler
│   ├── routes/
│   │   └── token.js                 # API route definitions
│   ├── utils/
│   │   ├── AppError.js             # Custom error class
│   │   ├── catchAsync.js           # Async error wrapper
│   │   ├── ethersHelper.js         # Ethers.js utility functions
│   │   ├── logger.js               # Winston logger with chalk
│   │   └── response.js             # Success response helper
│   ├── constants/
│   │   └── messages.js             # Centralized message constants
│   ├── server.js                   # Express server setup
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── tokenApi.js        # API service layer
│   │   ├── components/
│   │   │   ├── Button.jsx          # Reusable button component
│   │   │   ├── Card.jsx            # Card container component
│   │   │   ├── Input.jsx           # Input field component
│   │   │   ├── WalletHeader.jsx   # Header with wallet info
│   │   │   ├── EmptyState.jsx     # Empty state component
│   │   │   ├── NetworkWarning.jsx  # Network warning banner
│   │   │   ├── Tabs.jsx           # Tab navigation
│   │   │   ├── TokenBalanceCard.jsx # Token balance UI
│   │   │   ├── TransferCard.jsx   # Transfer UI
│   │   │   ├── InfoSidebar.jsx    # Information sidebar
│   │   │   ├── StatusAlert.jsx    # Status message component
│   │   │   └── QuickSelect.jsx    # Quick-select buttons
│   │   ├── hooks/
│   │   │   ├── useEthers.js       # Ethers.js hook
│   │   │   ├── useWallet.js       # Wallet operations hook
│   │   │   ├── useTokenOperations.js # Token operations hook
│   │   │   ├── useBalanceOperations.js # Balance operations hook
│   │   │   └── useTokenTransfer.js # Transfer operations hook
│   │   ├── utils/
│   │   │   ├── rpcMapping.js      # RPC URL mapping
│   │   │   ├── testTokens.js      # Test token addresses
│   │   │   ├── testAddresses.js   # Test receiver addresses
│   │   │   └── formatters.js     # Formatting utilities
│   │   ├── libs/
│   │   │   └── erc20Abi.js        # ERC-20 ABI definition
│   │   ├── App.jsx                # Main application component
│   │   └── main.jsx               # React entry point
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher)
- **MetaMask** browser extension
- **Git** (for cloning the repository)

## 🔧 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd mern-bc
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

## ⚙️ Configuration

### Backend Configuration

1. Create a `.env` file in the `backend` directory:

```env
PORT=4000
RPC_URL=https://eth.llamarpc.com
NODE_ENV=development
LOG_LEVEL=info
```

**Note:** `RPC_URL` is optional if you're sending RPC URLs from the frontend. The frontend automatically sends the appropriate RPC URL based on the network.

### Frontend Configuration

The frontend is pre-configured. If you need to change the API base URL, edit:
- `frontend/src/api/tokenApi.js` - Update `baseURL` if your backend runs on a different port

## 🚀 Usage

### Start Backend Server

```bash
cd backend
npm start
# or for development with auto-reload
npm run dev
```

The backend server will start on `http://localhost:4000`

### Start Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:5173` (or another port if 5173 is busy)

### Access the Application

1. Open your browser and navigate to `http://localhost:5173`
2. Make sure MetaMask is installed and unlocked
3. Click "Connect Wallet" to connect your MetaMask
4. Switch to a supported testnet (e.g., Polygon Mumbai, Sepolia)
5. Start managing your tokens!

## 📡 API Endpoints

### Base URL: `http://localhost:4000/api`

#### 1. Get Token Info and Balance
```http
POST /token-info
Content-Type: application/json

{
  "tokenAddress": "0x...",
  "userAddress": "0x...",
  "rpc": "https://..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Token info fetched successfully",
  "data": {
    "name": "USD Coin",
    "symbol": "USDC",
    "decimals": 6,
    "balance": "1000000000"
  }
}
```

#### 2. Estimate Gas for Transfer
```http
POST /estimate-transfer
Content-Type: application/json

{
  "tokenAddress": "0x...",
  "to": "0x...",
  "amountRaw": "1000000",
  "from": "0x...",
  "rpc": "https://..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Transfer estimated successfully",
  "data": {
    "gasEstimate": "29382"
  }
}
```

#### 3. Get Transaction Receipt
```http
POST /tx-receipt
Content-Type: application/json

{
  "txHash": "0x...",
  "rpc": "https://..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Transaction receipt fetched successfully",
  "data": {
    "receipt": { ... }
  }
}
```

#### 4. Health Check
```http
GET /health
```

**Response:**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-01-17T10:00:00.000Z"
}
```

## 🔄 How It Works

### Architecture Overview

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│   Browser   │────────▶│   Frontend   │────────▶│   Backend   │
│  (MetaMask) │         │   (React)    │         │  (Express)  │
└─────────────┘         └──────────────┘         └─────────────┘
                                                         │
                                                         ▼
                                                ┌──────────────┐
                                                │  Blockchain  │
                                                │   (EVM RPC)  │
                                                └──────────────┘
```

### Flow Diagram

#### Token Balance Check Flow:
```
1. User enters token contract address
2. Frontend sends request to backend with:
   - Token contract address
   - User wallet address
   - RPC URL (based on network)
3. Backend validates input
4. Backend connects to blockchain via RPC
5. Backend checks if contract exists
6. Backend fetches token metadata (name, symbol, decimals)
7. Backend fetches user's token balance
8. Backend returns formatted data
9. Frontend displays token information
```

#### Token Transfer Flow:
```
1. User enters receiver address and amount
2. Frontend validates inputs
3. Frontend estimates gas (optional, via backend)
4. Frontend creates transaction using MetaMask signer
5. User confirms transaction in MetaMask
6. Transaction is broadcast to blockchain
7. Frontend waits for transaction confirmation
8. Backend verifies transaction receipt
9. Frontend updates balance and shows success
```

### Key Components

#### Frontend Architecture:
- **Custom Hooks**: Encapsulate business logic
  - `useWallet`: Wallet connection and network detection
  - `useTokenOperations`: Token state and API calls
  - `useBalanceOperations`: Balance fetching logic
  - `useTokenTransfer`: Transfer execution logic

- **Components**: Reusable UI components
  - Separation of concerns
  - Props-based communication
  - Consistent styling

- **API Layer**: Centralized API calls
  - React Query for caching and state management
  - Axios for HTTP requests
  - Error handling

#### Backend Architecture:
- **MVC Pattern**: 
  - **Routes**: Define endpoints
  - **Controllers**: Business logic
  - **Middlewares**: Validation, error handling, logging

- **Error Handling**:
  - Custom `AppError` class
  - Global error handler
  - Consistent error responses

- **Validation**:
  - Express-validator middleware
  - Request validation before controllers
  - Detailed error messages

- **Logging**:
  - Winston logger with colored output
  - Request/response logging
  - Error logging

## 🎯 Features Breakdown

### 1. Wallet Connection
- Uses MetaMask's `window.ethereum` API
- Detects account changes
- Detects network changes
- Shows connection status

### 2. Network Support
Supported networks:
- **Ethereum Mainnet** (Chain ID: 0x1)
- **Goerli Testnet** (Chain ID: 0x5)
- **Sepolia Testnet** (Chain ID: 0xaa36a7)
- **Polygon Mumbai** (Chain ID: 0x13881)
- **Polygon Mainnet** (Chain ID: 0x89)
- **BSC Mainnet** (Chain ID: 0x38)
- **BSC Testnet** (Chain ID: 0x61)

### 3. Token Operations
- **Balance Fetching**: Real-time balance updates
- **Transfer**: Secure token transfers with MetaMask signing
- **Gas Estimation**: Pre-transfer gas cost estimation
- **Transaction Verification**: Backend verification of transactions

### 4. Error Handling
- **Frontend**: User-friendly error messages
- **Backend**: Detailed error responses with suggestions
- **Validation**: Input validation before processing
- **Network Errors**: Graceful handling of RPC failures

## 🧪 Testing

### Manual Testing

1. **Connect Wallet**:
   - Click "Connect Wallet"
   - Approve connection in MetaMask
   - Verify address and network display

2. **Check Balance**:
   - Switch to Polygon Mumbai testnet
   - Click "USDC" quick-select button
   - Click "Fetch Balance"
   - Verify token info displays

3. **Transfer Tokens**:
   - Go to "Transfer Tokens" tab
   - Select a test receiver
   - Enter amount
   - Click "Transfer Tokens"
   - Confirm in MetaMask
   - Verify success message

### Test Tokens

The app includes quick-select buttons for test tokens on each network. Use these for testing:

- **Polygon Mumbai**: USDC, DAI, WETH
- **Sepolia**: USDC, DAI
- **Goerli**: USDC, DAI

## 🐛 Troubleshooting

### Common Issues

#### 1. "MetaMask not installed"
- **Solution**: Install MetaMask browser extension

#### 2. "Unsupported network"
- **Solution**: Switch to a supported network (Polygon Mumbai, Sepolia, etc.)

#### 3. "No contract found at the provided token address"
- **Solution**: Ensure you're using a valid ERC-20 token contract address, not a wallet address

#### 4. "Failed to fetch balance"
- **Solution**: 
  - Check if token address is correct
  - Verify you're on the correct network
  - Ensure RPC URL is accessible

#### 5. "Transaction rejected"
- **Solution**: User cancelled the transaction in MetaMask (this is normal)

#### 6. Backend not starting
- **Solution**: 
  - Check if port 4000 is available
  - Verify all dependencies are installed
  - Check `.env` file configuration

#### 7. Frontend can't connect to backend
- **Solution**: 
  - Verify backend is running
  - Check API base URL in `tokenApi.js`
  - Ensure CORS is enabled on backend

## 📝 Development Notes

### Adding New Networks

1. Add RPC URL to `frontend/src/utils/rpcMapping.js`
2. Add chain ID to `frontend/src/hooks/useEthers.js` CHAIN_NAMES
3. Add test tokens to `frontend/src/utils/testTokens.js` (optional)

### Adding New Features

1. **Backend**: Add route → controller → validation middleware
2. **Frontend**: Add API call → hook → component
3. Follow existing patterns for consistency

### Code Style

- **Backend**: ES6 modules, async/await, error handling with AppError
- **Frontend**: React hooks, functional components, custom hooks for logic
- **Naming**: camelCase for variables, PascalCase for components

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **Ethers.js** - Ethereum library
- **MetaMask** - Web3 wallet
- **React Query** - Data fetching
- **Tailwind CSS** - Styling framework
- **Express.js** - Web framework

## 📞 Support

For issues, questions, or contributions, please open an issue on the GitHub repository.

---

**Built with ❤️ using MERN Stack**

