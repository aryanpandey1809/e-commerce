import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  name: String,
  image: String,
  price: Number,
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  weight: String,
  unit: String
});

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [orderItemSchema],
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  totalItems: {
    type: Number,
    required: true
  },
  deliveryAddress: {
    type: {
      type: String,
      enum: ['home', 'work', 'other'],
      default: 'home'
    },
    address: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    pincode: {
      type: String,
      required: true
    },
    name: String,
    phone: String
  },
  paymentMethod: {
    type: String,
    enum: ['cod', 'card', 'upi', 'wallet'],
    default: 'cod'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'pending'
  },
  orderStatus: {
    type: String,
    enum: [
      'placed',
      'confirmed',
      'preparing',
      'out-for-delivery',
      'delivered',
      'cancelled',
      'returned'
    ],
    default: 'placed'
  },
  statusHistory: [{
    status: String,
    timestamp: {
      type: Date,
      default: Date.now
    },
    updatedBy: String
  }],
  deliveryCharges: {
    type: Number,
    default: 0
  },
  discount: {
    type: Number,
    default: 0
  },
  tax: {
    type: Number,
    default: 0
  },
  grandTotal: {
    type: Number,
    required: true
  },
  orderDate: {
    type: Date,
    default: Date.now
  },
  deliveryDate: Date,
  estimatedDelivery: Date,
  orderNotes: String,
  cancellationReason: String,
  returnReason: String,
  isCancelled: {
    type: Boolean,
    default: false
  },
  isReturned: {
    type: Boolean,
    default: false
  },
  // Payment fields
  paymentId: String,
  transactionId: String,
  paymentGateway: {
    type: String,
    enum: ['razorpay', 'stripe', 'paypal'],
    default: 'razorpay'
  },
  paymentError: String
}, {
  timestamps: true
});

// Index for faster queries
orderSchema.index({ user: 1 });
orderSchema.index({ orderStatus: 1 });
orderSchema.index({ orderDate: -1 });

// Pre-save hook to calculate totals
orderSchema.pre('save', function(next) {
  if (this.isModified('items') || this.isNew) {
    this.totalAmount = this.items.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
    
    this.totalItems = this.items.reduce((total, item) => {
      return total + item.quantity;
    }, 0);
    
    this.grandTotal = this.totalAmount + this.deliveryCharges + this.tax - this.discount;
  }
  next();
});

// Add status to history
orderSchema.methods.addStatus = function(status, updatedBy = 'system') {
  this.statusHistory.push({
    status,
    updatedBy
  });
  this.orderStatus = status;
};

export default mongoose.model("Order", orderSchema);