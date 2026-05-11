export interface Pokemon {
  name: string;
  description: string;
  imageUrl: string;
}
export interface PokemonDetail {
  name: string;
  species: {
    url: string;
    name: string;
  };
  sprites: {
    front_default: string | null;
  };
}
export interface PokemonSpecies {
  flavor_text_entries: FlavorTextEntry[];
}
export interface FlavorTextEntry {
  flavor_text: string;
  language: {
    name: string;
    url: string;
  };
}
export interface ApiListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: ApiPokemonItem[];
}

export interface ApiPokemonItem {
  name: string;
  url: string;
}
