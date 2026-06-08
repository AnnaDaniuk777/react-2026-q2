import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Pokemon } from '../types/index';
import type { PokemonState } from './types';

const initialState: PokemonState = {
  searchTerm: '',
  selectedItems: [],
};

const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },

    toggleSelectItem: (state, action: PayloadAction<Pokemon>) => {
      const pokemon = action.payload;
      const index = state.selectedItems.findIndex(
        (p) => p.name === pokemon.name
      );

      if (index === -1) {
        state.selectedItems.push(pokemon);
      } else {
        state.selectedItems.splice(index, 1);
      }
    },

    unselectAll: (state) => {
      state.selectedItems = [];
    },
  },
});

export const { setSearchTerm, toggleSelectItem, unselectAll } =
  pokemonSlice.actions;
export default pokemonSlice.reducer;
