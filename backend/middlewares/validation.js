import { body, validationResult } from 'express-validator';
import AppError from '../utils/AppError.js';
import { MESSAGES } from '../constants/messages.js';

// Validation result handler
export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map(err => err.msg).join(', ');
    return next(new AppError(errorMessages, 400));
  }
  next();
};

// Token info validation
export const validateTokenInfo = [
  body('tokenAddress')
    .notEmpty()
    .withMessage(MESSAGES.TOKEN_ADDRESS_REQUIRED)
    .isEthereumAddress()
    .withMessage(MESSAGES.INVALID_TOKEN_ADDRESS)
    .trim(),
  body('userAddress')
    .notEmpty()
    .withMessage(MESSAGES.USER_ADDRESS_REQUIRED)
    .isEthereumAddress()
    .withMessage(MESSAGES.INVALID_USER_ADDRESS)
    .trim(),
  body('rpc')
    .optional()
    .isURL()
    .withMessage('RPC URL must be a valid URL')
    .trim(),
  handleValidationErrors,
];

// Transfer estimation validation
export const validateEstimateTransfer = [
  body('tokenAddress')
    .notEmpty()
    .withMessage(MESSAGES.TOKEN_ADDRESS_REQUIRED)
    .isEthereumAddress()
    .withMessage(MESSAGES.INVALID_TOKEN_ADDRESS)
    .trim(),
  body('to')
    .notEmpty()
    .withMessage(MESSAGES.TO_ADDRESS_REQUIRED)
    .isEthereumAddress()
    .withMessage(MESSAGES.INVALID_TO_ADDRESS)
    .trim(),
  body('amountRaw')
    .notEmpty()
    .withMessage(MESSAGES.AMOUNT_REQUIRED)
    .isString()
    .withMessage('Amount must be a string')
    .trim(),
  body('from')
    .notEmpty()
    .withMessage(MESSAGES.FROM_ADDRESS_REQUIRED)
    .isEthereumAddress()
    .withMessage(MESSAGES.INVALID_USER_ADDRESS)
    .trim(),
  body('rpc')
    .optional()
    .isURL()
    .withMessage('RPC URL must be a valid URL')
    .trim(),
  handleValidationErrors,
];

// Transaction receipt validation
export const validateTxReceipt = [
  body('txHash')
    .notEmpty()
    .withMessage(MESSAGES.TX_HASH_REQUIRED)
    .matches(/^0x[a-fA-F0-9]{64}$/)
    .withMessage('Transaction hash must be a valid 64-character hex string')
    .trim(),
  body('rpc')
    .optional()
    .isURL()
    .withMessage('RPC URL must be a valid URL')
    .trim(),
  handleValidationErrors,
];

