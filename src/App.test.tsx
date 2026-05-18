import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { ApiService } from './services/api';
import type { Mock } from 'vitest';

vi.mock('./services/api', () => ({
  ApiService: {
    searchPokemons: vi.fn(),
  },
}));

const mockPokemons = [
  { name: 'Pikachu', description: 'Electric Pokemon', imageUrl: 'pikachu.png' },
  { name: 'Charizard', description: 'Fire Pokemon', imageUrl: 'charizard.png' },
];

describe('App Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it('makes initial API call on component mount with saved search term', async () => {
    localStorage.setItem('searchTerm', JSON.stringify('pikachu'));
    (ApiService.searchPokemons as Mock).mockResolvedValue(mockPokemons);

    render(<App />);

    await waitFor(() => {
      expect(ApiService.searchPokemons).toHaveBeenCalledWith('pikachu');
    });
  });

  it('makes initial API call with empty term when no saved search', async () => {
    (ApiService.searchPokemons as Mock).mockResolvedValue(mockPokemons);

    render(<App />);

    await waitFor(() => {
      expect(ApiService.searchPokemons).toHaveBeenCalledWith('');
    });
  });

  it('handles successful API response', async () => {
    (ApiService.searchPokemons as Mock).mockResolvedValue(mockPokemons);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Pikachu')).toBeInTheDocument();
      expect(screen.getByText('Charizard')).toBeInTheDocument();
    });
  });

  it('handles API error response', async () => {
    (ApiService.searchPokemons as Mock).mockRejectedValue(
      new Error('API Error')
    );

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('API Error')).toBeInTheDocument();
    });
  });

  it('performs search when search button is clicked', async () => {
    (ApiService.searchPokemons as Mock).mockResolvedValue(mockPokemons);

    render(<App />);

    await waitFor(() => {
      expect(
        screen.getByPlaceholderText(/search pokemon/i)
      ).toBeInTheDocument();
    });

    const input = screen.getByPlaceholderText(/search pokemon/i);
    await userEvent.type(input, 'pikachu');

    const searchButton = screen.getByRole('button', { name: /search/i });
    await userEvent.click(searchButton);

    await waitFor(() => {
      expect(ApiService.searchPokemons).toHaveBeenCalledWith('pikachu');
    });
  });
});
