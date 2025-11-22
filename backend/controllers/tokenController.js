import AppError from '../utils/AppError.js';
import { sendSuccess } from '../utils/response.js';
import { MESSAGES } from '../constants/messages.js';
import { catchAsync } from '../utils/catchAsync.js';
import {
  getProvider,
  validateContractExists,
  getTokenContract,
  fetchTokenMetadata,
  fetchTokenBalance,
  formatTokenData,
} from '../utils/ethersHelper.js';

// Get token info and balance
// Note: Address validation is handled by express-validator middleware
export const getTokenInfo = catchAsync(async (req, res, next) => {
  const { tokenAddress, userAddress, rpc } = req.body;

  // Get provider and validate contract exists
  const provider = getProvider(rpc);
  await validateContractExists(provider, tokenAddress);

  // Get token contract and fetch data
  const token = getTokenContract(provider, tokenAddress);
  const metadata = await fetchTokenMetadata(token);
  const { balance, error: balanceError } = await fetchTokenBalance(token, userAddress);

  // Check if balance fetch failed
  if (balance === null) {
    const error = new AppError(MESSAGES.FAILED_TO_FETCH_BALANCE, 400);
    error.details = {
      details: balanceError || MESSAGES.CONTRACT_NOT_ERC20,
      tokenAddress,
      userAddress
    };
    return next(error);
  }

  // Format and send response
  const data = formatTokenData(metadata, balance);
  sendSuccess(res, MESSAGES.TOKEN_INFO_FETCHED, data);
});

// Estimate gas for transfer
// Note: All validation is handled by express-validator middleware
export const estimateTransfer = catchAsync(async (req, res, next) => {
  const { tokenAddress, to, amountRaw, rpc, from } = req.body;

  // Get provider and token contract
  const provider = getProvider(rpc);
  const token = getTokenContract(provider, tokenAddress);

  // Estimate gas
  const gasEstimate = await token.transfer.estimateGas(to, amountRaw, {
    from: from
  });

  sendSuccess(res, MESSAGES.TRANSFER_ESTIMATED, {
    gasEstimate: gasEstimate.toString()
  });
});

// Get transaction receipt
// Note: Transaction hash validation is handled by express-validator middleware
export const getTxReceipt = catchAsync(async (req, res, next) => {
  const { txHash, rpc } = req.body;

  // Get provider and fetch receipt
  const provider = getProvider(rpc);
  const receipt = await provider.getTransactionReceipt(txHash);

  if (!receipt) {
    return next(new AppError(MESSAGES.TX_RECEIPT_NOT_FOUND, 400));
  }

  sendSuccess(res, MESSAGES.TX_RECEIPT_FETCHED, { receipt });
});
