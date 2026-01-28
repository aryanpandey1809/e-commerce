import express from "express";
import User from "../models/User.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Get user addresses
router.get("/addresses", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({
      success: true,
      data: { addresses: user.addresses }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching addresses",
      error: error.message
    });
  }
});

// Add new address
router.post("/addresses", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    // If this is the first address, make it default
    const isDefault = user.addresses.length === 0;
    
    user.addresses.push({
      ...req.body,
      isDefault
    });
    
    await user.save();
    
    res.status(201).json({
      success: true,
      message: "Address added successfully",
      data: { addresses: user.addresses }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error adding address",
      error: error.message
    });
  }
});

// Update address
router.put("/addresses/:addressId", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const addressIndex = user.addresses.findIndex(
      addr => addr._id.toString() === req.params.addressId
    );
    
    if (addressIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Address not found"
      });
    }
    
    Object.assign(user.addresses[addressIndex], req.body);
    await user.save();
    
    res.json({
      success: true,
      message: "Address updated successfully",
      data: { addresses: user.addresses }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating address",
      error: error.message
    });
  }
});

// Delete address
router.delete("/addresses/:addressId", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const addressIndex = user.addresses.findIndex(
      addr => addr._id.toString() === req.params.addressId
    );
    
    if (addressIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Address not found"
      });
    }
    
    user.addresses.splice(addressIndex, 1);
    await user.save();
    
    res.json({
      success: true,
      message: "Address deleted successfully",
      data: { addresses: user.addresses }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting address",
      error: error.message
    });
  }
});

// Set default address
router.put("/addresses/:addressId/default", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    // Reset all addresses to non-default
    user.addresses.forEach(addr => {
      addr.isDefault = false;
    });
    
    // Set selected address as default
    const address = user.addresses.find(
      addr => addr._id.toString() === req.params.addressId
    );
    
    if (!address) {
      return res.status(404).json({
        success: false,
        message: "Address not found"
      });
    }
    
    address.isDefault = true;
    await user.save();
    
    res.json({
      success: true,
      message: "Default address updated successfully",
      data: { addresses: user.addresses }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating default address",
      error: error.message
    });
  }
});

export default router;