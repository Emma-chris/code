import express from 'express';
import { initializePayment, verifyPayment } from '../controllers/paymentController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/initialize', protect, initializePayment);
router.post('/verify', protect, verifyPayment);

export default router;
