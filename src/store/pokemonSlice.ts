import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ApiService } from '../services/api';
import type { Pokemon } from '../types/index';
import type { PokemonState } from './types';

const initialState: PokemonState = {
  pokemons: [],
  searchTerm: '',
  isLoading: false,
  error: null,
  selectedItems: [],
};

export const searchPokemons = createAsyncThunk(
  'pokemon/searchPokemons',
  async (searchTerm: string) => {
    const pokemons = await ApiService.searchPokemons(searchTerm);
    return { pokemons, searchTerm };
  }
);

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

    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchPokemons.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchPokemons.fulfilled, (state, action) => {
        state.isLoading = false;
        state.pokemons = action.payload.pokemons;
        state.searchTerm = action.payload.searchTerm;
      })
      .addCase(searchPokemons.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to load Pokemon';
        state.pokemons = [];
      });
  },
});

export const { toggleSelectItem, unselectAll, clearError } =
  pokemonSlice.actions;
export default pokemonSlice.reducer;
