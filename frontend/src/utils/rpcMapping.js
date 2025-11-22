// Map chain IDs to RPC URLs
export const CHAIN_RPC_MAP = {
  "0x1": "https://eth.llamarpc.com", // Ethereum Mainnet
  "0x5": "https://goerli.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161", // Goerli
  "0xaa36a7": "https://sepolia.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161", // Sepolia
  "0x13881": "https://polygon-mumbai.infura.io/v3/9aa3d95b3bc440fa88ea12eaa4456161", // Polygon Mumbai
  "0x89": "https://polygon.llamarpc.com", // Polygon Mainnet
  "0x38": "https://bsc-dataseed.binance.org/", // BSC Mainnet
  "0x61": "https://data-seed-prebsc-1-s1.binance.org:8545/", // BSC Testnet
};

export function getRpcUrl(chainId) {
  return CHAIN_RPC_MAP[chainId] || null;
}

