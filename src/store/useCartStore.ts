import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product, Coupon, SelectedVariantChoice } from '../types/ecommerce';

export const AVAILABLE_COUPONS: Coupon[] = [
  {
    code: 'APP15',
    discountType: 'PERCENTAGE',
    discountValue: 15,
    minOrderValue: 20000,
    maxDiscount: 7500,
    description: '15% Extra Luxury Discount (Capped at ₹7,500)',
  },
  {
    code: 'ROYAL10',
    discountType: 'PERCENTAGE',
    discountValue: 10,
    minOrderValue: 35000,
    maxDiscount: 15000,
    description: '10% Royal Heritage Atelier Discount on orders above ₹35,000',
  },
  {
    code: 'WELCOME5000',
    discountType: 'FIXED',
    discountValue: 5000,
    minOrderValue: 50000,
    description: 'Flat ₹5,000 Atelier Welcome Gift on orders above ₹50,000',
  },
];

interface CartState {
  items: CartItem[];
  appliedCoupon: Coupon | null;
  couponError: string | null;

  // Actions
  addItem: (product: Product, size: string, quantity?: number, variant?: SelectedVariantChoice) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;

  // Computations
  getSubtotal: () => number;
  getDiscount: () => number;
  getShippingFee: () => number;
  getTax: () => number;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      appliedCoupon: null,
      couponError: null,

      addItem: (product, size, quantity = 1, variant) => {
        const variantSku = variant?.variantSku || product.sku;
        const itemId = `${product.id}-${size}-${variantSku}`;
        const unitPrice = variant?.variantSku && product.variants
          ? (product.variants.find((v) => v.sku === variantSku)?.price ?? product.price)
          : product.price;

        set((state) => {
          const existingIdx = state.items.findIndex((i) => i.id === itemId);
          if (existingIdx > -1) {
            const updated = [...state.items];
            const newQty = updated[existingIdx].quantity + quantity;
            updated[existingIdx] = {
              ...updated[existingIdx],
              quantity: newQty,
              itemTotal: newQty * unitPrice,
            };
            return { items: updated };
          }

          const newItem: CartItem = {
            id: itemId,
            product,
            quantity,
            selectedSize: size,
            selectedVariant: variant,
            unitPrice,
            itemTotal: unitPrice * quantity,
          };
          return { items: [...state.items, newItem] };
        });
      },

      removeItem: (itemId) => {
        set((state) => ({
          items: state.items.filter((i) => i.id !== itemId),
        }));
      },

      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.id === itemId
              ? { ...item, quantity, itemTotal: item.unitPrice * quantity }
              : item
          ),
        }));
      },

      clearCart: () => {
        set({ items: [], appliedCoupon: null, couponError: null });
      },

      applyCoupon: (code) => {
        const cleanCode = code.trim().toUpperCase();
        const found = AVAILABLE_COUPONS.find((c) => c.code === cleanCode);
        const subtotal = get().getSubtotal();

        if (!found) {
          set({ couponError: 'Invalid coupon code. Try APP15 or ROYAL10.' });
          return false;
        }

        if (subtotal < found.minOrderValue) {
          set({
            couponError: `Minimum cart value of ₹${found.minOrderValue.toLocaleString('en-IN')} required for ${found.code}.`,
          });
          return false;
        }

        set({ appliedCoupon: found, couponError: null });
        return true;
      },

      removeCoupon: () => {
        set({ appliedCoupon: null, couponError: null });
      },

      getSubtotal: () => {
        return get().items.reduce((sum, item) => sum + item.itemTotal, 0);
      },

      getDiscount: () => {
        const { appliedCoupon } = get();
        if (!appliedCoupon) return 0;
        const subtotal = get().getSubtotal();

        if (subtotal < appliedCoupon.minOrderValue) return 0;

        if (appliedCoupon.discountType === 'PERCENTAGE') {
          const rawDiscount = Math.round((subtotal * appliedCoupon.discountValue) / 100);
          return appliedCoupon.maxDiscount ? Math.min(rawDiscount, appliedCoupon.maxDiscount) : rawDiscount;
        }

        return Math.min(appliedCoupon.discountValue, subtotal);
      },

      getShippingFee: () => {
        const subtotal = get().getSubtotal();
        if (subtotal === 0) return 0;
        // Complimentary white-glove shipping on orders above ₹25,000
        return subtotal >= 25000 ? 0 : 450;
      },

      getTax: () => {
        // Indian Luxury Couture GST is inclusive (5% on pure silk handloom, 12% on designer embroideries)
        const subtotal = get().getSubtotal();
        return Math.round((subtotal * 5) / 105);
      },

      getTotal: () => {
        const subtotal = get().getSubtotal();
        if (subtotal === 0) return 0;
        const discount = get().getDiscount();
        const shipping = get().getShippingFee();
        return Math.max(0, subtotal - discount + shipping);
      },

      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'pavun-cart-storage',
    }
  )
);
