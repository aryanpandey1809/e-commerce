import Promotion from '../models/Promotion.js';
import Product from '../models/Product.js';

// Get active promotions
export const getActivePromotions = async (req, res) => {
  try {
    const now = new Date();
    const promotions = await Promotion.find({
      isActive: true,
      startDate: { $lte: now },
      endDate: { $gte: now }
    })
    .sort({ priority: -1, createdAt: -1 })
    .limit(10);

    res.json({
      success: true,
      data: { promotions }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching promotions',
      error: error.message
    });
  }
};

// Get promotions by type
export const getPromotionsByType = async (req, res) => {
  try {
    const { type } = req.params;
    const now = new Date();
    
    const promotions = await Promotion.find({
      type,
      isActive: true,
      startDate: { $lte: now },
      endDate: { $gte: now }
    })
    .sort({ priority: -1, createdAt: -1 });

    res.json({
      success: true,
      data: { promotions }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching promotions',
      error: error.message
    });
  }
};

// Get promotions for specific category
export const getCategoryPromotions = async (req, res) => {
  try {
    const { category } = req.params;
    const now = new Date();
    
    const promotions = await Promotion.find({
      isActive: true,
      startDate: { $lte: now },
      endDate: { $gte: now },
      $or: [
        { applicableCategories: { $in: [category] } },
        { applicableCategories: { $size: 0 } } // Empty array means applies to all
      ]
    })
    .sort({ priority: -1, createdAt: -1 });

    res.json({
      success: true,
      data: { promotions }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching category promotions',
      error: error.message
    });
  }
};

// Get promotions for specific product
export const getProductPromotions = async (req, res) => {
  try {
    const { productId } = req.params;
    const now = new Date();
    
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    
    const promotions = await Promotion.find({
      isActive: true,
      startDate: { $lte: now },
      endDate: { $gte: now },
      $or: [
        { applicableProducts: { $in: [productId] } },
        { applicableCategories: { $in: [product.category] } },
        { applicableProducts: { $size: 0 }, applicableCategories: { $size: 0 } } // Applies to all
      ]
    })
    .sort({ priority: -1, createdAt: -1 });

    res.json({
      success: true,
      data: { promotions }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching product promotions',
      error: error.message
    });
  }
};

// Get promotion by coupon code
export const getPromotionByCoupon = async (req, res) => {
  try {
    const { couponCode } = req.params;
    const now = new Date();
    
    const promotion = await Promotion.findOne({
      couponCode: new RegExp(couponCode, 'i'), // Case insensitive
      isActive: true,
      startDate: { $lte: now },
      endDate: { $gte: now },
      $or: [
        { usageLimit: { $exists: false } },
        { usageCount: { $lt: '$usageLimit' } }
      ]
    });

    if (!promotion) {
      return res.status(404).json({
        success: false,
        message: 'Promotion not found or expired'
      });
    }

    res.json({
      success: true,
      data: { promotion }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching promotion',
      error: error.message
    });
  }
};

// Create promotion (admin only)
export const createPromotion = async (req, res) => {
  try {
    const promotion = new Promotion(req.body);
    await promotion.save();

    res.status(201).json({
      success: true,
      message: 'Promotion created successfully',
      data: { promotion }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating promotion',
      error: error.message
    });
  }
};

// Update promotion (admin only)
export const updatePromotion = async (req, res) => {
  try {
    const promotion = await Promotion.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!promotion) {
      return res.status(404).json({
        success: false,
        message: 'Promotion not found'
      });
    }

    res.json({
      success: true,
      message: 'Promotion updated successfully',
      data: { promotion }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating promotion',
      error: error.message
    });
  }
};

// Delete promotion (admin only)
export const deletePromotion = async (req, res) => {
  try {
    const promotion = await Promotion.findByIdAndDelete(req.params.id);

    if (!promotion) {
      return res.status(404).json({
        success: false,
        message: 'Promotion not found'
      });
    }

    res.json({
      success: true,
      message: 'Promotion deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting promotion',
      error: error.message
    });
  }
};

// Get all promotions (admin only)
export const getAllPromotions = async (req, res) => {
  try {
    const { type, isActive, page = 1, limit = 20 } = req.query;
    
    let filter = {};
    if (type) filter.type = type;
    if (isActive !== undefined) filter.isActive = isActive === 'true';

    const skip = (page - 1) * limit;
    const promotions = await Promotion.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Promotion.countDocuments(filter);

    res.json({
      success: true,
      data: {
        promotions,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / limit),
          totalPromotions: total
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching promotions',
      error: error.message
    });
  }
};

// Apply promotion to cart (for calculating discount)
export const applyPromotion = async (req, res) => {
  try {
    const { couponCode, cartItems, orderTotal } = req.body;
    const now = new Date();
    
    const promotion = await Promotion.findOne({
      couponCode: new RegExp(couponCode, 'i'),
      isActive: true,
      startDate: { $lte: now },
      endDate: { $gte: now }
    });

    if (!promotion) {
      return res.status(404).json({
        success: false,
        message: 'Promotion not found or expired'
      });
    }

    // Check usage limit
    if (promotion.usageLimit && promotion.usageCount >= promotion.usageLimit) {
      return res.status(400).json({
        success: false,
        message: 'Promotion usage limit reached'
      });
    }

    // Calculate discount for cart
    let totalDiscount = 0;
    const appliedToItems = [];

    for (const item of cartItems) {
      const product = await Product.findById(item.product);
      if (!product) continue;

      if (promotion.appliesToProduct(item.product, product.category)) {
        const discountPerItem = promotion.calculateDiscount(product.price, orderTotal);
        const itemDiscount = discountPerItem * item.quantity;
        
        if (itemDiscount > 0) {
          appliedToItems.push({
            productId: item.product,
            productName: product.name,
            originalPrice: product.price,
            discountPerItem,
            totalItemDiscount: itemDiscount,
            quantity: item.quantity
          });
          
          totalDiscount += itemDiscount;
        }
      }
    }

    // Apply max discount limit
    if (promotion.maxDiscountAmount && totalDiscount > promotion.maxDiscountAmount) {
      totalDiscount = promotion.maxDiscountAmount;
    }

    res.json({
      success: true,
      data: {
        promotion,
        totalDiscount: Math.round(totalDiscount * 100) / 100,
        appliedToItems,
        newTotal: orderTotal - totalDiscount
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error applying promotion',
      error: error.message
    });
  }
};