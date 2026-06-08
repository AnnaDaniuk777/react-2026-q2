import { describe, it, expect } from 'vitest';
import reducer, {
  addSubmission,
  selectSubmissions,
  selectLastAddedId,
} from './submissionsSlice';
import type { NewSubmission } from './submissionsSlice';
import type { RootState } from './store';

const newSubmission = (name: string): NewSubmission => ({
  name,
  age: 30,
  email: `${name.toLowerCase()}@example.com`,
  gender: 'female',
  acceptTerms: true,
  country: 'Ukraine',
  picture: 'data:image/png;base64,AAAA',
  source: 'uncontrolled',
});

describe('submissionsSlice', () => {
  it('starts empty', () => {
    const state = reducer(undefined, { type: '@@INIT' });
    expect(state.items).toEqual([]);
    expect(state.lastAddedId).toBeNull();
  });

  it('adds a submission with generated id/createdAt and sets lastAddedId', () => {
    const state = reducer(undefined, addSubmission(newSubmission('Anna')));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].name).toBe('Anna');
    expect(state.items[0].id).toBeTruthy();
    expect(typeof state.items[0].createdAt).toBe('number');
    expect(state.lastAddedId).toBe(state.items[0].id);
  });

  it('inserts newest submissions first', () => {
    let state = reducer(undefined, addSubmission(newSubmission('First')));
    state = reducer(state, addSubmission(newSubmission('Second')));

    expect(state.items.map((item) => item.name)).toEqual(['Second', 'First']);
  });

  it('exposes selectors', () => {
    const state = reducer(undefined, addSubmission(newSubmission('Anna')));
    const root = { submissions: state } as RootState;

    expect(selectSubmissions(root)).toHaveLength(1);
    expect(selectLastAddedId(root)).toBe(state.items[0].id);
  });
});
