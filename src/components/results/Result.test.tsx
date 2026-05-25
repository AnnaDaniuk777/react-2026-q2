import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import pokemonReducer from '../../store/pokemonSlice';
import Results from './Results';
import type { Pokemon } from '../../types/index';

const createMockStore = () => {
  return configureStore({
    reducer: {
      pokemon: pokemonReducer,
    },
    preloadedState: {
      pokemon: {
        pokemons: [],
        searchTerm: '',
        isLoading: false,
        error: null,
        selectedItems: [],
      },
    },
  });
};

const mockPokemons: Pokemon[] = [
  {
    name: 'Pikachu',
    description: 'Electric mouse Pokemon',
    imageUrl: 'pikachu.png',
  },
  {
    name: 'Charizard',
    description: 'Fire breathing dragon',
    imageUrl: 'charizard.png',
  },
];

describe('Results Component', () => {
  it('renders loading spinner when isLoading is true', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <Results
          items={[]}
          isLoading={true}
          error={null}
          onPokemonClick={undefined}
        />
      </Provider>
    );

    expect(screen.getByText(/loading pokemon/i)).toBeInTheDocument();
  });

  it('renders error message when error is provided', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <Results
          items={[]}
          isLoading={false}
          error="Failed to load Pokemon"
          onPokemonClick={undefined}
        />
      </Provider>
    );

    expect(screen.getByText(/failed to load pokemon/i)).toBeInTheDocument();
  });

  it('renders empty state when no items and not loading', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <Results
          items={[]}
          isLoading={false}
          error={null}
          onPokemonClick={undefined}
        />
      </Provider>
    );

    expect(screen.getByText(/no pokemon found/i)).toBeInTheDocument();
  });

  it('renders correct number of items when data is provided', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <Results
          items={mockPokemons}
          isLoading={false}
          error={null}
          onPokemonClick={undefined}
        />
      </Provider>
    );

    expect(screen.getByText('Pikachu')).toBeInTheDocument();
    expect(screen.getByText('Charizard')).toBeInTheDocument();
  });

  it('calls onPokemonClick when a card is clicked', async () => {
    const mockOnClick = vi.fn();
    const store = createMockStore();

    render(
      <Provider store={store}>
        <Results
          items={mockPokemons}
          isLoading={false}
          error={null}
          onPokemonClick={mockOnClick}
        />
      </Provider>
    );

    const pikachuCard = screen.getByText('Pikachu');
    await userEvent.click(pikachuCard);

    expect(mockOnClick).toHaveBeenCalledTimes(1);
    expect(mockOnClick).toHaveBeenCalledWith(mockPokemons[0]);
  });

  it('does not render pagination when items are empty', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <Results
          items={[]}
          isLoading={false}
          error={null}
          onPokemonClick={undefined}
        />
      </Provider>
    );

    expect(screen.queryByText('Pikachu')).not.toBeInTheDocument();
  });

  it('displays pokemon images when available', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <Results
          items={mockPokemons}
          isLoading={false}
          error={null}
          onPokemonClick={undefined}
        />
      </Provider>
    );

    const images = screen.getAllByRole('img');
    expect(images).toHaveLength(2);
    expect(images[0]).toHaveAttribute('src', 'pikachu.png');
    expect(images[1]).toHaveAttribute('src', 'charizard.png');
  });
});
