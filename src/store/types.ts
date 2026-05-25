import type { Pokemon } from '../types';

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
