import { createSlice } from '@reduxjs/toolkit';
import type { RootState } from './store';
import { COUNTRIES } from '../data/countries';

interface CountriesState {
  list: string[];
}

const initialState: CountriesState = {
  list: COUNTRIES,
};

const countriesSlice = createSlice({
  name: 'countries',
  initialState,
  reducers: {},
});

export const selectCountries = (state: RootState): string[] =>
  state.countries.list;

export default countriesSlice.reducer;
