import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import LoadingSpinner from './LoadingSpinner';

describe('LoadingSpinner Component', () => {
  it('renders loading indicator', () => {
    render(<LoadingSpinner />);

    expect(screen.getByText(/loading pokemon/i)).toBeInTheDocument();
  });

  it('has loading text', () => {
    render(<LoadingSpinner />);

    const loadingText = screen.getByText(/loading pokemon/i);
    expect(loadingText).toBeInTheDocument();
  });
});
