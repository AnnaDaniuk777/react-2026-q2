import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Pokemon } from '@/types';

interface PokemonState {
  selectedItems: Pokemon[];
}

const initialState: PokemonState = {
  selectedItems: [],
};

const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState,
  reducers: {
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

export const { toggleSelectItem, unselectAll } = pokemonSlice.actions;
export default pokemonSlice.reducer;
