import { FavoritesList } from '@/features/pokemon/components/favorites-list';
import { PokemonList } from '@/features/pokemon/components/pokemon-list';
import { getPokemonList } from '@/lib/pokemon';

type PokemonPageProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function PokemonPage({ searchParams }: PokemonPageProps) {
  const { q = '' } = await searchParams;
  const { results } = await getPokemonList();

  return (
    <main className="mx-auto w-full p-6">
      <h1 className="mb-6 text-3xl font-bold">Pokédex</h1>

      <PokemonList
        pokemons={results}
        initialQuery={q}
      />

      <section>
        <h2 className="mt-4 mb-2 text-xl font-semibold">Favorites</h2>

        <FavoritesList query={q} />
      </section>
    </main>
  );
}
