import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import pokemonReducer from '../../store/pokemonSlice';
import CardList from './CardList';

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

const mockPokemons = [
  { name: 'Pikachu', description: 'Electric Pokemon', imageUrl: 'pikachu.png' },
  { name: 'Charizard', description: 'Fire Pokemon', imageUrl: 'charizard.png' },
  {
    name: 'Bulbasaur',
    description: 'Grass Pokemon',
    imageUrl: 'bulbasaur.png',
  },
];

describe('CardList Component', () => {
  it('renders correct number of cards', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <CardList pokemons={mockPokemons} />
      </Provider>
    );

    expect(screen.getByText('Pikachu')).toBeInTheDocument();
    expect(screen.getByText('Charizard')).toBeInTheDocument();
    expect(screen.getByText('Bulbasaur')).toBeInTheDocument();
  });

  it('renders empty message when no pokemons provided', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <CardList pokemons={[]} />
      </Provider>
    );

    const cards = screen.queryAllByRole('heading', { level: 3 });
    expect(cards).toHaveLength(0);
  });
});
