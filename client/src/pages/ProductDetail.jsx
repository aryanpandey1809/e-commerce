import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, ShoppingCart, Star, Truck, Shield, Clock, Heart, Share2, Minus, Plus, CheckCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { productAPI } from '../api/api';
import { formatCurrency, getCategoryName } from '../utils/helpers';
import { useCartStore } from '../store/cartStore';
import SEO from '../components/SEO';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const { addToCart, isInCart, getItemQuantity } = useCartStore();

  const showToastMessage = (message) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Fetch product details
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['product', id],
    queryFn: () => productAPI.getById(id),
    enabled: !!id,
    retry: 2,
    onError: (err) => {
      console.error('Error fetching product:', err);
    }
  });

  const product = data?.data?.data?.product;

  const handleAddToCart = () => {
    if (product) {
      const itemToAdd = { 
        ...product, 
        price: product.effectivePrice || product.price,
        quantity 
      };
      addToCart(itemToAdd);
      showToastMessage(`${product.name} added to cart!`);
    }
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    showToastMessage(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const shareProduct = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out ${product.name} on QuickKart!`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToastMessage('Link copied to clipboard!');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm p-8 animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="bg-gray-200 rounded-xl h-96"></div>
              <div className="space-y-6">
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="h-12 bg-gray-200 rounded"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <div className="space-y-3">
            <button
              onClick={() => refetch()}
              className="btn-primary"
            >
              Try Again
            </button>
            <button
              onClick={() => navigate('/products')}
              className="btn-secondary"
            >
              Browse Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQuantity = isInCart(product._id) ? getItemQuantity(product._id) : 0;

  return (
    <>
      <SEO 
        title={`${product.name} | ${getCategoryName(product.category)} | QuickKart`}
        description={`Buy ${product.name} online. ${product.description ? product.description.substring(0, 160) + '...' : 'Shop this quality product from QuickKart.'} Fast delivery and best prices.`}
        keywords={`${product.name}, ${getCategoryName(product.category)}, ${product.brand || 'product'}, online shopping, delivery`}
        image={product.image}
      />
      <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Toast Notification */}
        <AnimatePresence>
          {showToast && (
            <motion.div
              initial={{ opacity: 0, y: -50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -50, scale: 0.8 }}
              className="fixed top-4 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center"
            >
              <CheckCircle className="h-5 w-5 mr-2" />
              {toastMessage}
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Back Button */}
        <motion.button
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back
        </motion.button>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-8">
            {/* Product Image */}
            <div className="flex flex-col">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="aspect-square bg-gray-100 rounded-xl overflow-hidden mb-6 relative"
              >
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Wishlist and Share buttons */}
                <div className="absolute top-4 right-4 flex flex-col space-y-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleWishlist}
                    className={`p-2 rounded-full backdrop-blur-sm ${isWishlisted ? 'bg-red-500 text-white' : 'bg-white text-gray-700'} shadow-md`}
                  >
                    <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={shareProduct}
                    className="p-2 rounded-full bg-white text-gray-700 shadow-md"
                  >
                    <Share2 className="h-5 w-5" />
                  </motion.button>
                </div>
                
                {/* Discount badge */}
                {product.originalPrice && product.originalPrice > product.price && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-lg">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                  </div>
                )}
              </motion.div>
              
              {/* Product Gallery Thumbnails */}
              {product.images && product.images.length > 1 && (
                <div className="flex space-x-2">
                  {product.images.slice(0, 4).map((img, index) => (
                    <motion.div 
                      key={index}
                      whileHover={{ scale: 1.05 }}
                      className={`w-16 h-16 bg-gray-100 rounded-lg overflow-hidden cursor-pointer border-2 ${selectedImage === index ? 'border-primary-500' : 'border-transparent'}`}
                      onClick={() => setSelectedImage(index)}
                    >
                      <img 
                        src={img} 
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <span className="inline-block bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full mb-3">
                  {getCategoryName(product.category)}
                </span>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                {product.brand && (
                  <p className="text-gray-600 mb-4">Brand: {product.brand}</p>
                )}
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-center">
                  <span className="text-3xl font-bold text-gray-900">
                    {formatCurrency(product.effectivePrice || product.price)}
                  </span>
                  {product.originalPrice && product.originalPrice > (product.effectivePrice || product.price) && (
                    <span className="text-xl text-gray-500 line-through ml-4">
                      {formatCurrency(product.originalPrice)}
                    </span>
                  )}
                </div>
                {(product.originalPrice && product.originalPrice > (product.effectivePrice || product.price)) && (
                  <div className="mt-2">
                    <span className="bg-red-100 text-red-800 text-sm font-medium px-2.5 py-0.5 rounded">
                      Save {formatCurrency(product.originalPrice - (product.effectivePrice || product.price))}
                    </span>
                  </div>
                )}
                {product.discount && product.discount > 0 && (
                  <div className="mt-2">
                    <span className="bg-red-500 text-white text-sm font-bold px-2.5 py-0.5 rounded">
                      {product.discount}% OFF
                    </span>
                  </div>
                )}
              </div>

              {/* Quantity Selector */}
              <motion.div 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="mb-6"
              >
                <div className="flex items-center">
                  <span className="text-gray-700 mr-4">Quantity:</span>
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 hover:bg-gray-100"
                    >
                      <Minus className="h-4 w-4" />
                    </motion.button>
                    <span className="px-4 py-2 w-12 text-center font-medium">{quantity}</span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setQuantity(Math.min(product.maxQuantity || 10, quantity + 1))}
                      className="px-4 py-2 hover:bg-gray-100"
                    >
                      <Plus className="h-4 w-4" />
                    </motion.button>
                  </div>
                  <span className="text-gray-500 text-sm ml-3">
                    (Max {product.maxQuantity || 10})
                  </span>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 mb-8"
              >
                <button
                  onClick={handleAddToCart}
                  disabled={product.isOutOfStock}
                  className={`flex-1 flex items-center justify-center py-3 px-6 rounded-lg font-medium transition-all ${
                    product.isOutOfStock
                      ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      : 'bg-primary-600 hover:bg-primary-700 text-white transform hover:scale-105'
                  }`}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  {product.isOutOfStock 
                    ? 'Out of Stock' 
                    : isInCart(product._id)
                      ? `Update Cart (${currentQuantity})`
                      : 'Add to Cart'
                  }
                </button>
                
                {!product.isOutOfStock && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      handleAddToCart();
                      navigate('/cart');
                    }}
                    className="flex-1 py-3 px-6 bg-gradient-to-r from-gray-900 to-black text-white rounded-lg font-medium hover:from-gray-800 hover:to-gray-900 transition-all transform hover:scale-105"
                  >
                    Buy Now
                  </motion.button>
                )}
              </motion.div>
                            
              {/* Product Details */}
              {product.description && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                  <p className="text-gray-600">{product.description}</p>
                </div>
              )}

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                <div className="text-center">
                  <Truck className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">Fast Delivery</p>
                  <p className="text-xs text-gray-500">10-min delivery</p>
                </div>
                <div className="text-center">
                  <Shield className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">Quality Assured</p>
                  <p className="text-xs text-gray-500">100% genuine</p>
                </div>
                <div className="text-center">
                  <Clock className="h-8 w-8 text-primary-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">24/7 Support</p>
                  <p className="text-xs text-gray-500">Customer care</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default ProductDetail;