import { describe, it, expect } from 'vitest';
import reducer, { selectCountries } from './countriesSlice';
import type { RootState } from './store';
import { COUNTRIES } from '../data/countries';

describe('countriesSlice', () => {
  it('seeds the countries list', () => {
    const state = reducer(undefined, { type: '@@INIT' });
    expect(state.list).toEqual(COUNTRIES);
    expect(state.list.length).toBeGreaterThan(0);
  });

  it('selectCountries returns the list', () => {
    const state = reducer(undefined, { type: '@@INIT' });
    const root = { countries: state } as RootState;
    expect(selectCountries(root)).toBe(state.list);
  });
});
