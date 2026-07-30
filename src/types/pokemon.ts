export type PokemonListItem = {
  name: string;
  url: string;
};

export type PokemonListItemResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
};

export type PokemonType = {
  slot: number;
  type: { name: string };
};

export type PokemonAbility = {
  ability: { name: string };
};

export type Pokemon = {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
    other: {
      dream_world: {
        front_default: string;
      };
      'official-artwork': {
        front_default: string;
      };
    };
  };
  types: PokemonType[];
  abilities: PokemonAbility[];
};

export type FavoritePokemon = {
  id: number;
  name: string;
  image: string | null;
};
