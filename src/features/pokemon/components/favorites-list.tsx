'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useFavoritesStore } from '../providers/favorites-store-provider';

type FavoritesListProps = {
  query?: string;
};

export function FavoritesList({ query = '' }: FavoritesListProps) {
  const favorites = useFavoritesStore((state) => state.favorites);

  if (favorites.length === 0) {
    return <p className="text-gray-500">No favorite Pokémon yet.</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {favorites.map((pokemon) => (
        <Link
          key={pokemon.id}
          href={{
            pathname: `/pokemon/${pokemon.name}`,
            query: query.trim() ? { q: query.trim() } : {},
          }}
          className="flex items-center gap-3 rounded border p-3"
        >
          {pokemon.image && (
            <Image
              src={pokemon.image}
              alt={pokemon.name}
              width={48}
              height={48}
            />
          )}
          <span className="capitalize">{pokemon.name}</span>
        </Link>
      ))}
    </div>
  );
}
