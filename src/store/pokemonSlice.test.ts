import { describe, it, expect } from 'vitest';
import pokemonReducer, {
  setSearchTerm,
  toggleSelectItem,
  unselectAll,
} from './pokemonSlice';
import type { Pokemon } from '../types/index';

const pikachu: Pokemon = {
  name: 'pikachu',
  description: 'Electric',
  imageUrl: 'pika.png',
};

const charizard: Pokemon = {
  name: 'charizard',
  description: 'Fire',
  imageUrl: 'char.png',
};

const initialState = { searchTerm: '', selectedItems: [] };

describe('pokemonSlice', () => {
  it('returns initial state by default', () => {
    expect(pokemonReducer(undefined, { type: 'unknown' })).toEqual(
      initialState
    );
  });

  describe('setSearchTerm', () => {
    it('updates the search term', () => {
      const next = pokemonReducer(initialState, setSearchTerm('pikachu'));
      expect(next.searchTerm).toBe('pikachu');
    });

    it('does not touch selectedItems', () => {
      const state = { searchTerm: '', selectedItems: [pikachu] };
      const next = pokemonReducer(state, setSearchTerm('bulba'));
      expect(next.selectedItems).toEqual([pikachu]);
    });
  });

  describe('toggleSelectItem', () => {
    it('adds an item when not present', () => {
      const next = pokemonReducer(initialState, toggleSelectItem(pikachu));
      expect(next.selectedItems).toEqual([pikachu]);
    });

    it('removes an item when already present', () => {
      const state = { searchTerm: '', selectedItems: [pikachu] };
      const next = pokemonReducer(state, toggleSelectItem(pikachu));
      expect(next.selectedItems).toEqual([]);
    });

    it('handles multiple items independently', () => {
      let state = pokemonReducer(initialState, toggleSelectItem(pikachu));
      state = pokemonReducer(state, toggleSelectItem(charizard));
      expect(state.selectedItems).toEqual([pikachu, charizard]);

      state = pokemonReducer(state, toggleSelectItem(pikachu));
      expect(state.selectedItems).toEqual([charizard]);
    });
  });

  describe('unselectAll', () => {
    it('clears the selectedItems list', () => {
      const state = { searchTerm: 'x', selectedItems: [pikachu, charizard] };
      const next = pokemonReducer(state, unselectAll());
      expect(next.selectedItems).toEqual([]);
    });

    it('keeps searchTerm intact', () => {
      const state = { searchTerm: 'pikachu', selectedItems: [pikachu] };
      const next = pokemonReducer(state, unselectAll());
      expect(next.searchTerm).toBe('pikachu');
    });
  });
});
