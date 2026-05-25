import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import pokemonReducer from '../../store/pokemonSlice';
import type { Pokemon } from '../../types/index';
import Flyout from './Flyout';

const createMockStore = (selectedItems: Pokemon[]) => {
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
        selectedItems,
      },
    },
  });
};

describe('Flyout Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('does not render when no items selected', () => {
    const store = createMockStore([]);
    render(
      <Provider store={store}>
        <Flyout />
      </Provider>
    );

    expect(screen.queryByText(/selected/i)).not.toBeInTheDocument();
  });

  it('renders when items are selected', () => {
    const mockPokemons: Pokemon[] = [
      {
        name: 'Pikachu',
        description: 'Electric Pokemon',
        imageUrl: 'pika.png',
      },
    ];
    const store = createMockStore(mockPokemons);

    render(
      <Provider store={store}>
        <Flyout />
      </Provider>
    );

    expect(screen.getByText(/Selected:/)).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText(/Unselect all/i)).toBeInTheDocument();
    expect(screen.getByText(/Download CSV/i)).toBeInTheDocument();
  });

  it('renders plural "items" when count > 1', () => {
    const mockPokemons: Pokemon[] = [
      {
        name: 'Pikachu',
        description: 'Electric Pokemon',
        imageUrl: 'pika.png',
      },
      {
        name: 'Bulbasaur',
        description: 'Grass Pokemon',
        imageUrl: 'bulba.png',
      },
    ];
    const store = createMockStore(mockPokemons);

    render(
      <Provider store={store}>
        <Flyout />
      </Provider>
    );

    expect(screen.getByText(/Selected:/)).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText(/items/i)).toBeInTheDocument();
  });

  it('calls unselectAll when button clicked', () => {
    const mockPokemons: Pokemon[] = [
      {
        name: 'Pikachu',
        description: 'Electric Pokemon',
        imageUrl: 'pika.png',
      },
    ];
    const store = createMockStore(mockPokemons);

    render(
      <Provider store={store}>
        <Flyout />
      </Provider>
    );

    const unselectButton = screen.getByText(/Unselect all/i);
    fireEvent.click(unselectButton);

    const state = store.getState();
    expect(state.pokemon.selectedItems).toHaveLength(0);
  });

  it('download button exists and has correct text', () => {
    const mockPokemons: Pokemon[] = [
      {
        name: 'Pikachu',
        description: 'Electric Pokemon',
        imageUrl: 'pika.png',
      },
    ];
    const store = createMockStore(mockPokemons);

    render(
      <Provider store={store}>
        <Flyout />
      </Provider>
    );

    const downloadButton = screen.getByText(/Download CSV/i);
    expect(downloadButton).toBeInTheDocument();
    expect(downloadButton).toHaveTextContent(/Download CSV/i);
  });
});
