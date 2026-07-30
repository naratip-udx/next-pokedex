import { FavoriteButton } from '@/features/pokemon/components/favorite-button';
import { getPokemon } from '@/lib/pokemon';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

type PokemonDetailPageProps = {
  params: Promise<{ name: string }>;
  searchParams: Promise<{ q?: string }>;
};

export default async function PokemonDetailPage({ params, searchParams }: PokemonDetailPageProps) {
  const { name } = await params;
  const { q = '' } = await searchParams;

  const pokemon = await getPokemon(name);

  if (!pokemon) {
    notFound();
  }

  const image = pokemon.sprites.other['official-artwork'].front_default ?? '';

  return (
    <main className="mx-auto max-w-xl p-6">
      <Link
        href={{
          pathname: '/pokemon',
          query: q ? { q } : {},
        }}
        className="text-blue-600 hover:underline"
      >
        ← Back to Pokédex
      </Link>

      <article className="mt-6 rounded-xl border p-6">
        {image && (
          <Image
            src={image}
            alt={pokemon.name}
            width={300}
            height={300}
            className="mx-auto"
            priority
          />
        )}

        <div className="flex items-center justify-between gap-4 py-4 border-b border-gray-100">
          <h1 className="text-3xl font-bold capitalize">
            #{pokemon.id} {pokemon.name}
          </h1>

          <FavoriteButton
            pokemon={{
              id: pokemon.id,
              name: pokemon.name,
              image,
            }}
          />
        </div>

        <dl className="my-6 grid grid-cols-2 gap-4">
          <div>
            <dt className="text-gray-600">Height</dt>
            <dd>{pokemon.height / 10} m</dd>
          </div>

          <div>
            <dt className="text-gray-600">Weight</dt>
            <dd>{pokemon.weight / 10} kg</dd>
          </div>

          <div className="col-span-2">
            <dt className="text-gray-600">Abilities</dt>
            <dd className="flex gap-2 mt-1">
              {pokemon.abilities?.map(({ ability }) => (
                <span
                  key={ability.name}
                  className="rounded-full bg-gray-200 text-black px-3 py-1 capitalize"
                >
                  {ability.name}
                </span>
              ))}
            </dd>
          </div>

          <div className="col-span-2">
            <dt className="text-gray-600">Types</dt>
            <dd className="flex gap-2 mt-1">
              {pokemon.types?.map(({ type }) => (
                <span
                  key={type.name}
                  className="rounded-full bg-gray-200 text-black px-3 py-1 capitalize"
                >
                  {type.name}
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </article>
    </main>
  );
}
