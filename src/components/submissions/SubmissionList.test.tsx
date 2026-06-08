import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import SubmissionList from './SubmissionList';
import { renderWithStore } from '../../test/renderWithStore';
import { makeStore } from '../../store/store';
import { addSubmission } from '../../store/submissionsSlice';
import type { NewSubmission } from '../../store/submissionsSlice';

const sample: NewSubmission = {
  name: 'Anna',
  age: 28,
  email: 'anna@example.com',
  gender: 'female',
  acceptTerms: true,
  country: 'Ukraine',
  picture: 'data:image/png;base64,AAAA',
  source: 'uncontrolled',
};

describe('SubmissionList', () => {
  it('shows an empty state when there are no submissions', () => {
    renderWithStore(<SubmissionList />);
    expect(screen.getByText(/no submissions yet/i)).toBeInTheDocument();
  });

  it('renders a card for each stored submission', () => {
    const store = makeStore();
    store.dispatch(addSubmission({ ...sample, name: 'Anna' }));
    store.dispatch(addSubmission({ ...sample, name: 'Bob' }));

    renderWithStore(<SubmissionList />, { store });

    expect(screen.getAllByTestId('submission-card')).toHaveLength(2);
    const headings = screen.getAllByRole('heading', { level: 3 });
    expect(headings[0]).toHaveTextContent('Bob');
  });
});
