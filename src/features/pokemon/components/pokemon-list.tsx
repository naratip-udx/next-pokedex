'use client';

import { PokemonListItem } from '@/types/pokemon';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

type PokemonListProps = {
  pokemons: PokemonListItem[];
  initialQuery?: string;
};

export function PokemonList({ pokemons, initialQuery = '' }: PokemonListProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  const filteredPokemons = pokemons.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    if (query === initialQuery) {
      return;
    }

    const timer = setTimeout(() => {
      const params = new URLSearchParams();
      const searchTerm = query.trim();

      if (searchTerm) {
        params.set('q', searchTerm);
      }

      const queryString = params.toString();

      router.replace(queryString ? `/pokemon?${queryString}` : '/pokemon', {
        scroll: false,
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [query, initialQuery, router]);

  return (
    <>
      <input
        id="pokemon-filter"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search..."
        className="mb-6 rounded border px-4 py-2"
      />

      <p className="mb-4 text-sm text-gray-500">Found {filteredPokemons.length} items</p>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6 lg:grid-cols-8">
        {filteredPokemons.map((item) => {
          const id = item.url.split('/').filter(Boolean).pop();

          return (
            <Link
              key={item.name}
              href={{
                pathname: `/pokemon/${item.name}`,
                query: query ? { q: query } : {},
              }}
              className="rounded-lg border p-4 transition hover:bg-gray-50"
            >
              <Image
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
                alt={item.name}
                width={120}
                height={120}
                className="mx-auto"
                loading="eager"
              />

              <p className="mt-2 text-center capitalize">{item.name}</p>
            </Link>
          );
        })}
      </div>
    </>
  );
}
