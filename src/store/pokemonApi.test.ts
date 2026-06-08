import { describe, it, expect, beforeEach, vi } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import { pokemonApi, extractErrorMessage } from './pokemonApi';

const mockFetch = window.fetch as ReturnType<typeof vi.fn>;

const makeStore = () =>
  configureStore({
    reducer: { [pokemonApi.reducerPath]: pokemonApi.reducer },
    middleware: (getDefault) => getDefault().concat(pokemonApi.middleware),
  });

describe('extractErrorMessage', () => {
  it('returns the `error` field for CUSTOM_ERROR shape', () => {
    expect(extractErrorMessage({ status: 'CUSTOM_ERROR', error: 'boom' })).toBe(
      'boom'
    );
  });

  it('returns the `data` field when it is a string', () => {
    expect(extractErrorMessage({ status: 500, data: 'server down' })).toBe(
      'server down'
    );
  });

  it('falls back to a generic message for unknown shapes', () => {
    expect(extractErrorMessage(null)).toBe('Something went wrong');
    expect(extractErrorMessage(undefined)).toBe('Something went wrong');
    expect(extractErrorMessage({ status: 500 })).toBe('Something went wrong');
    expect(extractErrorMessage('string error')).toBe('Something went wrong');
  });
});

describe('pokemonApi endpoints', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('searchPokemons returns CUSTOM_ERROR when the network throws', async () => {
    mockFetch.mockRejectedValue(new Error('network'));

    const store = makeStore();
    const result = await store.dispatch(
      pokemonApi.endpoints.searchPokemons.initiate('any')
    );

    expect(result.error).toBeDefined();
    expect(result.error).toMatchObject({ status: 'CUSTOM_ERROR' });
  });

  it('searchPokemons returns an HTTP error when the list request fails', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({}),
    });

    const store = makeStore();
    const result = await store.dispatch(
      pokemonApi.endpoints.searchPokemons.initiate('x')
    );

    expect(result.error).toBeDefined();
    expect(result.error).toMatchObject({ status: 500 });
  });

  it('getPokemonDetail returns CUSTOM_ERROR when the pokemon is not found', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 404,
      json: async () => ({}),
    });

    const store = makeStore();
    const result = await store.dispatch(
      pokemonApi.endpoints.getPokemonDetail.initiate('missing')
    );

    expect(result.error).toMatchObject({ status: 'CUSTOM_ERROR' });
  });

  it('filters pokemon names by search term (case-insensitive)', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        results: [
          { name: 'pikachu', url: '' },
          { name: 'charizard', url: '' },
        ],
      }),
    });

    const store = makeStore();
    const result = await store.dispatch(
      pokemonApi.endpoints.searchPokemons.initiate('PIKA')
    );

    expect(result.data).toEqual(['pikachu']);
  });

  it('returns all names when search term is empty', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        results: [
          { name: 'pikachu', url: '' },
          { name: 'charizard', url: '' },
        ],
      }),
    });

    const store = makeStore();
    const result = await store.dispatch(
      pokemonApi.endpoints.searchPokemons.initiate('')
    );

    expect(result.data).toEqual(['pikachu', 'charizard']);
  });
});
