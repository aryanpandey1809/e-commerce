import Product from "../models/Product.js";

// Get all products
export const getAllProducts = async (req, res) => {
  try {
    const { 
      category, 
      search, 
      limit = 20, 
      page = 1, 
      sort, 
      minPrice, 
      maxPrice, 
      subCategory, 
      brand, 
      rating, 
      tags 
    } = req.query;
    
    let filter = { isActive: true };
    
    // Filter by category
    if (category) {
      filter.category = category;
    }
    
    // Filter by subcategory
    if (subCategory) {
      filter.subCategory = subCategory;
    }
    
    // Filter by brand
    if (brand) {
      filter.brand = { $regex: brand, $options: 'i' };
    }
    
    // Filter by price range
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }
    
    // Filter by minimum rating
    if (rating) {
      filter['rating.average'] = { $gte: parseFloat(rating) };
    }
    
    // Filter by tags
    if (tags) {
      const tagArray = tags.split(',').map(tag => tag.trim());
      filter.tags = { $in: tagArray };
    }
    
    // Search by name, description, or tags
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }

    // Define sort options
    let sortOption = { createdAt: -1 }; // Default sort
    if (sort) {
      switch (sort.toLowerCase()) {
        case 'price-low-high':
          sortOption = { price: 1 };
          break;
        case 'price-high-low':
          sortOption = { price: -1 };
          break;
        case 'rating':
          sortOption = { 'rating.average': -1 };
          break;
        case 'newest':
          sortOption = { createdAt: -1 };
          break;
        case 'popularity':
          sortOption = { 'rating.count': -1 };
          break;
        default:
          sortOption = { createdAt: -1 };
      }
    }

    const skip = (page - 1) * limit;
    
    const products = await Product.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(parseInt(limit));
    
    // Add effective price and discount info to each product
    const processedProducts = products.map(product => {
      const prodObj = product.toObject();
      // Calculate effective price based on active discounts
      const now = new Date();
      
      if (prodObj.salePrice && prodObj.salePrice > 0 &&
          (!prodObj.discountStartDate || new Date(prodObj.discountStartDate) <= now) &&
          (!prodObj.discountEndDate || new Date(prodObj.discountEndDate) >= now)) {
        prodObj.effectivePrice = prodObj.salePrice;
      } else if (prodObj.discountPercentage && prodObj.discountPercentage > 0 &&
          (!prodObj.discountStartDate || new Date(prodObj.discountStartDate) <= now) &&
          (!prodObj.discountEndDate || new Date(prodObj.discountEndDate) >= now)) {
        prodObj.effectivePrice = prodObj.price * (1 - prodObj.discountPercentage / 100);
      } else {
        prodObj.effectivePrice = prodObj.price;
      }
      
      // Calculate discount percentage
      if (prodObj.originalPrice && prodObj.originalPrice > prodObj.effectivePrice) {
        prodObj.discount = Math.round(((prodObj.originalPrice - prodObj.effectivePrice) / prodObj.originalPrice) * 100);
      } else {
        prodObj.discount = prodObj.discountPercentage || 0;
      }
      
      return prodObj;
    });

    const total = await Product.countDocuments(filter);

    res.json({
      success: true,
      data: {
        products,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / parseInt(limit)),
          totalProducts: total,
          hasNextPage: parseInt(page) * parseInt(limit) < total,
          hasPrevPage: parseInt(page) > 1
        },
        filtersApplied: {
          category,
          subCategory,
          brand,
          minPrice,
          maxPrice,
          rating,
          tags,
          search
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching products",
      error: error.message
    });
  }
};

// Get product by ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product || !product.isActive) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }
    
    const prodObj = product.toObject();
    // Calculate effective price based on active discounts
    const now = new Date();
    
    if (prodObj.salePrice && prodObj.salePrice > 0 &&
        (!prodObj.discountStartDate || new Date(prodObj.discountStartDate) <= now) &&
        (!prodObj.discountEndDate || new Date(prodObj.discountEndDate) >= now)) {
      prodObj.effectivePrice = prodObj.salePrice;
      // Set original price if not already set
      if (!prodObj.originalPrice) {
        prodObj.originalPrice = prodObj.price;
      }
    } else if (prodObj.discountPercentage && prodObj.discountPercentage > 0 &&
        (!prodObj.discountStartDate || new Date(prodObj.discountStartDate) <= now) &&
        (!prodObj.discountEndDate || new Date(prodObj.discountEndDate) >= now)) {
      prodObj.effectivePrice = prodObj.price * (1 - prodObj.discountPercentage / 100);
      // Set original price if not already set
      if (!prodObj.originalPrice) {
        prodObj.originalPrice = prodObj.price;
      }
    } else {
      prodObj.effectivePrice = prodObj.price;
    }
    
    // Calculate discount percentage
    if (prodObj.originalPrice && prodObj.originalPrice > prodObj.effectivePrice) {
      prodObj.discount = Math.round(((prodObj.originalPrice - prodObj.effectivePrice) / prodObj.originalPrice) * 100);
    } else {
      prodObj.discount = prodObj.discountPercentage || 0;
    }
    
    res.json({
      success: true,
      data: { product: prodObj }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching product",
      error: error.message
    });
  }
};

// Get featured products
export const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({ 
      isActive: true, 
      isFeatured: true 
    })
    .sort({ createdAt: -1 })
    .limit(10);

    res.json({
      success: true,
      data: { products }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching featured products",
      error: error.message
    });
  }
};

// Get products by category
export const getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const { limit = 20 } = req.query;

    const products = await Product.find({
      category,
      isActive: true
    })
    .sort({ createdAt: -1 })
    .limit(parseInt(limit));

    res.json({
      success: true,
      data: { products }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching products by category",
      error: error.message
    });
  }
};

// Admin: Create product
export const createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: { product }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating product",
      error: error.message
    });
  }
};

// Admin: Update product
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.json({
      success: true,
      message: "Product updated successfully",
      data: { product }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating product",
      error: error.message
    });
  }
};

// Admin: Delete product (soft delete)
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.json({
      success: true,
      message: "Product deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting product",
      error: error.message
    });
  }
};

// Admin: Get all products (including inactive)
// Get search suggestions
export const getSearchSuggestions = async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.json({
        success: true,
        data: { suggestions: [] }
      });
    }
    
    // Search for products with names containing the query
    const products = await Product.find({
      name: { $regex: q, $options: 'i' },
      isActive: true
    }).select('name').limit(10);
    
    // Extract unique suggestions
    const suggestions = [...new Set(products.map(p => p.name))];
    
    res.json({
      success: true,
      data: { suggestions }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching search suggestions",
      error: error.message
    });
  }
};

export const getAllProductsAdmin = async (req, res) => {
  try {
    const { category, search, isActive } = req.query;
    
    let filter = {};
    
    if (category) filter.category = category;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    if (isActive !== undefined) filter.isActive = isActive === 'true';

    const products = await Product.find(filter).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: { products }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching products",
      error: error.message
    });
  }
};