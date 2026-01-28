import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { promotionAPI } from '../api/api';

export const useCartStore = create(
  persist(
    (set, get) => ({
      cart: [],
      discountCode: null,
      discountAmount: 0,
      
      // Add item to cart
      addToCart: (product) => set((state) => {
        const existingItem = state.cart.find(item => item._id === product._id);
        
        if (existingItem) {
          // If item exists, increase quantity
          return {
            cart: state.cart.map(item =>
              item._id === product._id
                ? { ...item, quantity: Math.min(item.quantity + 1, product.maxQuantity || 10) }
                : item
            )
          };
        } else {
          // Add new item
          return {
            cart: [...state.cart, { ...product, quantity: 1 }]
          };
        }
      }),
      
      // Remove item from cart
      removeFromCart: (productId) => set((state) => ({
        cart: state.cart.filter(item => item._id !== productId)
      })),
      
      // Update item quantity
      updateQuantity: (productId, quantity) => set((state) => ({
        cart: state.cart.map(item =>
          item._id === productId
            ? { ...item, quantity: Math.max(1, Math.min(quantity, item.maxQuantity || 10)) }
            : item
        )
      })),
      
      // Clear cart
      clearCart: () => set({ cart: [], discountCode: null, discountAmount: 0 }),
      
      // Apply discount code
      applyDiscountCode: async (code) => {
        try {
          const response = await promotionAPI.apply({ couponCode: code });
          const data = response.data;
          
          if (data.success) {
            set({ discountCode: code, discountAmount: data.discountAmount });
            return { success: true, ...data };
          } else {
            return { success: false, message: data.message };
          }
        } catch (error) {
          console.error('Error applying discount:', error);
          return { success: false, message: 'Failed to apply discount code' };
        }
      },
      
      // Remove discount
      removeDiscount: () => set({ discountCode: null, discountAmount: 0 }),
      
      // Get cart total
      getTotal: () => {
        const cart = get().cart;
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
      },
      
      // Get discounted total
      getDiscountedTotal: () => {
        const subtotal = get().getTotal();
        const discountAmount = get().discountAmount;
        return Math.max(0, subtotal - discountAmount);
      },
      
      // Get item count
      getItemCount: () => {
        const cart = get().cart;
        return cart.reduce((count, item) => count + item.quantity, 0);
      },
      
      // Check if item is in cart
      isInCart: (productId) => {
        const cart = get().cart;
        return cart.some(item => item._id === productId);
      },
      
      // Get item quantity
      getItemQuantity: (productId) => {
        const cart = get().cart;
        const item = cart.find(item => item._id === productId);
        return item ? item.quantity : 0;
      }
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ cart: state.cart, discountCode: state.discountCode, discountAmount: state.discountAmount })
    }
  )
);