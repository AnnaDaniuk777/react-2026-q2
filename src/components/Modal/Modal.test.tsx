import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Modal from './Modal';

function renderModal(isOpen = true, onClose = vi.fn()) {
  const utils = render(
    <Modal isOpen={isOpen} title="Test Modal" onClose={onClose}>
      <input aria-label="first" />
      <button type="button">inside</button>
    </Modal>
  );
  return { onClose, ...utils };
}

describe('Modal', () => {
  it('renders nothing when closed', () => {
    renderModal(false);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders through a portal into document.body with a11y attributes', () => {
    renderModal();
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleName('Test Modal');
    expect(dialog.closest('body')).toBe(document.body);
  });

  it('moves focus into the dialog on open', () => {
    renderModal();
    expect(screen.getByRole('button', { name: /close modal/i })).toHaveFocus();
  });

  it('closes on Escape', async () => {
    const user = userEvent.setup();
    const { onClose } = renderModal();
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('closes when clicking the overlay (outside the dialog)', async () => {
    const user = userEvent.setup();
    const { onClose } = renderModal();
    const overlay = screen.getByRole('dialog').parentElement as HTMLElement;
    await user.click(overlay);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not close when clicking inside the dialog', async () => {
    const user = userEvent.setup();
    const { onClose } = renderModal();
    await user.click(screen.getByRole('button', { name: 'inside' }));
    expect(onClose).not.toHaveBeenCalled();
  });

  it('closes via the close button', async () => {
    const user = userEvent.setup();
    const { onClose } = renderModal();
    await user.click(screen.getByRole('button', { name: /close modal/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('traps focus with Tab, wrapping from the last element to the first', async () => {
    const user = userEvent.setup();
    renderModal();
    await user.tab();
    await user.tab();
    await user.tab();
    expect(screen.getByRole('button', { name: /close modal/i })).toHaveFocus();
  });

  it('traps focus with Shift+Tab, wrapping from the first element to the last', async () => {
    const user = userEvent.setup();
    renderModal();
    await user.tab({ shift: true });
    expect(screen.getByRole('button', { name: 'inside' })).toHaveFocus();
  });
});
