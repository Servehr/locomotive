import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import createAdvertSlice from './slice/AdvertSlice';
import createAuthSlice from './slice/AuthSlice';
import createContentSlice from './slice/ContentSlice';

export const useStore = create(
  persist(
    (set, get) => ({
      ...createAdvertSlice(set, get),
      ...createAuthSlice(set, get),
      ...createContentSlice(set, get)
    }),
    {
      name: 'autohub-logistics',
      storage: createJSONStorage(() => localStorage)
    }
  )
)
