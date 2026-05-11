import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ApiService } from './api';

const mockFetch = window.fetch as ReturnType<typeof vi.fn>;

describe('ApiService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const mockPokemonListResponse = {
    results: [
      { name: 'pikachu', url: 'https://pokeapi.co/api/v2/pokemon/25/' },
      { name: 'charizard', url: 'https://pokeapi.co/api/v2/pokemon/6/' },
    ],
  };

  const mockPikachuDetails = {
    name: 'pikachu',
    sprites: { front_default: 'pikachu.png' },
    species: { url: 'https://pokeapi.co/api/v2/species/25/' },
  };

  const mockPikachuSpecies = {
    flavor_text_entries: [
      { flavor_text: 'A cute electric Pokemon', language: { name: 'en' } },
    ],
  };

  const mockCharizardDetails = {
    name: 'charizard',
    sprites: { front_default: 'charizard.png' },
    species: { url: 'https://pokeapi.co/api/v2/species/6/' },
  };

  const mockCharizardSpecies = {
    flavor_text_entries: [
      { flavor_text: 'A powerful fire Pokemon', language: { name: 'en' } },
    ],
  };

  it('fetches and filters pokemons when search term is provided', async () => {
    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockPokemonListResponse,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockPikachuDetails,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockPikachuSpecies,
      });

    const result = await ApiService.searchPokemons('pikachu');

    expect(mockFetch).toHaveBeenCalledTimes(3);
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('pikachu');
  });

  it('fetches first page when search term is empty', async () => {
    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockPokemonListResponse,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockPikachuDetails,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockPikachuSpecies,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockCharizardDetails,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockCharizardSpecies,
      });

    const result = await ApiService.searchPokemons('');

    expect(result).toHaveLength(2);
  });

  it('handles API error gracefully', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
    });

    await expect(ApiService.searchPokemons('pikachu')).rejects.toThrow();
  });
});
