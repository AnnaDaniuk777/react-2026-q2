import type { Pokemon } from '../types/index';

export interface PokemonState {
  pokemons: Pokemon[];
  searchTerm: string;
  isLoading: boolean;
  error: string | null;
  selectedItems: Pokemon[];
}

export interface RootState {
  pokemon: PokemonState;
}
