'use client';

import { Heart } from 'lucide-react';
import { useFavoritesStore } from '../providers/favorites-store-provider';

type FavoriteButtonProps = {
  pokemon: {
    id: number;
    name: string;
    image: string | null;
  };
};

export const FavoriteButton = ({ pokemon }: FavoriteButtonProps) => {
  const isFavorite = useFavoritesStore((state) => state.isFavorite(pokemon.id));
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(pokemon)}
      aria-label={isFavorite ? 'Favorite' : 'Unfavorite'}
      aria-pressed={isFavorite}
      className={`flex items-center justify-center w-10 h-10 rounded-full transition-all focus:outline-none hover:text-red-500 hover:bg-red-50
        ${isFavorite ? 'text-red-500' : 'text-gray-500 bg-white  border-gray-200'}`}
    >
      <Heart
        size={20}
        fill={isFavorite ? 'currentColor' : 'none'}
        className={isFavorite ? 'scale-110 transition-transform' : ''}
      />
    </button>
  );
};
