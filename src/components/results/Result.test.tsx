import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Results from './Results';

const mockPokemons = [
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
    render(<Results items={[]} isLoading={true} error={null} />);

    expect(screen.getByText(/loading pokemon/i)).toBeInTheDocument();
  });

  it('renders error message when error is provided', () => {
    render(
      <Results items={[]} isLoading={false} error="Failed to load Pokemon" />
    );

    expect(screen.getByText(/failed to load pokemon/i)).toBeInTheDocument();
  });

  it('renders empty state when no items and not loading', () => {
    render(<Results items={[]} isLoading={false} error={null} />);

    expect(screen.getByText(/no pokemon found/i)).toBeInTheDocument();
  });

  it('renders correct number of items when data is provided', () => {
    render(<Results items={mockPokemons} isLoading={false} error={null} />);

    expect(screen.getByText('Pikachu')).toBeInTheDocument();
    expect(screen.getByText('Charizard')).toBeInTheDocument();
  });
});
