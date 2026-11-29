import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '../types/ecommerce';

interface WishlistState {
  wishlistIds: string[];
  wishlistProducts: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      wishlistIds: ['sar-mrunal-navy', 'sar-aariyana-724969'],
      wishlistProducts: [],

      toggleWishlist: (product) => {
        const { wishlistIds, wishlistProducts } = get();
        const exists = wishlistIds.includes(product.id);

        if (exists) {
          set({
            wishlistIds: wishlistIds.filter((id) => id !== product.id),
            wishlistProducts: wishlistProducts.filter((p) => p.id !== product.id),
          });
        } else {
          set({
            wishlistIds: [...wishlistIds, product.id],
            wishlistProducts: [...wishlistProducts, product],
          });
        }
      },

      isInWishlist: (productId) => {
        return get().wishlistIds.includes(productId);
      },

      clearWishlist: () => {
        set({ wishlistIds: [], wishlistProducts: [] });
      },
    }),
    {
      name: 'pavun-wishlist-storage',
    }
  )
);
