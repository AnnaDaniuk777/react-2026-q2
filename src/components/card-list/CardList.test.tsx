import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createTestStore } from '../../test/renderWithStore';
import CardList from './CardList';

const mockFetch = window.fetch as ReturnType<typeof vi.fn>;

const mockDetailFor = (name: string) =>
  Promise.resolve({
    ok: true,
    json: async () => ({
      name,
      sprites: { front_default: `${name}.png` },
      species: { url: '', name },
    }),
  });

const mockSpecies = Promise.resolve({
  ok: true,
  json: async () => ({
    flavor_text_entries: [{ flavor_text: 'desc', language: { name: 'en' } }],
  }),
});

describe('CardList Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockFetch.mockImplementation((url: string) => {
      if (url.includes('-species/')) return mockSpecies;
      const name = url.split('/').pop() || '';
      return mockDetailFor(name);
    });
  });

  it('renders a card for each name and loads its details', async () => {
    const store = createTestStore();
    render(
      <Provider store={store}>
        <CardList names={['pikachu', 'charizard', 'bulbasaur']} />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText('pikachu')).toBeInTheDocument();
      expect(screen.getByText('charizard')).toBeInTheDocument();
      expect(screen.getByText('bulbasaur')).toBeInTheDocument();
    });
  });

  it('renders nothing when names list is empty', () => {
    const store = createTestStore();
    render(
      <Provider store={store}>
        <CardList names={[]} />
      </Provider>
    );

    const cards = screen.queryAllByRole('heading', { level: 3 });
    expect(cards).toHaveLength(0);
  });
});
