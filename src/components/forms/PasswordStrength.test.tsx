import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PasswordStrength from './PasswordStrength';

describe('PasswordStrength', () => {
  it('shows a dash for an empty password', () => {
    render(<PasswordStrength password="" />);
    expect(screen.getByText(/strength: —/i)).toBeInTheDocument();
  });

  it('marks satisfied requirements as met', () => {
    render(<PasswordStrength password="aB3!" />);

    expect(screen.getByText('1 number')).toHaveAttribute('data-met', 'true');
    expect(screen.getByText('1 uppercase letter')).toHaveAttribute(
      'data-met',
      'true'
    );
    expect(screen.getByText('1 lowercase letter')).toHaveAttribute(
      'data-met',
      'true'
    );
    expect(screen.getByText('1 special character')).toHaveAttribute(
      'data-met',
      'true'
    );
    expect(screen.getByText(/strength: strong/i)).toBeInTheDocument();
  });

  it('marks missing requirements as not met', () => {
    render(<PasswordStrength password="abc" />);
    expect(screen.getByText('1 number')).toHaveAttribute('data-met', 'false');
  });
});
