import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  Pokemon,
  PokemonDetail,
  PokemonSpecies,
  ApiListResponse,
  ApiPokemonItem,
} from '../types/index';

const BASE_URL = 'https://pokeapi.co/api/v2';

const TTL_SECONDS = Number(import.meta.env.VITE_CACHE_TTL_SECONDS) || 60;

export const TAGS = {
  LIST: 'PokemonList',
  DETAIL: 'PokemonDetail',
} as const;

const extractDescription = (species: PokemonSpecies): string => {
  const englishEntry = species.flavor_text_entries.find(
    (entry) => entry.language.name === 'en'
  );

  return englishEntry
    ? englishEntry.flavor_text.replace(/[\f\n\r]/g, ' ').trim()
    : 'No description available';
};

const fetchPokemonByName = async (name: string): Promise<Pokemon | null> => {
  const [detailsRes, speciesRes] = await Promise.all([
    fetch(`${BASE_URL}/pokemon/${name}`),
    fetch(`${BASE_URL}/pokemon-species/${name}`),
  ]);

  if (!detailsRes.ok || !speciesRes.ok) {
    return null;
  }

  const details: PokemonDetail = await detailsRes.json();
  const species: PokemonSpecies = await speciesRes.json();

  return {
    name: details.name,
    description: extractDescription(species),
    imageUrl: details.sprites.front_default || '',
  };
};

export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  keepUnusedDataFor: TTL_SECONDS,
  tagTypes: [TAGS.LIST, TAGS.DETAIL],
  endpoints: (builder) => ({
    searchPokemons: builder.query<string[], string>({
      async queryFn(searchTerm) {
        try {
          const trimmed = searchTerm.trim();
          const response = await fetch(`${BASE_URL}/pokemon?limit=200`);

          if (!response.ok) {
            return {
              error: {
                status: response.status,
                data: 'Failed to load Pokemon list',
              },
            };
          }

          const data: ApiListResponse = await response.json();

          const filtered = trimmed
            ? data.results.filter((p: ApiPokemonItem) =>
                p.name.toLowerCase().includes(trimmed.toLowerCase())
              )
            : data.results;

          return { data: filtered.slice(0, 50).map((p) => p.name) };
        } catch {
          return {
            error: {
              status: 'CUSTOM_ERROR' as const,
              error: 'Failed to load Pokemon. Please try again.',
            },
          };
        }
      },
      providesTags: (_result, _error, searchTerm) => [
        { type: TAGS.LIST, id: searchTerm || 'ALL' },
      ],
    }),

    getPokemonDetail: builder.query<Pokemon, string>({
      async queryFn(name) {
        const pokemon = await fetchPokemonByName(name.toLowerCase());

        if (!pokemon) {
          return {
            error: {
              status: 'CUSTOM_ERROR' as const,
              error: 'Pokemon not found',
            },
          };
        }

        return { data: pokemon };
      },
      providesTags: (_result, _error, name) => [
        { type: TAGS.DETAIL, id: name },
      ],
    }),
  }),
});

export const { useSearchPokemonsQuery, useGetPokemonDetailQuery } = pokemonApi;

export const extractErrorMessage = (error: unknown): string => {
  if (error && typeof error === 'object') {
    if ('error' in error && typeof error.error === 'string') {
      return error.error;
    }
    if ('data' in error && typeof error.data === 'string') {
      return error.data;
    }
  }
  return 'Something went wrong';
};
