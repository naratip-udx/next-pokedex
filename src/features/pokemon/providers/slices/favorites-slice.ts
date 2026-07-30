import { FavoritePokemon } from '@/types/pokemon';
import { StateCreator } from 'zustand/vanilla';
import { FavoritesStore } from '../favorites-store';

export type FavoriteState = {
  favorites: FavoritePokemon[];
};

export type FavoriteActions = {
  toggleFavorite: (pokemon: FavoritePokemon) => void;
  isFavorite: (id: number) => boolean;
};

export type FavoritesSlice = FavoriteState & FavoriteActions;

export const createFavoritesSlice: StateCreator<FavoritesStore, [], [], FavoritesSlice> = (set, get) => ({
  favorites: [],

  toggleFavorite: (pokemon) => {
    const exists = get().favorites.some((item) => item.id === pokemon.id);

    set((state) => ({
      favorites: exists ? state.favorites.filter((item) => item.id !== pokemon.id) : [...state.favorites, pokemon],
    }));
  },

  isFavorite: (id) => get().favorites.some((item) => item.id === id),
});
