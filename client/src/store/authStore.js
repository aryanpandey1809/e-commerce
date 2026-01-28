import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authAPI } from '../api/api';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      
      // Login
      login: async (credentials) => {
        set({ isLoading: true });
        try {
          const response = await authAPI.login(credentials);
          const { user, token } = response.data.data;
          
          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false
          });
          
          return { success: true, data: response.data };
        } catch (error) {
          set({ isLoading: false });
          return { 
            success: false, 
            error: error.response?.data?.message || 'Login failed' 
          };
        }
      },
      
      // Register
      register: async (userData) => {
        set({ isLoading: true });
        try {
          const response = await authAPI.register(userData);
          const { user, token } = response.data.data;
          
          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false
          });
          
          return { success: true, data: response.data };
        } catch (error) {
          set({ isLoading: false });
          return { 
            success: false, 
            error: error.response?.data?.message || 'Registration failed' 
          };
        }
      },
      
      // Logout
      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false
        });
      },
      
      // Load user from token
      loadUser: async () => {
        const token = get().token;
        if (!token) return;
        
        try {
          const response = await authAPI.getCurrentUser();
          set({
            user: response.data.data.user,
            isAuthenticated: true
          });
        } catch (error) {
          set({
            user: null,
            token: null,
            isAuthenticated: false
          });
        }
      },
      
      // Update profile
      updateProfile: async (userData) => {
        try {
          const response = await authAPI.updateProfile(userData);
          set({ user: response.data.data.user });
          return { success: true, data: response.data };
        } catch (error) {
          return { 
            success: false, 
            error: error.response?.data?.message || 'Update failed' 
          };
        }
      },
      
      // Check if user is admin
      isAdmin: () => {
        return get().user?.role === 'admin';
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        token: state.token, 
        isAuthenticated: state.isAuthenticated 
      })
    }
  )
);