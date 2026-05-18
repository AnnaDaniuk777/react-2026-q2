import type {
  Pokemon,
  PokemonDetail,
  PokemonSpecies,
  ApiListResponse,
  ApiPokemonItem,
} from '../types/index';

const BASE_URL = 'https://pokeapi.co/api/v2';
export class ApiService {
  static async searchPokemons(searchTerm: string): Promise<Pokemon[]> {
    try {
      const trimmedTerm = searchTerm.trim();
      const response = await fetch(`${BASE_URL}/pokemon?limit=200`);
      const data: ApiListResponse = await response.json();

      const filtered = trimmedTerm
        ? data.results.filter((p: ApiPokemonItem) =>
            p.name.toLowerCase().includes(trimmedTerm.toLowerCase())
          )
        : data.results;

      const limitedResults = filtered.slice(0, 50);

      console.log(
        `Search term: "${trimmedTerm}" | Found: ${filtered.length} | Loading: ${limitedResults.length}`
      );

      const pokemons = await Promise.all(
        limitedResults.map(async (item: ApiPokemonItem) => {
          const details = await this.fetchPokemonDetails(item.name);

          return details;
        })
      );

      const validPokemons = pokemons.filter((p): p is Pokemon => p !== null);

      console.log(`Loaded ${validPokemons.length} pokemons`);

      return validPokemons;
    } catch (error) {
      console.error('API Error:', error);
      throw new Error('Failed to load Pokemon. Please try again.');
    }
  }

  private static async fetchPokemonDetails(
    name: string
  ): Promise<Pokemon | null> {
    try {
      const [detailsRes, speciesRes] = await Promise.all([
        fetch(`${BASE_URL}/pokemon/${name}`),
        fetch(`${BASE_URL}/pokemon-species/${name}`),
      ]);

      if (!detailsRes.ok || !speciesRes.ok) {
        throw new Error(`Failed to fetch ${name}`);
      }

      const details: PokemonDetail = await detailsRes.json();
      const species: PokemonSpecies = await speciesRes.json();

      const englishEntry = species.flavor_text_entries.find(
        (entry) => entry.language.name === 'en'
      );

      const description = englishEntry
        ? englishEntry.flavor_text.replace(/[\f\n\r]/g, ' ').trim()
        : 'No description available';

      return {
        name: details.name,
        description: description,
        imageUrl: details.sprites.front_default || '',
      };
    } catch (error) {
      console.error(`Failed to fetch ${name}:`, error);

      return null;
    }
  }
}
