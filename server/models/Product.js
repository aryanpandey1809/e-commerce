import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  originalPrice: {
    type: Number,
    min: 0
  },
  image: {
    type: String, // URL to image
    required: true
  },
  images: [{
    type: String // Additional images
  }],
  category: {
    type: String,
    required: true,
    enum: [
      'fruits-vegetables',
      'dairy-bakery',
      'beverages',
      'snacks',
      'household',
      'personal-care',
      'baby-care',
      'pet-care'
    ]
  },
  subCategory: String,
  brand: String,
  weight: String,
  unit: {
    type: String,
    enum: ['kg', 'g', 'ml', 'ltr', 'pcs', 'pack'],
    default: 'pcs'
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  maxQuantity: {
    type: Number,
    default: 10
  },
  rating: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  tags: [String],
  discountPercentage: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  salePrice: {
    type: Number,
    min: 0
  },
  discountStartDate: Date,
  discountEndDate: Date,
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isOutOfStock: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index for faster queries
productSchema.index({ category: 1 });
productSchema.index({ name: 'text', description: 'text' });
productSchema.index({ isActive: 1 });

// Virtual for discounted price
productSchema.virtual('discount').get(function() {
  // Calculate discount percentage based on original and current price
  if (this.originalPrice && this.originalPrice > this.price) {
    return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
  }
  // If salePrice is set, calculate discount from original price
  if (this.originalPrice && this.salePrice && this.originalPrice > this.salePrice) {
    return Math.round(((this.originalPrice - this.salePrice) / this.originalPrice) * 100);
  }
  // If discountPercentage is set, use that
  if (this.discountPercentage && this.discountPercentage > 0) {
    return this.discountPercentage;
  }
  return 0;
});

// Virtual for effective price considering discounts
productSchema.virtual('effectivePrice').get(function() {
  // If salePrice is set and discount dates are valid, use salePrice
  const now = new Date();
  if (this.salePrice && this.salePrice > 0 &&
      (!this.discountStartDate || this.discountStartDate <= now) &&
      (!this.discountEndDate || this.discountEndDate >= now)) {
    return this.salePrice;
  }
  // If discount percentage is set and dates are valid, calculate discounted price
  if (this.discountPercentage && this.discountPercentage > 0 &&
      (!this.discountStartDate || this.discountStartDate <= now) &&
      (!this.discountEndDate || this.discountEndDate >= now)) {
    return this.price * (1 - this.discountPercentage / 100);
  }
  // Otherwise return regular price
  return this.price;
});

// Method to check if discount is active
productSchema.methods.isDiscountActive = function() {
  const now = new Date();
  const hasDiscount = (this.discountPercentage && this.discountPercentage > 0) || (this.salePrice && this.salePrice > 0);
  const isWithinDates = (!this.discountStartDate || this.discountStartDate <= now) &&
                    (!this.discountEndDate || this.discountEndDate >= now);
  return hasDiscount && isWithinDates;
};

// Method to get discount amount
productSchema.methods.getDiscountAmount = function() {
  const originalPrice = this.originalPrice || this.price;
  const effectivePrice = this.effectivePrice;
  return originalPrice - effectivePrice;
};

// Pre-save hook to update isOutOfStock
productSchema.pre('save', function(next) {
  this.isOutOfStock = this.stock <= 0;
  next();
});

export default mongoose.model("Product", productSchema);