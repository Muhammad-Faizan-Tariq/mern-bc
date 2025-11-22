import { ethers } from 'ethers'
import { ERC20_ABI } from '../libs/erc20Abi'
import { formatBalance } from '../utils/formatters'

export function useTokenTransfer({
  signer,
  address,
  tokenAddress,
  receiverAddress,
  transferAmount,
  tokenInfo,
  rpcUrl,
  estimateTransfer,
  getTxReceipt,
  setTransferStatus,
  setTxHash,
  refetchToken,
  setTransferAmount,
  setReceiverAddress,
}) {
  const validateTransfer = () => {
    if (!tokenAddress || !receiverAddress || !transferAmount) {
      return { valid: false, error: 'Please fill in all fields' }
    }

    if (!ethers.isAddress(receiverAddress)) {
      return { valid: false, error: 'Invalid receiver address format' }
    }

    if (receiverAddress.toLowerCase() === address?.toLowerCase()) {
      return { valid: false, error: 'Receiver address cannot be the same as your wallet address' }
    }

    if (!rpcUrl) {
      return { valid: false, error: 'Unsupported network. Please switch to a supported network.' }
    }

    return { valid: true }
  }

  const executeTransfer = async () => {
    const validation = validateTransfer()
    if (!validation.valid) {
      alert(validation.error)
      return
    }

    try {
      setTransferStatus('Preparing transaction...')
      setTxHash('')
      
      const tokenContract = new ethers.Contract(tokenAddress, ERC20_ABI, signer)
      
      // Get decimals
      let decimals = tokenInfo?.decimals
      if (!decimals) {
        decimals = await tokenContract.decimals()
      }

      // Convert amount and check balance
      const amountRaw = ethers.parseUnits(transferAmount, decimals)
      const currentBalance = tokenInfo?.balance 
        ? BigInt(tokenInfo.balance) 
        : await tokenContract.balanceOf(address)
      
      if (amountRaw > currentBalance) {
        const balanceFormatted = formatBalance(currentBalance, decimals)
        alert(`Insufficient balance! You have ${balanceFormatted} ${tokenInfo?.symbol || 'tokens'}`)
        setTransferStatus('Transfer cancelled: Insufficient balance')
        return
      }

      // Estimate gas (optional)
      try {
        await estimateTransfer.mutateAsync({
          tokenAddress,
          to: receiverAddress,
          amountRaw: amountRaw.toString(),
          rpc: rpcUrl,
          from: address,
        })
      } catch (error) {
        console.warn('Gas estimation failed:', error)
      }

      // Execute transfer
      setTransferStatus('Please confirm the transaction in MetaMask...')
      const tx = await tokenContract.transfer(receiverAddress, amountRaw)
      setTxHash(tx.hash)
      setTransferStatus('Transaction submitted! Waiting for confirmation...')

      // Wait for confirmation
      const receipt = await tx.wait()
      
      if (receipt.status === 1) {
        setTransferStatus(`Transfer successful! ${transferAmount} ${tokenInfo?.symbol || ''} sent to ${receiverAddress.slice(0, 6)}...${receiverAddress.slice(-4)}`)
        
        // Verify with backend
        try {
          await getTxReceipt.mutateAsync({
            txHash: receipt.hash,
            rpc: rpcUrl,
          })
        } catch (error) {
          console.warn('Backend verification failed:', error)
        }

        // Reset form and refresh balance
        setTimeout(() => {
          refetchToken()
          setTransferAmount('')
          setReceiverAddress('')
        }, 2000)
      } else {
        setTransferStatus('Transfer failed! Transaction reverted.')
      }
    } catch (error) {
      handleTransferError(error)
    }
  }

  const handleTransferError = (error) => {
    console.error('Transfer error:', error)
    
    if (error.code === 4001 || error.code === 'ACTION_REJECTED' || error.reason === 'rejected') {
      setTransferStatus('Transaction cancelled by user')
      return
    }
    
    const errorMessage = error.reason || error.message || error.shortMessage || 'Unknown error'
    setTransferStatus('Transfer failed: ' + errorMessage)
  }

  return {
    executeTransfer,
    validateTransfer,
  }
}

