import Card from './Card'

export default function InfoSidebar() {
  return (
    <Card className="shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
        </svg>
        Quick Guide
      </h3>
      <div className="space-y-4 text-sm text-gray-700">
        <div>
          <p className="font-semibold mb-2">1. Connect Wallet</p>
          <p className="text-xs text-gray-600">Click "Connect Wallet" and approve in MetaMask</p>
        </div>
        <div>
          <p className="font-semibold mb-2">2. Select Network</p>
          <p className="text-xs text-gray-600">Switch to Polygon Mumbai, Sepolia, or other testnets</p>
        </div>
        <div>
          <p className="font-semibold mb-2">3. Check Balance</p>
          <p className="text-xs text-gray-600">Enter token address or use quick-select buttons</p>
        </div>
        <div>
          <p className="font-semibold mb-2">4. Transfer</p>
          <p className="text-xs text-gray-600">Enter receiver address and amount, then confirm</p>
        </div>
      </div>
      
      <div className="mt-6 pt-6 border-t border-blue-200">
        <p className="text-xs font-semibold text-gray-700 mb-2">Example Tokens:</p>
        <div className="space-y-1 text-xs font-mono text-gray-600">
          <p>USDC: 0xA0b8...eB48</p>
          <p>DAI: 0x6B17...1d0F</p>
        </div>
        <a 
          href="https://etherscan.io/tokens" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-xs text-indigo-600 hover:text-indigo-700 underline mt-2 inline-block"
        >
          Find more on Etherscan →
        </a>
      </div>
    </Card>
  )
}

