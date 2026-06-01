import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import DetailView from './DetailView';
import { createTestStore } from '../../test/renderWithStore';

const mockFetch = window.fetch as ReturnType<typeof vi.fn>;

const renderWithRouterAndStore = (ui: React.ReactNode) => {
  const store = createTestStore();
  return render(
    <Provider store={store}>
      <BrowserRouter>{ui}</BrowserRouter>
    </Provider>
  );
};

const okDetail = {
  ok: true,
  json: async () => ({
    name: 'pikachu',
    sprites: { front_default: 'pika.png' },
    species: { url: '', name: 'pikachu' },
  }),
};

const okSpecies = {
  ok: true,
  json: async () => ({
    flavor_text_entries: [
      { flavor_text: 'Electric mouse Pokemon', language: { name: 'en' } },
    ],
  }),
};

describe('DetailView Component', () => {
  const mockOnClose = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading state initially', () => {
    mockFetch.mockImplementation(() => new Promise(() => {}));

    renderWithRouterAndStore(
      <DetailView pokemonId="pikachu" onClose={mockOnClose} />
    );

    expect(screen.getByText('Loading details...')).toBeInTheDocument();
  });

  it('shows pokemon details when loaded', async () => {
    mockFetch.mockImplementation((url: string) => {
      if (url.includes('species')) return Promise.resolve(okSpecies);
      return Promise.resolve(okDetail);
    });

    renderWithRouterAndStore(
      <DetailView pokemonId="pikachu" onClose={mockOnClose} />
    );

    await waitFor(() => {
      expect(screen.getByText('pikachu')).toBeInTheDocument();
      expect(screen.getByText('Electric mouse Pokemon')).toBeInTheDocument();
    });
  });

  it('shows error when pokemon not found', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 404,
      json: async () => ({}),
    });

    renderWithRouterAndStore(
      <DetailView pokemonId="unknown" onClose={mockOnClose} />
    );

    await waitFor(() => {
      expect(screen.getByText(/Pokemon not found/i)).toBeInTheDocument();
    });
  });

  it('calls onClose when close button clicked', async () => {
    mockFetch.mockImplementation((url: string) => {
      if (url.includes('species')) return Promise.resolve(okSpecies);
      return Promise.resolve(okDetail);
    });

    renderWithRouterAndStore(
      <DetailView pokemonId="pikachu" onClose={mockOnClose} />
    );

    await waitFor(() => {
      expect(screen.getByText('pikachu')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('✖ Close'));
    expect(mockOnClose).toHaveBeenCalled();
  });

  it('refresh button triggers a refetch', async () => {
    mockFetch.mockImplementation((url: string) => {
      if (url.includes('species')) return Promise.resolve(okSpecies);
      return Promise.resolve(okDetail);
    });

    renderWithRouterAndStore(
      <DetailView pokemonId="pikachu" onClose={mockOnClose} />
    );

    await waitFor(() => {
      expect(screen.getByText('pikachu')).toBeInTheDocument();
    });

    const callsBefore = mockFetch.mock.calls.length;
    fireEvent.click(screen.getByText('🔄 Refresh'));

    await waitFor(() => {
      expect(mockFetch.mock.calls.length).toBeGreaterThan(callsBefore);
    });
  });
});
