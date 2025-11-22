export const MESSAGES = {
  // Success messages
  TOKEN_INFO_FETCHED: 'Token info fetched successfully',
  TRANSFER_ESTIMATED: 'Transfer estimated successfully',
  TX_RECEIPT_FETCHED: 'Transaction receipt fetched successfully',

  // Error messages
  TOKEN_ADDRESS_REQUIRED: 'Token Address is required',
  USER_ADDRESS_REQUIRED: 'User Address is required',
  TO_ADDRESS_REQUIRED: 'To Address is required',
  AMOUNT_REQUIRED: 'Amount is required',
  FROM_ADDRESS_REQUIRED: 'From address is required for gas estimation',
  TX_HASH_REQUIRED: 'Transaction Hash is required',
  RPC_URL_REQUIRED: 'RPC URL is required',
  
  INVALID_TOKEN_ADDRESS: 'Invalid token address format',
  INVALID_USER_ADDRESS: 'Invalid user address format',
  INVALID_TO_ADDRESS: 'Invalid receiver address format',
  
  NO_CONTRACT_FOUND: 'No contract found at the provided token address',
  CONTRACT_NOT_ERC20: 'The contract may not be an ERC-20 token or the RPC call failed',
  FAILED_TO_FETCH_BALANCE: 'Failed to fetch balance',
  FAILED_TO_FETCH_TOKEN_INFO: 'Failed to fetch token info',
  FAILED_TO_ESTIMATE_TRANSFER: 'Failed to estimate transfer',
  FAILED_TO_FETCH_TX_RECEIPT: 'Failed to fetch transaction receipt',
  TX_RECEIPT_NOT_FOUND: 'Transaction receipt not found',
  
  // Suggestions
  USE_KNOWN_TOKEN_ADDRESS: 'Try using a known token contract address from Etherscan or Polygonscan',
};

