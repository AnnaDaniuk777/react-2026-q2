import type { Pokemon } from '../types';

export interface PokemonState {
  searchTerm: string;
  selectedItems: Pokemon[];
}
