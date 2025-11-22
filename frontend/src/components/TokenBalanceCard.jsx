import { useState } from 'react'
import Card from './Card'
import Input from './Input'
import Button from './Button'
import QuickSelect from './QuickSelect'
import StatusAlert from './StatusAlert'

export default function TokenBalanceCard({
  isConnected,
  chainId,
  networkName,
  tokenAddress,
  onTokenAddressChange,
  onFetchBalance,
  isLoading,
  tokenError,
  tokenInfo,
  formatBalance,
  testTokens,
  onTransferClick,
}) {
  return (
    <Card className="shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Token Balance</h2>
        {tokenInfo && (
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
            Connected
          </span>
        )}
      </div>

      <div className="space-y-4">
        {/* Test Token Quick Fill */}
        {isConnected && chainId && testTokens && testTokens.length > 0 && (
          <QuickSelect
            title={`Quick Select Tokens (${networkName})`}
            items={testTokens}
            onSelect={onTokenAddressChange}
            color="indigo"
          />
        )}
        
        <Input
          label="Token Contract Address"
          placeholder="0x..."
          value={tokenAddress}
          onChange={(e) => onTokenAddressChange(e.target.value)}
          disabled={!isConnected}
        />
        
        <Button 
          onClick={onFetchBalance}
          disabled={!isConnected || !tokenAddress || isLoading}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Loading...
            </span>
          ) : (
            'Fetch Balance'
          )}
        </Button>

        {tokenError && (
          <StatusAlert
            type="error"
            message={tokenError.response?.data?.error || tokenError.message || 'Failed to fetch token info'}
          >
            {tokenError.response?.data?.details && (
              <p className="text-xs text-red-500 mt-1">{tokenError.response.data.details}</p>
            )}
            {tokenError.response?.data?.suggestion && (
              <p className="text-xs text-blue-600 bg-blue-50 p-2 rounded mt-2">
                💡 {tokenError.response.data.suggestion}
              </p>
            )}
          </StatusAlert>
        )}

        {tokenInfo && (
          <div className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-600 mb-1">Token Name</p>
                <p className="text-sm font-bold text-gray-900">{tokenInfo.name || 'N/A'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Symbol</p>
                <p className="text-sm font-bold text-gray-900">{tokenInfo.symbol || 'N/A'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Decimals</p>
                <p className="text-sm font-bold text-gray-900">{tokenInfo.decimals || 'N/A'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Your Balance</p>
                <p className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {formatBalance(tokenInfo.balance, tokenInfo.decimals)} {tokenInfo.symbol || ''}
                </p>
              </div>
            </div>
            {onTransferClick && (
              <button
                onClick={onTransferClick}
                className="w-full mt-4 px-4 py-2 bg-white hover:bg-indigo-50 text-indigo-600 rounded-lg border border-indigo-200 text-sm font-medium transition-all"
              >
                Transfer This Token →
              </button>
            )}
          </div>
        )}
      </div>
    </Card>
  )
}

