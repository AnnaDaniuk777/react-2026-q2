import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { createTestStore } from '../../test/renderWithStore';
import Results from './Results';

const mockFetch = window.fetch as ReturnType<typeof vi.fn>;

const mockDetailFetchers = () => {
  mockFetch.mockImplementation((url: string) => {
    if (url.includes('-species/')) {
      return Promise.resolve({
        ok: true,
        json: async () => ({
          flavor_text_entries: [
            { flavor_text: 'desc', language: { name: 'en' } },
          ],
        }),
      });
    }
    const name = url.split('/').pop() || '';
    return Promise.resolve({
      ok: true,
      json: async () => ({
        name,
        sprites: { front_default: `${name}.png` },
        species: { url: '', name },
      }),
    });
  });
};

const renderResults = (props: Parameters<typeof Results>[0]) => {
  const store = createTestStore();
  return render(
    <Provider store={store}>
      <Results {...props} />
    </Provider>
  );
};

describe('Results Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockDetailFetchers();
  });

  it('renders loading spinner when isLoading is true', () => {
    renderResults({
      names: [],
      isLoading: true,
      error: null,
      onPokemonClick: undefined,
    });

    expect(screen.getByText(/loading pokemon/i)).toBeInTheDocument();
  });

  it('renders error message when error is provided', () => {
    renderResults({
      names: [],
      isLoading: false,
      error: 'Failed to load Pokemon',
      onPokemonClick: undefined,
    });

    expect(screen.getByText(/failed to load pokemon/i)).toBeInTheDocument();
  });

  it('renders empty state when no items and not loading', () => {
    renderResults({
      names: [],
      isLoading: false,
      error: null,
      onPokemonClick: undefined,
    });

    expect(screen.getByText(/no pokemon found/i)).toBeInTheDocument();
  });

  it('renders a card for each name', async () => {
    renderResults({
      names: ['pikachu', 'charizard'],
      isLoading: false,
      error: null,
      onPokemonClick: undefined,
    });

    await waitFor(() => {
      expect(screen.getByText('pikachu')).toBeInTheDocument();
      expect(screen.getByText('charizard')).toBeInTheDocument();
    });
  });

  it('calls onPokemonClick with the name when a card is clicked', async () => {
    const mockOnClick = vi.fn();
    renderResults({
      names: ['pikachu'],
      isLoading: false,
      error: null,
      onPokemonClick: mockOnClick,
    });

    const card = await screen.findByRole('button', { name: /pikachu/i });
    await userEvent.click(card);

    expect(mockOnClick).toHaveBeenCalledWith('pikachu');
  });

  it('displays pokemon images after they are loaded', async () => {
    renderResults({
      names: ['pikachu', 'charizard'],
      isLoading: false,
      error: null,
      onPokemonClick: undefined,
    });

    await waitFor(() => {
      const images = screen.getAllByRole('img');
      expect(images).toHaveLength(2);
    });
  });
});
