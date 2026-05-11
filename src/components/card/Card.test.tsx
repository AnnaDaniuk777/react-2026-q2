import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Card from './Card';

describe('Card Component', () => {
  const mockPokemon = {
    name: 'Pikachu',
    description: 'Electric mouse Pokemon',
    imageUrl: 'pikachu.png',
  };

  it('displays pokemon name and description correctly', () => {
    render(<Card pokemon={mockPokemon} />);

    expect(screen.getByText('Pikachu')).toBeInTheDocument();
    expect(screen.getByText('Electric mouse Pokemon')).toBeInTheDocument();
  });

  it('renders image when imageUrl is provided', () => {
    render(<Card pokemon={mockPokemon} />);

    const image = screen.getByAltText('Pikachu');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', 'pikachu.png');
  });

  it('does not render image when imageUrl is not provided', () => {
    const pokemonWithoutImage = {
      name: 'MissingNo',
      description: 'Glitch Pokemon',
      imageUrl: '',
    };

    render(<Card pokemon={pokemonWithoutImage} />);

    const image = screen.queryByAltText('MissingNo');
    expect(image).not.toBeInTheDocument();
  });
});
