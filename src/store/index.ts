import { configureStore } from '@reduxjs/toolkit';
import pokemonReducer from './pokemonSlice';

export const makeStore = () =>
  configureStore({
    reducer: {
      pokemon: pokemonReducer,
    },
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
