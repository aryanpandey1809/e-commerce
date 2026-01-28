import { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Search, Filter, Grid, List, SlidersHorizontal, SortAsc, SortDesc, Star, Minus, Plus, X } from 'lucide-react';
import { productAPI } from '../api/api';
import { categories, formatCurrency, getCategoryName } from '../utils/helpers';
import { useCartStore } from '../store/cartStore';
import SEO from '../components/SEO';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category');
  const searchQuery = searchParams.get('search');
  const sort = searchParams.get('sort') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const rating = searchParams.get('rating') || '';
  
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCategory, setSelectedCategory] = useState(category || 'all');
  const [priceRange, setPriceRange] = useState([minPrice, maxPrice]);
  const [selectedRating, setSelectedRating] = useState(rating || '');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState(sort || 'newest');
  const navigate = useNavigate();
  
  const { addToCart } = useCartStore();

  // Fetch products
  const { data, isLoading, error } = useQuery({
    queryKey: ['products', selectedCategory, searchQuery, sortBy, minPrice, maxPrice, rating],
    queryFn: () => {
      const params = {
        category: selectedCategory !== 'all' ? selectedCategory : undefined,
        search: searchQuery,
        sort: sortBy,
        minPrice: minPrice || undefined,
        maxPrice: maxPrice || undefined,
        rating: rating || undefined,
      };
      
      // Remove undefined values
      Object.keys(params).forEach(key => {
        if (params[key] === undefined || params[key] === '') {
          delete params[key];
        }
      });
      
      return productAPI.getAll(params);
    }
  });

  const products = data?.data?.data?.products || [];

  const handleAddToCart = (product) => {
    const productToAdd = {
      ...product,
      price: product.effectivePrice || product.price
    };
    addToCart(productToAdd);
  };
  
  const updateURLParams = (newParams) => {
    const params = new URLSearchParams(searchParams);
    Object.keys(newParams).forEach(key => {
      if (newParams[key]) {
        params.set(key, newParams[key]);
      } else {
        params.delete(key);
      }
    });
    navigate(`?${params.toString()}`);
  };
  
  const handleFilterChange = () => {
    updateURLParams({
      category: selectedCategory === 'all' ? '' : selectedCategory,
      sort: sortBy === 'newest' ? '' : sortBy,
      minPrice: priceRange[0] || '',
      maxPrice: priceRange[1] || '',
      rating: selectedRating || ''
    });
  };
  
  const handleSortChange = (newSort) => {
    setSortBy(newSort);
    updateURLParams({ sort: newSort });
  };
  
  const handlePriceChange = (index, value) => {
    const newRange = [...priceRange];
    newRange[index] = value;
    setPriceRange(newRange);
  };
  
  const applyFilters = () => {
    updateURLParams({
      category: selectedCategory === 'all' ? '' : selectedCategory,
      sort: sortBy,
      minPrice: priceRange[0] || '',
      maxPrice: priceRange[1] || '',
      rating: selectedRating || ''
    });
    setShowFilters(false);
  };
  
  const clearFilters = () => {
    setSelectedCategory('all');
    setSortBy('newest');
    setPriceRange(['', '']);
    setSelectedRating('');
    updateURLParams({
      category: '',
      sort: '',
      minPrice: '',
      maxPrice: '',
      rating: ''
    });
  };

  const filteredCategories = category 
    ? categories.filter(cat => cat.id === category)
    : categories;

  return (
    <>
      <SEO 
        title={`${searchQuery ? `Search Results for ${searchQuery}` : category ? getCategoryName(category) : 'All Products'} | QuickKart`}
        description={`Shop ${searchQuery ? `products matching ${searchQuery}` : category ? getCategoryName(category) + ' products' : 'a wide range of products'}. Find the best deals and instant delivery.`}
        keywords={`${searchQuery || (category ? getCategoryName(category) : 'products')}, online shopping, delivery, quickkart`}
      />
      <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {searchQuery 
              ? `Search Results for "${searchQuery}"` 
              : category 
                ? getCategoryName(category)
                : 'All Products'
            }
          </h1>
          <p className="text-gray-600">
            {products.length} products found
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Filters */}
          <div className="lg:w-64">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  Clear All
                </button>
              </div>
              
              {/* Categories */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Categories</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      handleFilterChange();
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedCategory === 'all' 
                        ? 'bg-primary-100 text-primary-700 font-medium' 
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    All Products
                  </button>
                  {filteredCategories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        handleFilterChange();
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center ${
                        selectedCategory === cat.id 
                          ? 'bg-primary-100 text-primary-700 font-medium' 
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <span className="mr-2">{cat.icon}</span>
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Price Range */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Price Range</h3>
                <div className="space-y-3">
                  <input
                    type="number"
                    placeholder="Min Price"
                    value={priceRange[0]}
                    onChange={(e) => handlePriceChange(0, e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Max Price"
                    value={priceRange[1]}
                    onChange={(e) => handlePriceChange(1, e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  />
                </div>
              </div>
              
              {/* Rating */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Rating</h3>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map((ratingValue) => (
                    <button
                      key={ratingValue}
                      onClick={() => {
                        setSelectedRating(selectedRating === ratingValue.toString() ? '' : ratingValue.toString());
                        updateURLParams({ rating: selectedRating === ratingValue.toString() ? '' : ratingValue.toString() });
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center ${
                        selectedRating === ratingValue.toString() 
                          ? 'bg-primary-100 text-primary-700 font-medium' 
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Star className="h-4 w-4 text-yellow-400 fill-current mr-2" />
                      {ratingValue}+ Stars
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Controls */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 ${viewMode === 'grid' ? 'bg-primary-100 text-primary-700' : 'text-gray-500 hover:bg-gray-100'} rounded-l-lg`}
                    >
                      <Grid className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 ${viewMode === 'list' ? 'bg-primary-100 text-primary-700' : 'text-gray-500 hover:bg-gray-100'} rounded-r-lg`}
                    >
                      <List className="h-5 w-5" />
                    </button>
                  </div>
                  <span className="text-sm text-gray-600">
                    {products.length} products
                  </span>
                </div>
                
                <div className="flex items-center gap-2">
                  {/* Sort Dropdown */}
                  <select
                    value={sortBy}
                    onChange={(e) => handleSortChange(e.target.value)}
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  >
                    <option value="newest">Newest</option>
                    <option value="price-low-high">Price: Low to High</option>
                    <option value="price-high-low">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                    <option value="popularity">Most Popular</option>
                  </select>
                  
                  {/* Filters Button */}
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 text-sm"
                  >
                    <SlidersHorizontal className="h-4 w-4" />
                    Filters
                  </button>
                </div>
              </div>
            </div>

            {/* Products Grid/List */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-pulse">
                    <div className="aspect-square bg-gray-200"></div>
                    <div className="p-4">
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">⚠️</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Products</h3>
                <p className="text-gray-600">Please try again later</p>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📭</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No Products Found</h3>
                <p className="text-gray-600">Try adjusting your search or filters</p>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product) => (
                  <div key={product._id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                    <Link to={`/products/${product._id}`}>
                      <div className="aspect-square bg-gray-100">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </Link>
                    <div className="p-4">
                      <Link to={`/products/${product._id}`} className="hover:text-primary-600">
                        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-gray-600 text-sm mb-2">
                        {product.weight} {product.unit}
                      </p>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-lg font-bold text-gray-900">
                            {formatCurrency(product.effectivePrice || product.price)}
                          </span>
                          {product.originalPrice && product.originalPrice > (product.effectivePrice || product.price) && (
                            <span className="text-sm text-gray-500 line-through ml-2">
                              {formatCurrency(product.originalPrice)}
                            </span>
                          )}
                          {product.discount && product.discount > 0 && (
                            <span className="text-xs bg-red-500 text-white px-1.5 py-0.5 rounded font-bold ml-2">
                              {product.discount}% OFF
                            </span>
                          )}
                        </div>
                        {product.isOutOfStock && (
                          <span className="text-xs text-red-600 font-medium">Out of Stock</span>
                        )}
                      </div>
                      <button
                        onClick={() => handleAddToCart(product)}
                        disabled={product.isOutOfStock}
                        className={`w-full mt-3 py-2 rounded-lg font-medium transition-colors ${
                          product.isOutOfStock
                            ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                            : 'bg-primary-600 hover:bg-primary-700 text-white'
                        }`}
                      >
                        {product.isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {products.map((product) => (
                  <div key={product._id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center">
                      <Link to={`/products/${product._id}`} className="flex-shrink-0 w-24 h-24 bg-gray-100 rounded-lg overflow-hidden">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      
                      <div className="ml-4 flex-1">
                        <Link to={`/products/${product._id}`} className="hover:text-primary-600">
                          <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                        </Link>
                        <p className="text-gray-600 mt-1">
                          {product.weight} {product.unit} • {getCategoryName(product.category)}
                        </p>
                        <div className="mt-2 flex items-center">
                          <span className="text-xl font-bold text-gray-900">
                            {formatCurrency(product.effectivePrice || product.price)}
                          </span>
                          {product.originalPrice && product.originalPrice > (product.effectivePrice || product.price) && (
                            <span className="text-sm text-gray-500 line-through ml-2">
                              {formatCurrency(product.originalPrice)}
                            </span>
                          )}
                          {product.discount && product.discount > 0 && (
                            <span className="text-xs bg-red-500 text-white px-1.5 py-0.5 rounded font-bold ml-2">
                              {product.discount}% OFF
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="ml-4">
                        <button
                          onClick={() => handleAddToCart(product)}
                          disabled={product.isOutOfStock}
                          className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                            product.isOutOfStock
                              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                              : 'bg-primary-600 hover:bg-primary-700 text-white'
                          }`}
                        >
                          {product.isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Mobile Filters Modal */}
      {showFilters && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden">
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Filters</h2>
              <button
                onClick={() => setShowFilters(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            {/* Categories */}
            <div className="mb-6">
              <h3 className="font-medium text-gray-900 mb-3">Categories</h3>
              <div className="space-y-2">
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    handleFilterChange();
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                    selectedCategory === 'all' 
                      ? 'bg-primary-100 text-primary-700 font-medium' 
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  All Products
                </button>
                {filteredCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      handleFilterChange();
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center ${
                      selectedCategory === cat.id 
                        ? 'bg-primary-100 text-primary-700 font-medium' 
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span className="mr-2">{cat.icon}</span>
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Price Range */}
            <div className="mb-6">
              <h3 className="font-medium text-gray-900 mb-3">Price Range</h3>
              <div className="space-y-3">
                <input
                  type="number"
                  placeholder="Min Price"
                  value={priceRange[0]}
                  onChange={(e) => handlePriceChange(0, e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
                <input
                  type="number"
                  placeholder="Max Price"
                  value={priceRange[1]}
                  onChange={(e) => handlePriceChange(1, e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>
            </div>
            
            {/* Rating */}
            <div className="mb-6">
              <h3 className="font-medium text-gray-900 mb-3">Rating</h3>
              <div className="space-y-2">
                {[4, 3, 2, 1].map((ratingValue) => (
                  <button
                    key={ratingValue}
                    onClick={() => {
                      setSelectedRating(selectedRating === ratingValue.toString() ? '' : ratingValue.toString());
                      updateURLParams({ rating: selectedRating === ratingValue.toString() ? '' : ratingValue.toString() });
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center ${
                      selectedRating === ratingValue.toString() 
                        ? 'bg-primary-100 text-primary-700 font-medium' 
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Star className="h-4 w-4 text-yellow-400 fill-current mr-2" />
                    {ratingValue}+ Stars
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={clearFilters}
                className="flex-1 py-2 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100"
              >
                Clear
              </button>
              <button
                onClick={applyFilters}
                className="flex-1 py-2 px-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
};

export default Products;