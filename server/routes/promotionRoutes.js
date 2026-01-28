import express from 'express';
import {
  getActivePromotions,
  getPromotionsByType,
  getCategoryPromotions,
  getProductPromotions,
  getPromotionByCoupon,
  createPromotion,
  updatePromotion,
  deletePromotion,
  getAllPromotions,
  applyPromotion
} from '../controllers/promotionController.js';
import auth from '../middleware/auth.js';
import admin from '../middleware/admin.js';

const router = express.Router();

// Public routes
router.get('/', getActivePromotions);
router.get('/type/:type', getPromotionsByType);
router.get('/category/:category', getCategoryPromotions);
router.get('/product/:productId', getProductPromotions);
router.get('/coupon/:couponCode', getPromotionByCoupon);

// Apply promotion
router.post('/apply', auth, applyPromotion);

// Admin routes
router.post('/', auth, admin, createPromotion);
router.get('/admin/all', auth, admin, getAllPromotions);
router.put('/:id', auth, admin, updatePromotion);
router.delete('/:id', auth, admin, deletePromotion);

export default router;