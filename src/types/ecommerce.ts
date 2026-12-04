export type PageId =
  | 'home'
  | 'sarees'
  | 'banarasi'
  | 'kanjivaram'
  | 'tissue'
  | 'organza'
  | 'collections'
  | 'stores'
  | 'about'
  | 'product'
  | 'cart'
  | 'checkout'
  | 'order-success'
  | 'account'
  | 'admin'
  | 'login'
  | 'signup';

export type Currency = 'INR' | 'USD' | 'EUR' | 'GBP' | 'AED';

export type ClothingCategory =
  | 'sarees'
  | 'banarasi'
  | 'kanjivaram'
  | 'tissue'
  | 'organza'
  | 'blouses'
  | 'kurtis'
  | 'lehengas'
  | 'accessories';

export type SareeCategory = 'sarees' | 'banarasi' | 'kanjivaram' | 'tissue' | 'organza';

// Category-Specific Variant Types
export interface SareeVariantAttributes {
  fabric: string;
  sareeLength: string; // e.g. "5.5 meters"
  blousePiece: 'Unstitched 1m Matching' | 'Unstitched 1m Contrast Silk' | 'Custom Made-to-Measure Stitched' | 'No Blouse Piece';
  weavingTechnique: string; // e.g. "Kadhwa Handloom", "Jacquard Zari", "Pattu Weave"
  color: string;
}

export interface BlouseVariantAttributes {
  size: '32' | '34' | '36' | '38' | '40' | '42' | '44' | 'Custom';
  bustMeasurement?: number; // in inches
  waistMeasurement?: number; // in inches
  fit: 'Regular Princess Cut' | 'Corset Boned' | 'Sleeveless Padded' | 'Back Cutout';
  color: string;
}

export interface KurtiVariantAttributes {
  size: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | '3XL';
  color: string;
  fabric: string;
  fit: 'Straight Silhouette' | 'A-Line Royal Flare' | 'Angrakha Wrap';
}

export interface LehengaVariantAttributes {
  waistSize: number; // in inches (e.g. 28, 30, 32, 34, 36)
  skirtLength: number; // in inches (e.g. 42, 44)
  color: string;
  customMeasurements?: {
    choliBust?: number;
    choliLength?: number;
    lehengaWaist?: number;
    lehengaHip?: number;
    heightWithHeels?: number;
  };
}

export type VariantAttributes =
  | { type: 'saree'; attributes: SareeVariantAttributes }
  | { type: 'blouse'; attributes: BlouseVariantAttributes }
  | { type: 'kurti'; attributes: KurtiVariantAttributes }
  | { type: 'lehenga'; attributes: LehengaVariantAttributes }
  | { type: 'standard'; attributes: { size: string; color: string } };

export interface ProductVariant {
  id: string;
  sku: string;
  title: string;
  price: number;
  originalPrice?: number;
  stock: number;
  attributes: VariantAttributes;
}

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  designer?: string;
  category: SareeCategory;
  subcategory: string;
  price: number; // in INR
  originalPrice?: number;
  tag?: string;
  image: string;
  secondaryImage?: string;
  gallery?: string[];
  color: string;
  fabric: string;
  sizes: string[];
  sku: string;
  description: string;
  details: string[];
  itemCode?: string;
  wishlistCountBadge?: string;
  containsBadge?: string;
  isAvailable?: boolean;
  stock?: number;
  variants?: ProductVariant[];
  careInstructions?: string[];
  shippingPolicy?: string;
  returnPolicy?: string;
}

export interface SelectedVariantChoice {
  variantId?: string;
  variantSku?: string;
  selectedSize: string;
  attributes?: Record<string, string>;
  customNotes?: string;
}

export interface CartItem {
  id: string; // unique item id in cart (product.id + variant signature)
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedVariant?: SelectedVariantChoice;
  unitPrice: number;
  itemTotal: number;
}

export interface Address {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  isDefault?: boolean;
}

export interface Coupon {
  code: string;
  discountType: 'PERCENTAGE' | 'FIXED';
  discountValue: number; // e.g., 15 for 15% or 5000 for ₹5000 off
  minOrderValue: number;
  maxDiscount?: number;
  description: string;
  expiresAt?: string;
}

export type OrderStatus =
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'IN_ATELIER'
  | 'DISPATCHED'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'RETURNED';

export type PaymentStatus =
  | 'PENDING'
  | 'AUTHORIZED'
  | 'PAID'
  | 'FAILED'
  | 'REFUNDED';

export interface OrderItemSnapshot {
  productId: string;
  variantSku: string;
  title: string;
  designer?: string;
  image: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  selectedSize: string;
  category: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
  };
  shippingAddress: Address;
  billingAddress?: Address;
  items: OrderItemSnapshot[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  shippingFee: number;
  tax: number;
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: 'RAZORPAY_UPI' | 'RAZORPAY_CARDS' | 'RAZORPAY_NETBANKING' | 'COD_CONCIERGE';
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  shipping?: {
    carrier: string;
    awb: string;
    trackingUrl: string;
    estimatedDeliveryDate: string;
    currentMilestone: string;
  };
}

export interface CustomerUser {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  role: 'CUSTOMER' | 'ADMIN' | 'STAFF';
  addresses: Address[];
  orders: Order[];
  createdAt: string;
}

export interface StoreLocation {
  id: string;
  city: string;
  name: string;
  address: string;
  neighborhood: string;
  timings: string;
  phone: string;
  email: string;
  image: string;
  services: string[];
}
