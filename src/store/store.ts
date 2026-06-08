import { configureStore } from '@reduxjs/toolkit';
import submissionsReducer from './submissionsSlice';
import countriesReducer from './countriesSlice';

export const makeStore = () =>
  configureStore({
    reducer: {
      submissions: submissionsReducer,
      countries: countriesReducer,
    },
  });

export const store = makeStore();

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
