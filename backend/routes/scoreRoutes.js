import express from 'express';
import { generateScore, getScoreHistory } from '../controllers/scoreController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/generate/:businessId').post(protect, generateScore);
router.route('/history/:businessId').get(protect, getScoreHistory);

export default router;
