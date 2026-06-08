import type { ReactElement } from 'react';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { makeStore } from '../store/store';
import type { AppStore } from '../store/store';

interface Options {
  store?: AppStore;
}

export function renderWithStore(
  ui: ReactElement,
  { store = makeStore() }: Options = {}
) {
  const user = userEvent.setup();
  const utils = render(<Provider store={store}>{ui}</Provider>);
  return { store, user, ...utils };
}

export function createFile(
  name = 'avatar.png',
  type = 'image/png',
  sizeInBytes = 1024
): File {
  return new File([new Uint8Array(sizeInBytes)], name, { type });
}
