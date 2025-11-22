// Test token addresses for different networks
export const TEST_TOKENS = {
  // Ethereum Mainnet
  "0x1": [
    {
      name: "USDC",
      address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
      symbol: "USDC",
    },
    {
      name: "DAI",
      address: "0x6B175474E89094C44Da98b954EedeAC495271d0F",
      symbol: "DAI",
    },
    {
      name: "USDT",
      address: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
      symbol: "USDT",
    },
  ],
  // Goerli Testnet
  "0x5": [
    {
      name: "Goerli USDC",
      address: "0x07865c6E87B9F70255377e024ace6630C1Eaa37F",
      symbol: "USDC",
    },
    {
      name: "Goerli DAI",
      address: "0x11fE4B6AE13d2a6055C8D9cF65c55bac32B5d844",
      symbol: "DAI",
    },
  ],
  // Sepolia Testnet
  "0xaa36a7": [
    {
      name: "Sepolia USDC",
      address: "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238",
      symbol: "USDC",
    },
    {
      name: "Sepolia DAI",
      address: "0x3e622317f8C93f7328350cF0B56d9eD4C620C5d6",
      symbol: "DAI",
    },
  ],
  // Polygon Mumbai Testnet
  "0x13881": [
    {
      name: "Mumbai USDC",
      address: "0x0FA8781a83E46826621b3BC094Ea2A0212e71B23",
      symbol: "USDC",
    },
    {
      name: "Mumbai DAI",
      address: "0x001B3B4d0F3714Ca98ba10F6042DaEbF0B1B7b6F",
      symbol: "DAI",
    },
    {
      name: "Mumbai WETH",
      address: "0x9c3C9283D3e44854697Cd22D3Faa240Cfb032889",
      symbol: "WETH",
    },
  ],
  // Polygon Mainnet
  "0x89": [
    {
      name: "Polygon USDC",
      address: "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174",
      symbol: "USDC",
    },
    {
      name: "Polygon DAI",
      address: "0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063",
      symbol: "DAI",
    },
    {
      name: "Polygon WETH",
      address: "0x7ceB23fD6bC0adD59E62ac25578270cF1cFf868D",
      symbol: "WETH",
    },
  ],
  // BSC Mainnet
  "0x38": [
    {
      name: "BSC USDT",
      address: "0x55d398326f99059fF775485246999027B3197955",
      symbol: "USDT",
    },
    {
      name: "BSC BUSD",
      address: "0xe9e7CEA3DedcA5984780Bafc599bD69ADd087D56",
      symbol: "BUSD",
    },
  ],
  // BSC Testnet
  "0x61": [
    {
      name: "BSC Testnet USDT",
      address: "0x337610d27c682E347C9cD60BD4b3b107C9d34dDd",
      symbol: "USDT",
    },
    {
      name: "BSC Testnet BUSD",
      address: "0xeD24FC36d5Ee211Ea25A80239Fb8C4Cfd80f12Ee",
      symbol: "BUSD",
    },
  ],
};

export function getTestTokens(chainId) {
  return TEST_TOKENS[chainId] || [];
}

