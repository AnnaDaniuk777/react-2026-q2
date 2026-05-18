import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ApiService } from '../../services/api';
import DetailView from './DetailView';
import type { Mock } from 'vitest';

vi.mock('../../services/api', () => ({
  ApiService: {
    searchPokemons: vi.fn(),
  },
}));

describe('DetailView Component', () => {
  const mockOnClose = vi.fn();
  const mockPokemon = {
    name: 'Pikachu',
    description: 'Electric mouse Pokemon',
    imageUrl: 'pikachu.png',
  };

  const renderWithRouter = (component: React.ReactNode) => {
    return render(<BrowserRouter>{component}</BrowserRouter>);
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading state initially', () => {
    (ApiService.searchPokemons as Mock).mockImplementation(
      () => new Promise(() => {})
    );

    renderWithRouter(<DetailView pokemonId="pikachu" onClose={mockOnClose} />);

    expect(screen.getByText('Loading details...')).toBeInTheDocument();
  });

  it('shows pokemon details when loaded', async () => {
    (ApiService.searchPokemons as Mock).mockResolvedValue([mockPokemon]);

    renderWithRouter(<DetailView pokemonId="pikachu" onClose={mockOnClose} />);

    await waitFor(() => {
      expect(screen.getByText('Pikachu')).toBeInTheDocument();
      expect(screen.getByText('Electric mouse Pokemon')).toBeInTheDocument();
    });
  });

  it('shows error when pokemon not found', async () => {
    (ApiService.searchPokemons as Mock).mockResolvedValue([]);

    renderWithRouter(<DetailView pokemonId="unknown" onClose={mockOnClose} />);

    await waitFor(() => {
      expect(screen.getByText('Pokemon not found')).toBeInTheDocument();
    });
  });

  it('calls onClose when close button clicked', async () => {
    (ApiService.searchPokemons as Mock).mockResolvedValue([mockPokemon]);

    renderWithRouter(<DetailView pokemonId="pikachu" onClose={mockOnClose} />);

    await waitFor(() => {
      expect(screen.getByText('Pikachu')).toBeInTheDocument();
    });

    const closeButton = screen.getByText('✖ Close');
    fireEvent.click(closeButton);

    expect(mockOnClose).toHaveBeenCalled();
  });
});
