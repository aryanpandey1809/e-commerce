// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0
  }).format(amount);
};

// Format date
export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};

// Format time
export const formatTime = (dateString) => {
  return new Date(dateString).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Truncate text
export const truncateText = (text, maxLength = 50) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Get order status badge class
export const getOrderStatusBadge = (status) => {
  const statusClasses = {
    'placed': 'badge-warning',
    'confirmed': 'badge-warning',
    'preparing': 'badge-warning',
    'out-for-delivery': 'badge-warning',
    'delivered': 'badge-success',
    'cancelled': 'badge-error',
    'returned': 'badge-error'
  };
  
  return statusClasses[status] || 'badge';
};

// Get order status display text
export const getOrderStatusText = (status) => {
  const statusText = {
    'placed': 'Order Placed',
    'confirmed': 'Confirmed',
    'preparing': 'Preparing',
    'out-for-delivery': 'Out for Delivery',
    'delivered': 'Delivered',
    'cancelled': 'Cancelled',
    'returned': 'Returned'
  };
  
  return statusText[status] || status;
};

// Capitalize first letter
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

// Debounce function
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Category mapping
export const categories = [
  { id: 'fruits-vegetables', name: 'Fruits & Vegetables', icon: '🍎' },
  { id: 'dairy-bakery', name: 'Dairy & Bakery', icon: '🥛' },
  { id: 'beverages', name: 'Beverages', icon: '🥤' },
  { id: 'snacks', name: 'Snacks & Branded Foods', icon: '🍿' },
  { id: 'household', name: 'Household Items', icon: '🏠' },
  { id: 'personal-care', name: 'Personal Care', icon: '🧴' },
  { id: 'baby-care', name: 'Baby Care', icon: '👶' },
  { id: 'pet-care', name: 'Pet Care', icon: '🐾' }
];

// Get category name by ID
export const getCategoryName = (categoryId) => {
  const category = categories.find(cat => cat.id === categoryId);
  return category ? category.name : categoryId;
};

// Get category icon by ID
export const getCategoryIcon = (categoryId) => {
  const category = categories.find(cat => cat.id === categoryId);
  return category ? category.icon : '📦';
};