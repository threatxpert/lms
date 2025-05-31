import express from 'express';
import { 
  createCheckoutSession,
  handleWebhook,
  verifyPayment,
  getPaymentHistory
} from '../controllers/payment.controller.js';
import { authenticate, restrictTo } from '../middleware/auth.js';

const router = express.Router();

// Webhook route (raw body needed for Stripe verification)
router.post(
  '/webhook',
  express.raw({ type: 'application/json' }),
  handleWebhook
);

// Apply authentication middleware to other routes
router.use(authenticate);

// Student payment routes
router.post('/checkout', restrictTo('student'), createCheckoutSession);
router.get('/verify/:sessionId', restrictTo('student'), verifyPayment);
router.get('/history', restrictTo('student'), getPaymentHistory);

export default router;