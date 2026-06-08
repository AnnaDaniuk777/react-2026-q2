import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import HookForm from './HookForm';
import { renderWithStore, createFile } from '../../test/renderWithStore';
import type { UserEvent } from '@testing-library/user-event';

async function fillValidForm(user: UserEvent) {
  await user.type(screen.getByLabelText('Name'), 'Anna');
  await user.type(screen.getByLabelText('Age'), '28');
  await user.type(screen.getByLabelText('Email'), 'anna@example.com');
  await user.click(screen.getByLabelText('Female'));
  await user.type(screen.getByLabelText('Password'), 'Abc123!x');
  await user.type(screen.getByLabelText('Confirm password'), 'Abc123!x');
  await user.upload(screen.getByLabelText(/picture/i), createFile());
  await user.type(screen.getByLabelText('Country'), 'Ukraine');
  await user.click(screen.getByLabelText(/accept the terms/i));
}

describe('HookForm', () => {
  it('keeps the submit button disabled until the form is valid', async () => {
    const { user } = renderWithStore(<HookForm onSuccess={vi.fn()} />);

    const submit = screen.getByRole('button', { name: 'Submit' });
    expect(submit).toBeDisabled();

    await fillValidForm(user);

    await waitFor(() => expect(submit).toBeEnabled());
  });

  it('shows a live validation error for a bad email', async () => {
    const { user } = renderWithStore(<HookForm onSuccess={vi.fn()} />);

    await user.type(screen.getByLabelText('Email'), 'not-an-email');
    await user.tab();

    expect(
      await screen.findByText('Please enter a valid email')
    ).toBeInTheDocument();
  });

  it('stores a valid submission in Redux and calls onSuccess', async () => {
    const onSuccess = vi.fn();
    const { user, store } = renderWithStore(<HookForm onSuccess={onSuccess} />);

    await fillValidForm(user);
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Submit' })).toBeEnabled()
    );
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => expect(onSuccess).toHaveBeenCalledTimes(1));

    const { items } = store.getState().submissions;
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      name: 'Anna',
      age: 28,
      email: 'anna@example.com',
      gender: 'female',
      country: 'Ukraine',
      source: 'react-hook-form',
    });
  });
});
