import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import FieldError from './FieldError';

describe('FieldError', () => {
  it('renders the message when present', () => {
    render(<FieldError message="Name is required" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Name is required');
  });

  it('renders an empty placeholder row when there is no message', () => {
    render(<FieldError />);
    expect(screen.getByRole('alert').textContent?.trim()).toBe('');
  });
});
