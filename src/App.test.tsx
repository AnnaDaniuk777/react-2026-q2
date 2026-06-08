import { describe, it, expect } from 'vitest';
import { screen, waitFor, within } from '@testing-library/react';
import App from './App';
import { renderWithStore, createFile } from './test/renderWithStore';

describe('App', () => {
  it('opens the uncontrolled form modal, submits it, and shows a card', async () => {
    const { user } = renderWithStore(<App />);

    expect(screen.getByText(/no submissions yet/i)).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: /open uncontrolled form/i })
    );

    const dialog = screen.getByRole('dialog');
    await user.type(within(dialog).getByLabelText('Name'), 'Anna');
    await user.type(within(dialog).getByLabelText('Age'), '28');
    await user.type(within(dialog).getByLabelText('Email'), 'anna@example.com');
    await user.click(within(dialog).getByLabelText('Female'));
    await user.type(within(dialog).getByLabelText('Password'), 'Abc123!x');
    await user.type(
      within(dialog).getByLabelText('Confirm password'),
      'Abc123!x'
    );
    await user.upload(within(dialog).getByLabelText(/picture/i), createFile());
    await user.type(within(dialog).getByLabelText('Country'), 'Ukraine');
    await user.click(within(dialog).getByLabelText(/accept the terms/i));
    await user.click(within(dialog).getByRole('button', { name: 'Submit' }));

    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    );
    expect(screen.getByTestId('submission-card')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Anna' })).toBeInTheDocument();
  });

  it('returns focus to the trigger button after closing with Escape', async () => {
    const { user } = renderWithStore(<App />);

    const trigger = screen.getByRole('button', {
      name: /open react hook form/i,
    });
    await user.click(trigger);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.keyboard('{Escape}');

    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    );
    expect(trigger).toHaveFocus();
  });
});
