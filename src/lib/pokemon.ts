import { Pokemon, PokemonListItemResponse } from '@/types/pokemon';

export const getPokemonList = async (offset = 0, limit = 24): Promise<PokemonListItemResponse> => {
  const response = await fetch(`${process.env.POKE_API_URL}/pokemon?offset=${offset}&limit=${limit}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch Pokémon list');
  }

  return response.json();
};

export const getPokemon = async (name: string): Promise<Pokemon | null> => {
  const response = await fetch(`${process.env.POKE_API_URL}/pokemon/${name}`, {
    next: { revalidate: 3600 },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch Pokémon with name: ${name}`);
  }

  return response.json();
};
