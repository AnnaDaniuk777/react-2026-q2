import { createSlice, nanoid } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from './store';
import type { Submission } from '../types/form';

interface SubmissionsState {
  items: Submission[];
  lastAddedId: string | null;
}

const initialState: SubmissionsState = {
  items: [],
  lastAddedId: null,
};

export type NewSubmission = Omit<Submission, 'id' | 'createdAt'>;

const submissionsSlice = createSlice({
  name: 'submissions',
  initialState,
  reducers: {
    addSubmission: {
      reducer(state, action: PayloadAction<Submission>) {
        state.items.unshift(action.payload);
        state.lastAddedId = action.payload.id;
      },
      prepare(submission: NewSubmission) {
        return {
          payload: {
            ...submission,
            id: nanoid(),
            createdAt: Date.now(),
          } satisfies Submission,
        };
      },
    },
  },
});

export const { addSubmission } = submissionsSlice.actions;

export const selectSubmissions = (state: RootState): Submission[] =>
  state.submissions.items;

export const selectLastAddedId = (state: RootState): string | null =>
  state.submissions.lastAddedId;

export default submissionsSlice.reducer;
