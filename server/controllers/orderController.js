import Order from "../models/Order.js";
import Product from "../models/Product.js";

// Create new order
export const createOrder = async (req, res) => {
  try {
    const { items, deliveryAddress, paymentMethod, orderNotes, discountCode, discountAmount } = req.body;

    // Validation
    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order items are required"
      });
    }

    if (!deliveryAddress) {
      return res.status(400).json({
        success: false,
        message: "Delivery address is required"
      });
    }

    // Validate products and calculate totals
    let orderItems = [];
    let totalAmount = 0;

    for (let item of items) {
      const product = await Product.findById(item.product);
      
      if (!product || !product.isActive || product.isOutOfStock) {
        return res.status(400).json({
          success: false,
          message: `Product ${product?.name || item.product} is not available`
        });
      }

      // Check stock
      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}`
        });
      }

      orderItems.push({
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity: item.quantity,
        weight: product.weight,
        unit: product.unit
      });

      totalAmount += product.price * item.quantity;
    }

    // Calculate discount
    const calculatedDiscount = discountAmount || 0;
    
    // Calculate delivery charges based on discounted total
    const discountedTotal = totalAmount - calculatedDiscount;
    const deliveryCharges = discountedTotal < 500 ? 50 : 0; // Free delivery above ₹500
    
    const order = new Order({
      user: req.user._id,
      items: orderItems,
      totalAmount,
      discount: calculatedDiscount,
      deliveryCharges,
      orderNotes,
      deliveryAddress: {
        ...deliveryAddress,
        name: req.user.name,
        phone: req.user.phone
      },
      paymentMethod: paymentMethod || 'cod',
      statusHistory: [{
        status: 'placed',
        updatedBy: 'user'
      }]
    });

    await order.save();

    // Update product stock
    for (let item of orderItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity }
      });
    }

    // Populate order with product details
    const populatedOrder = await Order.findById(order._id)
      .populate('user', 'name phone')
      .populate('items.product');

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      data: { order: populatedOrder }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error placing order",
      error: error.message
    });
  }
};

// Get user orders
export const getUserOrders = async (req, res) => {
  try {
    const { status } = req.query;
    
    let filter = { user: req.user._id };
    if (status) filter.orderStatus = status;

    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .populate('items.product', 'name image');

    res.json({
      success: true,
      data: { orders }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching orders",
      error: error.message
    });
  }
};

// Get order by ID
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name phone')
      .populate('items.product');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    // Check if user owns this order (unless admin)
    if (req.user.role !== 'admin' && order.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Access denied"
      });
    }

    res.json({
      success: true,
      data: { order }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching order",
      error: error.message
    });
  }
};

// Admin: Get all orders
export const getAllOrders = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    
    let filter = {};
    if (status) filter.orderStatus = status;

    const skip = (page - 1) * limit;

    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .populate('user', 'name phone');

    const total = await Order.countDocuments(filter);

    res.json({
      success: true,
      data: {
        orders,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / limit),
          totalOrders: total
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching orders",
      error: error.message
    });
  }
};

// Admin: Update order status
export const updateOrderStatus = async (req, res) => {
  try {
    const { status, cancellationReason } = req.body;
    
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    // Add status to history
    order.addStatus(status, req.user.name || 'admin');
    
    // Handle cancellation
    if (status === 'cancelled' && cancellationReason) {
      order.cancellationReason = cancellationReason;
      order.isCancelled = true;
      
      // Restore product stock
      for (let item of order.items) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity }
        });
      }
    }

    // Handle delivery
    if (status === 'delivered') {
      order.deliveryDate = new Date();
      order.paymentStatus = 'completed';
    }

    await order.save();

    res.json({
      success: true,
      message: "Order status updated successfully",
      data: { order }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating order status",
      error: error.message
    });
  }
};

// Cancel order (user)
export const cancelOrder = async (req, res) => {
  try {
    const { cancellationReason } = req.body;
    
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    // Check if user owns this order
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Access denied"
      });
    }

    // Check if order can be cancelled
    if (['delivered', 'cancelled', 'returned'].includes(order.orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "Cannot cancel this order"
      });
    }

    // Update status
    order.addStatus('cancelled', 'user');
    order.cancellationReason = cancellationReason;
    order.isCancelled = true;

    // Restore product stock
    for (let item of order.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: item.quantity }
      });
    }

    await order.save();

    res.json({
      success: true,
      message: "Order cancelled successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error cancelling order",
      error: error.message
    });
  }
};