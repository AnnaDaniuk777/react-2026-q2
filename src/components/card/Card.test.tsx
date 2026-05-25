import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

  it('calls onClick when card is clicked', async () => {
    const mockOnClick = vi.fn();
    render(<Card pokemon={mockPokemon} onClick={mockOnClick} />);

    const card = screen.getByRole('button');
    await userEvent.click(card);

    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  it('calls onSelectChange when checkbox is clicked and stops propagation', async () => {
    const mockOnSelectChange = vi.fn();
    const mockOnClick = vi.fn();

    render(
      <Card
        pokemon={mockPokemon}
        isSelected={false}
        onSelectChange={mockOnSelectChange}
        onClick={mockOnClick}
      />
    );

    const checkbox = screen.getByRole('checkbox');
    await userEvent.click(checkbox);

    expect(mockOnSelectChange).toHaveBeenCalledWith(true);
    expect(mockOnClick).not.toHaveBeenCalled();
  });

  it('displays checkbox as checked when isSelected is true', () => {
    render(<Card pokemon={mockPokemon} isSelected={true} />);

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('displays checkbox as unchecked when isSelected is false', () => {
    render(<Card pokemon={mockPokemon} isSelected={false} />);

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
  });
});
