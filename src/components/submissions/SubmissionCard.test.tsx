import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import SubmissionCard from './SubmissionCard';
import type { Submission } from '../../types/form';

const submission: Submission = {
  id: '1',
  name: 'Anna',
  age: 28,
  email: 'anna@example.com',
  gender: 'female',
  acceptTerms: true,
  country: 'Ukraine',
  picture: 'data:image/png;base64,AAAA',
  source: 'react-hook-form',
  createdAt: Date.now(),
};

describe('SubmissionCard', () => {
  it('renders all submission fields', () => {
    render(<SubmissionCard submission={submission} isNew={false} />);

    expect(screen.getByRole('heading', { name: 'Anna' })).toBeInTheDocument();
    expect(screen.getByText('28')).toBeInTheDocument();
    expect(screen.getByText('anna@example.com')).toBeInTheDocument();
    expect(screen.getByText('female')).toBeInTheDocument();
    expect(screen.getByText('Ukraine')).toBeInTheDocument();
    expect(screen.getByText('Accepted')).toBeInTheDocument();
    expect(screen.getByText('React Hook Form')).toBeInTheDocument();

    const image = screen.getByRole('img');
    expect(image).toHaveAttribute('src', submission.picture);
    expect(image).toHaveAccessibleName("Anna's upload");
  });

  it('adds a highlight class when isNew is true', () => {
    const { rerender } = render(
      <SubmissionCard submission={submission} isNew />
    );
    const card = screen.getByTestId('submission-card');
    const highlightedClass = card.className;

    rerender(<SubmissionCard submission={submission} isNew={false} />);
    expect(card.className).not.toBe(highlightedClass);
  });
});
