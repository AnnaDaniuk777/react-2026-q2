import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import UncontrolledForm from './UncontrolledForm';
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

describe('UncontrolledForm', () => {
  it('shows validation errors on submit and does not call onSuccess', async () => {
    const onSuccess = vi.fn();
    const { user } = renderWithStore(
      <UncontrolledForm onSuccess={onSuccess} />
    );

    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(await screen.findByText('Name is required')).toBeInTheDocument();
    expect(screen.getByText('Please upload an image')).toBeInTheDocument();
    expect(onSuccess).not.toHaveBeenCalled();
  });

  it('stores a valid submission in Redux and calls onSuccess', async () => {
    const onSuccess = vi.fn();
    const { user, store } = renderWithStore(
      <UncontrolledForm onSuccess={onSuccess} />
    );

    await fillValidForm(user);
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
      acceptTerms: true,
      source: 'uncontrolled',
    });
    expect(items[0].picture.startsWith('data:image/png;base64,')).toBe(true);
  });

  it('rejects a value that is not in the countries list', async () => {
    const onSuccess = vi.fn();
    const { user } = renderWithStore(
      <UncontrolledForm onSuccess={onSuccess} />
    );

    await fillValidForm(user);
    await user.clear(screen.getByLabelText('Country'));
    await user.type(screen.getByLabelText('Country'), 'Atlantis');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(
      await screen.findByText('Please choose a country from the list')
    ).toBeInTheDocument();
    expect(onSuccess).not.toHaveBeenCalled();
  });
});
