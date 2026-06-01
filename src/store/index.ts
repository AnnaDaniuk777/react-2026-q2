import { configureStore } from '@reduxjs/toolkit';
import pokemonReducer from './pokemonSlice';
import { pokemonApi } from './pokemonApi';

export const store = configureStore({
  reducer: {
    pokemon: pokemonReducer,
    [pokemonApi.reducerPath]: pokemonApi.reducer,
  },
  middleware: (getDefault) => getDefault().concat(pokemonApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
