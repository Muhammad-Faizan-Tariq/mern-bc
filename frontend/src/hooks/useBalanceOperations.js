export function useBalanceOperations({ 
  tokenAddress, 
  address, 
  rpcUrl, 
  isConnected, 
  refetchToken 
}) {
  const handleFetchBalance = () => {
    if (!tokenAddress) {
      alert('Please enter a token contract address')
      return
    }
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }
    if (!rpcUrl) {
      alert('Unsupported network. Please switch to a supported network.')
      return
    }
    
    // Check if user entered their own wallet address
    if (tokenAddress.toLowerCase() === address?.toLowerCase()) {
      alert('⚠️ You entered your wallet address. Please enter a token contract address instead.\n\nExample token addresses:\n• USDC: 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48\n• DAI: 0x6B175474E89094C44Da98b954EedeAC495271d0F')
      return
    }
    
    refetchToken()
  }

  return {
    handleFetchBalance,
  }
}

