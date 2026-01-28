import mongoose from 'mongoose';

const promotionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  bannerImage: {
    type: String, // URL to banner image
  },
  type: {
    type: String,
    enum: ['discount', 'offer', 'flash-sale', 'free-shipping', 'buy-one-get-one'],
    required: true
  },
  discountType: {
    type: String,
    enum: ['percentage', 'fixed', 'free-shipping']
  },
  discountValue: {
    type: Number,
    min: 0
  },
  applicableCategories: [{
    type: String
  }],
  applicableProducts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  priority: {
    type: Number,
    default: 0, // Higher priority shows first
    min: 0,
    max: 10
  },
  minOrderValue: {
    type: Number,
    default: 0
  },
  maxDiscountAmount: {
    type: Number
  },
  usageLimit: {
    type: Number, // Total usage limit
  },
  usageCount: {
    type: Number,
    default: 0
  },
  couponCode: {
    type: String,
    unique: true,
    sparse: true // Allows null values
  },
  termsAndConditions: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Index for faster queries
promotionSchema.index({ isActive: 1, startDate: 1, endDate: 1 });
promotionSchema.index({ couponCode: 1 }, { sparse: true });

// Method to check if promotion is active
promotionSchema.methods.isActiveNow = function() {
  const now = new Date();
  return this.isActive && 
         this.startDate <= now && 
         this.endDate >= now &&
         (!this.usageLimit || this.usageCount < this.usageLimit);
};

// Method to check if promotion applies to a product
promotionSchema.methods.appliesToProduct = function(productId, category) {
  // Check if specific products are targeted
  if (this.applicableProducts && this.applicableProducts.length > 0) {
    return this.applicableProducts.includes(productId);
  }
  
  // Check if specific categories are targeted
  if (this.applicableCategories && this.applicableCategories.length > 0) {
    return this.applicableCategories.includes(category);
  }
  
  // If no specific targeting, applies to all
  return true;
};

// Method to calculate discount
promotionSchema.methods.calculateDiscount = function(originalPrice, orderTotal = 0) {
  // Check min order value
  if (this.minOrderValue > 0 && orderTotal < this.minOrderValue) {
    return 0;
  }
  
  let discount = 0;
  
  if (this.discountType === 'percentage') {
    discount = (originalPrice * this.discountValue) / 100;
  } else if (this.discountType === 'fixed') {
    discount = Math.min(this.discountValue, originalPrice);
  }
  
  // Apply max discount limit
  if (this.maxDiscountAmount && discount > this.maxDiscountAmount) {
    discount = this.maxDiscountAmount;
  }
  
  return Math.round(discount * 100) / 100; // Round to 2 decimal places
};

export default mongoose.model('Promotion', promotionSchema);