import Link from 'next/link';

export default function PokemonNotFound() {
  return (
    <main className="mx-auto max-w-xl p-6 text-center">
      <h1 className="text-3xl font-bold">Pokémon Not Found</h1>
      <p className="mt-4 text-gray-600">
        The Pokémon you are looking for does not exist. Please check the name and try again.
      </p>

      <Link
        href="/"
        className="mt-6 inline-block text-blue-600 hover:underline"
      >
        ← Back to Pokédex
      </Link>
    </main>
  );
}
