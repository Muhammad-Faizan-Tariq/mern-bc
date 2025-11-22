import { useEthers } from './useEthers'
import { getRpcUrl } from '../utils/rpcMapping'

export function useWallet() {
  const { signer, address, chainId, connect, humanChainName } = useEthers()
  const rpcUrl = chainId ? getRpcUrl(chainId) : null
  const isConnected = !!address && !!signer

  const handleConnect = async () => {
    try {
      await connect()
    } catch (error) {
      alert('Failed to connect wallet: ' + error.message)
    }
  }

  return {
    signer,
    address,
    chainId,
    connect: handleConnect,
    humanChainName,
    rpcUrl,
    isConnected,
  }
}

