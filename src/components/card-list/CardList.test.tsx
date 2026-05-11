import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import CardList from './CardList';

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
    render(<CardList pokemons={mockPokemons} />);

    expect(screen.getByText('Pikachu')).toBeInTheDocument();
    expect(screen.getByText('Charizard')).toBeInTheDocument();
    expect(screen.getByText('Bulbasaur')).toBeInTheDocument();
  });

  it('renders empty message when no pokemons provided', () => {
    render(<CardList pokemons={[]} />);

    const cards = screen.queryAllByRole('heading', { level: 3 });
    expect(cards).toHaveLength(0);
  });
});
