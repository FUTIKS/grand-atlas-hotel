import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Lang } from './i18n';

interface AppState {
  lang: Lang;
  currency: 'uzs' | 'usd';
  setLang: (lang: Lang) => void;
  setCurrency: (c: 'uzs' | 'usd') => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      lang: 'uz',
      currency: 'uzs',
      setLang: (lang) => set({ lang }),
      setCurrency: (currency) => set({ currency }),
    }),
    { name: 'grand-atlas-app' }
  )
);

export interface User {
  id: string;
  phone: string;
  nickname: string;
  displayName: string;
  pin: string;
}

export interface Booking {
  id: string;
  userId: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  guests: { adults: number; children: number };
  status: 'upcoming' | 'past' | 'cancelled';
  depositPaid: boolean;
  bookingCode: string;
  totalUzs: number;
  totalUsd: number;
  createdAt: string;
}

interface AuthState {
  user: User | null;
  users: User[];
  bookings: Booking[];
  login: (phone: string, pin: string) => boolean;
  register: (user: Omit<User, 'id'>) => { success: boolean; error?: string };
  logout: () => void;
  addBooking: (booking: Omit<Booking, 'id' | 'bookingCode' | 'createdAt'>) => Booking;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      users: [],
      bookings: [],
      login: (phone, pin) => {
        const user = get().users.find(u => u.phone === phone && u.pin === pin);
        if (user) { set({ user }); return true; }
        return false;
      },
      register: (userData) => {
        const exists = get().users.find(u => u.phone === userData.phone);
        if (exists) return { success: false, error: 'phone_exists' };
        const nickExists = get().users.find(u => u.nickname === userData.nickname);
        if (nickExists) return { success: false, error: 'nickname_exists' };
        const user: User = { ...userData, id: crypto.randomUUID() };
        set(s => ({ users: [...s.users, user], user }));
        return { success: true };
      },
      logout: () => set({ user: null }),
      addBooking: (b) => {
        const booking: Booking = {
          ...b,
          id: crypto.randomUUID(),
          bookingCode: 'GA-' + Math.random().toString(36).substring(2, 8).toUpperCase(),
          createdAt: new Date().toISOString(),
        };
        set(s => ({ bookings: [...s.bookings, booking] }));
        return booking;
      },
    }),
    { name: 'grand-atlas-auth' }
  )
);
