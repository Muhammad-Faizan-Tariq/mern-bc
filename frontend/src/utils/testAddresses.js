// Test receiver addresses for different networks
// These are commonly used test addresses or you can use your own test wallet addresses

export const TEST_RECEIVERS = {
  // Ethereum Mainnet - Common addresses (be careful on mainnet!)
  "0x1": [
    {
      name: "Vitalik's Address",
      address: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045",
      note: "Ethereum founder (mainnet only - be careful!)"
    },
    {
      name: "Test Address 1",
      address: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
      note: "Common test address"
    }
  ],
  // Goerli Testnet
  "0x5": [
    {
      name: "Test Receiver 1",
      address: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
      note: "Goerli test address"
    },
    {
      name: "Test Receiver 2",
      address: "0x8ba1f109551bD432803012645Hac136c22C19e00",
      note: "Goerli test address"
    }
  ],
  // Sepolia Testnet
  "0xaa36a7": [
    {
      name: "Test Receiver 1",
      address: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
      note: "Sepolia test address"
    },
    {
      name: "Test Receiver 2",
      address: "0x8ba1f109551bD432803012645Hac136c22C19e00",
      note: "Sepolia test address"
    }
  ],
  // Polygon Mumbai Testnet
  "0x13881": [
    {
      name: "Test Receiver 1",
      address: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
      note: "Mumbai test address"
    },
    {
      name: "Test Receiver 2",
      address: "0x8ba1f109551bD432803012645Hac136c22C19e00",
      note: "Mumbai test address"
    },
    {
      name: "Test Receiver 3",
      address: "0x70997970C51812dc3A010C7d01b50e0d17dc79C8",
      note: "Hardhat test account"
    }
  ],
  // Polygon Mainnet
  "0x89": [
    {
      name: "Test Address 1",
      address: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
      note: "Polygon mainnet"
    }
  ],
  // BSC Mainnet
  "0x38": [
    {
      name: "Test Address 1",
      address: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
      note: "BSC mainnet"
    }
  ],
  // BSC Testnet
  "0x61": [
    {
      name: "Test Receiver 1",
      address: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
      note: "BSC testnet"
    },
    {
      name: "Test Receiver 2",
      address: "0x8ba1f109551bD432803012645Hac136c22C19e00",
      note: "BSC testnet"
    }
  ],
};

export function getTestReceivers(chainId) {
  return TEST_RECEIVERS[chainId] || [];
}

