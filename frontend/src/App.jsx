import { useState } from 'react'
import { formatBalance } from './utils/formatters'

// Hooks
import { useWallet } from './hooks/useWallet'
import { useTokenOperations } from './hooks/useTokenOperations'
import { useBalanceOperations } from './hooks/useBalanceOperations'
import { useTokenTransfer } from './hooks/useTokenTransfer'

// Components
import WalletHeader from './components/WalletHeader'
import EmptyState from './components/EmptyState'
import NetworkWarning from './components/NetworkWarning'
import Tabs from './components/Tabs'
import TokenBalanceCard from './components/TokenBalanceCard'
import TransferCard from './components/TransferCard'
import InfoSidebar from './components/InfoSidebar'

import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('balance')
  
  // Wallet hook
  const wallet = useWallet()
  
  // Token operations hook
  const tokenOps = useTokenOperations(wallet.address, wallet.chainId)
  
  // Balance operations hook
  const balanceOps = useBalanceOperations({
    tokenAddress: tokenOps.tokenAddress,
    address: wallet.address,
    rpcUrl: wallet.rpcUrl,
    isConnected: wallet.isConnected,
    refetchToken: tokenOps.refetchToken,
  })

  // Transfer hook
  const transfer = useTokenTransfer({
    signer: wallet.signer,
    address: wallet.address,
    tokenAddress: tokenOps.tokenAddress,
    receiverAddress: tokenOps.receiverAddress,
    transferAmount: tokenOps.transferAmount,
    tokenInfo: tokenOps.tokenInfo,
    rpcUrl: wallet.rpcUrl,
    estimateTransfer: tokenOps.estimateTransfer,
    getTxReceipt: tokenOps.getTxReceipt,
    setTransferStatus: tokenOps.setTransferStatus,
    setTxHash: tokenOps.setTxHash,
    refetchToken: tokenOps.refetchToken,
    setTransferAmount: tokenOps.setTransferAmount,
    setReceiverAddress: tokenOps.setReceiverAddress,
  })

  const handleMaxAmount = () => {
    if (tokenOps.tokenInfo?.balance && tokenOps.tokenInfo?.decimals) {
      const maxBalance = formatBalance(tokenOps.tokenInfo.balance, tokenOps.tokenInfo.decimals)
      tokenOps.setTransferAmount(maxBalance)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <WalletHeader
        isConnected={wallet.isConnected}
        address={wallet.address}
        networkName={wallet.humanChainName()}
        onConnect={wallet.connect}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!wallet.isConnected ? (
          <EmptyState onConnect={wallet.connect} />
        ) : (
          <>
            {!wallet.rpcUrl && <NetworkWarning />}

            <Tabs activeTab={activeTab} onTabChange={setActiveTab} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {activeTab === 'balance' && (
                <div className="lg:col-span-2">
                  <TokenBalanceCard
                    isConnected={wallet.isConnected}
                    chainId={wallet.chainId}
                    networkName={wallet.humanChainName()}
                    tokenAddress={tokenOps.tokenAddress}
                    onTokenAddressChange={tokenOps.setTokenAddress}
                    onFetchBalance={balanceOps.handleFetchBalance}
                    isLoading={tokenOps.isLoadingToken}
                    tokenError={tokenOps.tokenError}
                    tokenInfo={tokenOps.tokenInfo}
                    formatBalance={formatBalance}
                    testTokens={tokenOps.testTokens}
                    onTransferClick={() => setActiveTab('transfer')}
                  />
                </div>
              )}

              {activeTab === 'transfer' && (
                <div className="lg:col-span-2">
                  <TransferCard
                    isConnected={wallet.isConnected}
                    chainId={wallet.chainId}
                    networkName={wallet.humanChainName()}
                    address={wallet.address}
                    tokenAddress={tokenOps.tokenAddress}
                    onTokenAddressChange={tokenOps.setTokenAddress}
                    receiverAddress={tokenOps.receiverAddress}
                    onReceiverAddressChange={tokenOps.setReceiverAddress}
                    transferAmount={tokenOps.transferAmount}
                    onTransferAmountChange={tokenOps.setTransferAmount}
                    onTransfer={transfer.executeTransfer}
                    isLoading={tokenOps.isLoadingToken}
                    transferStatus={tokenOps.transferStatus}
                    txHash={tokenOps.txHash}
                    tokenInfo={tokenOps.tokenInfo}
                    formatBalance={formatBalance}
                    onMaxAmount={handleMaxAmount}
                    testReceivers={tokenOps.testReceivers}
                  />
                </div>
              )}

              <div className="lg:col-span-1">
                <InfoSidebar />
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default App
