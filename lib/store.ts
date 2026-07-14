'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartLine, Product } from '@/types';

interface StoreState {
  // Cart
  cart: CartLine[];
  addToCart: (line: CartLine) => void;
  removeFromCart: (index: number) => void;
  updateQuantity: (index: number, quantity: number) => void;
  clearCart: () => void;

  // Wishlist (stores product ids)
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  // Recently viewed (stores product ids, most recent first, capped at 8)
  recentlyViewed: string[];
  addRecentlyViewed: (productId: string) => void;

  // UI state
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      addToCart: (line) =>
        set((state) => {
          const existingIndex = state.cart.findIndex(
            (l) => l.productId === line.productId && l.color === line.color && l.size === line.size
          );
          if (existingIndex > -1) {
            const next = [...state.cart];
            next[existingIndex] = {
              ...next[existingIndex],
              quantity: next[existingIndex].quantity + line.quantity,
            };
            return { cart: next, isCartOpen: true };
          }
          return { cart: [...state.cart, line], isCartOpen: true };
        }),
      removeFromCart: (index) =>
        set((state) => ({ cart: state.cart.filter((_, i) => i !== index) })),
      updateQuantity: (index, quantity) =>
        set((state) => {
          const next = [...state.cart];
          if (next[index]) next[index] = { ...next[index], quantity: Math.max(1, quantity) };
          return { cart: next };
        }),
      clearCart: () => set({ cart: [] }),

      wishlist: [],
      toggleWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        })),
      isWishlisted: (productId) => get().wishlist.includes(productId),

      recentlyViewed: [],
      addRecentlyViewed: (productId) =>
        set((state) => ({
          recentlyViewed: [productId, ...state.recentlyViewed.filter((id) => id !== productId)].slice(0, 8),
        })),

      isCartOpen: false,
      setCartOpen: (open) => set({ isCartOpen: open }),
      isSearchOpen: false,
      setSearchOpen: (open) => set({ isSearchOpen: open }),
    }),
    {
      name: 'halstead-store',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        recentlyViewed: state.recentlyViewed,
      }),
    }
  )
);

export const cartCount = (cart: CartLine[]) => cart.reduce((sum, l) => sum + l.quantity, 0);
export const cartSubtotal = (cart: CartLine[]) => cart.reduce((sum, l) => sum + l.quantity * l.price, 0);
