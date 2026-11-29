import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CustomerUser, Address } from '../types/ecommerce';

const DEFAULT_DEMO_ADDRESS: Address = {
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
  isDefault: true,
};

const DEFAULT_CUSTOMER: CustomerUser = {
  id: 'usr-pvn-001',
  fullName: 'Nalleswaran Naganathan Pichai',
  email: 'nalleswaran.pichai@heritage.in',
  phone: '+91 98401 23456',
  role: 'CUSTOMER',
  addresses: [DEFAULT_DEMO_ADDRESS],
  orders: [],
  createdAt: '2026-01-15T10:00:00Z',
};

interface AuthState {
  user: CustomerUser | null;
  isAuthenticated: boolean;
  isAdmin: boolean;

  login: (email: string, role?: 'CUSTOMER' | 'ADMIN') => void;
  logout: () => void;
  updateProfile: (data: Partial<CustomerUser>) => void;
  addAddress: (address: Omit<Address, 'id'>) => Address;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  toggleAdminRole: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: DEFAULT_CUSTOMER,
      isAuthenticated: true,
      isAdmin: false,

      login: (email, role = 'CUSTOMER') => {
        set({
          isAuthenticated: true,
          isAdmin: role === 'ADMIN',
          user: {
            ...DEFAULT_CUSTOMER,
            email,
            role,
          },
        });
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          isAdmin: false,
        });
      },

      updateProfile: (data) => {
        const { user } = get();
        if (!user) return;
        set({ user: { ...user, ...data } });
      },

      addAddress: (addressData) => {
        const { user } = get();
        const newAddress: Address = {
          ...addressData,
          id: `addr-${Date.now()}`,
          isDefault: user ? user.addresses.length === 0 : true,
        };

        if (user) {
          const updatedAddresses = [...user.addresses, newAddress];
          set({ user: { ...user, addresses: updatedAddresses } });
        }
        return newAddress;
      },

      updateAddress: (id, partial) => {
        const { user } = get();
        if (!user) return;
        const updated = user.addresses.map((a) => (a.id === id ? { ...a, ...partial } : a));
        set({ user: { ...user, addresses: updated } });
      },

      deleteAddress: (id) => {
        const { user } = get();
        if (!user) return;
        const filtered = user.addresses.filter((a) => a.id !== id);
        set({ user: { ...user, addresses: filtered } });
      },

      setDefaultAddress: (id) => {
        const { user } = get();
        if (!user) return;
        const updated = user.addresses.map((a) => ({
          ...a,
          isDefault: a.id === id,
        }));
        set({ user: { ...user, addresses: updated } });
      },

      toggleAdminRole: () => {
        const { isAdmin, user } = get();
        const nextRole = !isAdmin ? 'ADMIN' : 'CUSTOMER';
        set({
          isAdmin: !isAdmin,
          user: user ? { ...user, role: nextRole } : null,
        });
      },
    }),
    {
      name: 'pavun-auth-storage-v2',
    }
  )
);
