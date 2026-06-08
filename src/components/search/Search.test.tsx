import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Search from './Search';

describe('Search Component', () => {
  const mockOnSearch = vi.fn();
  const mockOnTestError = vi.fn();
  const mockOnRefresh = vi.fn();
  const mockOnPageReset = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  describe('Rendering Tests', () => {
    it('renders search input and search button', () => {
      render(
        <Search
          onSearch={mockOnSearch}
          onTestError={mockOnTestError}
          onRefresh={mockOnRefresh}
          currentSearchTerm=""
        />
      );

      expect(
        screen.getByPlaceholderText(/search pokemon/i)
      ).toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: /search/i })
      ).toBeInTheDocument();
    });

    it('displays previously saved search term from localStorage on mount', () => {
      localStorage.setItem('searchTerm', JSON.stringify('pikachu'));

      render(
        <Search
          onSearch={mockOnSearch}
          onTestError={mockOnTestError}
          onRefresh={mockOnRefresh}
          currentSearchTerm=""
        />
      );

      const input = screen.getByPlaceholderText(/search pokemon/i);
      expect(input).toHaveValue('pikachu');
    });

    it('shows empty input when no saved term exists', () => {
      render(
        <Search
          onSearch={mockOnSearch}
          onTestError={mockOnTestError}
          onRefresh={mockOnRefresh}
          currentSearchTerm=""
        />
      );

      const input = screen.getByPlaceholderText(/search pokemon/i);
      expect(input).toHaveValue('');
    });

    it('renders test error button', () => {
      render(
        <Search
          onSearch={mockOnSearch}
          onTestError={mockOnTestError}
          onRefresh={mockOnRefresh}
          currentSearchTerm=""
        />
      );

      expect(screen.getByText(/test error/i)).toBeInTheDocument();
    });
  });

  describe('User Interaction Tests', () => {
    it('updates input value when user types', async () => {
      render(
        <Search
          onSearch={mockOnSearch}
          onTestError={mockOnTestError}
          onRefresh={mockOnRefresh}
          currentSearchTerm=""
        />
      );

      const input = screen.getByPlaceholderText(/search pokemon/i);
      await userEvent.type(input, 'pikachu');

      expect(input).toHaveValue('pikachu');
    });

    it('saves search term to localStorage when search button is clicked', async () => {
      render(
        <Search
          onSearch={mockOnSearch}
          onTestError={mockOnTestError}
          onRefresh={mockOnRefresh}
          currentSearchTerm=""
        />
      );

      const input = screen.getByPlaceholderText(/search pokemon/i);
      await userEvent.type(input, 'pikachu');

      const searchButton = screen.getByRole('button', { name: /search/i });
      await userEvent.click(searchButton);

      expect(localStorage.getItem('searchTerm')).toBe(
        JSON.stringify('pikachu')
      );
      expect(mockOnSearch).toHaveBeenCalledWith('pikachu');
    });

    it('trims whitespace from search input before saving', async () => {
      render(
        <Search
          onSearch={mockOnSearch}
          onTestError={mockOnTestError}
          onRefresh={mockOnRefresh}
          currentSearchTerm=""
        />
      );

      const input = screen.getByPlaceholderText(/search pokemon/i);
      await userEvent.type(input, '  pikachu  ');

      const searchButton = screen.getByRole('button', { name: /search/i });
      await userEvent.click(searchButton);

      expect(localStorage.getItem('searchTerm')).toBe(
        JSON.stringify('pikachu')
      );
      expect(mockOnSearch).toHaveBeenCalledWith('pikachu');
    });

    it('does NOT search if search term has not changed', async () => {
      render(
        <Search
          onSearch={mockOnSearch}
          onTestError={mockOnTestError}
          onRefresh={mockOnRefresh}
          currentSearchTerm="pikachu"
        />
      );

      const input = screen.getByPlaceholderText(/search pokemon/i);
      await userEvent.type(input, 'pikachu');

      const searchButton = screen.getByRole('button', { name: /search/i });
      await userEvent.click(searchButton);

      expect(mockOnSearch).not.toHaveBeenCalled();
    });

    it('triggers search on Enter key press', async () => {
      render(
        <Search
          onSearch={mockOnSearch}
          onTestError={mockOnTestError}
          onRefresh={mockOnRefresh}
          currentSearchTerm=""
        />
      );

      const input = screen.getByPlaceholderText(/search pokemon/i);
      await userEvent.type(input, 'pikachu{enter}');

      expect(mockOnSearch).toHaveBeenCalledWith('pikachu');
    });

    it('clears search when clear button is clicked', async () => {
      render(
        <Search
          onSearch={mockOnSearch}
          onTestError={mockOnTestError}
          onRefresh={mockOnRefresh}
          currentSearchTerm=""
          onPageReset={mockOnPageReset}
        />
      );

      const input = screen.getByPlaceholderText(/search pokemon/i);
      await userEvent.type(input, 'pikachu');

      const clearButton = screen.getByText('✖');
      await userEvent.click(clearButton);

      expect(input).toHaveValue('');
      expect(localStorage.getItem('searchTerm')).toBe(JSON.stringify(''));
      expect(mockOnSearch).toHaveBeenCalledWith('');
      expect(mockOnPageReset).toHaveBeenCalled();
    });

    it('calls onTestError when test error button is clicked', async () => {
      render(
        <Search
          onSearch={mockOnSearch}
          onTestError={mockOnTestError}
          onRefresh={mockOnRefresh}
          currentSearchTerm=""
        />
      );

      const testButton = screen.getByText(/test error/i);
      await userEvent.click(testButton);

      expect(mockOnTestError).toHaveBeenCalled();
    });
  });

  describe('LocalStorage Integration', () => {
    it('retrieves saved search term on component mount', () => {
      localStorage.setItem('searchTerm', JSON.stringify('charizard'));

      render(
        <Search
          onSearch={mockOnSearch}
          onTestError={mockOnTestError}
          onRefresh={mockOnRefresh}
          currentSearchTerm=""
        />
      );

      const input = screen.getByPlaceholderText(/search pokemon/i);
      expect(input).toHaveValue('charizard');
    });

    it('overwrites existing localStorage value when new search is performed', async () => {
      localStorage.setItem('searchTerm', JSON.stringify('old-value'));

      render(
        <Search
          onSearch={mockOnSearch}
          onTestError={mockOnTestError}
          onRefresh={mockOnRefresh}
          currentSearchTerm=""
        />
      );

      const input = screen.getByPlaceholderText(/search pokemon/i);
      await userEvent.clear(input);
      await userEvent.type(input, 'new-value');

      const searchButton = screen.getByRole('button', { name: /search/i });
      await userEvent.click(searchButton);

      expect(localStorage.getItem('searchTerm')).toBe(
        JSON.stringify('new-value')
      );
    });
  });
});
