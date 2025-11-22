import express from 'express';
import {
  validateTokenInfo,
  validateEstimateTransfer,
  validateTxReceipt,
} from '../middlewares/validation.js';
import {
  getTokenInfo,
  estimateTransfer,
  getTxReceipt,
} from '../controllers/tokenController.js';

const router = express.Router();

router.post('/token-info', validateTokenInfo, getTokenInfo);
router.post('/estimate-transfer', validateEstimateTransfer, estimateTransfer);
router.post('/tx-receipt', validateTxReceipt, getTxReceipt);

export default router;
