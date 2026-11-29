import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, SareeCategory } from '../types/ecommerce';
import { PRODUCTS as DEFAULT_PRODUCTS } from '../data/products';

interface ProductFilter {
  category?: SareeCategory | 'all';
  minPrice?: number;
  maxPrice?: number;
  fabric?: string;
  color?: string;
  searchQuery?: string;
  sortBy?: 'recommended' | 'price-low' | 'price-high' | 'newest';
}

interface ProductState {
  products: Product[];
  isLoading: boolean;
  activeFilter: ProductFilter;

  // Actions
  setProducts: (products: Product[]) => void;
  addProduct: (product: Omit<Product, 'id'>) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  updateStock: (productId: string, newStock: number) => void;
  setFilter: (filter: Partial<ProductFilter>) => void;
  resetFilter: () => void;
  getFilteredProducts: () => Product[];
  getProductById: (id: string) => Product | undefined;
}

export const useProductStore = create<ProductState>()(
  persist(
    (set, get) => ({
      products: DEFAULT_PRODUCTS,
      isLoading: false,
      activeFilter: {
        category: 'all',
        sortBy: 'recommended',
      },

      setProducts: (products) => set({ products }),

      addProduct: (productData) => {
        const id = `sar-${Date.now()}`;
        const newProduct: Product = {
          ...productData,
          id,
          sku: productData.sku || `PVN-SAR-${Math.floor(1000 + Math.random() * 9000)}`,
          stock: productData.stock ?? 12,
          isAvailable: true,
        };
        set((state) => ({ products: [newProduct, ...state.products] }));
        return newProduct;
      },

      updateProduct: (id, updates) => {
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, ...updates } : p)),
        }));
      },

      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        }));
      },

      updateStock: (productId, newStock) => {
        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId
              ? { ...p, stock: newStock, isAvailable: newStock > 0 }
              : p
          ),
        }));
      },

      setFilter: (filter) => {
        set((state) => ({
          activeFilter: { ...state.activeFilter, ...filter },
        }));
      },

      resetFilter: () => {
        set({
          activeFilter: { category: 'all', sortBy: 'recommended' },
        });
      },

      getFilteredProducts: () => {
        const { products, activeFilter } = get();
        return products.filter((p) => {
          if (activeFilter.category && activeFilter.category !== 'all' && p.category !== activeFilter.category) {
            return false;
          }
          if (activeFilter.minPrice && p.price < activeFilter.minPrice) {
            return false;
          }
          if (activeFilter.maxPrice && p.price > activeFilter.maxPrice) {
            return false;
          }
          if (activeFilter.fabric && !p.fabric.toLowerCase().includes(activeFilter.fabric.toLowerCase())) {
            return false;
          }
          if (activeFilter.color && !p.color.toLowerCase().includes(activeFilter.color.toLowerCase())) {
            return false;
          }
          if (activeFilter.searchQuery) {
            const query = activeFilter.searchQuery.toLowerCase();
            const matchTitle = p.title.toLowerCase().includes(query);
            const matchDesigner = p.designer?.toLowerCase().includes(query) ?? false;
            const matchFabric = p.fabric.toLowerCase().includes(query);
            const matchSub = p.subcategory.toLowerCase().includes(query);
            if (!matchTitle && !matchDesigner && !matchFabric && !matchSub) {
              return false;
            }
          }
          return true;
        }).sort((a, b) => {
          if (activeFilter.sortBy === 'price-low') return a.price - b.price;
          if (activeFilter.sortBy === 'price-high') return b.price - a.price;
          if (activeFilter.sortBy === 'newest') return (b.tag ? 1 : 0) - (a.tag ? 1 : 0);
          return 0; // recommended preserves editorial order
        });
      },

      getProductById: (id) => {
        return get().products.find((p) => p.id === id);
      },
    }),
    {
      name: 'pavun-products-storage',
    }
  )
);
