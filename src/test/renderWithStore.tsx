import { ReactNode } from 'react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { render } from '@testing-library/react';
import pokemonReducer from '../store/pokemonSlice';
import { pokemonApi } from '../store/pokemonApi';
import type { Pokemon } from '../types/index';

interface CreateStoreOptions {
  searchTerm?: string;
  selectedItems?: Pokemon[];
}

export const createTestStore = ({
  searchTerm = '',
  selectedItems = [],
}: CreateStoreOptions = {}) =>
  configureStore({
    reducer: {
      pokemon: pokemonReducer,
      [pokemonApi.reducerPath]: pokemonApi.reducer,
    },
    middleware: (getDefault) => getDefault().concat(pokemonApi.middleware),
    preloadedState: {
      pokemon: { searchTerm, selectedItems },
    },
  });

export const renderWithStore = (
  ui: ReactNode,
  options: CreateStoreOptions = {}
) => {
  const store = createTestStore(options);
  const result = render(<Provider store={store}>{ui}</Provider>);
  return { ...result, store };
};
