import type {
  Pokemon,
  PokemonDetail,
  PokemonSpecies,
  ApiListResponse,
  ApiPokemonItem,
} from '@/types';

const BASE_URL = 'https://pokeapi.co/api/v2';

const TTL_SECONDS = Number(process.env.CACHE_TTL_SECONDS) || 60;

const LIST_LIMIT = 200;
const MAX_RESULTS = 50;

const extractDescription = (species: PokemonSpecies): string => {
  const englishEntry = species.flavor_text_entries.find(
    (entry) => entry.language.name === 'en'
  );

  return englishEntry
    ? englishEntry.flavor_text.replace(/[\f\n\r]/g, ' ').trim()
    : 'No description available';
};

export async function searchPokemonNames(
  searchTerm: string
): Promise<string[]> {
  const trimmed = searchTerm.trim().toLowerCase();

  const response = await fetch(`${BASE_URL}/pokemon?limit=${LIST_LIMIT}`, {
    next: { revalidate: TTL_SECONDS },
  });

  if (!response.ok) {
    throw new Error('Failed to load Pokemon list');
  }

  const data: ApiListResponse = await response.json();

  const filtered = trimmed
    ? data.results.filter((p: ApiPokemonItem) =>
        p.name.toLowerCase().includes(trimmed)
      )
    : data.results;

  return filtered.slice(0, MAX_RESULTS).map((p) => p.name);
}

export async function getPokemonDetail(name: string): Promise<Pokemon | null> {
  const lower = name.toLowerCase();

  const [detailsRes, speciesRes] = await Promise.all([
    fetch(`${BASE_URL}/pokemon/${lower}`, {
      next: { revalidate: TTL_SECONDS },
    }),
    fetch(`${BASE_URL}/pokemon-species/${lower}`, {
      next: { revalidate: TTL_SECONDS },
    }),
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
}

export async function getPokemonList(names: string[]): Promise<Pokemon[]> {
  const results = await Promise.all(
    names.map((name) => getPokemonDetail(name))
  );
  return results.filter((pokemon): pokemon is Pokemon => pokemon !== null);
}
