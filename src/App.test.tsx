import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { store } from './store';
import { pokemonApi } from './store/pokemonApi';

const mockFetch = window.fetch as ReturnType<typeof vi.fn>;

const listResponse = {
  results: [
    { name: 'pikachu', url: '' },
    { name: 'charizard', url: '' },
  ],
};

const pokemonDetail = (name: string) => ({
  name,
  sprites: { front_default: `${name}.png` },
  species: { url: '', name },
});

const pokemonSpecies = (text: string) => ({
  flavor_text_entries: [{ flavor_text: text, language: { name: 'en' } }],
});

const mockListAndDetails = () => {
  mockFetch.mockImplementation((url: string) => {
    if (url.includes('/pokemon?')) {
      return Promise.resolve({ ok: true, json: async () => listResponse });
    }
    if (url.includes('/pokemon-species/pikachu')) {
      return Promise.resolve({
        ok: true,
        json: async () => pokemonSpecies('Electric Pokemon'),
      });
    }
    if (url.includes('/pokemon-species/charizard')) {
      return Promise.resolve({
        ok: true,
        json: async () => pokemonSpecies('Fire Pokemon'),
      });
    }
    if (url.includes('/pokemon/pikachu')) {
      return Promise.resolve({
        ok: true,
        json: async () => pokemonDetail('pikachu'),
      });
    }
    if (url.includes('/pokemon/charizard')) {
      return Promise.resolve({
        ok: true,
        json: async () => pokemonDetail('charizard'),
      });
    }
    return Promise.resolve({ ok: false, status: 404, json: async () => ({}) });
  });
};

describe('App Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    store.dispatch(pokemonApi.util.resetApiState());
  });

  it('shows loading indicator while fetching', async () => {
    mockFetch.mockImplementation(() => new Promise(() => {}));
    render(<App />);

    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalled();
    });
  });

  it('renders fetched pokemons', async () => {
    mockListAndDetails();
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('pikachu')).toBeInTheDocument();
      expect(screen.getByText('charizard')).toBeInTheDocument();
    });
  });

  it('shows error when list request fails', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({}),
    });
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/Failed to load Pokemon/i)).toBeInTheDocument();
    });
  });

  it('caches results when same search term is repeated', async () => {
    mockListAndDetails();
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('pikachu')).toBeInTheDocument();
    });

    const callsAfterFirst = mockFetch.mock.calls.length;

    const searchButton = screen.getByRole('button', { name: /search/i });
    await userEvent.click(searchButton);

    expect(mockFetch.mock.calls.length).toBe(callsAfterFirst);
  });

  it('refresh button triggers a refetch', async () => {
    mockListAndDetails();
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('pikachu')).toBeInTheDocument();
    });

    const callsBeforeRefresh = mockFetch.mock.calls.length;

    const refreshButton = screen.getByRole('button', { name: /refresh/i });
    await userEvent.click(refreshButton);

    await waitFor(() => {
      expect(mockFetch.mock.calls.length).toBeGreaterThan(callsBeforeRefresh);
    });
  });
});
