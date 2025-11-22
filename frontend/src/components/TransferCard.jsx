import Card from './Card'
import Input from './Input'
import Button from './Button'
import QuickSelect from './QuickSelect'
import StatusAlert from './StatusAlert'

export default function TransferCard({
  isConnected,
  chainId,
  networkName,
  address,
  tokenAddress,
  onTokenAddressChange,
  receiverAddress,
  onReceiverAddressChange,
  transferAmount,
  onTransferAmountChange,
  onTransfer,
  isLoading,
  transferStatus,
  txHash,
  tokenInfo,
  formatBalance,
  onMaxAmount,
  testReceivers,
}) {
  const getStatusType = () => {
    if (transferStatus.includes('successful')) return 'success'
    if (transferStatus.includes('failed') || transferStatus.includes('cancelled')) return 'error'
    if (transferStatus.includes('cancelled')) return 'warning'
    return 'info'
  }

  return (
    <Card className="shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Transfer Tokens</h2>
        {tokenInfo && (
          <div className="text-right">
            <p className="text-xs text-gray-500">Available</p>
            <p className="text-sm font-bold text-indigo-600">
              {formatBalance(tokenInfo.balance, tokenInfo.decimals)} {tokenInfo.symbol}
            </p>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <Input
          label="Token Contract Address"
          placeholder="0x..."
          value={tokenAddress}
          onChange={(e) => onTokenAddressChange(e.target.value)}
          disabled={!isConnected}
        />

        {/* Test Receiver Quick Fill */}
        {isConnected && chainId && (
          <div className="space-y-3">
            {testReceivers && testReceivers.length > 0 && (
              <QuickSelect
                title={`Quick Select Receivers (${networkName})`}
                items={testReceivers}
                onSelect={onReceiverAddressChange}
                color="green"
              />
            )}
            <button
              onClick={() => {
                navigator.clipboard.writeText(address)
                alert('Your wallet address copied! Paste it here if testing with a second wallet.')
              }}
              className="px-3 py-1.5 text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg border border-blue-200 transition-all"
            >
              📋 Copy My Address
            </button>
          </div>
        )}
        
        <Input
          label="Receiver Address"
          placeholder="0x..."
          value={receiverAddress}
          onChange={(e) => onReceiverAddressChange(e.target.value)}
          disabled={!isConnected}
        />
        
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between mb-1">
            <label className="text-sm font-medium text-gray-700">Amount</label>
            {tokenInfo && tokenInfo.balance && (
              <button
                onClick={onMaxAmount}
                className="text-xs text-indigo-600 hover:text-indigo-700 font-medium"
                disabled={!isConnected}
              >
                Max: {formatBalance(tokenInfo.balance, tokenInfo.decimals)} {tokenInfo.symbol}
              </button>
            )}
          </div>
          <div className="flex gap-2">
            <input
              type="number"
              step="any"
              placeholder="0.0"
              value={transferAmount}
              onChange={(e) => onTransferAmountChange(e.target.value)}
              disabled={!isConnected}
              className="flex-1 border border-gray-300 px-4 py-3 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all disabled:bg-gray-50 disabled:cursor-not-allowed"
            />
            {tokenInfo && tokenInfo.symbol && (
              <div className="flex items-center px-4 bg-gray-100 border border-gray-300 rounded-lg text-sm font-medium text-gray-700">
                {tokenInfo.symbol}
              </div>
            )}
          </div>
        </div>
        
        <Button 
          onClick={onTransfer}
          disabled={!isConnected || !tokenAddress || !receiverAddress || !transferAmount || isLoading}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 py-3"
        >
          Transfer Tokens
        </Button>

        {transferStatus && (
          <StatusAlert
            type={getStatusType()}
            message={transferStatus}
            txHash={txHash}
          />
        )}
      </div>
    </Card>
  )
}

