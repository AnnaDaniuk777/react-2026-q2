import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Results from './Results';
import type { Pokemon } from '../../types/index';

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
    render(
      <Results
        items={[]}
        isLoading={true}
        error={null}
        onPokemonClick={undefined}
      />
    );

    expect(screen.getByText(/loading pokemon/i)).toBeInTheDocument();
  });

  it('renders error message when error is provided', () => {
    render(
      <Results
        items={[]}
        isLoading={false}
        error="Failed to load Pokemon"
        onPokemonClick={undefined}
      />
    );

    expect(screen.getByText(/failed to load pokemon/i)).toBeInTheDocument();
  });

  it('renders empty state when no items and not loading', () => {
    render(
      <Results
        items={[]}
        isLoading={false}
        error={null}
        onPokemonClick={undefined}
      />
    );

    expect(screen.getByText(/no pokemon found/i)).toBeInTheDocument();
  });

  it('renders correct number of items when data is provided', () => {
    render(
      <Results
        items={mockPokemons}
        isLoading={false}
        error={null}
        onPokemonClick={undefined}
      />
    );

    expect(screen.getByText('Pikachu')).toBeInTheDocument();
    expect(screen.getByText('Charizard')).toBeInTheDocument();
  });

  it('calls onPokemonClick when a card is clicked', async () => {
    const mockOnClick = vi.fn();

    render(
      <Results
        items={mockPokemons}
        isLoading={false}
        error={null}
        onPokemonClick={mockOnClick}
      />
    );

    const pikachuCard = screen.getByText('Pikachu');
    await userEvent.click(pikachuCard);

    expect(mockOnClick).toHaveBeenCalledTimes(1);
    expect(mockOnClick).toHaveBeenCalledWith(mockPokemons[0]);
  });

  it('does not render pagination when items are empty', () => {
    render(
      <Results
        items={[]}
        isLoading={false}
        error={null}
        onPokemonClick={undefined}
      />
    );

    expect(screen.queryByText('Pikachu')).not.toBeInTheDocument();
  });

  it('displays pokemon images when available', () => {
    render(
      <Results
        items={mockPokemons}
        isLoading={false}
        error={null}
        onPokemonClick={undefined}
      />
    );

    const images = screen.getAllByRole('img');
    expect(images).toHaveLength(2);
    expect(images[0]).toHaveAttribute('src', 'pikachu.png');
    expect(images[1]).toHaveAttribute('src', 'charizard.png');
  });
});
