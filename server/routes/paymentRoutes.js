import express from 'express';
import {
  createOrder,
  verifyPayment,
  handlePaymentFailure,
  getPaymentStatus
} from '../controllers/paymentController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Payment routes
router.post('/create-order', auth, createOrder);
router.post('/verify-payment', auth, verifyPayment);
router.post('/handle-failure', auth, handlePaymentFailure);
router.get('/status/:orderId', auth, getPaymentStatus);

export default router;