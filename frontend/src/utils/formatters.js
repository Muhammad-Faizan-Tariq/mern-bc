import { ethers } from 'ethers'

/**
 * Formats token balance from raw BigInt to human-readable format
 * @param {string|BigInt} balance - Raw balance
 * @param {number} decimals - Token decimals
 * @returns {string} Formatted balance
 */
export const formatBalance = (balance, decimals) => {
  if (!balance || !decimals) return '0'
  try {
    return ethers.formatUnits(balance, decimals)
  } catch {
    return balance
  }
}

/**
 * Shortens Ethereum address for display
 * @param {string} address - Full address
 * @param {number} start - Characters to show at start
 * @param {number} end - Characters to show at end
 * @returns {string} Shortened address
 */
export const shortenAddress = (address, start = 6, end = 4) => {
  if (!address) return ''
  return `${address.slice(0, start)}...${address.slice(-end)}`
}

