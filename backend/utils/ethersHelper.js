import { ethers } from 'ethers';
import AppError from './AppError.js';
import { MESSAGES } from '../constants/messages.js';
import logger from './logger.js';

export const ERC20_ABI = [
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function decimals() view returns (uint8)',
  'function balanceOf(address) view returns (uint256)',
  'function transfer(address to, uint256 amount) returns (bool)'
];

/**
 * Validates Ethereum address (for internal use when not using express-validator)
 * @param {string} address - Address to validate
 * @param {string} fieldName - Name of the field for error message
 * @throws {AppError} If address is invalid
 * @deprecated Use express-validator middleware instead
 */
export const validateAddress = (address, fieldName = 'Address') => {
  if (!ethers.isAddress(address)) {
    throw new AppError(`Invalid ${fieldName.toLowerCase()} format`, 400);
  }
};

/**
 * Gets RPC provider
 * @param {string} rpc - RPC URL (optional, falls back to env)
 * @returns {ethers.JsonRpcProvider} - Provider instance
 * @throws {AppError} If RPC URL is not available
 */
export const getProvider = (rpc = null) => {
  const rpcUrl = rpc || process.env.RPC_URL;
  if (!rpcUrl) {
    throw new AppError(MESSAGES.RPC_URL_REQUIRED, 400);
  }
  return new ethers.JsonRpcProvider(rpcUrl);
};

/**
 * Validates that a contract exists at the given address
 * @param {ethers.JsonRpcProvider} provider - Provider instance
 * @param {string} address - Contract address to check
 * @throws {AppError} If no contract found
 */
export const validateContractExists = async (provider, address) => {
  const code = await provider.getCode(address);
  if (code === '0x' || code === '0x0') {
    const error = new AppError(MESSAGES.NO_CONTRACT_FOUND, 400);
    error.details = {
      details: 'The address provided does not contain contract code. It may be a wallet address (EOA) instead of a token contract address. Please provide a valid ERC-20 token contract address.',
      tokenAddress: address,
      suggestion: MESSAGES.USE_KNOWN_TOKEN_ADDRESS
    };
    throw error;
  }
};

/**
 * Gets ERC-20 token contract instance
 * @param {ethers.JsonRpcProvider} provider - Provider instance
 * @param {string} address - Token contract address
 * @returns {ethers.Contract} - Contract instance
 */
export const getTokenContract = (provider, address) => {
  return new ethers.Contract(address, ERC20_ABI, provider);
};

/**
 * Fetches token metadata (name, symbol, decimals)
 * @param {ethers.Contract} token - Token contract instance
 * @returns {Promise<Object>} - Token metadata
 */
export const fetchTokenMetadata = async (token) => {
  let name, symbol, decimals;
  
  try {
    name = await token.name();
  } catch (error) {
    logger.warn(`Error fetching token name: ${error.message}`);
    name = null;
  }

  try {
    symbol = await token.symbol();
  } catch (error) {
    logger.warn(`Error fetching token symbol: ${error.message}`);
    symbol = null;
  }

  try {
    decimals = await token.decimals();
  } catch (error) {
    logger.warn(`Error fetching token decimals: ${error.message}`);
    decimals = null;
  }

  return { name, symbol, decimals };
};

/**
 * Fetches token balance for a user
 * @param {ethers.Contract} token - Token contract instance
 * @param {string} userAddress - User's wallet address
 * @returns {Promise<Object>} - Balance and error info
 */
export const fetchTokenBalance = async (token, userAddress) => {
  try {
    const rawBalance = await token.balanceOf(userAddress);
    return { balance: rawBalance, error: null };
  } catch (error) {
    logger.error(`Error fetching balance: ${error.message}`);
    return { balance: null, error: error.message };
  }
};

/**
 * Formats token data for response
 * @param {Object} metadata - Token metadata
 * @param {BigInt|string} balance - Raw balance
 * @returns {Object} - Formatted token data
 */
export const formatTokenData = (metadata, balance) => {
  return {
    name: metadata.name || null,
    symbol: metadata.symbol || null,
    decimals: metadata.decimals !== null ? Number(metadata.decimals) : null,
    balance: balance.toString()
  };
};

