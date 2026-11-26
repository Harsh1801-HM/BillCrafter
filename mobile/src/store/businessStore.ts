import { create } from 'zustand';
import { BusinessProfile } from '../types/business';

interface BusinessState {
  businesses: BusinessProfile[];
  activeBusiness: BusinessProfile | null;
  isLoading: boolean;
  setBusinesses: (businesses: BusinessProfile[]) => void;
  setActiveBusiness: (business: BusinessProfile | null) => void;
  addBusiness: (business: BusinessProfile) => void;
  updateBusinessInList: (business: BusinessProfile) => void;
  setLoading: (loading: boolean) => void;
  clear: () => void;
}

export const useBusinessStore = create<BusinessState>((set) => ({
  businesses: [],
  activeBusiness: null,
  isLoading: false,

  setBusinesses: (businesses) =>
    set((state) => ({
      businesses,
      activeBusiness: state.activeBusiness
        ? businesses.find((b) => b.id === state.activeBusiness?.id) || businesses[0] || null
        : businesses[0] || null,
    })),

  setActiveBusiness: (business) => set({ activeBusiness: business }),

  addBusiness: (business) =>
    set((state) => ({
      businesses: [business, ...state.businesses],
      activeBusiness: business,
    })),

  updateBusinessInList: (updated) =>
    set((state) => ({
      businesses: state.businesses.map((b) => (b.id === updated.id ? updated : b)),
      activeBusiness: state.activeBusiness?.id === updated.id ? updated : state.activeBusiness,
    })),

  setLoading: (isLoading) => set({ isLoading }),

  clear: () => set({ businesses: [], activeBusiness: null, isLoading: false }),
}));
