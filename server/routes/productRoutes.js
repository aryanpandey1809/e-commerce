import express from "express";
import {
  getAllProducts,
  getProductById,
  getFeaturedProducts,
  getProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllProductsAdmin,
  getSearchSuggestions
} from "../controllers/productController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const router = express.Router();

// Public routes
router.get("/", getAllProducts);
router.get("/featured", getFeaturedProducts);
router.get("/category/:category", getProductsByCategory);
router.get("/:id", getProductById);
router.get("/search/suggestions", getSearchSuggestions);

// Admin routes
router.post("/", admin, createProduct);
router.get("/admin/all", admin, getAllProductsAdmin);
router.put("/:id", admin, updateProduct);
router.delete("/:id", admin, deleteProduct);

export default router;