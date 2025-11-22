import { useState } from 'react'
import { useFetchTokenInfo, useEstimateTransfer, useGetTxReceipt } from '../api/tokenApi'
import { getRpcUrl } from '../utils/rpcMapping'
import { getTestTokens } from '../utils/testTokens'
import { getTestReceivers } from '../utils/testAddresses'

export function useTokenOperations(address, chainId) {
  const [tokenAddress, setTokenAddress] = useState('')
  const [receiverAddress, setReceiverAddress] = useState('')
  const [transferAmount, setTransferAmount] = useState('')
  const [transferStatus, setTransferStatus] = useState('')
  const [txHash, setTxHash] = useState('')

  const rpcUrl = chainId ? getRpcUrl(chainId) : null

  // Fetch token info
  const { 
    data: tokenInfo, 
    isLoading: isLoadingToken, 
    error: tokenError, 
    refetch: refetchToken 
  } = useFetchTokenInfo({
    tokenAddress,
    userAddress: address,
    rpc: rpcUrl,
  })

  const estimateTransfer = useEstimateTransfer()
  const getTxReceipt = useGetTxReceipt()

  const testTokens = chainId ? getTestTokens(chainId) : []
  const testReceivers = chainId ? getTestReceivers(chainId) : []

  return {
    // State
    tokenAddress,
    setTokenAddress,
    receiverAddress,
    setReceiverAddress,
    transferAmount,
    setTransferAmount,
    transferStatus,
    setTransferStatus,
    txHash,
    setTxHash,
    
    // Token info
    tokenInfo,
    isLoadingToken,
    tokenError,
    refetchToken,
    
    // Mutations
    estimateTransfer,
    getTxReceipt,
    
    // Test data
    testTokens,
    testReceivers,
    
    // Utils
    rpcUrl,
  }
}

