import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Order, CartItem, Address, OrderStatus, PaymentStatus } from '../types/ecommerce';
import mrunalNavyFront from '../assets/products/mrunal/mrunal_navy_full_front.jpg';
import sareeKanjivaramTemple from '../assets/products/saree_kanjivaram_temple.jpg';

const INITIAL_DEMO_ORDERS: Order[] = [
  {
    id: 'ord-pvn-9901',
    orderNumber: 'PVN-2026-9901',
    createdAt: '2026-11-20T14:30:00Z',
    customer: {
      fullName: 'Nalleswaran Naganathan Pichai',
      email: 'nalleswaran.pichai@heritage.in',
      phone: '+91 98401 23456',
    },
    shippingAddress: {
      id: 'addr-01',
      fullName: 'Nalleswaran Naganathan Pichai',
      email: 'nalleswaran.pichai@heritage.in',
      phone: '+91 98401 23456',
      street: '72, Boat Club Road, Raja Annamalaipuram',
      apartment: 'Villa 4B, The Palatial Enclave',
      city: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600028',
      country: 'India',
    },
    items: [
      {
        productId: 'sar-mrunal-navy',
        variantSku: 'PVN-MK-91751',
        title: 'Navy Crepe V-neck Hand Embroidered Saree And Blouse Set',
        designer: 'Mrunal Khimji',
        image: mrunalNavyFront,
        quantity: 1,
        unitPrice: 91751,
        totalPrice: 91751,
        selectedSize: 'S (Custom Made-to-Measure)',
        category: 'tissue',
      },
    ],
    subtotal: 91751,
    discount: 7500,
    couponCode: 'APP15',
    shippingFee: 0,
    tax: 4012,
    totalAmount: 84251,
    status: 'IN_ATELIER',
    paymentStatus: 'PAID',
    paymentMethod: 'RAZORPAY_UPI',
    razorpayOrderId: 'order_PVN_L8A7B2C9D0',
    razorpayPaymentId: 'pay_PVN_K3J2H1G0F9',
    shipping: {
      carrier: 'Shiprocket Luxury White-Glove',
      awb: 'SR-PVN-88492019',
      trackingUrl: 'https://shiprocket.co/tracking/SR-PVN-88492019',
      estimatedDeliveryDate: '2026-12-04',
      currentMilestone: 'Artisanal Hand-finishing in Kanchipuram Atelier',
    },
  },
  {
    id: 'ord-pvn-9844',
    orderNumber: 'PVN-2026-9844',
    createdAt: '2026-11-10T11:15:00Z',
    customer: {
      fullName: 'Nalleswaran Naganathan Pichai',
      email: 'nalleswaran.pichai@heritage.in',
      phone: '+91 98401 23456',
    },
    shippingAddress: {
      id: 'addr-01',
      fullName: 'Nalleswaran Naganathan Pichai',
      email: 'nalleswaran.pichai@heritage.in',
      phone: '+91 98401 23456',
      street: '72, Boat Club Road, Raja Annamalaipuram',
      city: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600028',
      country: 'India',
    },
    items: [
      {
        productId: 'sar-02',
        variantSku: 'PVN-SAR-2026-02',
        title: 'Kanjivaram Korvai Pure Zari Silk Saree in Emerald & Ruby',
        designer: 'PAVUN Atelier Heritage',
        image: sareeKanjivaramTemple,
        quantity: 1,
        unitPrice: 84500,
        totalPrice: 84500,
        selectedSize: 'Standard 5.5m + 1m Blouse Piece',
        category: 'kanjivaram',
      },
    ],
    subtotal: 84500,
    discount: 5000,
    couponCode: 'WELCOME5000',
    shippingFee: 0,
    tax: 3785,
    totalAmount: 79500,
    status: 'DELIVERED',
    paymentStatus: 'PAID',
    paymentMethod: 'RAZORPAY_CARDS',
    razorpayOrderId: 'order_PVN_A1B2C3D4E5',
    razorpayPaymentId: 'pay_PVN_Z9Y8X7W6V5',
    shipping: {
      carrier: 'BlueDart Apex Express',
      awb: 'BD-PVN-7738201',
      trackingUrl: 'https://bluedart.com/tracking/BD-PVN-7738201',
      estimatedDeliveryDate: '2026-11-15',
      currentMilestone: 'Delivered and Signed by Nalleswaran Naganathan Pichai',
    },
  },
];

interface CreateOrderInput {
  customer: {
    fullName: string;
    email: string;
    phone: string;
  };
  shippingAddress: Address;
  items: CartItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  shippingFee: number;
  tax: number;
  totalAmount: number;
  paymentMethod: Order['paymentMethod'];
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
}

interface OrderState {
  orders: Order[];
  currentOrder: Order | null;

  createOrder: (input: CreateOrderInput) => Order;
  getOrderById: (orderId: string) => Order | undefined;
  getOrderByNumber: (orderNumber: string) => Order | undefined;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updatePaymentStatus: (orderId: string, status: PaymentStatus) => void;
  updateShippingDetails: (orderId: string, carrier: string, awb: string, milestone: string) => void;
  cancelOrder: (orderId: string, reason?: string) => void;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: INITIAL_DEMO_ORDERS,
      currentOrder: null,

      createOrder: (input) => {
        const orderNumber = `PVN-2026-${Math.floor(1000 + Math.random() * 9000)}`;
        const orderId = `ord-${Date.now()}`;

        const orderSnapshots = input.items.map((ci) => ({
          productId: ci.product.id,
          variantSku: ci.selectedVariant?.variantSku || ci.product.sku,
          title: ci.product.title,
          designer: ci.product.designer,
          image: ci.product.image,
          quantity: ci.quantity,
          unitPrice: ci.unitPrice,
          totalPrice: ci.itemTotal,
          selectedSize: ci.selectedSize,
          category: ci.product.category,
        }));

        const newOrder: Order = {
          id: orderId,
          orderNumber,
          createdAt: new Date().toISOString(),
          customer: input.customer,
          shippingAddress: input.shippingAddress,
          items: orderSnapshots,
          subtotal: input.subtotal,
          discount: input.discount,
          couponCode: input.couponCode,
          shippingFee: input.shippingFee,
          tax: input.tax,
          totalAmount: input.totalAmount,
          status: 'CONFIRMED',
          paymentStatus: 'PAID',
          paymentMethod: input.paymentMethod,
          razorpayOrderId: input.razorpayOrderId || `rzp_order_${Date.now()}`,
          razorpayPaymentId: input.razorpayPaymentId || `rzp_pay_${Date.now()}`,
          shipping: {
            carrier: 'Shiprocket Insured Atelier Express',
            awb: `SR-PVN-${Math.floor(10000000 + Math.random() * 90000000)}`,
            trackingUrl: 'https://shiprocket.co/tracking',
            estimatedDeliveryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            currentMilestone: 'Order Confirmed & Atelier Hand-Weaving Scheduled',
          },
        };

        set((state) => ({
          orders: [newOrder, ...state.orders],
          currentOrder: newOrder,
        }));

        return newOrder;
      },

      getOrderById: (orderId) => {
        return get().orders.find((o) => o.id === orderId);
      },

      getOrderByNumber: (orderNumber) => {
        return get().orders.find((o) => o.orderNumber.toUpperCase() === orderNumber.toUpperCase());
      },

      updateOrderStatus: (orderId, status) => {
        set((state) => ({
          orders: state.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
          currentOrder: state.currentOrder?.id === orderId ? { ...state.currentOrder, status } : state.currentOrder,
        }));
      },

      updatePaymentStatus: (orderId, paymentStatus) => {
        set((state) => ({
          orders: state.orders.map((o) => (o.id === orderId ? { ...o, paymentStatus } : o)),
        }));
      },

      updateShippingDetails: (orderId, carrier, awb, milestone) => {
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId
              ? {
                  ...o,
                  shipping: {
                    ...o.shipping!,
                    carrier,
                    awb,
                    currentMilestone: milestone,
                  },
                }
              : o
          ),
        }));
      },

      cancelOrder: (orderId) => {
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId
              ? {
                  ...o,
                  status: 'CANCELLED',
                  paymentStatus: 'REFUNDED',
                }
              : o
          ),
        }));
      },
    }),
    {
      name: 'pavun-orders-storage-v2',
    }
  )
);
