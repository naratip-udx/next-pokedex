'use client';

import { createContext, ReactNode, useContext, useState } from 'react';
import { useStore } from 'zustand';
import { StoreApi } from 'zustand/vanilla';
import { createFavoritesStore, FavoritesStore } from './favorites-store';

export type FavoriteStoreApi = StoreApi<FavoritesStore>;

const FavoritesStoreContext = createContext<FavoriteStoreApi | null>(null);

type FavoritesStoreProviderProps = {
  children: ReactNode;
};

export function FavoritesStoreProvider({ children }: FavoritesStoreProviderProps) {
  const [store] = useState(createFavoritesStore);
  return <FavoritesStoreContext.Provider value={store}>{children}</FavoritesStoreContext.Provider>;
}

export function useFavoritesStore<T>(selector: (store: FavoritesStore) => T) {
  const store = useContext(FavoritesStoreContext);

  if (!store) {
    throw new Error('useFavoritesStore ต้องถูกเรียกภายใน FavoritesStoreProvider');
  }

  return useStore(store, selector);
}
