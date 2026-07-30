import { persist } from 'zustand/middleware';
import { createStore } from 'zustand/vanilla';
import { createFavoritesSlice, FavoritesSlice } from './slices/favorites-slice';

export type FavoritesStore = FavoritesSlice;

const options = {
  name: 'pokedex-favorites',
  partialize: (state: FavoritesStore) => ({
    favorites: state.favorites,
  }),
};

export const createFavoritesStore = () => {
  return createStore<FavoritesStore>()(
    persist(
      (...args) => ({
        ...createFavoritesSlice(...args),
      }),
      options,
    ),
  );
};
